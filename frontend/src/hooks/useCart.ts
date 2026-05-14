import { useState, useCallback } from 'react';
import { CartItem, CheckoutResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:23003';
const TOKEN_KEY = 'token';

interface UseCartReturn {
  cart: CartItem[];
  loading: boolean;
  error: string | null;
  addToCart: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  checkout: (paymentMethod: 'card' | 'paypal') => Promise<CheckoutResponse>;
}

export function useCart(): UseCartReturn {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getToken = () => localStorage.getItem(TOKEN_KEY);

  const addToCart = useCallback(async (productId: string, quantity: number) => {
    const token = getToken();
    if (!token) throw new Error('Not authenticated');

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/cart/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId, quantity }),
      });
      if (!res.ok) throw new Error('Failed to add item');
      const data = await res.json();
      setCart(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add item');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const removeFromCart = useCallback(async (productId: string) => {
    const token = getToken();
    if (!token) throw new Error('Not authenticated');

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/cart/remove`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });
      if (!res.ok) throw new Error('Failed to remove item');
      const data = await res.json();
      setCart(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove item');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const checkout = useCallback(async (paymentMethod: 'card' | 'paypal'): Promise<CheckoutResponse> => {
    const token = getToken();
    if (!token) throw new Error('Not authenticated');

    setLoading(true);
    setError(null);
    try {
      const res = await fetch('http://localhost:23004/api/orders/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ cart, paymentMethod }),
      });
      if (!res.ok) throw new Error('Checkout failed');
      const data: CheckoutResponse = await res.json();
      setCart([]);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [cart]);

  return { cart, loading, error, addToCart, removeFromCart, checkout };
}