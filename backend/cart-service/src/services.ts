import { CartModel, CartItem } from './models.js';

export class CartService {
  static async getCart(userId: string): Promise<CartItem[]> {
    return CartModel.getCart(userId);
  }

  static async addToCart(userId: string, productId: string, quantity: number): Promise<CartItem[]> {
    if (quantity <= 0) {
      throw new Error('Quantity must be positive');
    }
    return CartModel.addItem(userId, productId, quantity);
  }

  static async removeFromCart(userId: string, productId: string): Promise<CartItem[]> {
    return CartModel.removeItem(userId, productId);
  }
}