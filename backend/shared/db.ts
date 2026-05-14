import { Pool } from 'pg';
import { MongoClient } from 'mongodb';
import { createClient, RedisClientType } from 'redis';

let postgresPool: Pool | null = null;
let mongoClient: MongoClient | null = null;
let redisClient: RedisClientType | null = null;

export function getPostgresConnection(): Pool {
  if (!postgresPool) {
    const host = process.env.POSTGRES_HOST || 'localhost';
    const port = parseInt(process.env.POSTGRES_PORT || '5432');
    const user = process.env.POSTGRES_USER || 'ecommerce';
    const password = process.env.POSTGRES_PASSWORD || 'secretpassword';
    const database = process.env.POSTGRES_DB || 'ecommerce';

    postgresPool = new Pool({
      host,
      port,
      user,
      password,
      database,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
  }
  return postgresPool;
}

export function getMongoConnection(): MongoClient {
  if (!mongoClient) {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecom';
    mongoClient = new MongoClient(uri);
  }
  return mongoClient;
}

export function getRedisClient(): RedisClientType {
  if (!redisClient) {
    const host = process.env.REDIS_HOST || 'localhost';
    const port = parseInt(process.env.REDIS_PORT || '6379');

    redisClient = createClient({
      socket: {
        host,
        port,
      },
    }) as RedisClientType;
  }
  return redisClient;
}

export { getPostgresConnection, getMongoConnection, getRedisClient };