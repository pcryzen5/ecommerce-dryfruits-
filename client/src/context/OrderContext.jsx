/**
 * OrderContext - Manages orders state for admin dashboard
 */
import { createContext, useContext, useState, useCallback } from 'react';
import {
  getOrders as apiGetOrders,
  getOrderStats as apiGetOrderStats,
  updateOrderStatus as apiUpdateOrderStatus,
} from '../services/api';

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetch all orders (Admin)
   */
  const fetchOrders = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiGetOrders(params);
      setOrders(res.data);
      return res.data;
    } catch (err) {
      setError('Failed to load orders.');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Fetch dashboard stats (Admin)
   */
  const fetchStats = useCallback(async () => {
    try {
      const res = await apiGetOrderStats();
      setStats(res.data);
      return res.data;
    } catch (err) {
      return null;
    }
  }, []);

  /**
   * Update order status (Admin)
   */
  const changeOrderStatus = useCallback(async (id, status) => {
    try {
      const res = await apiUpdateOrderStatus(id, status);
      setOrders(prev => prev.map(o => o.id === id ? res.data : o));
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Failed to update order status.',
      };
    }
  }, []);

  const value = {
    orders,
    stats,
    loading,
    error,
    fetchOrders,
    fetchStats,
    changeOrderStatus,
  };

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

export default OrderContext;
