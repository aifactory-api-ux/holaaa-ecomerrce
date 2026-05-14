import { createClient, RedisClientType } from 'redis';

const redisClient: RedisClientType = createClient({
  socket: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379'),
  },
}) as RedisClientType;

redisClient.connect().catch(console.error);

export interface CartItem {
  productId: string;
  quantity: number;
}

export class CartModel {
  static async getCart(userId: string): Promise<CartItem[]> {
    const key = `cart:${userId}`;
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : [];
  }

  static async addItem(userId: string, productId: string, quantity: number): Promise<CartItem[]> {
    const key = `cart:${userId}`;
    const cart = await this.getCart(userId);
    const existingIndex = cart.findIndex((item) => item.productId === productId);

    if (existingIndex >= 0) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({ productId, quantity });
    }

    await redisClient.set(key, JSON.stringify(cart));
    return cart;
  }

  static async removeItem(userId: string, productId: string): Promise<CartItem[]> {
    const key = `cart:${userId}`;
    const cart = await this.getCart(userId);
    const filteredCart = cart.filter((item) => item.productId !== productId);
    await redisClient.set(key, JSON.stringify(filteredCart));
    return filteredCart;
  }

  static async clearCart(userId: string): Promise<void> {
    const key = `cart:${userId}`;
    await redisClient.del(key);
  }
}

export { redisClient };