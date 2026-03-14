# Collabo

> Real-Time Collaborative Document Platform — a full-stack Notion-inspired editor built with Next.js 14, Nest.js, PostgreSQL, and Socket.io.

[![CI](https://github.com/collabo/collabo/actions/workflows/ci.yml/badge.svg)](https://github.com/collabo/collabo/actions)

---

## Overview

Collabo is a production-quality monorepo showcasing end-to-end engineering across the modern full-stack:

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router) + TailwindCSS |
| Backend | Nest.js 10 (REST + WebSocket Gateway) |
| Database | PostgreSQL 15 + Prisma ORM |
| Real-time | Socket.io 4 |
| Auth | NextAuth.js + JWT rotation + Google OAuth |
| State | Zustand |
| Testing | Jest + Supertest |
| CI/CD | GitHub Actions → Vercel + Railway |

---

## Repo Structure

```
collabo/
├── apps/
│   ├── frontend/          # Next.js 14 App Router
│   └── backend/           # Nest.js API + WebSocket Gateway
├── packages/
│   └── shared/            # Shared TypeScript types & constants
├── docker-compose.yml
├── turbo.json
└── .github/workflows/
```

---

## Quick Start

### Prerequisites

| Tool | Version |
|---|---|
| Node.js | ≥ 20.x LTS |
| pnpm | 8.x |
| Docker | 24.x+ |

```bash
# Install pnpm if you don't have it
npm install -g pnpm
```

### 1. Clone & install

```bash
git clone https://github.com/your-org/collabo.git
cd collabo
pnpm install
```

### 2. Configure environment

```bash
cp apps/frontend/.env.example apps/frontend/.env.local
cp apps/backend/.env.example  apps/backend/.env
```

Edit both `.env` files and fill in:
- `NEXTAUTH_SECRET` — any 32+ character random string
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` — from Google Cloud Console
- `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` — any strong secrets

### 3. Start the database

```bash
docker compose up -d postgres
```

### 4. Push schema & seed

```bash
pnpm db:push    # Push Prisma schema to DB
pnpm db:seed    # Seed with demo user + workspace
```

Demo credentials after seed: `demo@collabo.dev` / `password123`

### 5. Run dev servers

```bash
pnpm dev
```

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:4000/api/v1 |
| Prisma Studio | http://localhost:5555 (run `pnpm db:studio`) |

---

## Development Commands

| Command | Description |
|---|---|
| `pnpm dev` | Start frontend + backend concurrently |
| `pnpm dev:frontend` | Frontend only |
| `pnpm dev:backend` | Backend only |
| `pnpm build` | Build all packages |
| `pnpm test` | Run all Jest test suites |
| `pnpm test:e2e` | Supertest integration tests |
| `pnpm lint` | ESLint + TypeScript check |
| `pnpm db:migrate` | Run pending Prisma migrations |
| `pnpm db:push` | Push schema directly to DB (dev only) |
| `pnpm db:studio` | Open Prisma Studio |
| `pnpm db:seed` | Seed demo data |
| `pnpm db:reset` | Drop + recreate DB, migrate + seed |

---

## Architecture

### System Overview

```
Browser
  │
  ├── HTTPS REST ──────────► Nest.js API (port 4000)
  │                               │
  └── Socket.io WS ────────►  WebSocket Gateway
                                  │
                            PostgreSQL (port 5432)
                            via Prisma ORM
```

### Auth Flow

1. User registers or logs in via email/password or Google OAuth
2. Backend issues a short-lived **JWT access token** (15 min) + long-lived **refresh token** (7 days)
3. Refresh token stored in `HttpOnly` cookie; access token held in NextAuth session
4. On expiry, silent refresh rotates both tokens; old refresh token is revoked
5. All API requests attach `Authorization: Bearer <accessToken>`

### Real-Time Collaboration

1. Client opens a document → emits `document:join` with JWT in socket handshake
2. Server validates JWT, adds client to a Socket.io room keyed by `documentId`
3. Block edits emit `block:update` → server persists to DB → broadcasts to room peers
4. Cursor positions emit `presence:update` → broadcast without persistence
5. On disconnect, user removed from presence map, peers notified via `presence:sync`

---

## API Reference

Base URL: `/api/v1`

All protected routes require `Authorization: Bearer <token>`.

### Auth

| Method | Path | Description |
|---|---|---|
| POST | `/auth/register` | Register (email + password) |
| POST | `/auth/login` | Login, receive tokens |
| POST | `/auth/refresh` | Rotate refresh token |
| POST | `/auth/logout` | Revoke refresh token |
| GET | `/auth/google` | Initiate Google OAuth |

### Workspaces

| Method | Path | Description |
|---|---|---|
| GET | `/workspaces` | List user's workspaces |
| POST | `/workspaces` | Create workspace |
| GET | `/workspaces/:id` | Get workspace + members |
| PATCH | `/workspaces/:id` | Update name/slug (Owner) |
| DELETE | `/workspaces/:id` | Delete workspace (Owner) |
| POST | `/workspaces/:id/invite` | Invite member by email |
| PATCH | `/workspaces/:id/members/:userId` | Change member role |
| DELETE | `/workspaces/:id/members/:userId` | Remove member |

### Documents

| Method | Path | Description |
|---|---|---|
| GET | `/documents?workspaceId=` | List workspace docs |
| POST | `/documents` | Create document |
| GET | `/documents/:id` | Get document + blocks |
| PATCH | `/documents/:id` | Update title/icon/cover |
| DELETE | `/documents/:id` | Archive (soft-delete) |

### Comments

| Method | Path | Description |
|---|---|---|
| GET | `/documents/:id/comments` | Get all comments |
| POST | `/documents/:id/comments` | Create inline comment |
| PATCH | `/comments/:id/resolve` | Toggle resolved status |
| POST | `/comments/:id/replies` | Add reply |

### Dashboard

| Method | Path | Description |
|---|---|---|
| GET | `/dashboard/recent` | Recent docs |
| GET | `/dashboard/activity` | Activity feed (paginated) |

---

## WebSocket Events

| Event | Direction | Payload |
|---|---|---|
| `document:join` | Client → Server | `{ documentId }` |
| `document:leave` | Client → Server | `{ documentId }` |
| `document:joined` | Server → Client | `{ documentId }` |
| `block:update` | Client ↔ Peers | `{ documentId, blockId, content }` |
| `block:insert` | Client ↔ Peers | `{ documentId, type, content, order }` |
| `block:delete` | Client ↔ Peers | `{ documentId, blockId }` |
| `presence:update` | Client → Peers | `{ documentId, cursor }` |
| `presence:sync` | Server → Room | `{ users[] }` |

---

## Deployment

### Frontend → Vercel (Free Hobby tier)

1. Push repo to GitHub
2. Import project at [vercel.com/new](https://vercel.com/new)
3. Set root directory to `apps/frontend`
4. Add environment variables from `.env.example`
5. Deploy — Vercel auto-deploys on every push to `main`

### Backend + DB → Railway (Free Starter tier)

1. Create project at [railway.app](https://railway.app)
2. Add PostgreSQL service (auto-provisions `DATABASE_URL`)
3. Add backend service from GitHub, set root to `apps/backend`
4. Add all backend env vars
5. Railway auto-deploys on push

### CI/CD Secrets (GitHub)

Add these to Settings → Secrets → Actions:

| Secret | Description |
|---|---|
| `VERCEL_TOKEN` | Vercel personal access token |
| `VERCEL_ORG_ID` | From `.vercel/project.json` |
| `VERCEL_PROJECT_ID` | From `.vercel/project.json` |
| `RAILWAY_TOKEN` | Railway API token |

---

## Design System

Collabo's UI is inspired by Notion's design language.

- **Colors**: Near-monochromatic with one accent blue (`#2383E2`). Full dark mode.
- **Typography**: Inter (14px base, weight hierarchy only)
- **Spacing**: 4px base unit (4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px)
- **Radius**: 4px inputs/cards, 6px modals
- **Motion**: 150ms ease-out micro-interactions, 200ms panels

All design tokens are CSS custom properties at `:root`, extended into Tailwind's theme via `tailwind.config.ts`.

---

## Contributing

1. Fork and clone the repo
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Make changes, add tests
4. Run `pnpm lint && pnpm test`
5. Open a pull request against `main`

---

## License

MIT
