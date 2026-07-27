# David Nyarko — Executive Portfolio

A premium, executive-level technical portfolio built with **Next.js 16 (App Router)**, **TypeScript**,
and **Tailwind CSS v4**. Rebuilt from the original Figma Make single-file prototype into a proper,
production-grade codebase.

## Stack

- **Next.js 16** — App Router, static generation
- **TypeScript** — strict mode
- **Tailwind CSS v4** — CSS-first theme config (`app/globals.css`)
- **lucide-react** — icon set

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint     # ESLint
```

## Project structure

```
app/
  layout.tsx          Root layout — metadata, fonts, SEO
  page.tsx             Assembles every section in order
  globals.css          Design tokens (colors, fonts) and base styles

components/
  layout/               SideNav, ScrollTopButton, ScrollProgressBar (client components)
  ui/                    Shared primitives — SectionHeading, MetricCard, CheckList,
                         DetailCards, ProjectHeader, PageShell, PageIndex, etc.
  sections/              One component per page section (Cover, ExecutiveSummary, …)
  sections/projects/     One component per case study (six projects)

lib/
  data.ts               All copy and content — single source of truth
  types.ts               Shared TypeScript interfaces
  accent.ts               Static Tailwind class map per accent color (JIT-safe)
  sections.ts             Section registry used by the side nav / scroll-spy
```

Content lives entirely in `lib/data.ts`. To update copy, stats, project details, or contact
info, edit that file — no component code needs to change.

## What changed from the original prototype

The original was a single 2,000-line file with everything — icons, layout, and copy — inlined
as `style={{ ... }}` objects, with no responsive behavior below desktop width. This rebuild:

- Splits every page section and shared pattern into its own typed component
- Moves all content into a typed data layer (`lib/data.ts`, `lib/types.ts`)
- Replaces inline styles with Tailwind utility classes and CSS design tokens
- Adds real responsive layouts (mobile → desktop) for every section, including the
  architecture diagrams and multi-column grids
- Adds semantic HTML, focus-visible states, and `prefers-reduced-motion` support
- Adds SEO metadata (Open Graph, Twitter cards, structured title template)
- Replaces the hand-drawn SVG icon set with `lucide-react`
- Removes the `Math.random()` QR placeholder (which would cause a server/client hydration
  mismatch in Next.js) in favor of a fixed, deterministic pattern

## Fonts

This project ships with a system font stack (see the comment in `app/globals.css`) so it
builds with zero network dependency. For production, switch to `next/font/google` for Inter
and JetBrains Mono — instructions are inlined in `app/globals.css`.

## Deploying

Push to a Git repository and import it on [Vercel](https://vercel.com/new), or run
`npm run build && npm run start` on any Node.js host.
# portfolio
