import { Request, Response } from 'express';
import { OrderService } from './services.js';

export class OrderController {
  static async getOrders(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }
      const orders = await OrderService.getOrders(userId);
      res.status(200).json(orders);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to get orders';
      res.status(400).json({ error: message });
    }
  }

  static async getOrderById(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }
      const order = await OrderService.getOrderById(userId, req.params.id);
      res.status(200).json(order);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Order not found';
      res.status(404).json({ error: message });
    }
  }

  static async checkout(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }
      const { cart, paymentMethod } = req.body;
      const result = await OrderService.processCheckout(userId, cart, paymentMethod);
      res.status(201).json(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Checkout failed';
      res.status(400).json({ error: message });
    }
  }
}