import { useState, useCallback } from 'react';
import { 
  getOrders as getOrdersApi, 
  getOrderItems as getOrderItemsApi,
  createOrder as createOrderApi
} from '../services/api';

export function useOrders(initialParams = {}) {
  const [orders, setOrders] = useState([]);
  const [orderItems, setOrderItems] = useState([]);
  const [pagination, setPagination] = useState({
    pageNumber: 0,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0,
    first: true,
    last: true,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingItems, setIsLoadingItems] = useState(false);
  const [error, setError] = useState(null);

  const fetchOrders = useCallback(async (params = {}) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const queryParams = {
        page: params.page ?? initialParams.page ?? 0,
        size: params.size ?? initialParams.size ?? 10,
        query: params.query ?? '',
      };

      const data = await getOrdersApi(queryParams);
      
      setOrders(data.content || []);
      setPagination({
        pageNumber: data.pageNumber,
        pageSize: data.pageSize,
        totalElements: data.totalElements,
        totalPages: data.totalPages,
        first: data.first,
        last: data.last,
      });
      
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch orders';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [initialParams.page, initialParams.size]);

  const fetchOrderItems = useCallback(async (orderId) => {
    try {
      setIsLoadingItems(true);
      setError(null);
      const items = await getOrderItemsApi(orderId);
      setOrderItems(items);
      return items;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch order items';
      setError(message);
      throw err;
    } finally {
      setIsLoadingItems(false);
    }
  }, []);

  const createOrder = useCallback(async (orderData) => {
    try {
      setIsLoading(true);
      setError(null);
      const newOrder = await createOrderApi(orderData);
      return newOrder;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create order';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const clearOrderItems = useCallback(() => {
    setOrderItems([]);
  }, []);

  return {
    orders,
    orderItems,
    pagination,
    isLoading,
    isLoadingItems,
    error,
    fetchOrders,
    fetchOrderItems,
    createOrder,
    clearError,
    clearOrderItems,
  };
}
