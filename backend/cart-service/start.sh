#!/bin/bash
set -e

echo ">>> Starting Cart Service..."

export REDIS_HOST=${REDIS_HOST:-redis}
export REDIS_PORT=${REDIS_PORT:-6379}
export JWT_SECRET=${JWT_SECRET:-supersecretjwt}
export PORT=${PORT:-23003}

echo ">>> Waiting for Redis to be ready..."
for i in {1..30}; do
  if redis-cli -h $REDIS_HOST -p $REDIS_PORT ping > /dev/null 2>&1; then
    echo ">>> Redis is ready!"
    break
  fi
  echo ">>> Waiting for Redis... ($i/30)"
  sleep 2
done

echo ">>> Starting Cart Service on port $PORT..."
cd /app
npx tsx src/index.ts