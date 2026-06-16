# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development

```bash
bun run dev          # Start dev server
bun run build        # Production build
bun run build:dev    # Development-mode build
bun run preview      # Preview production build
bun run lint         # ESLint
bun run format       # Prettier
```

## Architecture

This is a **TanStack Start** SSR app deployed to **Cloudflare Workers** via Nitro. It uses React 19, TanStack Router (file-based), TanStack Query, Tailwind CSS v4, and shadcn/ui (new-york style). The package manager is **Bun**.

### Routing (TanStack Start file-based)

- Every `.tsx` file in `src/routes/` is a route — **no** `pages/`, `_app/`, or `app/layout.tsx`.
- `src/routes/__root.tsx` is the app shell — it wraps every page with `<SiteHeader>`, `<Outlet />`, and `<SiteFooter>`.
- `src/routeTree.gen.ts` is auto-generated; never edit it by hand.
- `src/router.tsx` creates the router with a `QueryClient` in route context.

### Request lifecycle

1. `src/server.ts` — Custom SSR entry that catches errors h3 swallows. It imports `@tanstack/react-start/server-entry` and wraps its `fetch` handler.
2. `src/start.ts` — Creates the TanStack Start app instance with error middleware.
3. Root route renders `<QueryClientProvider>` → `<SiteHeader>` → `<Outlet />` → `<SiteFooter>`.

### Server-only code

- Files ending in `.server.ts` are never bundled to the client (e.g., `src/lib/config.server.ts`).
- `createServerFn` from `@tanstack/react-start` defines RPC-style server functions callable from the client. Module-level code in these files still ships to the client; put truly server-only helpers in `.server.ts` files.
- `import.meta.env.VITE_*` is public and ships to the browser — never store secrets here.

### Cloudflare Workers env

Module-scope `process.env` reads return `undefined` on Cloudflare Workers. Always read `process.env` inside a function/handler body so it resolves per-request.

### Error handling

- `src/lib/error-capture.ts` — Captures errors from `error`/`unhandledrejection` events so `server.ts` can recover stack traces that h3 swallows.
- `src/lib/error-page.ts` — Renders a static HTML error page for catastrophic SSR failures.
- `src/lib/lovable-error-reporting.ts` — Reports errors from React error boundaries to Lovable's error telemetry.
- The root route defines both `notFoundComponent` (404) and `errorComponent` (boundary).

### Content layer (markdown-driven)

All site copy lives as structured TypeScript objects in `src/content/` — **no hardcoded strings in components, no CMS**:

| File | What it holds |
|---|---|
| `src/content/profile.ts` | Hero, portrait, stats, highlights, quote |
| `src/content/navigation.ts` | Nav items, footer nav, UI labels |
| `src/content/site.ts` | Section headings, footer, error-page copy |
| `src/content/seo.ts` | Per-page meta/OG/Twitter tags |
| `src/content/research.ts` | Research interests & descriptions |
| `src/content/projects.ts` | Funded projects |
| `src/content/publications.ts` | Peer-reviewed papers, book chapters, reports |
| `src/content/awards.ts` | Awards & recognitions |
| `src/content/blog.ts` | Blog posts |
| `src/content/resources.ts` | Resource links |
| `src/content/contact.ts` | Contact info & social profiles |
| `src/content/conferences.ts` | Conference presentations |

Each content file is a plain object export. Access is through thin getter helpers in `src/lib/content/`:

```ts
// Example: src/lib/content/getProfile.ts
import { profile } from "@/content/profile";
export function getProfile() { return profile; }
```

`src/lib/content/index.ts` re-exports all getters. Components import from `@/lib/content`:

```ts
import { getProfile, getNavigation } from "@/lib/content";
const profile = getProfile();
```

To edit site copy, change the relevant file in `src/content/` — components need no changes.

### UI

- shadcn/ui components live in `src/components/ui/` with the `new-york` style variant.
- `src/lib/utils.ts` exports the standard `cn()` helper (clsx + tailwind-merge).
- Custom design tokens in `src/styles.css`: `--ink`, `--ink-soft`, `--paper`, `--rule`, `--gold` for the academic "Navy Trust" palette.
- Custom utilities: `container-prose` (max-width wrapper), `eyebrow` (small uppercase label), `rule-divider`.
- Fonts: Lora (serif, headings), Nunito Sans (sans-serif, body).
