import { ProductModel, ProductDocument } from './models.js';

export class ProductService {
  static async getAllProducts(): Promise<ProductDocument[]> {
    return ProductModel.findAll();
  }

  static async getProductById(id: string): Promise<ProductDocument> {
    const product = await ProductModel.findById(id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  static async createProduct(data: Omit<ProductDocument, '_id'>): Promise<ProductDocument> {
    if (!data.name || !data.price) {
      throw new Error('Name and price are required');
    }
    return ProductModel.create(data);
  }

  static async updateProduct(id: string, data: Partial<ProductDocument>): Promise<ProductDocument> {
    const product = await ProductModel.update(id, data);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  static async deleteProduct(id: string): Promise<void> {
    const deleted = await ProductModel.delete(id);
    if (!deleted) {
      throw new Error('Product not found');
    }
  }
}