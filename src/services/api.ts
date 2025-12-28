import axios from 'axios';
import { Product, Order, CartItem } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Products API
export const productsAPI = {
  // Get all products
  getAll: async (): Promise<Product[]> => {
    const response = await api.get('/products');
    return response.data.map((product: any) => ({
      ...product,
      isAvailable: product.is_available,
      isPromo: product.is_promo,
    }));
  },

  // Get single product
  getById: async (id: string): Promise<Product> => {
    const response = await api.get(`/products/${id}`);
    const product = response.data;
    return {
      ...product,
      isAvailable: product.is_available,
      isPromo: product.is_promo,
    };
  },

  // Create new product
  create: async (product: Omit<Product, 'id'>): Promise<void> => {
    const productData = {
      ...product,
      id: Date.now().toString(),
      isAvailable: product.isAvailable,
      isPromo: product.isPromo,
    };
    await api.post('/products', productData);
  },

  // Update product
  update: async (id: string, product: Partial<Product>): Promise<void> => {
    const productData = {
      ...product,
      isAvailable: product.isAvailable,
      isPromo: product.isPromo,
    };
    await api.put(`/products/${id}`, productData);
  },

  // Delete product
  delete: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
};

// Orders API
export const ordersAPI = {
  // Get all orders
  getAll: async (): Promise<Order[]> => {
    const response = await api.get('/orders');
    return response.data.map((order: any) => ({
      ...order,
      customerName: order.customer_name,
      totalPrice: parseFloat(order.total_price),
      date: order.date,
    }));
  },

  // Create new order
  create: async (order: {
    id: string;
    customerName: string;
    address: string;
    items: CartItem[];
    totalPrice: number;
    status?: string;
  }): Promise<void> => {
    await api.post('/orders', order);
  },

  // Clear all orders
  clearAll: async (): Promise<void> => {
    await api.delete('/orders');
  },
};

// Upload API
export const uploadAPI = {
  // Upload image file
  uploadImage: async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data.imageUrl;
  },
};

// Admin API
export const adminAPI = {
  // Login admin
  login: async (password: string): Promise<{ success: boolean; token?: string }> => {
    const response = await api.post('/admin/login', { password });
    return response.data;
  },

  // Logout admin
  logout: async (token: string): Promise<void> => {
    await api.post('/admin/logout', { token });
  },
};

// Health check
export const healthAPI = {
  check: async (): Promise<{ status: string; timestamp: string }> => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;