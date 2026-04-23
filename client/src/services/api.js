/**
 * API Service - Axios instance and API functions
 * Centralized API communication layer
 */
import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('dw_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      // Clear invalid token
      localStorage.removeItem('dw_token');
      localStorage.removeItem('dw_user');
    }
    return Promise.reject(error);
  }
);

// ===== Auth API =====
export const loginUser = (email, password) =>
  api.post('/auth/login', { email, password });

export const registerUser = (data) =>
  api.post('/auth/register', data);

export const getMe = () =>
  api.get('/auth/me');

// ===== Products API =====
export const getProducts = (params) =>
  api.get('/products', { params });

export const getProduct = (id) =>
  api.get(`/products/${id}`);

export const createProduct = (formData) =>
  api.post('/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const updateProduct = (id, formData) =>
  api.put(`/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const deleteProduct = (id) =>
  api.delete(`/products/${id}`);

// ===== Orders API =====
export const getOrders = (params) =>
  api.get('/orders', { params });

export const getOrderStats = () =>
  api.get('/orders/stats');

export const placeOrder = (orderData) =>
  api.post('/orders', orderData);

export const trackOrder = (id) =>
  api.get(`/orders/track/${id}`);

export const updateOrderStatus = (id, status) =>
  api.put(`/orders/${id}/status`, { status });

// ===== Payments API =====
export const createRazorpayOrder = (orderId) =>
  api.post('/payments/create-order', { orderId });

export const verifyPayment = (paymentData) =>
  api.post('/payments/verify', paymentData);

// ===== Reviews API =====
export const submitReview = (reviewData) =>
  api.post('/reviews', reviewData);

// ===== Contact API =====
export const submitContact = (contactData) =>
  api.post('/contact', contactData);

export default api;
