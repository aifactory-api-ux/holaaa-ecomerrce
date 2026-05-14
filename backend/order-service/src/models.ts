import { Pool } from 'pg';

const pool = new Pool({
  host: process.env.POSTGRES_HOST || 'localhost',
  port: parseInt(process.env.POSTGRES_PORT || '5432'),
  user: process.env.POSTGRES_USER || 'ecommerce',
  password: process.env.POSTGRES_PASSWORD || 'secretpassword',
  database: process.env.POSTGRES_DB || 'ecommerce',
});

export interface OrderItem {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
}

export class OrderModel {
  static async findByUserId(userId: string): Promise<Order[]> {
    const result = await pool.query(
      'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows.map((row: any) => ({
      id: row.id.toString(),
      userId: row.user_id.toString(),
      items: row.items,
      total: parseFloat(row.total),
      status: row.status,
      createdAt: row.created_at,
    }));
  }

  static async findById(id: string): Promise<Order | null> {
    const result = await pool.query('SELECT * FROM orders WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    const row = result.rows[0];
    return {
      id: row.id.toString(),
      userId: row.user_id.toString(),
      items: row.items,
      total: parseFloat(row.total),
      status: row.status,
      createdAt: row.created_at,
    };
  }

  static async create(userId: string, items: OrderItem[], total: number): Promise<Order> {
    const result = await pool.query(
      'INSERT INTO orders (user_id, items, total, status, created_at) VALUES ($1, $2, $3, $4, NOW()) RETURNING *',
      [userId, JSON.stringify(items), total, 'pending']
    );
    const row = result.rows[0];
    return {
      id: row.id.toString(),
      userId: row.user_id.toString(),
      items: row.items,
      total: parseFloat(row.total),
      status: row.status,
      createdAt: row.created_at,
    };
  }

  static async updateStatus(id: string, status: string): Promise<Order | null> {
    const result = await pool.query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    if (result.rows.length === 0) return null;
    const row = result.rows[0];
    return {
      id: row.id.toString(),
      userId: row.user_id.toString(),
      items: row.items,
      total: parseFloat(row.total),
      status: row.status,
      createdAt: row.created_at,
    };
  }

  static async initDatabase(): Promise<void> {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL,
        items JSONB NOT NULL,
        total DECIMAL(10, 2) NOT NULL,
        status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);
  }
}

export { pool };