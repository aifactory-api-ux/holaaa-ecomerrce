#!/bin/bash
set -e

echo ">>> Starting Frontend..."

export VITE_API_URL=${VITE_API_URL:-http://localhost:23001}
export NEXT_PUBLIC_API_GATEWAY_URL=${NEXT_PUBLIC_API_GATEWAY_URL:-http://localhost:25000}

echo ">>> Starting Frontend on port 24000..."
npm start