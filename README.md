# IPS Manpower

Marketing site for IPS Manpower, built with Next.js and deployed as a static site
to GitHub Pages at [www.ipsmanpower.com](https://www.ipsmanpower.com).

## Tech stack

- **Next.js 16** (App Router, static export)
- **React 19** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (Radix primitives)
- **framer-motion** for animation

## Getting started

Requires Node.js 20.9+ (CI builds on Node 22).

```sh
npm install
npm run dev      # http://localhost:8080
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server on port 8080 |
| `npm run build` | Produce the static site in `out/` |
| `npm start` | Serve a production build (not used for deployment) |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
  app/         Next.js App Router — one folder per route, each page.tsx
               sets its own metadata and renders a screen component
  screens/     Page-level components (the body of each route)
  components/  Shared components; components/ui is shadcn/ui
  hooks/       Shared hooks
  lib/         Utilities
public/        Static assets, plus CNAME and .nojekyll for GitHub Pages
```

Routes live in `src/app`. Because the site is statically exported, every route is
prerendered to HTML at build time; `src/app/not-found.tsx` becomes `out/404.html`,
which GitHub Pages serves for unknown paths.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs
`npm run build` and publishes the exported `out/` directory to GitHub Pages.

The site is statically exported (`output: "export"` in `next.config.mjs`), so
server-only Next.js features — API routes, server actions, ISR, middleware and
the Image Optimization API — are not available. `next/image` is configured with
`unoptimized: true` for the same reason.
