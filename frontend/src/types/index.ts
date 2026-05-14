export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  stock: number;
  origin: string;
  roastLevel: 'light' | 'medium' | 'dark';
  createdAt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface AddToCartRequest {
  productId: string;
  quantity: number;
}

export interface CheckoutRequest {
  cart: CartItem[];
  paymentMethod: 'card' | 'paypal';
}

export interface CheckoutResponse {
  orderId: string;
  status: 'pending' | 'paid';
}

export type { User, Product, CartItem, Order, AuthRequest, AuthResponse, AddToCartRequest, CheckoutRequest, CheckoutResponse };