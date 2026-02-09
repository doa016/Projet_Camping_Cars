import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Vehicles
export const getVehicles = async () => {
  const response = await axios.get(`${API}/vehicles`);
  return response.data;
};

export const getVehicle = async (id) => {
  const response = await axios.get(`${API}/vehicles/${id}`);
  return response.data;
};

// Availability
export const checkAvailability = async (vehicleId, dateDepart, dateRetour) => {
  const response = await axios.post(`${API}/availability/check`, {
    vehicle_id: vehicleId,
    date_depart: dateDepart,
    date_retour: dateRetour
  });
  return response.data;
};

// Bookings
export const createBooking = async (bookingData) => {
  const response = await axios.post(`${API}/bookings`, bookingData);
  return response.data;
};

export const getBooking = async (bookingId) => {
  const response = await axios.get(`${API}/bookings/${bookingId}`);
  return response.data;
};

// Contact
export const sendContactMessage = async (messageData) => {
  const response = await axios.post(`${API}/contact`, messageData);
  return response.data;
};

// Payment
export const createCheckoutSession = async (bookingId, originUrl) => {
  const response = await axios.post(`${API}/payments/checkout/session`, {
    booking_id: bookingId,
    origin_url: originUrl
  });
  return response.data;
};

export const getCheckoutStatus = async (sessionId) => {
  const response = await axios.get(`${API}/payments/checkout/status/${sessionId}`);
  return response.data;
};
