export const API_ENDPOINTS = {
  // Products
  products: {
    list: '/api/v1/products',
    single: (id) => `/api/v1/products/${id}`,
    create: '/api/v1/products',
    update: (id) => `/api/v1/products/${id}`,
    delete: (id) => `/api/v1/products/${id}`,
  },

  // Categories
  categories: {
    list: '/api/v1/categories',
    create: '/api/v1/categories',
    update: (id) => `/api/v1/categories/${id}`,
    delete: (id) => `/api/v1/categories/${id}`,
  },

  // Auth
  auth: {
    login: '/api/v1/auth/login',
    register: '/api/v1/auth/register',
    logout: '/api/v1/auth/logout',
    me: '/api/v1/auth/me',
    google: '/oauth2/authorization/google',
    refresh: '/api/v1/auth/refresh',
  },

  // Orders
  orders: {
    list: '/api/v1/orders/me',
    create: '/api/v1/orders',
    items: (orderId) => `/api/v1/orders/items/${orderId}`,
  },

  // Payments
  payments: {
    initiate: '/api/v1/payments/initiate',
    status: (paymentId) => `/api/v1/payments/status/${paymentId}`,
    callback: '/api/v1/payments/callback/razorpay',
  },
};
