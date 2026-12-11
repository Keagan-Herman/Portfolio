# Keagan Herman | Full-Stack Software Engineer

A multi-page, data-driven portfolio (Home, Work, About, Contact) built around the Observatorium star-chart design.

## What it is
A multi-page portfolio site (Home, Work, About, Contact) built with Next.js, TypeScript and Tailwind. Experience and projects are driven by a single JSON file, with animated page transitions and per-project screenshot galleries.

## Who it is for
Hiring managers and recruiters deciding whether to shortlist a full-stack engineer.

## Design Philosophy
The **Observatorium** direction: a star-chart and astrolabe theme in gold and brass on charcoal and parchment.
- **Typography:** Cormorant Garamond for display, Cinzel for small-caps labels, Inter for body.
- **Colour:** ink `#231e11`, parchment `#f5efd8`, gold `#dcc89a`, brass `#b69a67`, ember accent `#c4573a`.
- **Motion:** Framer Motion page and shared-element transitions, CSS keyframes and scroll-driven reveals, all off under `prefers-reduced-motion`.

## 🛠️ Tech Stack
- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (configured via CSS `@theme`)
- **Animations:** Framer Motion (page and shared-element transitions) plus CSS keyframes
- **Data:** Managed via `src/data/content.json` for easy updates.

## ✨ Key Features
- **Multi-page routes:** `/`, `/work`, `/work/[id]`, `/about`, `/contact`, with animated page transitions and a shared project device frame.
- **Eclipse hero intro:** CSS-only astrolabe intro under 3 seconds. It plays once per session and is skippable by click, key, scroll or the Skip intro button. Reduced motion shows the final state.
- **Project galleries:** Each project page has a viewfinder flip carousel of screenshots.
- **Scroll reveals:** Pure CSS, no JS.
- **Data-driven:** Experience, projects and galleries live in a single JSON schema.
- **Responsive:** Checked down to 320px wide.

## 🚀 Getting Started

### Prerequisites
- Node.js (Latest LTS recommended)
- npm

### Installation
```bash
npm install
```

### Development
Run the development server:
```bash
npm run dev
```

### Build
Generate a production-ready build:
```bash
npm run build
```

## 📂 Project Structure
- `src/app/`: Routes (`work`, `about`, `contact`), root layout and global styles.
- `src/components/layout/`: Nav, footer and page transitions.
- `src/components/sections/`: Page sections, including the hero intro.
- `src/components/ui/`: Device frame, carousel and small shared pieces.
- `public/projects/`: Project screenshots.
- `src/data/`: Centralized content (`content.json`).
- `src/types/`: TypeScript definitions for the content schema.

---
Built by [Keagan Herman](https://github.com/Keagan-Herman)
