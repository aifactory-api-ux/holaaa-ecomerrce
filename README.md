# E-Commerce Platform

A microservices-based e-commerce platform for coffee products with React frontend and Node.js backend services.

## Architecture

- **Auth Service** (Port 23001) - User authentication, registration, JWT
- **Product Service** (Port 23002) - Product catalog (MongoDB)
- **Cart Service** (Port 23003) - Shopping cart (Redis)
- **Order Service** (Port 23004) - Order management (PostgreSQL)
- **Frontend** (Port 24000) - Next.js React application
- **Kong Gateway** (Port 25000) - API Gateway

## Tech Stack

### Backend
- Node.js v20.x
- Express.js v4.18.x
- PostgreSQL v15.x
- MongoDB v7.x
- Redis v7.x
- RabbitMQ v3.x

### Frontend
- React v18.x
- Next.js v14.x
- TypeScript v5.x

### Infrastructure
- Docker v24.x
- docker-compose v2.x
- Kong API Gateway v3.x

## Quick Start

### Prerequisites
- Docker v24.x
- docker-compose v2.x

### Start the Platform

```bash
./run.sh
```

This will build and start all services. The platform will be available at:
- Frontend: http://localhost:24000
- API Gateway: http://localhost:25000

## Services

### Auth Service
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Product Service
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Cart Service
- `GET /api/cart` - Get cart items
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/remove` - Remove item from cart

### Order Service
- `GET /api/orders` - List user orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders/checkout` - Create order from cart

## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

## Development

### Running Tests

```bash
# Run tests for each service
./backend/shared/run_tests.sh
./backend/auth-service/run_tests.sh
./backend/product-service/run_tests.sh
./backend/cart-service/run_tests.sh
./backend/order-service/run_tests.sh
```

### Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f [service-name]

# Rebuild services
docker-compose up --build -d
```

## License

MIT