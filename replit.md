# PDFKaam

India's most user-friendly PDF tool — a SaaS web app for editing, converting, merging, and compressing PDFs with tiered tools, ad-gated downloads, and UPI payments.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm --filter @workspace/pdfkaam run dev` — run the frontend
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, shadcn/ui, framer-motion, react-dropzone, wouter
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — API contract (source of truth)
- `lib/db/src/schema/` — DB tables: sessions, tasks, users
- `artifacts/api-server/src/routes/` — sessions, tools, tasks, dashboard, health
- `artifacts/pdfkaam/src/pages/` — Home, Tools, ToolDetail, Login, SignUp, Dashboard, Pricing
- `artifacts/pdfkaam/src/components/` — Header, Footer, Layout, UploadZone, ToolCard, DownloadModal, SessionWarning

## Architecture decisions

- Tools are statically defined in `routes/tools.ts` (no DB table for now) — 25 tools across basic/mid/ai tiers
- Anonymous sessions use UUID stored in localStorage; session is created/cleaned via API
- Task processing is simulated with a 3-second setTimeout completing tasks (real PDF processing would use a queue)
- Basic tier tools auto-unlock; mid/ai require ad watching or ₹29 payment
- Download modal handles ad countdown state machine (ad 1 of N, circular timer, etc.)
- Language selector stores preference in localStorage; UI translations are in-component

## Product

- 25 PDF tools across 3 tiers: Basic (free), Mid (1 ad or ₹29), AI (3 ads or ₹29)
- Anonymous sessions with automatic file cleanup on page leave
- Download modal with ad-watching flow and Razorpay payment option
- Dashboard for logged-in users with task history and wallet balance
- Pricing page with Pay Per Task, Monthly Pro (₹199), and Lifetime (₹999) plans
- Indian language selector (10 languages)

## Gotchas

- Always run codegen after changing `openapi.yaml`: `pnpm --filter @workspace/api-spec run codegen`
- Always run DB push after schema changes: `pnpm --filter @workspace/db run push`
- For real payment integration: add `NEXT_PUBLIC_RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` env vars
- For AI tools: add `OPENROUTER_API_KEY` env var

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
