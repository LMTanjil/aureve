# Aureve

Next.js 16 (App Router, JavaScript) · Tailwind CSS v4 · PostgreSQL via Drizzle ORM · JWT auth with access + refresh tokens.

## Setup

```bash
pnpm install
cp .env.example .env.local   # fill in DATABASE_URL and the two JWT secrets
pnpm db:migrate              # apply migrations in ./drizzle
pnpm dev
```

## Scripts

| Script             | What it does                                         |
| ------------------ | ---------------------------------------------------- |
| `pnpm dev`         | Dev server                                           |
| `pnpm build`       | Production build                                     |
| `pnpm db:generate` | Create a migration after editing `lib/db/schema.js`  |
| `pnpm db:migrate`  | Apply pending migrations                             |
| `pnpm db:push`     | Push schema directly (quick local prototyping)       |
| `pnpm db:studio`   | Drizzle Studio (DB browser)                          |

## Auth

| Token   | Lifetime | Storage                                                      |
| ------- | -------- | ------------------------------------------------------------ |
| Access  | 15 min   | `access_token` httpOnly cookie, path `/`                      |
| Refresh | 7 days   | `refresh_token` httpOnly cookie, path `/api/auth` only; `jti` stored in `refresh_tokens` |

- **Endpoints:** `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `POST|GET /api/auth/refresh`.
- **Rotation:** every refresh revokes the old token and issues a new one. Reusing a revoked token revokes all of that user's sessions (theft detection). Reuse within 30 s is treated as a concurrent request and gets the current session.
- **Pages:** `proxy.js` checks the access JWT (no DB). If it's expired on a protected route, the visitor goes to `GET /api/auth/refresh?next=…`, which rotates and redirects back or sends them to `/login`.
- **Server code:** use `getCurrentUser()` / `requireUser()` from `lib/auth/current-user.js`. With Cache Components enabled, components that read the session must be inside `<Suspense>`.
- **Client code:** call your API with `apiFetch` / `apiJson` from `lib/api-client.js`. They refresh automatically on a 401 and retry the request.
- **Protecting more routes:** add prefixes to `PROTECTED_PREFIXES` and `config.matcher` in `proxy.js`, *and* call `requireUser()` (or `getCurrentUser()` in route handlers) where the data is read.

## Moving to Neon

Point `DATABASE_URL` at Neon's **pooled** connection string (`…-pooler…neon.tech/…?sslmode=require`) and run `pnpm db:migrate`. The `pg` driver works unchanged.
