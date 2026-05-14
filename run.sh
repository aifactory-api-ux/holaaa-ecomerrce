#!/bin/bash
set -e

echo "=== E-Commerce Platform Startup ==="

echo ">>> Starting all services with Docker Compose..."
docker-compose up --build -d

echo ">>> Waiting for services to be healthy..."
sleep 10

echo ">>> Checking service health..."
docker-compose ps

echo ""
echo "=== Services are starting up ==="
echo "  - Kong Gateway:     http://localhost:25000"
echo "  - Frontend:         http://localhost:24000"
echo "  - Auth Service:     http://localhost:23001"
echo "  - Product Service:  http://localhost:23002"
echo "  - Cart Service:     http://localhost:23003"
echo "  - Order Service:    http://localhost:23004"
echo ""
echo "=== To view logs: docker-compose logs -f [service-name] ==="
echo "=== To stop: docker-compose down ==="