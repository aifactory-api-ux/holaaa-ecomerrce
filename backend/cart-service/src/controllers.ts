import { Request, Response } from 'express';
import { CartService } from './services.js';

export class CartController {
  static async getCart(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }
      const cart = await CartService.getCart(userId);
      res.status(200).json(cart);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to get cart';
      res.status(400).json({ error: message });
    }
  }

  static async addItem(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }
      const { productId, quantity } = req.body;
      const cart = await CartService.addToCart(userId, productId, quantity);
      res.status(201).json(cart);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to add item';
      res.status(400).json({ error: message });
    }
  }

  static async removeItem(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }
      const { productId } = req.body;
      const cart = await CartService.removeFromCart(userId, productId);
      res.status(200).json(cart);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to remove item';
      res.status(400).json({ error: message });
    }
  }
}