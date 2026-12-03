---
name: performance-fixes
description: Design spec for fixing all performance issues found in the June 2026 performance review of the portfolio site
metadata:
  type: project
---

# Performance Fixes — Design Spec

**Date:** 2026-06-13  
**Scope:** All findings from the performance review, executed as a single ordered pass (Option A).

---

## 1. CustomCursor — Event Listener Churn (Critical)

**File:** `src/components/ui/CustomCursor.tsx:81`

**Problem:** `isVisible` and `magneticElement` are React state values in the `useEffect` dependency array. Every time the cursor enters a link or leaves the window, React tears down and re-registers all 6 global event listeners (`mousemove`, `mouseover`, `mousedown`, `mouseup`, `mouseleave`, `mouseenter`) in the same frame. This creates a window where no listener is attached and the cursor freezes mid-movement.

**Fix:**
- Convert `isVisible` and `magneticElement` from `useState` to `useRef`.
- The `mousemove` handler writes `isVisibleRef.current = true` instead of calling `setIsVisible`.
- The `mouseover` handler writes `magneticElementRef.current = element` instead of `setMagneticElement`.
- Remove `mouseX`, `mouseY`, `isVisible`, `magneticElement` from the effect dependency array — the effect runs once on mount.
- The `animate` props on the cursor ring and dot continue to read from the state equivalents. Since Framer Motion's `animate` is already reactive, we keep `isHovering`, `isClicking` as state (they drive visual animations), but `isVisible` and `magneticElement` become refs since they're read only inside the handler closure, not in JSX.

**Constraint:** `isHovering` and `isClicking` remain as state because they drive `animate` props on `motion.div` elements and must trigger re-renders to update the visual.

---

## 2. Render Efficiency — Hoisting Literals

**Files:** `src/components/sections/AboutSection.tsx`, `HeroSection.tsx`, `ExperienceSection.tsx`, `src/components/layout/Colophon.tsx`

**Problem:** Variant objects, date strings, and data arrays are allocated as new objects on every render. For scroll-driven components (`HeroSection`, `AboutSection`) this means allocation on every scroll tick.

**Fixes:**

### AboutSection
Hoist 6 inline variant objects to module-level constants:
- `aboutContainerVariants` — the container `motion.div`
- `aboutLabelVariants` — the `mono-label` span
- `aboutHeadingVariants` — the `h2`
- `aboutCalloutVariants` — the callout block
- `aboutParagraphVariants` — the body paragraphs (shared across `.map()` iterations)

### HeroSection
- Move `new Date().toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }).toUpperCase()` to a module-level constant `const HERO_DATE`.
- Move the stats array `[["Years in production", "2+"], ...]` to a module-level constant `const HERO_STATS`.

### ExperienceSection
- Move `new Date().getFullYear()` to a module-level constant `const CURRENT_YEAR`.

### Colophon
- Move `new Date().getFullYear()` to `CURRENT_YEAR` (same pattern, local to file).

---

## 3. PaperTexture — Compositor Layer Reduction

**File:** `src/components/PaperTexture.tsx:22`

**Problem:** The animated grain `div` is `inset-[-200%] w-[400%] h-[400%]` — 16× the viewport on the compositor. At 1440p this is ~23 000 × 14 400 px.

**Fix:** Reduce to `inset-[-50%] w-[200%] h-[200%]`. The `animate-grain` animation uses `steps(10)` with a translate transform — total travel needed is ~30% of viewport. A 200% × 200% element with `inset-[-50%]` provides enough margin for the full animation cycle at ¼ the compositor surface area. No visual change at 0.02 opacity.

---

## 4. "use client" Removals — Server Component Promotion

**Files:** `src/components/layout/GlobalFilters.tsx`, `src/components/PaperTexture.tsx`, `src/components/layout/Colophon.tsx`

**Problem:** All three components have `"use client"` but contain no hooks, event handlers, or browser APIs. They participate in client-side hydration unnecessarily.

**Fix:** Remove the `"use client"` directive from each file. They become Server Components automatically. `Colophon`'s `new Date()` call (fixed in Section 2 to a module constant) is valid in a Server Component.

**Note:** `PaperTexture` references `'/textures/natural-paper.png'` as a CSS `background-image` string value — this is fine in a Server Component.

---

## 5. Font Loading Audit

**File:** `src/app/layout.tsx`

**Problem:** ~16 font files are loaded. Several weights are unused.

**Confirmed by grep:** No `font-light`, `font-medium`, or `font-semibold` utility appears anywhere in `src/`. `font-normal` IS used with `font-playfair` (AboutSection:81, EducationSection:48), so Playfair 400 cannot be dropped.

**Confirmed cuts:**
- **Cormorant_Garamond:** drop `300` (light) and `600` (semibold) → keep `["400", "500", "700"]` + `["normal", "italic"]`
- **Playfair_Display:** no change — 400 normal and italic are both used
- **DM_Mono:** drop `"300"` (light) → keep `["400", "500"]`

Expected savings: 5 font requests (~80–100 KB).

---

## 6. OG Image Generation

**Files:** `src/app/opengraph-image.tsx` (new), `src/app/layout.tsx` (remove manual og entry)

**Problem:** `public/og-image.png` is 0 bytes. Social sharing cards are broken.

**Fix:**
- Create `src/app/opengraph-image.tsx` using `ImageResponse` from `next/og`.
- Dimensions: 1200 × 630.
- Design: `#111009` background, "Keagan Herman" in large display text (white), role subtitle in terracotta, a terracotta rule line, monospace URL at bottom. Matches ink/paper/terracotta brand.
- Remove the manual `images` array from the `openGraph` and `twitter` metadata in `layout.tsx` — Next.js auto-discovers file-based OG images.
- Delete `public/og-image.png`.

---

## 7. PNG → WebP Conversion

**Files:** `public/textures/natural-paper.png` (99 KB), `public/textures/paper-fibers.png` (71 KB), `src/components/PaperTexture.tsx`

**Problem:** PNG format for noise textures is unnecessarily large.

**Fix:**
- Run a one-off Node conversion script using `sharp` (transitive Next.js dependency).
- Output `public/textures/natural-paper.webp` and `public/textures/paper-fibers.webp`.
- Update the `bg-[url('/textures/natural-paper.png')]` reference in `PaperTexture.tsx` to `.webp`.
- Delete the original `.png` files.

Expected savings: ~60–80 KB.

---

## Execution Order

1. CustomCursor ref migration
2. Hoist variant objects (AboutSection)
3. Hoist date/stats literals (HeroSection, ExperienceSection, Colophon)
4. PaperTexture compositor size reduction
5. Remove `"use client"` from GlobalFilters, PaperTexture, Colophon
6. Font weight audit grep → prune layout.tsx
7. OG image — create `opengraph-image.tsx`, remove manual og entries, delete empty PNG
8. PNG → WebP conversion script + update CSS reference

---

## Success Criteria

- `mousemove` effect dependency array is empty (or contains only stable refs).
- No variant object literals inside `.map()` callbacks or JSX.
- No `new Date()` calls inside component render scope.
- Grain div is `w-[200%] h-[200%]` with `inset-[-50%]`.
- `GlobalFilters`, `PaperTexture`, `Colophon` have no `"use client"` directive.
- `layout.tsx` font config loads ≤ 10 font files total.
- `src/app/opengraph-image.tsx` exists and returns a valid `ImageResponse`.
- `public/og-image.png` is deleted.
- `public/textures/*.webp` files exist; `*.png` textures are deleted.
- `npm run build` passes with no type errors.
