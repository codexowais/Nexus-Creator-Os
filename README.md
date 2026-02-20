<div align="center">
  <h1>⚡ Nexus Creator OS</h1>
  <p><strong>Your Content Command Center</strong></p>
  <p>A unified platform for content creators to plan, create with AI, publish, and analyze content across Instagram, YouTube, and LinkedIn.</p>
  
  ![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
  ![Next.js](https://img.shields.io/badge/Next.js-15-black)
  ![NestJS](https://img.shields.io/badge/NestJS-10-red)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)
  ![Turborepo](https://img.shields.io/badge/Turborepo-2.1-purple)
</div>

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Web App (Next.js 15)                    │
│              Dashboard • Calendar • Composer • Analytics        │
└────────────────────────────┬────────────────────────────────────┘
                             │ REST API
┌────────────────────────────▼────────────────────────────────────┐
│                      API Gateway (NestJS)                       │
├──────────┬──────────┬──────────┬──────────┬──────────┬─────────┤
│   Auth   │  Posts   │ Channels │Analytics │    AI    │  Assets │
└──────────┴──────────┴──────────┴──────────┴──────────┴─────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
         PostgreSQL        Redis         S3/MinIO
           (data)         (cache/      (file store)
                          queues)
```

## Tech Stack

| Layer        | Technology                                      |
|--------------|-------------------------------------------------|
| Frontend     | Next.js 15, TypeScript, Tailwind CSS, shadcn/ui |
| Backend      | NestJS 10, TypeScript, Prisma ORM, BullMQ       |
| Database     | PostgreSQL 16                                   |
| Cache/Queue  | Redis 7                                         |
| Object Store | S3-compatible (MinIO for local dev)             |
| AI           | OpenAI API (with mock fallback)                 |
| Auth         | JWT + refresh tokens, bcrypt                    |
| Monorepo     | Turborepo + pnpm workspaces                     |

## Prerequisites

- **Node.js** 20+
- **pnpm** 9+
- **Docker & Docker Compose** (for local services)

## Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/codexowais/Nexus-Creator-Os.git
cd Nexus-Creator-Os

# 2. Install dependencies
pnpm install

# 3. Start infrastructure
docker compose up -d

# 4. Configure environment
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env

# 5. Push database schema
pnpm db:push

# 6. Seed demo data
pnpm db:seed

# 7. Start development servers
pnpm dev
```

Then open:
- **Web App**: http://localhost:3000
- **API**: http://localhost:3001/api
- **API Docs (Swagger)**: http://localhost:3001/api/docs
- **MinIO Console**: http://localhost:9001

**Demo credentials** (after seeding): `demo@nexus.app` / `password123`

## Environment Variables

### `apps/api/.env`

| Variable              | Description                      | Default                         |
|-----------------------|----------------------------------|---------------------------------|
| `DATABASE_URL`        | PostgreSQL connection string     | `postgresql://nexus:...`        |
| `REDIS_URL`           | Redis connection URL              | `redis://localhost:6379`        |
| `JWT_ACCESS_SECRET`   | JWT access token secret          | —                               |
| `JWT_REFRESH_SECRET`  | JWT refresh token secret         | —                               |
| `JWT_ACCESS_EXPIRY`   | Access token expiry              | `15m`                           |
| `JWT_REFRESH_EXPIRY`  | Refresh token expiry             | `7d`                            |
| `OPENAI_API_KEY`      | OpenAI API key (optional)        | Mock used if absent             |
| `OPENAI_MODEL`        | OpenAI model name                | `gpt-4o-mini`                   |
| `S3_ENDPOINT`         | S3/MinIO endpoint                | `http://localhost:9000`         |
| `PORT`                | API server port                  | `3001`                          |
| `CORS_ORIGIN`         | Allowed CORS origin              | `http://localhost:3000`         |

### `apps/web/.env`

| Variable               | Description     | Default                       |
|------------------------|-----------------|-------------------------------|
| `NEXT_PUBLIC_API_URL`  | Backend API URL | `http://localhost:3001/api`   |

## Project Structure

```
nexus-creator-os/
├── .github/workflows/ci.yml          # GitHub Actions CI
├── apps/
│   ├── web/                          # Next.js 15 frontend
│   │   ├── app/
│   │   │   ├── (auth)/               # Login, Register pages
│   │   │   ├── (dashboard)/          # All dashboard pages
│   │   │   └── page.tsx              # Landing page
│   │   ├── components/
│   │   │   ├── ui/                   # shadcn/ui components
│   │   │   ├── layout/               # Sidebar, Topbar
│   │   │   └── dashboard/            # Charts, stats cards
│   │   ├── lib/                      # API client, utils
│   │   ├── hooks/                    # Custom React hooks
│   │   └── types/                    # TypeScript types
│   │
│   └── api/                          # NestJS backend
│       ├── src/
│       │   ├── auth/                 # JWT authentication
│       │   ├── users/                # User management
│       │   ├── workspaces/           # Multi-tenant workspaces
│       │   ├── channels/             # Social media channels
│       │   ├── posts/                # Content + scheduling
│       │   ├── assets/               # Media library
│       │   ├── analytics/            # Metrics & reporting
│       │   ├── ai/                   # AI content generation
│       │   └── health/               # Health check
│       └── prisma/schema.prisma      # Database schema
│
├── packages/
│   └── shared/                       # Shared types & utilities
├── docker-compose.yml                # Local dev infrastructure
├── turbo.json                        # Turborepo config
└── pnpm-workspace.yaml               # pnpm workspaces
```

## Available Scripts

| Script           | Description                          |
|------------------|--------------------------------------|
| `pnpm dev`       | Start all apps in development mode   |
| `pnpm build`     | Build all apps for production        |
| `pnpm lint`      | Lint all packages                    |
| `pnpm typecheck` | Type-check all packages              |
| `pnpm test`      | Run all tests                        |
| `pnpm db:push`   | Push Prisma schema to database       |
| `pnpm db:seed`   | Seed demo data                       |
| `pnpm db:studio` | Open Prisma Studio                   |

## API Endpoints

| Method | Endpoint                        | Description               | Auth |
|--------|---------------------------------|---------------------------|------|
| POST   | `/api/auth/register`            | Register user + workspace | No   |
| POST   | `/api/auth/login`               | Login, get JWT tokens     | No   |
| POST   | `/api/auth/refresh`             | Refresh access token      | No   |
| GET    | `/api/auth/me`                  | Current user profile      | Yes  |
| GET    | `/api/workspaces`               | List user workspaces      | Yes  |
| POST   | `/api/workspaces`               | Create workspace          | Yes  |
| GET    | `/api/channels`                 | List connected channels   | Yes  |
| POST   | `/api/channels/connect`         | Connect social account    | Yes  |
| GET    | `/api/posts`                    | List posts                | Yes  |
| POST   | `/api/posts`                    | Create post               | Yes  |
| POST   | `/api/posts/:id/schedule`       | Schedule post             | Yes  |
| POST   | `/api/posts/:id/publish`        | Publish immediately       | Yes  |
| POST   | `/api/assets/upload`            | Upload media file         | Yes  |
| GET    | `/api/analytics/dashboard`      | KPI metrics               | Yes  |
| GET    | `/api/analytics/timeseries`     | Time-series data          | Yes  |
| POST   | `/api/ai/generate`              | Generate AI content       | Yes  |
| GET    | `/api/health`                   | Health check              | No   |

## Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add some amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

MIT License — see [LICENSE](LICENSE) for details.
