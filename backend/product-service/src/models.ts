import { MongoClient, Collection } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecom';
const client = new MongoClient(uri);

let productsCollection: Collection | null = null;

async function getCollection(): Promise<Collection> {
  if (!productsCollection) {
    await client.connect();
    const db = client.db('ecom');
    productsCollection = db.collection('products');
  }
  return productsCollection;
}

export interface ProductDocument {
  _id?: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  stock: number;
  origin: string;
  roastLevel: 'light' | 'medium' | 'dark';
  createdAt: string;
}

export class ProductModel {
  static async findAll(): Promise<ProductDocument[]> {
    const collection = await getCollection();
    return collection.find({}).toArray() as ProductDocument[];
  }

  static async findById(id: string): Promise<ProductDocument | null> {
    const collection = await getCollection();
    return collection.findOne({ _id: id }) as Promise<ProductDocument | null>;
  }

  static async create(data: Omit<ProductDocument, '_id'>): Promise<ProductDocument> {
    const collection = await getCollection();
    const result = await collection.insertOne(data as any);
    return { _id: result.insertedId.toString(), ...data } as ProductDocument;
  }

  static async update(id: string, data: Partial<ProductDocument>): Promise<ProductDocument | null> {
    const collection = await getCollection();
    await collection.updateOne({ _id: id }, { $set: data });
    return this.findById(id);
  }

  static async delete(id: string): Promise<boolean> {
    const collection = await getCollection();
    const result = await collection.deleteOne({ _id: id });
    return result.deletedCount > 0;
  }

  static async seedData(): Promise<void> {
    const collection = await getCollection();
    const count = await collection.countDocuments();
    if (count === 0) {
      const sampleProducts = [
        {
          name: 'Colombia Supreme',
          description: 'Premium Colombian coffee beans with rich, balanced flavor',
          price: 24.99,
          imageUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e',
          stock: 100,
          origin: 'Colombia',
          roastLevel: 'medium',
          createdAt: new Date().toISOString(),
        },
        {
          name: 'Ethiopian Yirgacheffe',
          description: 'Bright, fruity Ethiopian coffee with floral notes',
          price: 29.99,
          imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd',
          stock: 75,
          origin: 'Ethiopia',
          roastLevel: 'light',
          createdAt: new Date().toISOString(),
        },
        {
          name: 'Brazilian Dark Roast',
          description: 'Bold, full-bodied Brazilian coffee with chocolate undertones',
          price: 19.99,
          imageUrl: 'https://images.unsplash.com/photo-1495774856032-8b90bbb32b32',
          stock: 120,
          origin: 'Brazil',
          roastLevel: 'dark',
          createdAt: new Date().toISOString(),
        },
      ];
      await collection.insertMany(sampleProducts as any[]);
    }
  }
}

export { client };