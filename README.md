# Keagan Herman | Full-Stack Software Engineer

A data-driven portfolio built with a focus on editorial design, high-performance interactions, and clean architecture.

## Design Philosophy
The **Observatorium** direction: a star-chart and astrolabe theme in gold and brass on charcoal and parchment.
- **Typography:** Cormorant Garamond for display, Cinzel for small-caps labels, Inter for body.
- **Colour:** ink `#231e11`, parchment `#f5efd8`, gold `#dcc89a`, brass `#b69a67`, ember accent `#c4573a`.
- **Motion:** CSS keyframes and scroll-driven reveals, all off under `prefers-reduced-motion`.

## 🛠️ Tech Stack
- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (configured via CSS `@theme`)
- **Animations:** Framer Motion (page and shared-element transitions) plus CSS keyframes
- **Data:** Managed via `src/data/content.json` for easy updates.

## ✨ Key Features
- **Astrolabe hero:** Rotating star-chart wheel with a light mouse parallax.
- **Scroll reveals:** Pure CSS, no JS.
- **Data-Driven:** All professional experience, skills, and projects are centralized in a single JSON schema.
- **Responsive & Performant:** Optimized for all devices while maintaining the core design integrity.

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
- `src/app/`: Next.js App Router and global styles.
- `src/components/`: Reusable UI components and section-specific layouts.
- `src/data/`: Centralized content (`content.json`).
- `src/types/`: TypeScript definitions for the content schema.

---
Built by [Keagan Herman](https://github.com/Keagan-Herman)
