---
name: architecture
description: Where code goes in aureve and how to add it. Use before ANY code change (feature, bug fix, refactor, new page, API route, component, hook, or database table), even if the user does not mention architecture.
---

# aureve architecture

The full rules are in `CLAUDE.md`: stack, auth flow, Next 16 pitfalls, design tokens and the database. This skill covers where code goes and which file to copy. Don't scan the repo and don't write an architecture doc. If something here no longer matches the code, say so.

## Where things live

| What | Where |
|---|---|
| Storefront pages (shared header and footer) | `app/(shop)/<route>/page.js`, layout in `app/(shop)/layout.js`, errors in `app/(shop)/error.js` |
| Login and register (outside the shop layout) | `app/(auth)/` |
| API route handlers | `app/api/<name>/route.js`, auth endpoints under `app/api/auth/` |
| Optimistic route guard | `proxy.js` |
| Shared components | `components/` (`product-card.js`, `media.js`, `icons.js`) |
| Storefront and product components | `components/storefront/`, `components/product/` |
| Static content and placeholder copy | `lib/storefront/content.js`, `legal.js`, `help.js`, `company.js` |
| Catalogue data access (cached) | `lib/storefront/catalog.js`, with stock rules in `lib/storefront/stock.js` |
| Auth layers | `lib/auth/tokens.js` → `cookies.js` → `session.js` → `current-user.js` |
| Database client and schema | `lib/db/index.js`, `lib/db/schema.js`, migrations in `drizzle/`, seed in `scripts/seed/` |
| Input validation (zod) | `lib/validations/<feature>.js` |
| Client fetch to our API | `lib/api-client.js` (`apiFetch` / `apiJson`) |
| Price formatting | `lib/format.js` |
| Design tokens and primitives | `app/globals.css`, documented at `app/design-system/page.js` |
| React hooks | In the component file that uses them. Move to a shared file only when a second component needs one. |

## Hard rules

- **JavaScript only.** Use `.js` files, no TypeScript and no `.ts`, except Neon's own `neon.ts`, which app code never imports.
- **pnpm only.** Never npm or npx. Use `pnpm dlx` for one-off tools.
- **No new dependencies** without asking first, including dev dependencies.
- **Auth boundaries:**
  - `tokens.js` has no DB access and no `server-only`, because `proxy.js` imports it.
  - Authorization happens next to the data, with `requireUser()` or `getCurrentUser()`. `proxy.js` alone is never enough.
  - Every `?next=` value goes through `safeNextPath`.
- **`import "server-only"`** goes at the top of any module that touches `db`, secrets or password hashing.
- **Request-time data** (`params`, `cookies()`, `getCurrentUser`) is read inside `<Suspense>`, with a skeleton laid out like the page. Layouts and the header never read the session.
- **Mutations use route handlers**, not Server Actions:
  - Validate with zod `safeParse`.
  - Errors are `{ error, fields? }` with the right status: 400, 401, 409 and so on.
- **Catalogue reads go through `catalog.js`**, which is cached with tag `catalog`.
  - Reads keyed on user input stay uncached, as in `searchProducts`.
  - Checkout stock must be read uncached.
  - After a catalogue write, call `updateTag(CATALOG_TAG)`.
- **SQL uses Drizzle operators only.** Escape LIKE wildcards in user input the way `searchProducts` does.
- **Money:** integer cents in the DB, dollars in the storefront shape, displayed with `formatPrice`.
- **Unknown slugs** call `notFound()`.
- **Pages stay thin.** Copy lives in a `lib/storefront/*.js` data file, not inline.
- **Images** use `<Media>`. A new remote host also needs a `remotePatterns` entry in `next.config.mjs`.
- **Naming:**
  - Files are kebab-case.
  - Components are named exports (`export function X`).
  - Pages, layouts and route handlers use the default export or HTTP-verb exports Next expects.
- **Unfamiliar Next 16 API:** read `node_modules/next/dist/docs/` first (see `AGENTS.md`).
- **Git:** branch from `dev`, open a PR into `dev`. Never push to `main` or `dev`.

## Recipes

Before writing, tell the user which file you're copying and which files you'll create or change.

**New storefront page**
- **Static or content page:** copy `app/(shop)/about/page.js` (with `PageIntro`) and put its copy in `lib/storefront/company.js`.
- **Long-form help or legal document:** copy `app/(shop)/help/shipping/page.js`, which renders `DocumentPage`.
- **Catalogue listing with no params:** copy `app/(shop)/shop/new-in/page.js`.
- **Dynamic `[slug]` page:** copy `app/(shop)/shop/[category]/page.js`. It has `generateStaticParams`, `generateMetadata`, reads params inside `Suspense`, renders a skeleton, and calls `notFound()`.
- **Navigation:** add links to `PRIMARY_NAV` or `FOOTER_NAV` in `lib/storefront/content.js`.

**New API route**
- **Public read:** copy `app/api/search/route.js`. Return only the fields the client needs, and add `Cache-Control: no-store` for responses based on user input.
- **Public write:** copy `app/api/auth/register/route.js`:
  - `request.json().catch(() => null)`
  - a zod schema in `lib/validations/`
  - `formatZodError`
  - mapping known DB errors (e.g. `23505`) to 4xx responses.
- **Protected:** copy `app/api/auth/me/route.js`:
  - Call `getCurrentUser()`, and return `401 { error: "Unauthorized" }` if there's no user.
  - Filter every query by `user.id`.
  - Clients call it with `apiJson`, which refreshes the session once on a 401.
  - `proxy.js` doesn't match `/api`, so the handler's own check is the only guard.

**Protecting a new area**
- Copy `app/(shop)/profile/page.js`: `requireUser("/<path>")` inside `Suspense`, and `robots: { index: false }`.
- In `proxy.js`, add the prefix to `PROTECTED_PREFIXES` **and** a static literal to `config.matcher`.

**Changing the database**
1. Edit `lib/db/schema.js`, following the existing tables (uuid ids, `timestamps`, `updatedAt()`, cents, check constraints).
2. Run `pnpm db:generate`, review the SQL in `drizzle/`, commit it, then run `pnpm db:migrate`. Don't use `db:push` for real changes.
3. Put reads and writes in a `server-only` module under `lib/`, never inline in pages. Catalogue tables use `catalog.js`.
4. If the seed data changes, update `scripts/seed/catalog-data.mjs`.

**New or changed UI:** hand over to the `build-ui` skill for the visual work and responsive checks. The data and route rules above still apply.

**Fixing a bug:**
- Reproduce it.
- Find the root cause.
- Make the smallest change that fixes it.
- Don't refactor, rename or restyle anything nearby.
- Say what caused it and how you verified the fix.

## When the existing pattern is bad

Don't silently copy it, and don't silently replace it. Explain the problem in plain words, suggest a fix and ask the user which to follow. If two patterns compete, recommend one and ask.

Never copy a security problem into new code. This includes SQL built from input, missing auth checks, unchecked redirects, secrets in client code, and `dangerouslySetInnerHTML` without escaping. Write the new code safely and report the old problem.

## Before you finish

1. Run `pnpm lint` and `pnpm build`. The build prerenders from the DB, so if it fails only on the DB connection, report "build not verified".
2. Compare your diff with the example file you copied: same structure, naming, error shape and Suspense placement.
3. Before pushing or opening a PR, run the `code-reviewer` agent.
   - Only after `VERDICT: PASS`, run `git rev-parse HEAD > .claude/.reviewed`.
   - Then push the branch and open a PR into `dev`.
   - On `FAIL`, fix the blockers and review again.
4. Report what changed, which example you followed, and anything you couldn't verify.
