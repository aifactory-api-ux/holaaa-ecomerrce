import { useState, useCallback } from 'react';
import { Order } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:23004';
const TOKEN_KEY = 'token';

interface UseOrdersReturn {
  orders: Order[];
  loading: boolean;
  error: string | null;
  fetchOrders: () => Promise<void>;
}

export function useOrders(): UseOrdersReturn {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getToken = () => localStorage.getItem(TOKEN_KEY);

  const fetchOrders = useCallback(async () => {
    const token = getToken();
    if (!token) throw new Error('Not authenticated');

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch orders');
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  }, []);

  return { orders, loading, error, fetchOrders };
}