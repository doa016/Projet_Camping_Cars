from fastapi import APIRouter, HTTPException, Request
from typing import List
from datetime import datetime, timedelta
from models import (
    Vehicle, VehicleCreate,
    Booking, BookingCreate,
    ContactMessage, ContactMessageCreate,
    AvailabilityCheck, AvailabilityResponse,
    PaymentTransaction
)
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path
from emergentintegrations.payments.stripe.checkout import (
    StripeCheckout, 
    CheckoutSessionResponse, 
    CheckoutStatusResponse, 
    CheckoutSessionRequest
)

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

router = APIRouter(prefix="/api")

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Stripe setup
STRIPE_API_KEY = os.getenv('STRIPE_API_KEY')

# Collections
vehicles_collection = db.vehicles
bookings_collection = db.bookings
contact_collection = db.contact_messages
payment_transactions_collection = db.payment_transactions

# ============= VEHICLES =============

@router.get("/vehicles", response_model=List[Vehicle])
async def get_vehicles():
    """Get all vehicles"""
    vehicles = await vehicles_collection.find().to_list(1000)
    return [Vehicle(**vehicle) for vehicle in vehicles]

@router.get("/vehicles/{vehicle_id}", response_model=Vehicle)
async def get_vehicle(vehicle_id: str):
    """Get a specific vehicle"""
    vehicle = await vehicles_collection.find_one({"id": vehicle_id})
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    return Vehicle(**vehicle)

@router.post("/vehicles", response_model=Vehicle)
async def create_vehicle(vehicle: VehicleCreate):
    """Create a new vehicle (admin)"""
    vehicle_obj = Vehicle(**vehicle.dict())
    await vehicles_collection.insert_one(vehicle_obj.dict())
    return vehicle_obj

# ============= AVAILABILITY =============

@router.post("/availability/check", response_model=AvailabilityResponse)
async def check_availability(check: AvailabilityCheck):
    """Check if a vehicle is available for given dates"""
    # Check if vehicle exists
    vehicle = await vehicles_collection.find_one({"id": check.vehicle_id})
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    
    # Check for overlapping bookings
    overlapping = await bookings_collection.find_one({
        "vehicle_id": check.vehicle_id,
        "status": {"$in": ["pending", "confirmed"]},
        "$or": [
            {
                "date_depart": {"$lte": check.date_retour},
                "date_retour": {"$gte": check.date_depart}
            }
        ]
    })
    
    if overlapping:
        return AvailabilityResponse(
            available=False,
            message="Ce véhicule n'est pas disponible pour ces dates."
        )
    
    return AvailabilityResponse(
        available=True,
        message="Ce véhicule est disponible !"
    )

# ============= BOOKINGS =============

@router.post("/bookings", response_model=Booking)
async def create_booking(booking_data: BookingCreate):
    """Create a new booking"""
    # Get vehicle
    vehicle = await vehicles_collection.find_one({"id": booking_data.vehicle_id})
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    
    # Check availability
    availability = await check_availability(AvailabilityCheck(
        vehicle_id=booking_data.vehicle_id,
        date_depart=booking_data.date_depart,
        date_retour=booking_data.date_retour
    ))
    
    if not availability.available:
        raise HTTPException(status_code=400, detail=availability.message)
    
    # Calculate days and price
    days = (booking_data.date_retour - booking_data.date_depart).days
    if days <= 0:
        raise HTTPException(status_code=400, detail="Invalid date range")
    
    total_price = days * vehicle['price']
    
    # Create booking
    booking = Booking(
        vehicle_id=booking_data.vehicle_id,
        vehicle_name=vehicle['name'],
        customer=booking_data.customer,
        date_depart=booking_data.date_depart,
        date_retour=booking_data.date_retour,
        days=days,
        total_price=total_price,
        payment={
            "method": booking_data.payment_method,
            "status": "pending",
            "amount": total_price
        },
        status="pending"
    )
    
    await bookings_collection.insert_one(booking.dict())
    return booking

@router.get("/bookings/{booking_id}", response_model=Booking)
async def get_booking(booking_id: str):
    """Get a specific booking"""
    booking = await bookings_collection.find_one({"booking_id": booking_id})
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    return Booking(**booking)

@router.get("/bookings", response_model=List[Booking])
async def get_all_bookings():
    """Get all bookings (admin)"""
    bookings = await bookings_collection.find().to_list(1000)
    return [Booking(**booking) for booking in bookings]

# ============= CONTACT =============

@router.post("/contact")
async def send_contact_message(message: ContactMessageCreate):
    """Send a contact message"""
    contact = ContactMessage(**message.dict())
    await contact_collection.insert_one(contact.dict())
    return {"message": "Message envoyé avec succès", "id": contact.id}

@router.get("/contact/messages", response_model=List[ContactMessage])
async def get_contact_messages():
    """Get all contact messages (admin)"""
    messages = await contact_collection.find().sort("created_at", -1).to_list(1000)
    return [ContactMessage(**msg) for msg in messages]

# ============= STRIPE PAYMENT =============

@router.post("/payments/checkout/session")
async def create_checkout_session(request: Request):
    """Create Stripe checkout session"""
    try:
        body = await request.json()
        
        # Get required fields
        booking_id = body.get('booking_id')
        origin_url = body.get('origin_url')
        
        if not booking_id or not origin_url:
            raise HTTPException(status_code=400, detail="Missing required fields")
        
        # Get booking
        booking = await bookings_collection.find_one({"booking_id": booking_id})
        if not booking:
            raise HTTPException(status_code=404, detail="Booking not found")
        
        # Get amount from booking (server-side, not from frontend)
        amount = float(booking['total_price'])
        currency = "eur"
        
        # Create success and cancel URLs
        success_url = f"{origin_url}/confirmation?session_id={{CHECKOUT_SESSION_ID}}&booking_id={booking_id}"
        cancel_url = f"{origin_url}/reservation/{booking['vehicle_id']}"
        
        # Initialize Stripe
        base_url = str(request.base_url).rstrip('/')
        webhook_url = f"{base_url}/api/webhook/stripe"
        stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
        
        # Create checkout session
        checkout_request = CheckoutSessionRequest(
            amount=amount,
            currency=currency,
            success_url=success_url,
            cancel_url=cancel_url,
            metadata={
                "booking_id": booking_id,
                "customer_email": booking['customer']['email'],
                "vehicle_name": booking['vehicle_name']
            }
        )
        
        session: CheckoutSessionResponse = await stripe_checkout.create_checkout_session(checkout_request)
        
        # Create payment transaction record
        payment_transaction = PaymentTransaction(
            session_id=session.session_id,
            booking_id=booking_id,
            amount=amount,
            currency=currency,
            payment_status="initiated",
            status="open",
            metadata=checkout_request.metadata,
            customer_email=booking['customer']['email']
        )
        
        await payment_transactions_collection.insert_one(payment_transaction.dict())
        
        # Update booking with session ID
        await bookings_collection.update_one(
            {"booking_id": booking_id},
            {"$set": {"payment.stripe_session_id": session.session_id}}
        )
        
        return {"url": session.url, "session_id": session.session_id}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/payments/checkout/status/{session_id}")
async def get_checkout_status(session_id: str, request: Request):
    """Get checkout session status"""
    try:
        # Initialize Stripe
        base_url = str(request.base_url).rstrip('/')
        webhook_url = f"{base_url}/api/webhook/stripe"
        stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
        
        # Get status from Stripe
        checkout_status: CheckoutStatusResponse = await stripe_checkout.get_checkout_status(session_id)
        
        # Find payment transaction
        payment_transaction = await payment_transactions_collection.find_one({"session_id": session_id})
        
        if payment_transaction:
            # Check if already processed to avoid duplicate processing
            if payment_transaction.get('payment_status') != 'paid' and checkout_status.payment_status == 'paid':
                # Update payment transaction
                await payment_transactions_collection.update_one(
                    {"session_id": session_id},
                    {
                        "$set": {
                            "payment_status": checkout_status.payment_status,
                            "status": checkout_status.status,
                            "updated_at": datetime.utcnow()
                        }
                    }
                )
                
                # Update booking status
                booking_id = payment_transaction.get('booking_id')
                if booking_id:
                    await bookings_collection.update_one(
                        {"booking_id": booking_id},
                        {
                            "$set": {
                                "payment.status": "completed",
                                "status": "confirmed",
                                "updated_at": datetime.utcnow()
                            }
                        }
                    )
        
        return {
            "status": checkout_status.status,
            "payment_status": checkout_status.payment_status,
            "amount_total": checkout_status.amount_total,
            "currency": checkout_status.currency,
            "metadata": checkout_status.metadata
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    """Handle Stripe webhooks"""
    try:
        body = await request.body()
        signature = request.headers.get("Stripe-Signature")
        
        # Initialize Stripe
        base_url = str(request.base_url).rstrip('/')
        webhook_url = f"{base_url}/api/webhook/stripe"
        stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
        
        # Handle webhook
        webhook_response = await stripe_checkout.handle_webhook(body, signature)
        
        # Update payment transaction based on event
        if webhook_response.event_type == "checkout.session.completed":
            payment_transaction = await payment_transactions_collection.find_one(
                {"session_id": webhook_response.session_id}
            )
            
            if payment_transaction and payment_transaction.get('payment_status') != 'paid':
                # Update payment transaction
                await payment_transactions_collection.update_one(
                    {"session_id": webhook_response.session_id},
                    {
                        "$set": {
                            "payment_status": webhook_response.payment_status,
                            "updated_at": datetime.utcnow()
                        }
                    }
                )
                
                # Update booking
                booking_id = payment_transaction.get('booking_id')
                if booking_id:
                    await bookings_collection.update_one(
                        {"booking_id": booking_id},
                        {
                            "$set": {
                                "payment.status": "completed",
                                "status": "confirmed",
                                "updated_at": datetime.utcnow()
                            }
                        }
                    )
        
        return {"status": "success"}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))