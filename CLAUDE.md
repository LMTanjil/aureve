# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Stack

Next.js 16 (App Router, **JavaScript only — no TypeScript**), React 19, Tailwind CSS v4 (via `@tailwindcss/turbopack`, no `tailwind.config`), PostgreSQL through Drizzle ORM + `pg`, JWT auth with `jose`. Package manager is **pnpm** (never npm/npx; use `pnpm dlx`). `@/*` resolves to the repo root.

## Commands

```bash
pnpm dev                 # dev server
pnpm build               # production build — also the main correctness check
pnpm lint                # eslint (flat config, next/core-web-vitals)
pnpm db:generate         # new SQL migration in ./drizzle after editing lib/db/schema.js
pnpm db:migrate          # apply migrations
pnpm db:push / db:studio # quick schema push / DB browser
pnpm db:seed             # upsert the initial catalogue (scripts/seed)
```

There is no test framework yet. Env vars live in `.env.local` (`DATABASE_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`); `drizzle.config.js` loads that file explicitly. pnpm 12 blocks dependency install scripts — approve them with `pnpm approve-builds <pkg>` (recorded under `allowBuilds` in `pnpm-workspace.yaml`).

## Next.js 16 specifics that bite

- `cacheComponents: true` is on. Anything reading `cookies()`/`headers()` (including `getCurrentUser`/`requireUser`) must render inside a `<Suspense>` boundary or the build fails. Same for client components using `useSearchParams` (see `app/(auth)/login/page.js`). Keep session reads out of layout top levels.
- Error boundaries receive `retry` (re-fetch and re-render) as well as `reset`. `app/(shop)/error.js` is the storefront's "Something went wrong" page, for example during a database outage. It renders inside the shop layout, so the header and footer stay. There is no `global-error.js` yet.
- Middleware is now `proxy.js` (exports `proxy`), running on the Node.js runtime. Treat it as an optimistic check only.

## Auth architecture

Two JWTs in httpOnly cookies, both HS256 with separate secrets:

- **Access** (`access_token`, 15 min, path `/`) — stateless; verified by signature only.
- **Refresh** (`refresh_token`, 7 days, path **`/api/auth`** only) — its `jti` is the primary key of a row in `refresh_tokens`, so it can be revoked.

Layering (keep these boundaries):

- `lib/auth/tokens.js` — sign/verify only, no DB and no `server-only`, because `proxy.js` imports it.
- `lib/auth/cookies.js` — cookie names/options, `setAuthCookies`/`clearAuthCookies` (operate on a `NextResponse`), `safeNextPath` (open-redirect guard for `?next=`; it lives in the dependency-free `lib/auth/safe-next.js`, so client components can import it, and is re-exported here).
- `lib/auth/session.js` — DB-backed `createSession`, `rotateSession`, `destroySession`, `revokeAllSessions`. Rotation is an atomic conditional `UPDATE … WHERE revoked_at IS NULL` that sets `replaced_by`. Presenting an already-rotated token within 30 s returns tokens for its successor (concurrent tabs/prefetches); later reuse revokes all of the user's sessions.
- `lib/auth/current-user.js` — the data-access layer: `getCurrentUser()` (React `cache`d, returns only public columns) and `requireUser(nextPath)`. **Authorization must happen here, next to the data — not just in `proxy.js`.**

Request flow for protected pages: `proxy.js` sees a missing or invalid access token → redirects to `GET /api/auth/refresh?next=…` → which rotates and redirects back, or clears cookies and goes to `/login?next=…`. `requireUser()` uses the same redirect as a fallback. Client components call the API through `apiFetch`/`apiJson` (`lib/api-client.js`), which on a 401 does one deduplicated `POST /api/auth/refresh` and retries.

To protect a new area: add the prefix to `PROTECTED_PREFIXES` **and** `config.matcher` in `proxy.js` (the matcher must be static literals), and call `requireUser()`/`getCurrentUser()` wherever its data is read.

## Search

There is no search page. In the header, `components/storefront/header-search.js` (client) expands the search icon into an input (leftward from md, across the header row below md) and shows a results dropdown under the header. It positions against the header row, which must stay `relative`, and fetches live results from the public `GET /api/search?q=` (`app/api/search/route.js`), which wraps `searchProducts` in `lib/storefront/catalog.js` (uncached, 2-character minimum, 8 results).

## Content pages

All copy below is **placeholder**: `[bracketed]` values must be filled in, and the legal text needs legal review before launch.

- `/legal/privacy|terms|cookies` (`lib/storefront/legal.js`) and `/help/shipping|returns|size-guide` (`lib/storefront/help.js`) render through `components/storefront/document-page.js`: numbered sections whose body blocks are a string (paragraph), `{ list }` or `{ table: { head, rows } }`.
- `/about`, `/stores` and `/careers` read from `lib/storefront/company.js` and open with `components/storefront/page-intro.js`.
- `/help/contact` takes its details from `CONTACT` in `legal.js`. `components/storefront/contact-form.js` validates on the client but isn't wired to a backend yet (its `send` is a TODO stub). Careers "Apply" links are `mailto:`.

## Design system

Visual reference for every token and primitive: `/design-system` (`app/design-system/page.js`, noindex). Update it when adding primitives. All tokens and primitives live in `app/globals.css` (Tailwind v4 CSS-first; there is no `tailwind.config`). The look is monochrome, editorial, square-cornered, light-weight type. Stay on-system:

- **Colors:** the default Tailwind palette is removed (`--color-*: initial`). Use only `canvas`, `surface`, `surface-strong`, `ink`, `ink-muted`, `ink-subtle`, `line`, `line-soft`, `line-strong`, `danger`, `scrim`, `white`, `black`. Dark mode flips the underlying CSS variables, so avoid `dark:` color variants.
- **Type:** Jost (`--font-jost`). Body defaults to 13px with 0.4px tracking. Use the role utilities `type-display`, `type-h1`…`type-h4` (fluid), `type-body-lg`, `type-body`, `type-caption`, `type-micro`, `type-eyebrow`. The `text-*` scale is trimmed to 2xs, xs, sm, base, lg…6xl. Headings are weight 300; never bold.
- **Layout:** `container-page` (1920 max + fluid gutter), `container-narrow`, `container-form`, `section`, `bleed`, `grid-layout` (12 col), `grid-products` (2 → 3 → 4 columns), `rail`, `media` + `aspect-portrait` (4:5 is the default image crop), `header-bar`. Fluid spacing tokens: `px-gutter`, `gap-grid`, `py-section`, `h-header`.
- **Components:** `btn` + `btn-primary` / `btn-secondary` / `btn-inverse` / `btn-ghost`, plus `btn-sm`, `btn-lg`, `btn-icon`, `btn-block`. Also `link`, `link-underline`, `link-muted`, `field-label`, `field`, `field-error`, `chip`, `badge`, `price`, `price-was`, `card`. These sit in the components layer, so utilities override them.
- **Borders and radius:** a bare `border` is a 1px `line` hairline. The radius scale is removed except `rounded-xs`; pills use `rounded-full` or `.chip` only.
- **Breakpoints:** md 768, lg 1024, xl 1280, 2xl 1440, 3xl 1920.

## Database

Schema in `lib/db/schema.js`: `users`, `refresh_tokens` (FK cascade), and the catalogue: `categories` 1→n `products` (FK restrict) 1→n `product_stock` (FK cascade, PK `(product_id, size)`, one row per size). Prices are integer cents; product `colors`/`images` are jsonb. There are no variants yet. `lib/storefront/catalog.js` is the catalogue data-access layer: cached (`'use cache'`, `cacheLife("minutes")`, tag `catalog`) and returning the storefront product shape (dollars, `sizes: [{label, stock}]`). Initial data comes from `pnpm db:seed` (`scripts/seed/`, idempotent, never overwrites existing stock). `pnpm build` needs a migrated and seeded DB, because product pages prerender from it. `lib/db/index.js` exports `db` built on a `pg` Pool that is cached on `globalThis` in dev. Change the schema → `pnpm db:generate` → commit the SQL in `./drizzle` → `pnpm db:migrate`. The database is Neon (project linked in `.neon`, services declared in `neon.ts`; `neon deploy` applies it and pulls env into `.env.local`). The app's `pg` Pool uses the pooled `DATABASE_URL`; `drizzle.config.js` prefers the direct `DATABASE_URL_UNPOOLED` for migrations. `neon.ts` is Neon's own config file. Don't import it from app code, which stays JS-only.
