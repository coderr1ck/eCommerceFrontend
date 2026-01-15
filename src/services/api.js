import axios from 'axios';
import { API_ENDPOINTS } from '../config/api.config';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Track refresh state to prevent multiple refresh calls
let isRefreshing = false;
let refreshAttempts = 0;
const MAX_REFRESH_ATTEMPTS = 3;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve();
    }
  });
  failedQueue = [];
};

// Response interceptor - handle 401 with refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Skip refresh logic for auth endpoints to prevent loops
    
const skipRefreshEndpoints = ['/auth/refresh', '/auth/login', '/auth/register','/oauth2/auhorization/google'];
const shouldSkipRefresh = skipRefreshEndpoints.some(endpoint => 
  originalRequest.url?.includes(endpoint)
);

if (error.response?.status === 401 && !originalRequest._retry && !shouldSkipRefresh) {
      if (isRefreshing) {
        // Queue requests while refreshing
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => api(originalRequest));
      }

      if (refreshAttempts >= MAX_REFRESH_ATTEMPTS) {
        console.log('Session expired - max refresh attempts reached');
        refreshAttempts = 0;
        return Promise.reject(error);
      }

      originalRequest._retry = true;
      isRefreshing = true;
      refreshAttempts++;

      try {
        await api.post(API_ENDPOINTS.auth.refresh);
        isRefreshing = false;
        processQueue(null);
        return api(originalRequest);
      } catch (refreshError) {
        isRefreshing = false;
        processQueue(refreshError);
        
        if (refreshAttempts >= MAX_REFRESH_ATTEMPTS) {
          console.log('Session expired');
          refreshAttempts = 0;
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// ===========================================
// PRODUCTS
// ===========================================

export const getProducts = async (params = {}) => {
  const response = await api.get(API_ENDPOINTS.products.list, { params });
  return response.data;
};

export const getProductById = async (id) => {
  const response = await api.get(API_ENDPOINTS.products.single(id));
  return response.data;
};

export const createProduct = async (productData) => {
  const response = await api.post(API_ENDPOINTS.products.create, productData);
  return response.data;
};

export const updateProduct = async (id, productData) => {
  const response = await api.put(API_ENDPOINTS.products.update(id), productData);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(API_ENDPOINTS.products.delete(id));
  return response.data;
};

// ===========================================
// CATEGORIES
// ===========================================

export const getCategories = async (params = {}) => {
  const response = await api.get(API_ENDPOINTS.categories.list, { params });
  return response.data;
};

export const createCategory = async (categoryData) => {
  const response = await api.post(API_ENDPOINTS.categories.create, categoryData);
  return response.data;
};

export const updateCategory = async (id, categoryData) => {
  const response = await api.put(API_ENDPOINTS.categories.update(id), categoryData);
  return response.data;
};

export const deleteCategory = async (id) => {
  const response = await api.delete(API_ENDPOINTS.categories.delete(id));
  return response.data;
};

// ===========================================
// ORDERS
// ===========================================

export const getOrders = async (params = {}) => {
  const response = await api.get(API_ENDPOINTS.orders.list, { params });
  return response.data;
};

export const createOrder = async (orderData) => {
  const response = await api.post(API_ENDPOINTS.orders.create, orderData);
  return response.data;
};

export const getOrderItems = async (orderId) => {
  const response = await api.get(API_ENDPOINTS.orders.items(orderId));
  return response.data;
};

// ===========================================
// PAYMENTS
// ===========================================

export const initiatePayment = async (paymentData) => {
  const response = await api.post(API_ENDPOINTS.payments.initiate, paymentData);
  return response.data;
};

export const razorpayCallback = async (callbackData) => {
  const response = await api.post(API_ENDPOINTS.payments.callback, callbackData);
  return response.data;
};

export const getPaymentStatus = async (paymentId) => {
  const response = await api.get(API_ENDPOINTS.payments.status(paymentId));
  return response.data;
};

// ===========================================
// AUTH
// ===========================================

export const login = async (credentials) => {
  const response = await api.post(API_ENDPOINTS.auth.login, credentials);
  return response.data;
};

export const register = async (userData) => {
  const response = await api.post(API_ENDPOINTS.auth.register, userData);
  return response.data;
};

export const logout = async () => {
  const response = await api.post(API_ENDPOINTS.auth.logout);
  return response.data;
};

export const getMe = async () => {
  const response = await api.get(API_ENDPOINTS.auth.me);
  return response.data;
};

export const refreshToken = async () => {
  const response = await api.post(API_ENDPOINTS.auth.refresh);
  return response.data;
};

export const getGoogleAuthUrl = () => {
  return `${import.meta.env.VITE_API_BASE_URL}${API_ENDPOINTS.auth.google}`;
};


export default api;
