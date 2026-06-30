# FloraVision

A TanStack Start (React + Vite + TypeScript) storefront for indoor plants.

## Tech Stack

| Layer | Library |
| --- | --- |
| Framework | [TanStack Start](https://tanstack.com/start) |
| Routing | [TanStack Router](https://tanstack.com/router) (file-based) |
| Data fetching | [TanStack Query](https://tanstack.com/query) |
| Styling | Tailwind CSS v4 |
| UI primitives | shadcn/ui (Radix UI) |
| Charts | Recharts |
| Forms | React Hook Form + Zod |
| Runtime | Cloudflare Workers (via Nitro) |

## Getting Started

```bash
# Install dependencies
npm install   # or bun install

# Start dev server
npm run dev

# Type-check
npx tsc --noEmit

# Lint
npm run lint

# Format
npm run format

# Production build
npm run build
```

## Routes

TanStack Start uses **file-based routing**. Every `.tsx` file inside `src/routes/`
defines a route. Do **not** create `src/pages/`, `src/routes/_app/index.tsx`, or
`app/layout.tsx` — those are Next.js / Remix conventions. The only root layout is
`src/routes/__root.tsx`.

| File | URL |
| --- | --- |
| `index.tsx` | `/` |
| `about.tsx` | `/about` |
| `users/index.tsx` | `/users` |
| `users/$id.tsx` | `/users/:id` (dynamic) |
| `posts/{-$category}.tsx` | `/posts/:category?` (optional segment) |
| `files/$.tsx` | `/files/*` (splat — read via `_splat` param) |
| `_layout.tsx` | layout route (renders children via `<Outlet />`) |
| `__root.tsx` | app shell — wraps every page; preserve `<Outlet />` |

`src/routeTree.gen.ts` and `src/routes/-routeTree.gen.ts` are auto-generated.
Do not edit them by hand.

## Project Structure

```
src/
├── assets/          Static images
├── components/
│   ├── floravision/ Page-specific components
│   └── ui/          shadcn/ui primitives
├── lib/
│   ├── error-capture.ts  Out-of-band SSR error capture for h3
│   ├── error-page.ts     Static HTML fallback error page
│   └── utils.ts          cn() helper
├── routes/
│   ├── __root.tsx   App shell (QueryClient, head, error/404 boundaries)
│   └── index.tsx    Home page
├── router.tsx       Router factory
├── routeTree.gen.ts Auto-generated route tree
└── styles.css       Tailwind v4 theme + global utilities
server.ts            SSR entry — wraps h3 to recover swallowed errors
start.ts             TanStack Start bootstrap + global error middleware
```

## Environment Variables

No runtime secrets are required for the default build. Add a `.env.local` file
(never commit it) for any future API keys.

## Newsletter Subscription

The footer subscribe form currently uses a client-side stub. Wire the
`handleSubscribe` function in `src/components/floravision/Footer.tsx` to a real
email API (e.g. Resend, Mailchimp) when ready.
