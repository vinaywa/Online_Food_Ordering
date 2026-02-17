import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: async (credentials) => {
    const response = await api.post('/customers/login', credentials);
    return response.data;
  },

  signup: async (signupData) => {
    const response = await api.post('/customers/signup', signupData);
    return response.data;
  },
};

// Restaurant API
export const restaurantAPI = {
  getAllRestaurants: async () => {
    const response = await api.get('/restaurants');
    return response.data;
  },

  addRestaurant: async (restaurant) => {
    const response = await api.post('/restaurants', restaurant);
    return response.data;
  },

  updateRestaurant: async (id, restaurant) => {
    const response = await api.put(`/restaurants/${id}`, restaurant);
    return response.data;
  },

  deleteRestaurant: async (id) => {
    const response = await api.delete(`/restaurants/${id}`);
    return response.data;
  },
};

// Menu API
export const menuAPI = {
  getMenuByRestaurant: async (restaurantId) => {
    const response = await api.get(`/menu/restaurant/${restaurantId}`);
    return response.data;
  },

  getMenuItemById: async (menuItemId) => {
    const response = await api.get(`/menu/${menuItemId}`);
    return response.data;
  },
};

// Order API
export const orderAPI = {
  createOrder: async (customerId) => {
    const response = await api.post(`/orders?customerId=${customerId}`);
    return response.data;
  },

  addOrderItem: async (orderId, menuItemId, quantity) => {
    const response = await api.post(`/orders/${orderId}/items?menuItemId=${menuItemId}&quantity=${quantity}`);
    return response.data;
  },

  getOrdersByCustomer: async (customerId) => {
    const response = await api.get(`/orders/customer/${customerId}`);
    return response.data;
  },

  getOrderedItems: async (orderId) => {
    const response = await api.get(`/orders/${orderId}/items`);
    return response.data;
  },

  getOrderTotal: async (orderId) => {
    const response = await api.get(`/orders/${orderId}/total`);
    return response.data;
  },

  generateBill: async (orderId) => {
    const response = await api.post(`/orders/bill?orderId=${orderId}`);
    return response.data;
  },
};

export default api;








