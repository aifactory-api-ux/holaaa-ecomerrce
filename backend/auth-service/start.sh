#!/bin/bash
set -e

echo ">>> Starting Auth Service..."

export POSTGRES_HOST=${POSTGRES_HOST:-postgres}
export POSTGRES_PORT=${POSTGRES_PORT:-5432}
export POSTGRES_USER=${POSTGRES_USER:-ecommerce}
export POSTGRES_PASSWORD=${POSTGRES_PASSWORD:-secretpassword}
export POSTGRES_DB=${POSTGRES_DB:-ecommerce}
export JWT_SECRET=${JWT_SECRET:-supersecretjwt}
export PORT=${PORT:-23001}

echo ">>> Waiting for PostgreSQL to be ready..."
for i in {1..30}; do
  if pg_isready -h $POSTGRES_HOST -p $POSTGRES_PORT -U $POSTGRES_USER > /dev/null 2>&1; then
    echo ">>> PostgreSQL is ready!"
    break
  fi
  echo ">>> Waiting for PostgreSQL... ($i/30)"
  sleep 2
done

echo ">>> Initializing database..."
cd /app
npx tsx src/models.ts || true

echo ">>> Starting Auth Service on port $PORT..."
npx tsx src/index.ts