#!/usr/bin/env python3
"""
Comprehensive backend API tests for Voyager camping-car rental website
Tests all endpoints: vehicles, availability, bookings, contact
"""

import requests
import json
import sys
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv('/app/frontend/.env')

# Get backend URL from environment variable
BACKEND_URL = os.getenv('REACT_APP_BACKEND_URL', 'https://image-to-website-15.preview.emergentagent.com')
BASE_URL = f"{BACKEND_URL}/api"

print(f"Testing backend API at: {BASE_URL}")
print("=" * 60)

def print_test_header(test_name):
    print(f"\n🧪 Testing {test_name}")
    print("-" * 40)

def print_success(message):
    print(f"✅ {message}")

def print_error(message):
    print(f"❌ {message}")

def print_info(message):
    print(f"ℹ️  {message}")

# Test data for realistic testing
test_customer_data = {
    "firstName": "Marie",
    "lastName": "Dubois", 
    "email": "marie.dubois@email.com",
    "phone": "+33 6 12 34 56 78",
    "address": "123 Rue de la Paix",
    "city": "Paris",
    "postalCode": "75001",
    "country": "France"
}

test_contact_data = {
    "name": "Jean Martin",
    "email": "jean.martin@email.com", 
    "phone": "+33 6 98 76 54 32",
    "message": "Bonjour, j'aimerais avoir plus d'informations sur vos camping-cars disponibles pour cet été. Merci."
}

# Test dates (2 weeks from now)
start_date = datetime.now() + timedelta(days=14)
end_date = start_date + timedelta(days=7)
date_depart_str = start_date.strftime('%Y-%m-%dT%H:%M:%S.%fZ')
date_retour_str = end_date.strftime('%Y-%m-%dT%H:%M:%S.%fZ')

def test_vehicles_endpoint():
    """Test GET /api/vehicles - should return list of 6 vehicles"""
    print_test_header("Vehicles Endpoint")
    
    try:
        response = requests.get(f"{BASE_URL}/vehicles", timeout=10)
        
        if response.status_code == 200:
            vehicles = response.json()
            print_success(f"GET /vehicles returned status 200")
            
            # Check if we have 6 vehicles
            if len(vehicles) == 6:
                print_success(f"Found expected 6 vehicles")
            else:
                print_error(f"Expected 6 vehicles, found {len(vehicles)}")
                
            # Check structure of first vehicle
            if vehicles:
                vehicle = vehicles[0]
                required_fields = ['id', 'name', 'description', 'couchages', 'price', 'image', 'features', 'specifications', 'available']
                missing_fields = [field for field in required_fields if field not in vehicle]
                
                if not missing_fields:
                    print_success("Vehicle structure is complete")
                else:
                    print_error(f"Missing fields in vehicle: {missing_fields}")
                    
                # Print first vehicle info
                print_info(f"Sample vehicle: {vehicle.get('name', 'Unknown')} - €{vehicle.get('price', 'N/A')}/day")
                
            return True, vehicles
        else:
            print_error(f"GET /vehicles failed with status {response.status_code}")
            print_error(f"Response: {response.text}")
            return False, None
            
    except requests.exceptions.RequestException as e:
        print_error(f"Request failed: {str(e)}")
        return False, None

def test_single_vehicle_endpoint():
    """Test GET /api/vehicles/1 - should return the "Traveller 600" vehicle"""
    print_test_header("Single Vehicle Endpoint")
    
    try:
        response = requests.get(f"{BASE_URL}/vehicles/1", timeout=10)
        
        if response.status_code == 200:
            vehicle = response.json()
            print_success(f"GET /vehicles/1 returned status 200")
            
            # Check if it's the Traveller 600
            if vehicle.get('name') == 'Traveller 600':
                print_success("Found expected 'Traveller 600' vehicle")
                print_info(f"Vehicle details: {vehicle.get('description', 'No description')}")
                print_info(f"Price: €{vehicle.get('price', 'N/A')}/day")
                print_info(f"Features: {len(vehicle.get('features', []))} features")
            else:
                print_error(f"Expected 'Traveller 600', found '{vehicle.get('name', 'Unknown')}'")
                
            return True, vehicle
        else:
            print_error(f"GET /vehicles/1 failed with status {response.status_code}")
            print_error(f"Response: {response.text}")
            return False, None
            
    except requests.exceptions.RequestException as e:
        print_error(f"Request failed: {str(e)}")
        return False, None

def test_availability_endpoint():
    """Test POST /api/availability/check with valid dates and vehicle_id"""
    print_test_header("Availability Check Endpoint")
    
    availability_data = {
        "vehicle_id": "1",
        "date_depart": date_depart_str,
        "date_retour": date_retour_str
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/availability/check",
            json=availability_data,
            headers={'Content-Type': 'application/json'},
            timeout=10
        )
        
        if response.status_code == 200:
            result = response.json()
            print_success(f"POST /availability/check returned status 200")
            
            # Check response structure
            if 'available' in result and 'message' in result:
                print_success("Availability response has correct structure")
                print_info(f"Available: {result.get('available')}")
                print_info(f"Message: {result.get('message')}")
            else:
                print_error("Availability response missing required fields")
                
            return True, result
        else:
            print_error(f"POST /availability/check failed with status {response.status_code}")
            print_error(f"Response: {response.text}")
            return False, None
            
    except requests.exceptions.RequestException as e:
        print_error(f"Request failed: {str(e)}")
        return False, None

def test_booking_creation():
    """Test POST /api/bookings with complete booking data"""
    print_test_header("Booking Creation Endpoint")
    
    booking_data = {
        "vehicle_id": "1",
        "customer": test_customer_data,
        "date_depart": date_depart_str,
        "date_retour": date_retour_str,
        "payment_method": "card"
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/bookings",
            json=booking_data,
            headers={'Content-Type': 'application/json'},
            timeout=10
        )
        
        if response.status_code == 200:
            booking = response.json()
            print_success(f"POST /bookings returned status 200")
            
            # Check if booking has required fields
            required_fields = ['id', 'booking_id', 'vehicle_id', 'vehicle_name', 'customer', 'total_price', 'status']
            missing_fields = [field for field in required_fields if field not in booking]
            
            if not missing_fields:
                print_success("Booking response has complete structure")
                print_info(f"Booking ID: {booking.get('booking_id')}")
                print_info(f"Vehicle: {booking.get('vehicle_name')}")
                print_info(f"Total Price: €{booking.get('total_price')}")
                print_info(f"Status: {booking.get('status')}")
                print_info(f"Days: {booking.get('days')}")
            else:
                print_error(f"Missing fields in booking response: {missing_fields}")
                
            return True, booking
        else:
            print_error(f"POST /bookings failed with status {response.status_code}")
            print_error(f"Response: {response.text}")
            return False, None
            
    except requests.exceptions.RequestException as e:
        print_error(f"Request failed: {str(e)}")
        return False, None

def test_contact_endpoint():
    """Test POST /api/contact with name, email, and message"""
    print_test_header("Contact Message Endpoint")
    
    try:
        response = requests.post(
            f"{BASE_URL}/contact",
            json=test_contact_data,
            headers={'Content-Type': 'application/json'},
            timeout=10
        )
        
        if response.status_code == 200:
            result = response.json()
            print_success(f"POST /contact returned status 200")
            
            # Check response structure
            if 'message' in result:
                print_success("Contact response has correct structure")
                print_info(f"Response: {result.get('message')}")
                if 'id' in result:
                    print_info(f"Contact ID: {result.get('id')}")
            else:
                print_error("Contact response missing expected fields")
                
            return True, result
        else:
            print_error(f"POST /contact failed with status {response.status_code}")
            print_error(f"Response: {response.text}")
            return False, None
            
    except requests.exceptions.RequestException as e:
        print_error(f"Request failed: {str(e)}")
        return False, None

def test_invalid_endpoints():
    """Test error handling for invalid requests"""
    print_test_header("Error Handling Tests")
    
    # Test invalid vehicle ID
    try:
        response = requests.get(f"{BASE_URL}/vehicles/999", timeout=10)
        if response.status_code == 404:
            print_success("Invalid vehicle ID returns 404 correctly")
        else:
            print_error(f"Invalid vehicle ID returned {response.status_code}, expected 404")
    except Exception as e:
        print_error(f"Error testing invalid vehicle ID: {e}")
    
    # Test availability with invalid vehicle ID
    try:
        invalid_availability = {
            "vehicle_id": "999",
            "date_depart": date_depart_str,
            "date_retour": date_retour_str
        }
        response = requests.post(
            f"{BASE_URL}/availability/check",
            json=invalid_availability,
            headers={'Content-Type': 'application/json'},
            timeout=10
        )
        if response.status_code == 404:
            print_success("Invalid vehicle ID in availability check returns 404 correctly")
        else:
            print_error(f"Invalid vehicle availability returned {response.status_code}, expected 404")
    except Exception as e:
        print_error(f"Error testing invalid availability: {e}")

def run_all_tests():
    """Run all backend API tests"""
    print("🚀 Starting Voyager Backend API Tests")
    print("=" * 60)
    
    # Track test results
    test_results = {}
    
    # Test 1: Get all vehicles
    success, _ = test_vehicles_endpoint()
    test_results['vehicles_list'] = success
    
    # Test 2: Get single vehicle
    success, _ = test_single_vehicle_endpoint()
    test_results['single_vehicle'] = success
    
    # Test 3: Check availability
    success, _ = test_availability_endpoint()
    test_results['availability_check'] = success
    
    # Test 4: Create booking
    success, _ = test_booking_creation()
    test_results['booking_creation'] = success
    
    # Test 5: Send contact message
    success, _ = test_contact_endpoint()
    test_results['contact_message'] = success
    
    # Test 6: Error handling
    test_invalid_endpoints()
    
    # Summary
    print("\n" + "=" * 60)
    print("🏁 Test Summary")
    print("=" * 60)
    
    total_tests = len(test_results)
    passed_tests = sum(test_results.values())
    
    for test_name, result in test_results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name.replace('_', ' ').title()}: {status}")
    
    print(f"\nOverall: {passed_tests}/{total_tests} tests passed")
    
    if passed_tests == total_tests:
        print("🎉 All tests passed! Backend API is working correctly.")
        return True
    else:
        print("⚠️  Some tests failed. Check the detailed output above.")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)