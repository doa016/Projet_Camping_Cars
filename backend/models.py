from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict
from datetime import datetime
import uuid

# Vehicle Models
class VehicleSpecifications(BaseModel):
    longueur: str
    largeur: str
    hauteur: str
    poids: str
    motorisation: str
    reservoir_eau: str
    reservoir_carburant: str

class Vehicle(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    couchages: str
    price: float
    image: str
    features: List[str]
    specifications: VehicleSpecifications
    available: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)

class VehicleCreate(BaseModel):
    name: str
    description: str
    couchages: str
    price: float
    image: str
    features: List[str]
    specifications: VehicleSpecifications

# Booking Models
class BookingStatus(str):
    PENDING = "pending"
    CONFIRMED = "confirmed"
    CANCELLED = "cancelled"
    COMPLETED = "completed"

class CustomerInfo(BaseModel):
    firstName: str
    lastName: str
    email: EmailStr
    phone: str
    address: str
    city: str
    postalCode: str
    country: str = "France"

class PaymentInfo(BaseModel):
    method: str  # 'card' or 'iban'
    status: str  # 'pending', 'completed', 'failed'
    amount: float
    stripe_session_id: Optional[str] = None
    stripe_payment_intent_id: Optional[str] = None

class Booking(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    booking_id: str = Field(default_factory=lambda: 'VOY' + uuid.uuid4().hex[:9].upper())
    vehicle_id: str
    vehicle_name: str
    customer: CustomerInfo
    date_depart: datetime
    date_retour: datetime
    days: int
    total_price: float
    payment: PaymentInfo
    status: str = BookingStatus.PENDING
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class BookingCreate(BaseModel):
    vehicle_id: str
    customer: CustomerInfo
    date_depart: datetime
    date_retour: datetime
    payment_method: str

# Contact Models
class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    read: bool = False

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: str

# Availability Check
class AvailabilityCheck(BaseModel):
    vehicle_id: str
    date_depart: datetime
    date_retour: datetime

class AvailabilityResponse(BaseModel):
    available: bool
    message: str

# Payment Transaction Model
class PaymentTransaction(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    booking_id: Optional[str] = None
    amount: float
    currency: str
    payment_status: str  # 'initiated', 'pending', 'paid', 'failed', 'expired'
    status: str  # checkout session status
    metadata: Optional[Dict[str, str]] = None
    customer_email: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)