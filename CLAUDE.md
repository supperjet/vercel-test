# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project overview

Default `create-next-app` scaffold on **Next.js 16.3.3** (App Router), React 19.2, TypeScript, and Tailwind CSS v4. Currently a single "Hello World" page — no data layer, API routes, or test setup yet.

## Commands

```bash
npm run dev      # start dev server (Turbopack, on by default in Next 16)
npm run build    # production build (Turbopack)
npm run start    # serve production build
npm run lint     # ESLint (flat config, see eslint.config.mjs)
npx next typegen # generate typed route helpers (PageProps/LayoutProps/RouteContext)
```

There is **no test runner or test script configured**. No `vitest`/`jest` config, no `test` script, no test files.

## This is NOT the Next.js you know

Next.js 16 has breaking changes from common training data. The authoritative docs are bundled at `node_modules/next/dist/docs/` — read the relevant guide there before writing Next.js code. Key changes:

- **Async request APIs (breaking):** `params` and `searchParams` on pages/layouts, plus `cookies()`, `headers()`, and `draftMode()`, are all Promises and must be `await`ed. Synchronous access is fully removed.
- **Typed route props:** Instead of `{ children: React.ReactNode }` / `{ params }`, use the generated helpers `PageProps<'/route'>`, `LayoutProps<'/route'>`, and `RouteContext<'/route'>` (see `app/layout.tsx`, which uses `LayoutProps<"/">`). Run `npx next typegen` to generate them.
- **`middleware` → `proxy`:** the file/function is renamed to `proxy` (e.g. `proxy.ts` exporting `export function proxy(request: Request)`). The `proxy` runtime is Node.js only — the `edge` runtime is not supported there.
- **Turbopack is the default** for both `next dev` and `next build`. No `--turbopack` flag needed; opt out with `--webpack`.
- **Caching APIs changed:** `revalidateTag(tag, profile)` now requires a `cacheLife` profile as a second argument; `updateTag`, `refresh`, `cacheLife`, `cacheTag` are new/stable (the `unstable_` prefix is gone).
- **PPR → `cacheComponents`:** the `experimental.ppr` flag is removed; opt in via `cacheComponents: true` in `next.config.ts`.
- **`next lint` removed** — lint runs through the `eslint` command / `eslint-config-next` flat config.

## Architecture

- **App Router, file-system routing** under `app/`. The root layout (`app/layout.tsx`) is required and owns the `<html>`/`<body>` tags plus global metadata and fonts (Geist via `next/font/google`).
- **Path alias:** `@/*` maps to the project root (configured in `tsconfig.json`). Import shared code as `@/lib/...`, `@/components/...`, etc.
- **Styling:** Tailwind CSS v4 via the `@tailwindcss/postcss` plugin — `globals.css` uses `@import "tailwindcss"` and an `@theme inline` block mapping theme tokens to CSS variables (`--background`/`--foreground`/`--font-geist-sans`/`--font-geist-mono`). No `tailwind.config.js` (v4 is CSS-first).
- **TypeScript path/type wiring:** `next-env.d.ts` is auto-generated and imports `.next/dev/types/routes.d.ts` and `root-params.d.ts`; do not edit it. `tsconfig.json` `include` also pulls in `.next/types/**`.
