import { useState, useEffect } from 'react';
import { Order, CartItem } from '../types';
import { ordersAPI } from '../services/api';

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load orders from database
  const loadOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await ordersAPI.getAll();
      setOrders(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load orders');
      console.error('Error loading orders:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add new order
  const addOrder = async (orderData: {
    customerName: string;
    address: string;
    items: CartItem[];
    totalPrice: number;
  }) => {
    try {
      const order = {
        id: `ORD-${Date.now()}`,
        ...orderData,
        status: 'Menunggu Konfirmasi' as const,
      };
      
      await ordersAPI.create(order);
      await loadOrders(); // Reload orders
      return order;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create order');
      throw err;
    }
  };

  // Clear all orders
  const clearAllOrders = async () => {
    try {
      await ordersAPI.clearAll();
      await loadOrders(); // Reload orders
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to clear orders');
      throw err;
    }
  };

  // Load orders on mount
  useEffect(() => {
    loadOrders();
  }, []);

  return {
    orders,
    loading,
    error,
    addOrder,
    clearAllOrders,
    refreshOrders: loadOrders,
  };
};