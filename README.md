# Daily Planner SaaS

A production-quality daily planner application with peach pastel UI, JWT authentication, and per-user data storage.

## 🚀 Tech Stack

- **Frontend:** React + Vite + TailwindCSS v3 + React Router
- **Backend:** Node.js + Express + Prisma ORM + SQLite (dev) / PostgreSQL (prod)
- **Auth:** JWT (access token in localStorage) + bcryptjs
- **Font:** Patrick Hand (Google Fonts)

---

## 📁 Project Structure

```
DailyPlanner/
├── apps/
│   ├── api/          # Node.js + Express backend
│   └── web/          # React + Vite frontend
├── prisma/           # Prisma schema + migrations
└── package.json      # Root workspace
```

---

## ⚙️ Environment Variables

### Backend (`apps/api/.env`)
```env
DATABASE_URL="file:../../prisma/dev.db"   # SQLite (dev)
# DATABASE_URL="postgresql://user:pass@localhost:5432/dailyplanner"  # Postgres (prod)
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=3001
CORS_ORIGIN="http://localhost:5173"
```

### Frontend (`apps/web/.env`)
```env
VITE_API_URL="http://localhost:3001"
```

---

## 🛠️ Local Development Setup

### Prerequisites
- Node.js 18+
- npm 8+

### 1. Install dependencies
```bash
npm install
```

### 2. Setup the database
```bash
cd apps/api
npx prisma migrate dev --name init
# Optional: seed demo data
npx prisma db seed
```

### 3. Start Backend
```bash
# From root
npm run dev:api
# Runs on http://localhost:3001
```

### 4. Start Frontend
```bash
# From root
npm run dev:web
# Runs on http://localhost:5173
```

---

## 🔐 How Auth Works

1. User signs up → password hashed with bcryptjs → stored in DB
2. On login → JWT access token issued (7 day expiry)
3. Token stored in localStorage
4. All API requests include `Authorization: Bearer <token>` header
5. On logout → token cleared from localStorage + all state cleared

---

## 💾 How Planner Data is Stored

- Each user has **planner entries** keyed by `(userId, date)`
- When a user opens a date for the first time → empty entry auto-created
- **Tasks** are linked to a planner entry via `entryId`
- **Autosave** triggers on every change (debounced 600ms for text, instant for tasks)

---

## 🔌 API Route List

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/v1/auth/signup` | Create account |
| POST | `/api/v1/auth/login` | Login + get token |
| POST | `/api/v1/auth/logout` | Logout (client-side) |
| GET | `/api/v1/auth/me` | Get current user |

### Planner
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/planner/:date` | Get entry + tasks for date |
| PUT | `/api/v1/planner/:date` | Update goal/reminder/note |

### Tasks
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/v1/planner/:date/tasks` | Add new task |
| PATCH | `/api/v1/tasks/:taskId` | Update task (text/completed) |
| DELETE | `/api/v1/tasks/:taskId` | Delete task |

---

## 🗄️ Database Schema

```
User (id, email, passwordHash, createdAt)
  └── PlannerEntry (id, userId, date, goal, reminder, note, createdAt, updatedAt)
        └── Task (id, entryId, userId, text, completed, orderIndex, createdAt, updatedAt)
```

---

## 🌱 Seed Script (Optional)

```bash
cd apps/api
npx prisma db seed
```

Creates demo user: `demo@planner.com` / `demo1234`

---

## 📦 Switching to PostgreSQL (Production)

1. Update `DATABASE_URL` in `apps/api/.env` to your PostgreSQL connection string
2. Run `npx prisma migrate deploy`
3. Done! Prisma handles the rest.
