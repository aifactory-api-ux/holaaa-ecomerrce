import { Pool } from 'pg';
import bcrypt from 'bcrypt';

const pool = new Pool({
  host: process.env.POSTGRES_HOST || 'localhost',
  port: parseInt(process.env.POSTGRES_PORT || '5432'),
  user: process.env.POSTGRES_USER || 'ecommerce',
  password: process.env.POSTGRES_PASSWORD || 'secretpassword',
  database: process.env.POSTGRES_DB || 'ecommerce',
});

export class UserModel {
  static async create(name: string, email: string, password: string, role: 'customer' | 'admin' = 'customer'): Promise<any> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO users (name, email, password, role, created_at) VALUES ($1, $2, $3, $4, NOW()) RETURNING id, name, email, role, created_at',
      [name, email, hashedPassword, role]
    );
    return result.rows[0];
  }

  static async findByEmail(email: string): Promise<any> {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0];
  }

  static async findById(id: string): Promise<any> {
    const result = await pool.query('SELECT id, name, email, role, created_at FROM users WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async initDatabase(): Promise<void> {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'customer',
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@holaaa.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'adminpassword';
    const existingAdmin = await pool.query('SELECT id FROM users WHERE email = $1', [adminEmail]);
    if (existingAdmin.rows.length === 0) {
      await UserModel.create('Admin', adminEmail, adminPassword, 'admin');
    }
  }
}

export class AuthModel {
  static async validateCredentials(email: string, password: string): Promise<any> {
    const user = await UserModel.findByEmail(email);
    if (!user) return null;
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return null;
    return user;
  }

  static createToken(user: any): string {
    const jwt = require('jsonwebtoken');
    const secret = process.env.JWT_SECRET || 'supersecretjwt';
    return jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      secret,
      { expiresIn: '24h' }
    );
  }
}

export { pool };