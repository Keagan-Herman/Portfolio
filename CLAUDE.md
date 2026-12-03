# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Dev server (Next.js, port 3000)
npm run build    # Production build
npm run lint     # ESLint via next's config
```

No test suite is configured.

## Architecture

Multi-page portfolio: **Next.js 15+ App Router** + **TypeScript** + **Tailwind CSS v4** + **Framer Motion**. Routes: `/`, `/work`, `/work/[id]`, `/about`, `/contact`. Page transitions and the shared project device frame (`layoutId`) live in `src/components/layout/PageTransition.tsx` and `src/components/ui/DeviceFrame.tsx`. Ambient motion (stars, wheel, marquee) is still CSS keyframes plus `HeroWheel`.

All content lives in `src/data/content.json`, typed by `src/types/content.ts`. Section components import directly from JSON, no API, no server fetches. Project screenshots live in `public/projects/`.

`src/app/layout.tsx` wraps every page in `SiteNav`, `PageTransition` and `SiteFooter`. Home is Hero + TechMarquee, Work is the project list, project pages are `work/[id]`, About is About + disciplines + Experience, Contact is the dark contact section.

Tailwind v4 is configured via CSS `@theme inline` in `src/app/globals.css`, no `tailwind.config.*`. Tokens: `ink`, `parchment`, `sand`, `gold`, `brass`, `bronze`, `umber`, `rust`, `ember`; fonts `font-display` (Cormorant Garamond), `font-label` (Cinzel), `font-sans` (Inter). Use `cn()` from `src/lib/utils.ts` for class composition.

## Design constraints

- Direction is the "Observatorium" star-chart design (dark charcoal hero, parchment sections, gold and brass accents, Roman numeral section labels). Source of truth is the design canvas it was ported from.
- Use token classes, not raw hex, in components.
- Scroll reveals use the `.reveal` class (CSS `animation-timeline: view()`), progressive enhancement only.
- `prefers-reduced-motion` is handled globally in `globals.css` (animations and transitions off) and in `HeroWheel`.
