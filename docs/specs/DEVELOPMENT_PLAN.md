# MASTER DEVELOPMENT PLAN

> Fuente de verdad única. Los nombres de clases, fields, rutas y variables
> definidos en §1 son los ÚNICOS válidos — el coder no puede inventar nombres.

> ⚠️ **ORDEN DE IMPLEMENTACIÓN GLOBAL — NO NEGOCIABLE:**
> 1. Implementa **TODOS** los ítems marcados 🔴 TEST (de todos los waves) antes de escribir cualquier ítem 🟢 PROD.
> 2. Una vez escritos todos los tests, implementa los ítems 🟢 PROD.
> 3. Si no hay ítems 🔴 TEST, implementa los 🟢 PROD directamente.
> Razón: el código de producción debe ser escrito sabiendo qué contratos deben satisfacer los tests.

---

# §1 Contratos Globales

## §1.1 Especificación Técnica — Stack, Modelos, Estructura, Env Vars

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

## §1.2 Contrato API (OpenAPI 3.1)
> Ref obligatoria para tests de endpoints: usa los paths, schemas y status codes exactos de aquí.

```yaml
openapi: 3.1.0
info:
  title: Derived API Contract
  version: 1.0.0
paths:
  /api/auth/login:
    post:
      operationId: post_api_auth_login
      responses:
        '201':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /api/auth/me:
    get:
      operationId: get_api_auth_me
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
  /api/auth/register:
    post:
      operationId: post_api_auth_register
      responses:
        '201':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /api/cart:
    get:
      operationId: get_api_cart
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
  /api/cart/add:
    post:
      operationId: post_api_cart_add
      responses:
        '201':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /api/cart/remove:
    post:
      operationId: post_api_cart_remove
      responses:
        '201':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /api/orders:
    get:
      operationId: get_api_orders
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
  /api/orders/:id:
    get:
      operationId: get_api_orders_id
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
  /api/orders/checkout:
    post:
      operationId: post_api_orders_checkout
      responses:
        '201':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /api/products:
    get:
      operationId: get_api_products
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
    post:
      operationId: post_api_products
      responses:
        '201':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /api/products/:id:
    delete:
      operationId: delete_api_products_id
      responses:
        '204':
          description: Derived from SPEC.md
    get:
      operationId: get_api_products_id
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
    put:
      operationId: put_api_products_id
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
```

## §1.3 Archivos de Test y Scripts a Crear (TDD — complemento de la estructura §1.1)
> La FILE STRUCTURE de §1.1 fue generada antes de los specs TDD — no incluye `tests/` ni `run_tests.sh`.
> Los siguientes archivos son OBLIGATORIOS. Créalos en los paths exactos indicados.
> ⚠️  NUNCA usar archivos `.spec.*` co-ubicados con el source.

**Scripts de ejecución (crear y hacer chmod +x):**
- `backend/auth-service/run_tests.sh`
- `backend/cart-service/run_tests.sh`
- `backend/order-service/run_tests.sh`
- `backend/product-service/run_tests.sh`
- `backend/shared/run_tests.sh`

---

# §2 Plan de Implementación

> **REGLA TDD OBLIGATORIA**
> 1. Escribe el ítem 🔴 TEST completo antes de tocar el ítem 🟢 PROD.
> 2. Corre los tests: deben fallar (RED). Si pasan sin código de producción, el test está mal.
> 3. Escribe el código de producción mínimo para que pasen (GREEN).
> 4. Si los tests fallan después del paso 3, corrige SOLO producción — nunca los tests.

## Wave 1

### 🟢 PROD — run_tests.sh — backend/auth-service
> Crea el archivo `backend/auth-service/run_tests.sh` con el siguiente contenido EXACTO (no lo modifiques ni resumas):
**Archivos:**
  - `backend/auth-service/run_tests.sh`

**Detalle:**
```bash
#!/bin/bash
set -e
cd "$(dirname "$0")"
echo ">>> [backend/auth-service] Installing Python test dependencies..."
pip install pytest pytest-cov pytest-asyncio httpx anyio aiosqlite     fastapi sqlalchemy pyjwt passlib bcrypt python-multipart -q 2>/dev/null || true
# Install project deps declared in requirements.txt if present
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt -q 2>/dev/null || true
fi
echo ">>> [backend/auth-service] Running tests..."
# Override DB URLs to SQLite in-memory so tests run without a live database
export DATABASE_URL="sqlite+aiosqlite:///:memory:"
export ASYNC_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export DB_URL="sqlite:///:memory:"
export TEST_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export SECRET_KEY="test-secret-key"
export JWT_SECRET="test-secret-key"
# Add service dir + parent dirs to PYTHONPATH so both relative and package imports work
# This handles: microservice layout (from routes import ...) and
#               monolith layout (from app.routers.auth import ...)
export PYTHONPATH="$(pwd):$(dirname $(pwd)):$(dirname $(dirname $(pwd))):${PYTHONPATH:-}"
mkdir -p coverage
python -m pytest tests/ --tb=short -q \
  --cov=. --cov-report=term-missing \
  --cov-report=json:coverage/coverage.json \
  --no-header 2>&1 | tee /tmp/test_out_backend_auth-service.txt
echo ">>> [backend/auth-service] Done."
```

Luego ejecuta: `chmod +x backend/auth-service/run_tests.sh`

### 🟢 PROD — run_tests.sh — backend/cart-service
> Crea el archivo `backend/cart-service/run_tests.sh` con el siguiente contenido EXACTO (no lo modifiques ni resumas):
**Archivos:**
  - `backend/cart-service/run_tests.sh`

**Detalle:**
```bash
#!/bin/bash
set -e
cd "$(dirname "$0")"
echo ">>> [backend/cart-service] Installing Python test dependencies..."
pip install pytest pytest-cov pytest-asyncio httpx anyio aiosqlite     fastapi sqlalchemy pyjwt passlib bcrypt python-multipart -q 2>/dev/null || true
# Install project deps declared in requirements.txt if present
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt -q 2>/dev/null || true
fi
echo ">>> [backend/cart-service] Running tests..."
# Override DB URLs to SQLite in-memory so tests run without a live database
export DATABASE_URL="sqlite+aiosqlite:///:memory:"
export ASYNC_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export DB_URL="sqlite:///:memory:"
export TEST_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export SECRET_KEY="test-secret-key"
export JWT_SECRET="test-secret-key"
# Add service dir + parent dirs to PYTHONPATH so both relative and package imports work
# This handles: microservice layout (from routes import ...) and
#               monolith layout (from app.routers.auth import ...)
export PYTHONPATH="$(pwd):$(dirname $(pwd)):$(dirname $(dirname $(pwd))):${PYTHONPATH:-}"
mkdir -p coverage
python -m pytest tests/ --tb=short -q \
  --cov=. --cov-report=term-missing \
  --cov-report=json:coverage/coverage.json \
  --no-header 2>&1 | tee /tmp/test_out_backend_cart-service.txt
echo ">>> [backend/cart-service] Done."
```

Luego ejecuta: `chmod +x backend/cart-service/run_tests.sh`

### 🟢 PROD — run_tests.sh — backend/order-service
> Crea el archivo `backend/order-service/run_tests.sh` con el siguiente contenido EXACTO (no lo modifiques ni resumas):
**Archivos:**
  - `backend/order-service/run_tests.sh`

**Detalle:**
```bash
#!/bin/bash
set -e
cd "$(dirname "$0")"
echo ">>> [backend/order-service] Installing Python test dependencies..."
pip install pytest pytest-cov pytest-asyncio httpx anyio aiosqlite     fastapi sqlalchemy pyjwt passlib bcrypt python-multipart -q 2>/dev/null || true
# Install project deps declared in requirements.txt if present
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt -q 2>/dev/null || true
fi
echo ">>> [backend/order-service] Running tests..."
# Override DB URLs to SQLite in-memory so tests run without a live database
export DATABASE_URL="sqlite+aiosqlite:///:memory:"
export ASYNC_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export DB_URL="sqlite:///:memory:"
export TEST_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export SECRET_KEY="test-secret-key"
export JWT_SECRET="test-secret-key"
# Add service dir + parent dirs to PYTHONPATH so both relative and package imports work
# This handles: microservice layout (from routes import ...) and
#               monolith layout (from app.routers.auth import ...)
export PYTHONPATH="$(pwd):$(dirname $(pwd)):$(dirname $(dirname $(pwd))):${PYTHONPATH:-}"
mkdir -p coverage
python -m pytest tests/ --tb=short -q \
  --cov=. --cov-report=term-missing \
  --cov-report=json:coverage/coverage.json \
  --no-header 2>&1 | tee /tmp/test_out_backend_order-service.txt
echo ">>> [backend/order-service] Done."
```

Luego ejecuta: `chmod +x backend/order-service/run_tests.sh`

### 🟢 PROD — run_tests.sh — backend/product-service
> Crea el archivo `backend/product-service/run_tests.sh` con el siguiente contenido EXACTO (no lo modifiques ni resumas):
**Archivos:**
  - `backend/product-service/run_tests.sh`

**Detalle:**
```bash
#!/bin/bash
set -e
cd "$(dirname "$0")"
echo ">>> [backend/product-service] Installing Python test dependencies..."
pip install pytest pytest-cov pytest-asyncio httpx anyio aiosqlite     fastapi sqlalchemy pyjwt passlib bcrypt python-multipart -q 2>/dev/null || true
# Install project deps declared in requirements.txt if present
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt -q 2>/dev/null || true
fi
echo ">>> [backend/product-service] Running tests..."
# Override DB URLs to SQLite in-memory so tests run without a live database
export DATABASE_URL="sqlite+aiosqlite:///:memory:"
export ASYNC_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export DB_URL="sqlite:///:memory:"
export TEST_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export SECRET_KEY="test-secret-key"
export JWT_SECRET="test-secret-key"
# Add service dir + parent dirs to PYTHONPATH so both relative and package imports work
# This handles: microservice layout (from routes import ...) and
#               monolith layout (from app.routers.auth import ...)
export PYTHONPATH="$(pwd):$(dirname $(pwd)):$(dirname $(dirname $(pwd))):${PYTHONPATH:-}"
mkdir -p coverage
python -m pytest tests/ --tb=short -q \
  --cov=. --cov-report=term-missing \
  --cov-report=json:coverage/coverage.json \
  --no-header 2>&1 | tee /tmp/test_out_backend_product-service.txt
echo ">>> [backend/product-service] Done."
```

Luego ejecuta: `chmod +x backend/product-service/run_tests.sh`

### 🟢 PROD — run_tests.sh — backend/shared
> Crea el archivo `backend/shared/run_tests.sh` con el siguiente contenido EXACTO (no lo modifiques ni resumas):
**Archivos:**
  - `backend/shared/run_tests.sh`

**Detalle:**
```bash
#!/bin/bash
set -e
cd "$(dirname "$0")"
echo ">>> [backend/shared] Installing Python test dependencies..."
pip install pytest pytest-cov pytest-asyncio httpx anyio aiosqlite     fastapi sqlalchemy pyjwt passlib bcrypt python-multipart -q 2>/dev/null || true
# Install project deps declared in requirements.txt if present
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt -q 2>/dev/null || true
fi
echo ">>> [backend/shared] Running tests..."
# Override DB URLs to SQLite in-memory so tests run without a live database
export DATABASE_URL="sqlite+aiosqlite:///:memory:"
export ASYNC_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export DB_URL="sqlite:///:memory:"
export TEST_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export SECRET_KEY="test-secret-key"
export JWT_SECRET="test-secret-key"
# Add service dir + parent dirs to PYTHONPATH so both relative and package imports work
# This handles: microservice layout (from routes import ...) and
#               monolith layout (from app.routers.auth import ...)
export PYTHONPATH="$(pwd):$(dirname $(pwd)):$(dirname $(dirname $(pwd))):${PYTHONPATH:-}"
mkdir -p coverage
python -m pytest tests/ --tb=short -q \
  --cov=. --cov-report=term-missing \
  --cov-report=json:coverage/coverage.json \
  --no-header 2>&1 | tee /tmp/test_out_backend_shared.txt
echo ">>> [backend/shared] Done."
```

Luego ejecuta: `chmod +x backend/shared/run_tests.sh`

### 🔴 TEST — Tests: backend/shared/types.ts
**Archivo a crear:** `backend/shared/tests/test_types.py`


### 🔴 TEST — Tests: backend/shared/db.ts
**Archivo a crear:** `backend/shared/tests/test_db.py`


### 🔴 TEST — Tests: backend/shared/auth.ts
**Archivo a crear:** `backend/shared/tests/test_auth.py`


### 🟢 PROD — Foundation — shared types, interfaces, DB schemas, config
> Create all shared code and contracts for cross-service use: TypeScript interfaces, shared types, DB connection utilities, authentication middleware, and environment/config validation. Define all data models and enums as per SPEC.md. Provide base DB schema for PostgreSQL and MongoDB collections.
**Archivos:**
  - `backend/shared/types.ts`  
  - `backend/shared/db.ts`  
  - `backend/shared/auth.ts`


### 🟢 PROD — Infrastructure & Deployment (Docker Compose, scripts, docs)
> Provide complete orchestration for local development and CI: docker-compose for all services and dependencies, environment variable templates, healthchecks, startup script, and documentation. Ensure zero manual steps from clone to running stack.
**Archivos:**
  - `docker-compose.yml`  
  - `run.sh`  
  - `README.md`


## Wave 2

### 🔴 TEST — Tests: backend/auth-service/src/routes.ts
**Archivo a crear:** `backend/auth-service/tests/test_routes.py`


### 🔴 TEST — Tests: backend/auth-service/src/controllers.ts
**Archivo a crear:** `backend/auth-service/tests/test_controllers.py`


### 🔴 TEST — Tests: backend/auth-service/src/models.ts
**Archivo a crear:** `backend/auth-service/tests/test_models.py`


### 🔴 TEST — Tests: backend/auth-service/src/services.ts
**Archivo a crear:** `backend/auth-service/tests/test_services.py`


### 🔴 TEST — Tests: backend/product-service/src/routes.ts
**Archivo a crear:** `backend/product-service/tests/test_routes.py`


### 🔴 TEST — Tests: backend/product-service/src/controllers.ts
**Archivo a crear:** `backend/product-service/tests/test_controllers.py`


### 🔴 TEST — Tests: backend/product-service/src/models.ts
**Archivo a crear:** `backend/product-service/tests/test_models.py`


### 🔴 TEST — Tests: backend/product-service/src/services.ts
**Archivo a crear:** `backend/product-service/tests/test_services.py`


### 🔴 TEST — Tests: backend/cart-service/src/routes.ts
**Archivo a crear:** `backend/cart-service/tests/test_routes.py`


### 🔴 TEST — Tests: backend/cart-service/src/controllers.ts
**Archivo a crear:** `backend/cart-service/tests/test_controllers.py`


### 🔴 TEST — Tests: backend/cart-service/src/models.ts
**Archivo a crear:** `backend/cart-service/tests/test_models.py`


### 🔴 TEST — Tests: backend/cart-service/src/services.ts
**Archivo a crear:** `backend/cart-service/tests/test_services.py`


### 🔴 TEST — Tests: backend/order-service/src/index.ts
**Archivo a crear:** `backend/order-service/tests/test_index.py`


### 🔴 TEST — Tests: backend/order-service/src/routes.ts
**Archivo a crear:** `backend/order-service/tests/test_routes.py`


### 🔴 TEST — Tests: backend/order-service/src/controllers.ts
**Archivo a crear:** `backend/order-service/tests/test_controllers.py`


### 🔴 TEST — Tests: backend/order-service/src/models.ts
**Archivo a crear:** `backend/order-service/tests/test_models.py`


### 🔴 TEST — Tests: backend/order-service/src/services.ts
**Archivo a crear:** `backend/order-service/tests/test_services.py`


### 🟢 PROD — Auth Service — registration, login, JWT, user profile
> Implement the authentication service with endpoints for user registration, login, and profile retrieval. Enforce JWT-based authentication and RBAC. Use PostgreSQL for user storage. Provide healthcheck and structured logging.
**Archivos:**
  - `backend/auth-service/src/index.ts`  
  - `backend/auth-service/src/routes.ts`  
  - `backend/auth-service/src/controllers.ts`  
  - `backend/auth-service/src/models.ts`  
  - `backend/auth-service/src/services.ts`  
  - `backend/auth-service/package.json`  
  - `backend/auth-service/start.sh`


### 🟢 PROD — Product Service — product catalog CRUD (MongoDB)
> Implement the product catalog service with endpoints for listing, retrieving, creating, updating, and deleting products. Use MongoDB for product storage. Enforce admin-only access for mutating endpoints. Provide healthcheck and logging.
**Archivos:**
  - `backend/product-service/src/index.ts`  
  - `backend/product-service/src/routes.ts`  
  - `backend/product-service/src/controllers.ts`  
  - `backend/product-service/src/models.ts`  
  - `backend/product-service/src/services.ts`  
  - `backend/product-service/package.json`  
  - `backend/product-service/start.sh`


### 🟢 PROD — Cart Service — cart management (Redis-backed)
> Implement the cart service with endpoints for viewing, adding, and removing cart items. Use Redis for cart storage, keyed by user/session. Enforce JWT authentication. Provide healthcheck and logging.
**Archivos:**
  - `backend/cart-service/src/index.ts`  
  - `backend/cart-service/src/routes.ts`  
  - `backend/cart-service/src/controllers.ts`  
  - `backend/cart-service/src/models.ts`  
  - `backend/cart-service/src/services.ts`  
  - `backend/cart-service/package.json`  
  - `backend/cart-service/start.sh`


### 🟢 PROD — Order Service — checkout, order history, payment integration
> Implement the order service with endpoints for order creation (checkout), order retrieval, and order history. Integrate with payment provider (mock Stripe/PayPal). Use PostgreSQL for orders. Publish order events to RabbitMQ. Provide healthcheck and logging.
**Archivos:**
  - `backend/order-service/src/index.ts`  
  - `backend/order-service/src/routes.ts`  
  - `backend/order-service/src/controllers.ts`  
  - `backend/order-service/src/models.ts`  
  - `backend/order-service/src/services.ts`  
  - `backend/order-service/package.json`  
  - `backend/order-service/start.sh`


### 🟢 PROD — Design Tokens Implementation
> Implement all design tokens as specified in the UI/UX contract for global use.
**Archivos:**
  - `frontend/src/styles/tokens.ts`


### 🟢 PROD — API Hooks/Services
> Implement all useXxx hooks for API endpoints as per SPEC.md and OpenAPI contract.
**Archivos:**
  - `frontend/src/hooks/useAuth.ts`  
  - `frontend/src/hooks/useProducts.ts`  
  - `frontend/src/hooks/useCart.ts`  
  - `frontend/src/hooks/useOrders.ts`


## Wave 3

### 🟢 PROD — Navbar principal Component
> Implement the "Navbar principal" component as per Figma and contract.
**Archivos:**
  - `frontend/src/components/ui/NavbarPrincipal.tsx`


### 🟢 PROD — Footer Component
> Implement the "Footer" component as per Figma and contract.
**Archivos:**
  - `frontend/src/components/ui/Footer.tsx`


### 🟢 PROD — Botón CTA primario Component
> Implement the "Botón CTA primario" component as per Figma and contract.
**Archivos:**
  - `frontend/src/components/ui/BotonCtaPrimario.tsx`


### 🟢 PROD — Botón secundario Component
> Implement the "Botón secundario" component as per Figma and contract.
**Archivos:**
  - `frontend/src/components/ui/BotonSecundario.tsx`


### 🟢 PROD — Tarjeta de producto Component
> Implement the "Tarjeta de producto" component as per Figma and contract.
**Archivos:**
  - `frontend/src/components/ui/TarjetaDeProducto.tsx`


### 🟢 PROD — Input de formulario Component
> Implement the "Input de formulario" component as per Figma and contract.
**Archivos:**
  - `frontend/src/components/ui/InputDeFormulario.tsx`


### 🟢 PROD — Selector de cantidad Component
> Implement the "Selector de cantidad" component as per Figma and contract.
**Archivos:**
  - `frontend/src/components/ui/SelectorDeCantidad.tsx`


### 🟢 PROD — Badge Component
> Implement the "Badge" component as per Figma and contract.
**Archivos:**
  - `frontend/src/components/ui/Badge.tsx`


### 🟢 PROD — Modal Component
> Implement the "Modal" component as per Figma and contract.
**Archivos:**
  - `frontend/src/components/ui/Modal.tsx`


### 🟢 PROD — Loader / Spinner Component
> Implement the "Loader / Spinner" component as per Figma and contract.
**Archivos:**
  - `frontend/src/components/ui/LoaderSpinner.tsx`


### 🟢 PROD — Breadcrumb Component
> Implement the "Breadcrumb" component as per Figma and contract.
**Archivos:**
  - `frontend/src/components/ui/Breadcrumb.tsx`


### 🟢 PROD — Inicio Page
> Implement the "Inicio" page as per Figma frame "Inicio".
**Archivos:**
  - `frontend/src/pages/Inicio.tsx`


### 🟢 PROD — Catálogo de productos Page
> Implement the "Catálogo de productos" page as per Figma frame "Catálogo de productos".
**Archivos:**
  - `frontend/src/pages/CatalogoDeProductos.tsx`


### 🟢 PROD — Detalle de producto Page
> Implement the "Detalle de producto" page as per Figma frame "Detalle de producto".
**Archivos:**
  - `frontend/src/pages/DetalleDeProducto.tsx`


### 🟢 PROD — Carrito de compras Page
> Implement the "Carrito de compras" page as per Figma frame "Carrito de compras".
**Archivos:**
  - `frontend/src/pages/CarritoDeCompras.tsx`


---

# §3 Reglas de Infraestructura (obligatorias)

## §3.1 Dockerfiles
- `WORKDIR /app` en todos los Dockerfiles — paths portables, nunca UUIDs ni `/workspace/...`
- El `docker build` debe funcionar en cualquier máquina sin modificaciones

## §3.2 Base de Datos — Auto-Init Obligatorio
Si el proyecto usa base de datos relacional (PostgreSQL, MySQL, SQLite, MariaDB, etc.),
el backend DEBE ejecutar esta secuencia automáticamente al arrancar el contenedor:

1. **Esperar a que la DB esté lista** — retry loop o wait-for-it, nunca asumir que está disponible
2. **Correr migraciones** — `alembic upgrade head` / `prisma migrate deploy` / `knex migrate:latest` / etc.
3. **Seed de datos de ejemplo** — solo si la tabla principal está vacía (idempotente, nunca duplica al reiniciar)
   - Insertar **3–5 registros realistas** por entidad principal
   - El seed usa los mismos modelos/schemas del proyecto — nunca SQL crudo hardcodeado
   - Patrón Python: `if db.query(Model).count() == 0: db.add_all([...]); db.commit()`
   - Patrón Node: `const count = await prisma.model.count(); if (count === 0) { await prisma.model.createMany({...}) }`

Resultado: después de `./run.sh` la app tiene datos de ejemplo listos, sin pasos manuales.

## §3.3 Puertos de Servicio
- Rango obligatorio para **todos** los puertos del host en docker-compose.yml: **21000–65000**.
- Aplica a TODOS los servicios: backends, frontends Y bases de datos / infraestructura.
- El puerto interno del contenedor se mantiene en el default de la tecnología:
  | Tecnología | Puerto interno | Ejemplo host mapping |
  |-----------|---------------|----------------------|
  | PostgreSQL | 5432 | `'25432:5432'` |
  | MySQL      | 3306 | `'23306:3306'` |
  | Redis      | 6379 | `'26379:6379'` |
  | MongoDB    | 27017 | `'37017:27017'` |
  | Backend API | (PORT TABLE §1.1) | `'23001:23001'` |
- NUNCA exponer 3000, 5000, 5432, 6379, 8000, 8080, 8443 en el lado del host.
- El Tech Lead remapeará automáticamente cualquier puerto fuera del rango 21000–65000.

## §3.4 Frontend con Vite / React / Vue
- `index.html` en la RAÍZ del proyecto (mismo nivel que `package.json` y `vite.config.js`)
- NUNCA solo en `public/` — Vite requiere el entry point en la raíz
- Entry point: `<script type='module' src='/src/main.jsx'></script>`

## §3.5 Variables de Entorno
- Vite: `import.meta.env.VITE_NOMBRE` con fallback → `|| 'http://localhost:PUERTO'` (PUERTO del PORT TABLE §1.1)
- Nunca hardcodear URLs, tokens ni secrets en código fuente

## §3.6 Criterios de Finalización
- Todos los archivos listados en §2 deben existir en disco
- Código completo y funcional — sin TODOs ni stubs
- Tests corriendo y pasando antes del commit final
- `git add -A && git commit -m 'feat: implement project'`