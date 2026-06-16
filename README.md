# Inventory Management Server Backend

The dedicated, production-ready REST API engine powering my frontend inventory management application. Built with Node.js, Express 5, TypeScript, and Prisma 7, this server handles secure user authentication via HTTP-only cookies, robust product inventory tracking data streams, and strict Zod validation layers to ensure seamless, type-safe communication with the client application.

> 🔗 **Live API Sandbox:** [inventory-server-backend.onrender.com/api-docs/](https://inventory-server-backend.onrender.com/api-docs/)

## 🚀 Project Overview

This repository serves as the complete backend data and authentication layer for my frontend project. Designed for high performance, ironclad security, and a flawless developer experience, it features:

- **Dedicated Frontend Support** - Tailored JSON response schemas engineered to map smoothly to frontend component states, complete with automated HTTP-only cookie management for seamless session persistence.
- **Express 5 Engine** - Fully utilizes the modern Express routing engine with native async/await error resolution, completely eliminating redundant try/catch block clutter in the controllers.
- **Secure Token Authentication** - Dual-token authentication architecture (Access and Refresh JWTs) delivered strictly via tamper-proof `httpOnly` cookies to protect the frontend from XSS vulnerabilities.
- **Fail-Fast Input Validation** - Advanced request interception utilizing Zod v4 schemas to filter, sanitize, and validate incoming data payloads before they ever touch your database services.
- **Automated API Documentation** - A self-documenting interactive playground mounted via Swagger UI (`/api-docs`), allowing for easy, real-time testing of API endpoints directly from the browser during frontend integration.
- **Prisma 7 & Supabase Infrastructure** - Architected using the native `@prisma/adapter-pg` driver adapter. Separates runtime connection streams from database migrations to ensure zero network timeouts and flawless scaling on Render.

---

## 🛠️ Tech Stack

- Node.js + Express 5
- TypeScript for end-to-end type safety
- Prisma 7 ORM for decoupled database modeling and migrations
- PostgreSQL as the primary relational database (Fully optimized for Supabase)
- `@prisma/adapter-pg` & `pg` native JavaScript driver adapters
- Zod v4 for runtime structural parsing and error mapping
- Swagger UI (`swagger-ui-express` & `swagger-jsdoc`) for sandbox interactive docs
- Jest, Supertest, & `jest-mock-extended` for state-isolated testing workflows
- Bcrypt & Jsonwebtoken for industrial password cryptography and signing

---

## 📁 Project Structure

Top-level project layout:

```text
├── prisma/                 # Prisma 7 Data Architecture
│   ├── schema.prisma       # Database models (User <-> Product 1-to-Many relations)
│   └── migrations/         # Tracked incremental SQL migrations
├── prisma.config.ts        # Prisma 7 CLI configuration (Routes migrations safely)
src/
├── app.ts                  # Express configuration, trust proxy settings & middlewares
├── server.ts               # HTTP live network listener entry point
├── config/                 # Decoupled database engine & API documentation settings
│   ├── db.ts               # Native Pg.Pool connection engine wrapping Prisma Client
│   └── swagger.ts          # Centralized interactive Swagger definition accumulator
├── controllers/            # HTTP request mapping & cookie attachment controllers
│   ├── auth.controller.ts
│   ├── product.controller.ts
│   └── user.controller.ts
├── middlewares/            # Security filters, validators, and centralized error catchers
│   ├── auth.middleware.ts
│   ├── errorHandler.ts     # Safe production error masker & syntax interceptor
│   └── validate.ts
├── models/                 # Input validation parsing schemas (Zod v4)
│   ├── auth.schema.ts
│   ├── product.schema.ts
│   └── user.schema.ts
├── routes/                 # RESTful pipeline path routers & Swagger object declarations
│   ├── auth.routes.ts
│   ├── product.routes.ts
│   └── user.routes.ts
├── services/               # Framework-agnostic pure database business logic
│   ├── auth.service.ts
│   ├── product.service.ts
│   └── user.service.ts
├── tests/                  # 🧪 Automated Unit & Integration Testing Environment
│   ├── unit/               # Isolated logical unit tests (controllers, utils)
│   └── integration/        # Full-pipeline HTTP route integration tests
└── utils/                  # Global cryptographic and operational error utilities
    ├── appError.ts
    └── authUtils.ts

```

---

## 🚀 Getting Started

### Prerequisites

* Node.js (v18 or higher)
* PostgreSQL installed and running locally, or a cloud instance (Supabase/Neon)
* npm or yarn

### Local Installation & Running

1. **Clone the repository**
```bash
git clone https://github.com/jcmcardama/inventory-server-backend.git
cd inventory-server-backend
```


2. **Install dependencies**
```bash
npm install
```


3. **Configure Environment Variables**
Create a `.env` file in the root directory and add your local configurations:
```env
PORT=3000
NODE_ENV=development

# Local database strings (Using the same URL for both when no pooler exists)
DATABASE_URL="postgresql://postgres:password@localhost:5432/inventory_db?schema=public"
DIRECT_URL="postgresql://postgres:password@localhost:5432/inventory_db?schema=public"

ACCESS_TOKEN_SECRET="your_ultra_secure_access_cryptographic_key_string"
REFRESH_TOKEN_SECRET="your_ultra_secure_refresh_cryptographic_key_string"
```


4. **Initialize the Database**
Run the Prisma 7 CLI commands to execute migrations locally and generate the custom type-safe client:
```bash
npx prisma generate
npx prisma migrate dev --name init
```


5. **Start the development server**
```bash
npm run dev
```



The API will be locally available at `http://localhost:3000`

The interactive API Documentation sandbox can be visited at `http://localhost:3000/api-docs`

---

## ☁️ Cloud Deployment (Render + Supabase PostgreSQL)

This backend is fully optimized to handle the advanced networking constraints of cloud environments (like Render's IPv4 outbound stack interacting with Supabase's connection poolers).

### 1. Supabase Environment Setup

When configuring variables on your **Render Service Dashboard**, map your network strings using Supabase's IPv4-compatible connection pooler host matching these specific target ports:

* **`DATABASE_URL` (Port `6543`)** -> Routed to the Transaction Pooler endpoint for your frontend's rapid runtime requests.
* **`DIRECT_URL` (Port `5432`)** -> Routed to the Session Pooler endpoint, allowing the Prisma CLI to lock sessions and safely execute structural database migrations during builds without throwing network timeouts.

### 2. Render Settings

* **Build Command:** `npm install --include=dev && npx prisma generate && npm run build`
* **Start Command:** `npx prisma migrate deploy && npm run start`

---

## 📝 Available Scripts

* `npm run dev` - Start development server with hot-reloading via `ts-node-dev`.
* `npm run test` - Execute the entire Jest testing suite (Unit & Integration) using mock interfaces.
* `npm run build` - Compile the TypeScript source code into a production JavaScript bundle inside `/dist`.
* `npm start` - Run the compiled production JavaScript build pipeline.
* `npx prisma studio` - Open a local visual database dashboard to inspect data records easily.

---

## ✨ Key Features

✅ **Modern Express 5 Engine** - Built with native async pipeline resolution to construct clean, synchronous-looking controller scopes.

✅ **Strict XSS & CSRF Mitigation** - Stores JWT sessions purely inside HTTP-Only, SameSite=Strict secure cookie containers.

✅ **Zod v4 Schema Defense** - Intercepts invalid, empty, or structurally compromised parameters at the request gateway before routing to database services.

✅ **Proactive JSON Syntax Protection** - Intercepts broken client JSON formatting payloads safely, responding with a clean `400 Fail` response rather than leaking a standard internal server crash.

✅ **Interactive Sandbox API Testing** - Real-time client evaluation using the dynamic `/api-docs` documentation route.

✅ **Prisma 7 Driver Optimization** - Fully implements modern lightweight driver wrappers utilizing `pg.Pool` instances, optimizing infrastructure resource limits and eliminating socket leaks.

---

## 📧 Get In Touch

I'm always interested in hearing about new opportunities and collaborations.

* **[Email](https://www.google.com/search?q=mailto%3Ajcmcardama%40gmail.com)**
* **[LinkedIn](https://www.linkedin.com/in/jan-carlo-cardama/)**
* **[GitHub](https://github.com/jcmcardama)**
* **[Portfolio](https://jcmcardama-portfolio.vercel.app/)**

---

**Made with ❤️ by Jan Carlo M. Cardama**
