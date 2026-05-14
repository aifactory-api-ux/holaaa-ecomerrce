import { OrderModel, OrderItem } from './models.js';

export class OrderService {
  static async getOrders(userId: string): Promise<OrderModel['findByUserId'] extends () => Promise<infer R> ? R : never> {
    return OrderModel.findByUserId(userId) as any;
  }

  static async getOrderById(userId: string, orderId: string): Promise<any> {
    const order = await OrderModel.findById(orderId);
    if (!order) {
      throw new Error('Order not found');
    }
    if (order.userId !== userId) {
      throw new Error('Unauthorized');
    }
    return order;
  }

  static async createOrder(userId: string, items: OrderItem[], total: number): Promise<any> {
    return OrderModel.create(userId, items, total);
  }

  static async processCheckout(userId: string, cart: OrderItem[], paymentMethod: 'card' | 'paypal'): Promise<{ orderId: string; status: 'pending' | 'paid' }> {
    if (!cart || cart.length === 0) {
      throw new Error('Cart is empty');
    }

    const total = cart.reduce((sum, item) => sum + (item.quantity * 10), 0);

    const order = await OrderModel.create(userId, cart, total);

    if (paymentMethod === 'card' || paymentMethod === 'paypal') {
      await OrderModel.updateStatus(order.id, 'paid');
    }

    return {
      orderId: order.id,
      status: 'paid' as const,
    };
  }
}