# SPEC.md

## 1. TECHNOLOGY STACK

- **Backend**
  - Node.js v20.x
  - Express.js v4.18.x
  - PostgreSQL v15.x (primary relational database)
  - MongoDB v7.x (catalog and product search)
  - Redis v7.x (session, cache, rate limiting)
  - RabbitMQ v3.x (event/message bus)
- **Frontend**
  - React v18.x
  - Next.js v14.x
  - TypeScript v5.x
- **Infrastructure**
  - Docker v24.x
  - docker-compose v2.x
  - Kubernetes (EKS, AWS)
  - Kong API Gateway v3.x
  - GitHub Actions (CI/CD)
  - Terraform v1.5.x

---

## 2. DATA CONTRACTS

### TypeScript Interfaces (frontend/src/types/)

```typescript
// User
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
  createdAt: string;
}

// Product
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  stock: number;
  origin: string;
  roastLevel: 'light' | 'medium' | 'dark';
  createdAt: string;
}

// CartItem
export interface CartItem {
  productId: string;
  quantity: number;
}

// Order
export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
}

// AuthRequest
export interface AuthRequest {
  email: string;
  password: string;
}

// AuthResponse
export interface AuthResponse {
  token: string;
  user: User;
}

// AddToCartRequest
export interface AddToCartRequest {
  productId: string;
  quantity: number;
}

// CheckoutRequest
export interface CheckoutRequest {
  cart: CartItem[];
  paymentMethod: 'card' | 'paypal';
}

// CheckoutResponse
export interface CheckoutResponse {
  orderId: string;
  status: 'pending' | 'paid';
}
```

---

## 3. API ENDPOINTS

### Auth Service

- **POST /api/auth/login**
  - Request: `AuthRequest`
  - Response: `AuthResponse`

- **POST /api/auth/register**
  - Request: `AuthRequest & { name: string }`
  - Response: `AuthResponse`

- **GET /api/auth/me**
  - Auth: Bearer token
  - Response: `User`

### Product Service

- **GET /api/products**
  - Response: `Product[]`

- **GET /api/products/:id**
  - Response: `Product`

- **POST /api/products** (admin only)
  - Request: `Product` (without `id`, `createdAt`)
  - Response: `Product`

- **PUT /api/products/:id** (admin only)
  - Request: Partial<Product>
  - Response: `Product`

- **DELETE /api/products/:id** (admin only)
  - Response: `{ success: boolean }`

### Cart Service

- **GET /api/cart**
  - Auth: Bearer token
  - Response: `CartItem[]`

- **POST /api/cart/add**
  - Auth: Bearer token
  - Request: `AddToCartRequest`
  - Response: `CartItem[]`

- **POST /api/cart/remove**
  - Auth: Bearer token
  - Request: `{ productId: string }`
  - Response: `CartItem[]`

### Order Service

- **GET /api/orders**
  - Auth: Bearer token
  - Response: `Order[]`

- **GET /api/orders/:id**
  - Auth: Bearer token
  - Response: `Order`

- **POST /api/orders/checkout**
  - Auth: Bearer token
  - Request: `CheckoutRequest`
  - Response: `CheckoutResponse`

---

## 4. FILE STRUCTURE

### PORT TABLE

| Service             | Listening Port | Path                        |
|---------------------|---------------|-----------------------------|
| auth-service        | 23001         | backend/auth-service/       |
| product-service     | 23002         | backend/product-service/    |
| cart-service        | 23003         | backend/cart-service/       |
| order-service       | 23004         | backend/order-service/      |
| frontend            | 24000         | frontend/                   |
| kong-gateway        | 25000         | kong/                       |
| postgres            | 25432         | (docker-compose service)    |
| mongodb             | 27017         | (docker-compose service)    |
| redis               | 26379         | (docker-compose service)    |
| rabbitmq            | 25672         | (docker-compose service)    |

### SHARED MODULES

| Shared path         | Imported by services                                 |
|---------------------|-----------------------------------------------------|
| backend/shared/     | auth-service, product-service, cart-service, order-service |

### FILE TREE

```
.
├── docker-compose.yml                # Multi-service orchestration
├── .env.example                     # Environment variables template
├── .gitignore                       # Git ignore rules
├── README.md                        # Project documentation
├── run.sh                           # Root startup script
├── terraform/                       # Terraform IaC for AWS/EKS
│   ├── main.tf                      # Main Terraform config
│   ├── variables.tf                 # Terraform variables
│   └── outputs.tf                   # Terraform outputs
├── kong/
│   ├── kong.yml                     # Kong declarative config
│   └── Dockerfile                   # Kong API Gateway Dockerfile
├── backend/
│   ├── shared/                      # Shared code (types, utils, middlewares)
│   │   ├── db.ts                    # DB connection utilities
│   │   ├── auth.ts                  # Auth middlewares
│   │   └── types.ts                 # Shared TypeScript types
│   ├── auth-service/
│   │   ├── Dockerfile               # Auth service Dockerfile
│   │   ├── src/
│   │   │   ├── index.ts             # Express entry point
│   │   │   ├── routes.ts            # Route definitions
│   │   │   ├── controllers.ts       # Controller logic
│   │   │   ├── models.ts            # Data models
│   │   │   └── services.ts          # Business logic
│   │   └── start.sh                 # Service startup script
│   ├── product-service/
│   │   ├── Dockerfile
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── routes.ts
│   │   │   ├── controllers.ts
│   │   │   ├── models.ts
│   │   │   └── services.ts
│   │   └── start.sh
│   ├── cart-service/
│   │   ├── Dockerfile
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── routes.ts
│   │   │   ├── controllers.ts
│   │   │   ├── models.ts
│   │   │   └── services.ts
│   │   └── start.sh
│   ├── order-service/
│   │   ├── Dockerfile
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── routes.ts
│   │   │   ├── controllers.ts
│   │   │   ├── models.ts
│   │   │   └── services.ts
│   │   └── start.sh
├── frontend/
│   ├── Dockerfile                   # Frontend Dockerfile
│   ├── next.config.js               # Next.js config
│   ├── package.json                 # Frontend dependencies
│   ├── tsconfig.json                # TypeScript config
│   ├── public/
│   │   └── index.html               # HTML entry point
│   ├── src/
│   │   ├── pages/
│   │   │   ├── _app.tsx             # Next.js custom App
│   │   │   ├── index.tsx            # Home page
│   │   │   ├── login.tsx            # Login page
│   │   │   ├── register.tsx         # Register page
│   │   │   ├── products.tsx         # Product listing
│   │   │   ├── product/[id].tsx     # Product detail
│   │   │   ├── cart.tsx             # Cart page
│   │   │   └── orders.tsx           # Orders page
│   │   ├── components/
│   │   │   ├── ProductList.tsx      # Product list component
│   │   │   ├── ProductCard.tsx      # Product card component
│   │   │   ├── Cart.tsx             # Cart component
│   │   │   ├── OrderList.tsx        # Order list component
│   │   │   ├── AuthForm.tsx         # Login/Register form
│   │   │   └── Layout.tsx           # Main layout
│   │   ├── hooks/
│   │   │   ├── useAuth.ts           # Auth state hook
│   │   │   ├── useCart.ts           # Cart state hook
│   │   │   ├── useProducts.ts       # Product state hook
│   │   │   └── useOrders.ts         # Orders state hook
│   │   ├── styles/
│   │   │   ├── tokens.ts            # Design tokens
│   │   │   └── globals.css          # Global styles
│   │   └── types/
│   │       └── index.ts             # Shared types
```

---

## 5. ENVIRONMENT VARIABLES

| Name                        | Type     | Description                                         | Example Value                |
|-----------------------------|----------|-----------------------------------------------------|-----------------------------|
| NODE_ENV                    | string   | Node environment                                    | production                  |
| PORT                        | number   | Service listening port                              | 23001                       |
| POSTGRES_HOST               | string   | PostgreSQL host                                     | postgres                    |
| POSTGRES_PORT               | number   | PostgreSQL port (container-internal: 5432)          | 5432                        |
| POSTGRES_USER               | string   | PostgreSQL username                                 | ecommerce                   |
| POSTGRES_PASSWORD           | string   | PostgreSQL password                                 | secretpassword              |
| POSTGRES_DB                 | string   | PostgreSQL database name                            | ecommerce                   |
| MONGODB_URI                 | string   | MongoDB connection string                           | mongodb://mongo:27017/ecom  |
| REDIS_HOST                  | string   | Redis host                                          | redis                       |
| REDIS_PORT                  | number   | Redis port (container-internal: 6379)               | 6379                        |
| JWT_SECRET                  | string   | JWT signing secret                                  | supersecretjwt              |
| RABBITMQ_URL                | string   | RabbitMQ connection string                          | amqp://rabbitmq:5672        |
| FRONTEND_URL                | string   | Public frontend URL                                 | http://localhost:24000      |
| API_GATEWAY_URL             | string   | Kong API Gateway URL                                | http://localhost:25000      |
| SESSION_SECRET              | string   | Session encryption secret                           | sessionsecret               |
| ADMIN_EMAIL                 | string   | Admin user email                                    | admin@holaaa.com            |
| ADMIN_PASSWORD              | string   | Admin user password                                 | adminpassword               |

---

## 6. IMPORT CONTRACTS

### backend/shared/types.ts

```typescript
export type { User, Product, CartItem, Order, AuthRequest, AuthResponse, AddToCartRequest, CheckoutRequest, CheckoutResponse };
```

### backend/shared/db.ts

```typescript
export { getPostgresConnection, getMongoConnection, getRedisClient };
```

### backend/shared/auth.ts

```typescript
export { authenticateJWT, requireRole };
```

### frontend/src/hooks/useAuth.ts

```typescript
export { useAuth }; // useAuth() → { user, loading, error, login, register, logout }
```

### frontend/src/hooks/useCart.ts

```typescript
export { useCart }; // useCart() → { cart, loading, error, addToCart, removeFromCart, checkout }
```

### frontend/src/hooks/useProducts.ts

```typescript
export { useProducts }; // useProducts() → { products, loading, error, fetchProducts }
```

### frontend/src/hooks/useOrders.ts

```typescript
export { useOrders }; // useOrders() → { orders, loading, error, fetchOrders }
```

### frontend/src/styles/tokens.ts

```typescript
export { tokens };
```

---

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### Shared State Primitives

- **useAuth() → { user, loading, error, login, register, logout }**
  - `user: User | null`
  - `loading: boolean`
  - `error: string | null`
  - `login(email: string, password: string): Promise<void>`
  - `register(name: string, email: string, password: string): Promise<void>`
  - `logout(): void`

- **useCart() → { cart, loading, error, addToCart, removeFromCart, checkout }**
  - `cart: CartItem[]`
  - `loading: boolean`
  - `error: string | null`
  - `addToCart(productId: string, quantity: number): Promise<void>`
  - `removeFromCart(productId: string): Promise<void>`
  - `checkout(paymentMethod: 'card' | 'paypal'): Promise<CheckoutResponse>`

- **useProducts() → { products, loading, error, fetchProducts }**
  - `products: Product[]`
  - `loading: boolean`
  - `error: string | null`
  - `fetchProducts(): Promise<void>`

- **useOrders() → { orders, loading, error, fetchOrders }**
  - `orders: Order[]`
  - `loading: boolean`
  - `error: string | null`
  - `fetchOrders(): Promise<void>`

### Reusable Components

- **ProductList props:** `{ products: Product[], onSelect: (id: string) => void }`
- **ProductCard props:** `{ product: Product, onAddToCart: (productId: string) => void }`
- **Cart props:** `{ cart: CartItem[], onRemove: (productId: string) => void, onCheckout: () => void, loading: boolean }`
- **OrderList props:** `{ orders: Order[] }`
- **AuthForm props:** `{ onSubmit: (data: { email: string, password: string, name?: string }) => void, loading: boolean, error: string | null, mode: 'login' | 'register' }`
- **Layout props:** `{ children: React.ReactNode }`

---

## 8. FILE EXTENSION CONVENTION

- **Frontend files:** `.tsx` (TypeScript React)
- **Project language:** TypeScript (all frontend and backend code)
- **Entry point:** `/src/pages/_app.tsx` (referenced by Next.js, included via Next.js routing)

---

## 9. DESIGN TOKENS

```typescript
export const tokens = {
  colors: {
    primary: '#6B4226',
    secondary: '#C89F7B',
    accent: '#A67C52',
    background: '#F5F3F0',
    surface: '#FFFFFF',
    text: '#2D1B0E',
    error: '#D7263D',
    success: '#3EC300',
    warning: '#FFB400'
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    fontSizeBase: '1rem',
    fontWeightRegular: 400,
    fontWeightBold: 700,
    lineHeightBase: 1.5
  },
  spacing: {
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    6: '1.5rem',
    8: '2rem'
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    full: '9999px'
  },
  shadows: {
    sm: '0 1px 2px rgba(0,0,0,0.05)',
    md: '0 4px 8px rgba(0,0,0,0.10)',
    lg: '0 8px 24px rgba(0,0,0,0.15)'
  }
};
```
