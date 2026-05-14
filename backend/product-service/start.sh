#!/bin/bash
set -e

echo ">>> Starting Product Service..."

export MONGODB_URI=${MONGODB_URI:-mongodb://mongodb:27017/ecom}
export PORT=${PORT:-23002}

echo ">>> Waiting for MongoDB to be ready..."
for i in {1..30}; do
  if mongosh --eval "db.adminCommand('ping')" $MONGODB_URI > /dev/null 2>&1; then
    echo ">>> MongoDB is ready!"
    break
  fi
  echo ">>> Waiting for MongoDB... ($i/30)"
  sleep 2
done

echo ">>> Seeding initial data..."
cd /app
npx tsx src/models.ts || true

echo ">>> Starting Product Service on port $PORT..."
npx tsx src/index.ts