# 📋 Task Management System

A full-stack Task Management application built with **Node.js + TypeScript** backend and **Next.js + TypeScript** frontend, developed as part of a Software Engineering Assessment (Track A: Full-Stack Engineer).

---

## 📁 Project Structure

```
task-management-app/
├── 📁 backend/                    # Node.js + TypeScript REST API
│   ├── 📁 prisma/
│   │   └── schema.prisma          # Database schema
│   ├── 📁 src/
│   │   ├── 📁 config/
│   │   │   ├── database.ts        # Prisma client singleton
│   │   │   └── env.ts             # Environment variable config
│   │   ├── 📁 controllers/
│   │   │   ├── auth.controller.ts # Auth HTTP handlers
│   │   │   └── task.controller.ts # Task HTTP handlers
│   │   ├── 📁 middleware/
│   │   │   ├── authenticate.ts    # JWT auth guard
│   │   │   ├── errorHandler.ts    # Global error handler
│   │   │   ├── rateLimiter.ts     # Rate limiting
│   │   │   └── validate.ts        # Request validation
│   │   ├── 📁 routes/
│   │   │   ├── 📁 validators/
│   │   │   │   ├── auth.validators.ts
│   │   │   │   └── task.validators.ts
│   │   │   ├── auth.routes.ts
│   │   │   └── task.routes.ts
│   │   ├── 📁 services/
│   │   │   ├── auth.service.ts    # Auth business logic
│   │   │   └── task.service.ts    # Task business logic
│   │   ├── 📁 types/
│   │   │   └── index.ts           # TypeScript interfaces
│   │   ├── 📁 utils/
│   │   │   ├── jwt.ts             # JWT sign/verify
│   │   │   └── response.ts        # Response helpers
│   │   ├── app.ts                 # Express app setup
│   │   └── server.ts              # Entry point
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
└── 📁 frontend/                   # Next.js + TypeScript Web App
    ├── 📁 src/
    │   ├── 📁 app/
    │   │   ├── 📁 dashboard/
    │   │   │   └── page.tsx       # Dashboard page
    │   │   ├── 📁 login/
    │   │   │   └── page.tsx       # Login page
    │   │   ├── 📁 register/
    │   │   │   └── page.tsx       # Register page
    │   │   ├── globals.css
    │   │   ├── layout.tsx
    │   │   ├── page.tsx
    │   │   └── providers.tsx
    │   ├── 📁 components/
    │   │   ├── 📁 auth/
    │   │   │   ├── LoginForm.tsx
    │   │   │   └── RegisterForm.tsx
    │   │   ├── 📁 tasks/
    │   │   │   ├── TaskCard.tsx
    │   │   │   ├── TaskFilters.tsx
    │   │   │   ├── TaskForm.tsx
    │   │   │   └── TaskList.tsx
    │   │   └── 📁 ui/
    │   │       ├── Button.tsx
    │   │       ├── Input.tsx
    │   │       ├── Modal.tsx
    │   │       └── Navbar.tsx
    │   ├── 📁 hooks/
    │   │   ├── useAuth.ts
    │   │   └── useTasks.ts
    │   ├── 📁 lib/
    │   │   ├── api.ts
    │   │   └── utils.ts
    │   ├── 📁 store/
    │   │   └── authStore.ts
    │   └── 📁 types/
    │       └── index.ts
    ├── .env.local
    ├── package.json
    └── tsconfig.json
```

---

## 🚀 Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| TypeScript | Type-safe development |
| Express.js v5 | Web framework |
| Prisma ORM | Database access layer |
| SQLite | SQL database (dev) |
| JWT | Access + Refresh token auth |
| bcryptjs | Password hashing |
| express-validator | Request validation |
| express-rate-limit | Brute-force protection |
| morgan | HTTP request logging |

### Frontend
| Technology | Purpose |
|---|---|
| Next.js 16 | React framework (App Router) |
| TypeScript | Type-safe development |
| Tailwind CSS v4 | Utility-first styling |
| Axios | HTTP client |
| React Query | Server state management |
| React Hook Form | Form state management |
| Zod | Schema validation |
| Zustand | Client state management |
| React Hot Toast | Toast notifications |
| Lucide React | Icon library |

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:
- **Node.js** v18 or later
- **npm** v9 or later
- **Git**

---

## 🔧 Backend Setup

### Step 1 — Navigate to backend folder
```bash
cd backend
```

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — Set up environment variables
```bash
cp .env.example .env
```

Open `.env` and configure:
```env
PORT=5000
NODE_ENV=development
DATABASE_URL="file:./dev.db"
JWT_ACCESS_SECRET=your_super_secret_access_key_here
JWT_REFRESH_SECRET=your_super_secret_refresh_key_here
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d
CLIENT_URL=http://localhost:3000
```

### Step 4 — Set up database
```bash
npx prisma generate
npx prisma migrate dev --name init
```

### Step 5 — Start the backend server
```bash
npm run dev
```

Backend runs at: **http://localhost:5000**

---

## 🎨 Frontend Setup

### Step 1 — Navigate to frontend folder
```bash
cd frontend
```

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — Set up environment variables

Create `.env.local` in the frontend root:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Step 4 — Start the frontend server
```bash
npm run dev
```

Frontend runs at: **http://localhost:3000**

---

## 🌐 API Endpoints

### Authentication — `/api/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| POST | `/api/auth/register` | ❌ | Register a new user |
| POST | `/api/auth/login` | ❌ | Login and receive tokens |
| POST | `/api/auth/refresh` | ❌ | Refresh access token |
| POST | `/api/auth/logout` | ❌ | Logout and revoke refresh token |
| GET | `/api/auth/me` | ✅ | Get current user profile |
| POST | `/api/auth/logout-all` | ✅ | Logout from all devices |

### Tasks — `/api/tasks`

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| GET | `/api/tasks` | ✅ | Get all tasks (paginated) |
| POST | `/api/tasks` | ✅ | Create a new task |
| GET | `/api/tasks/:id` | ✅ | Get a single task |
| PATCH | `/api/tasks/:id` | ✅ | Update a task |
| DELETE | `/api/tasks/:id` | ✅ | Delete a task |
| PATCH | `/api/tasks/:id/toggle` | ✅ | Toggle task status |

### GET /api/tasks — Query Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 10, max: 100) |
| `status` | string | Filter by: `PENDING`, `IN_PROGRESS`, `COMPLETED` |
| `priority` | string | Filter by: `LOW`, `MEDIUM`, `HIGH` |
| `search` | string | Search by task title |
| `sortBy` | string | Sort field (default: `createdAt`) |
| `sortOrder` | string | `asc` or `desc` (default: `desc`) |

---

## 📡 API Response Format

All endpoints return a consistent JSON structure:

**Success Response:**
```json
{
  "success": true,
  "message": "Tasks retrieved",
  "data": {
    "items": [...],
    "total": 25,
    "page": 1,
    "limit": 10,
    "totalPages": 3
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Title is required",
    "Invalid status value"
  ]
}
```

---

## 🔐 Authentication Flow

```
1. User registers/logs in
         │
         ▼
2. Server returns:
   - accessToken  (expires in 15 minutes)
   - refreshToken (expires in 7 days)
         │
         ▼
3. Frontend stores tokens in localStorage
         │
         ▼
4. Every API request includes:
   Authorization: Bearer <accessToken>
         │
         ▼
5. When accessToken expires (401 response):
   - Frontend automatically calls /auth/refresh
   - Gets new accessToken
   - Retries the original request
         │
         ▼
6. User never gets logged out unexpectedly
```

---

## 🗄️ Database Schema

```prisma
model User {
  id            String         @id @default(cuid())
  email         String         @unique
  password      String         # bcrypt hashed
  name          String
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt
  tasks         Task[]
  refreshTokens RefreshToken[]
}

model Task {
  id          String     @id @default(cuid())
  title       String
  description String?
  status      TaskStatus @default(PENDING)
  priority    Priority   @default(MEDIUM)
  dueDate     DateTime?
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
  userId      String
  user        User       @relation(...)
}

model RefreshToken {
  id        String   @id @default(cuid())
  token     String   @unique
  userId    String
  expiresAt DateTime
  createdAt DateTime @default(now())
}

enum TaskStatus { PENDING, IN_PROGRESS, COMPLETED }
enum Priority  { LOW, MEDIUM, HIGH }
```

---

## 🖥️ Frontend Features

### Pages
| Page | Route | Description |
|------|-------|-------------|
| Login | `/login` | Email + password authentication |
| Register | `/register` | Create a new account |
| Dashboard | `/dashboard` | Full task management interface |

### Task Dashboard Features
- ✅ **Create tasks** with title, description, priority, status, due date
- ✅ **Edit tasks** via modal form
- ✅ **Delete tasks** with confirmation
- ✅ **Toggle status** — cycles PENDING → IN_PROGRESS → COMPLETED → PENDING
- ✅ **Search tasks** by title in real-time
- ✅ **Filter tasks** by status and priority
- ✅ **Pagination** — navigate through pages of tasks
- ✅ **Toast notifications** for all operations
- ✅ **Responsive design** — works on desktop and mobile
- ✅ **Auto token refresh** — seamless re-authentication

---

## 🔒 Security Features

| Feature | Implementation |
|---------|---------------|
| Password hashing | bcrypt with 12 salt rounds |
| Access tokens | JWT — 15 minute expiry |
| Refresh tokens | JWT — 7 day expiry, stored in DB |
| Token revocation | Refresh tokens deletable individually or all at once |
| Timing-safe auth | Dummy hash comparison prevents user enumeration |
| Rate limiting | 20 req/15min on auth, 100 req/min on API |
| Input validation | express-validator on all endpoints |
| Payload protection | Request body limited to 10kb |
| Ownership checks | All task operations verify userId |

---

## 🧪 Testing the API

You can test the API using **Postman**, **Thunder Client** (VS Code extension), or **curl**.

### Quick Test — Register a user
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"Password123"}'
```

### Quick Test — Create a task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_access_token>" \
  -d '{"title":"My first task","priority":"HIGH"}'
```

### Quick Test — Get all tasks
```bash
curl http://localhost:5000/api/tasks?page=1&limit=10&status=PENDING \
  -H "Authorization: Bearer <your_access_token>"
```

---

## 📋 Available Scripts

### Backend
| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot-reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run compiled production build |
| `npx prisma generate` | Regenerate Prisma client |
| `npx prisma migrate dev` | Apply schema changes |
| `npx prisma studio` | Open visual database browser |

### Frontend
| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 🏗️ Architecture

### Backend Architecture
```
HTTP Request
     │
     ▼
Express App (app.ts)
     │
     ├── CORS + Body Parser + Logger
     ├── Rate Limiter
     │
     ├── /api/auth  →  auth.routes.ts
     │       ├── Validators (express-validator)
     │       ├── Validate Middleware
     │       └── Auth Controller → Auth Service → Prisma → DB
     │
     └── /api/tasks →  task.routes.ts
             ├── Authenticate Middleware (JWT guard)
             ├── Validators (express-validator)
             ├── Validate Middleware
             └── Task Controller → Task Service → Prisma → DB
```

### Frontend Architecture
```
Browser Request
     │
     ▼
Next.js App Router
     │
     ├── /login     → LoginForm  → useAuth → api.ts → Backend
     ├── /register  → RegisterForm → useAuth → api.ts → Backend
     └── /dashboard → TaskList
             ├── useTasks (React Query) → api.ts → Backend
             ├── TaskCard
             ├── TaskForm (Modal)
             └── TaskFilters
```

---

## 👨‍💻 Author

**Kishalaya Chattopadhyay**
