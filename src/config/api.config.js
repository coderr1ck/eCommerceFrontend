export const API_ENDPOINTS = {
  // Products
  products: {
    list: '/api/v1/products',
    single: (id) => `/api/v1/products/${id}`,
    create: '/api/v1/products',
    update: (id) => `/api/v1/products/${id}`,
    delete: (id) => `/api/v1/products/${id}`,
    images: {
      upload: (id) => `/api/v1/products/images/upload/${id}`,
      update: (id, imageId) => `/api/v1/products/images/update/${id}/${imageId}`,
      setPrimary: (id, imageId) => `/api/v1/products/images/set-primary/${id}/${imageId}`,
      delete: (id, imageId) => `/api/v1/products/images/${id}/${imageId}`,
    },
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
    callback: '/api/v1/payments/callback/razorpay',
  },

  // Cart
  cart: {
    get: '/api/v1/cart',
    add: '/api/v1/cart/items',
    update: (itemId) => `/api/v1/cart/items/${itemId}`,
    remove: (itemId) => `/api/v1/cart/items/${itemId}`,
  },
  address: {
    getAll: '/api/v1/address/me',
    create: '/api/v1/address',
    getById: (id) => `/api/v1/address/${id}`,
    update: (id) => `/api/v1/address/${id}`,
    delete: (id) => `/api/v1/address/${id}`,
  },
};
