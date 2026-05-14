import { Request, Response } from 'express';
import { ProductService } from './services.js';

export class ProductController {
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const products = await ProductService.getAllProducts();
      res.status(200).json(products);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to get products';
      res.status(400).json({ error: message });
    }
  }

  static async getById(req: Request, res: Response): Promise<void> {
    try {
      const product = await ProductService.getProductById(req.params.id);
      res.status(200).json(product);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Product not found';
      res.status(404).json({ error: message });
    }
  }

  static async create(req: Request, res: Response): Promise<void> {
    try {
      const product = await ProductService.createProduct(req.body);
      res.status(201).json(product);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create product';
      res.status(400).json({ error: message });
    }
  }

  static async update(req: Request, res: Response): Promise<void> {
    try {
      const product = await ProductService.updateProduct(req.params.id, req.body);
      res.status(200).json(product);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update product';
      res.status(400).json({ error: message });
    }
  }

  static async delete(req: Request, res: Response): Promise<void> {
    try {
      await ProductService.deleteProduct(req.params.id);
      res.status(204).send();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete product';
      res.status(400).json({ error: message });
    }
  }
}