# PRC Shop — Artisan Coffee Roasters

> Full-stack specialty coffee e-commerce showcase combining a timeline-driven video hero, 240-frame scroll-synchronized HTML5 Canvas animation, Express REST API, and SQLite (`better-sqlite3`) persistence.

![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?style=flat-square&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-better--sqlite3-003b57?style=flat-square&logo=sqlite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-Apache--2.0-blue?style=flat-square)

> **Demo Notice:** This is a technical showcase and demo storefront. No real payments, shipping, or commercial transactions occur.

---

## Preview

![Live Walkthrough Demo](docs/demo.gif)

| Timeline Video Hero | Interactive Product Catalog |
|---|---|
| ![Hero Preview](docs/preview-hero.png) | ![Shop Preview](docs/preview-shop.png) |

---

## Key Features

- **Timeline-Driven Video Hero**: Staged UI reveals synchronized with `video.currentTime` (`public/video/Coffee Video.mp4`).
- **240-Frame Scroll-Scrubbed Canvas**: Priority-preloaded sequential frames (`public/images/coffee/ezgif-frame-001.jpg`..`240.jpg`) rendered smoothly on scroll (`src/components/scrollytelling/`).
- **Interactive Cart & Checkout**: Three signature coffee blends (`src/data/products.ts`), animated price transitions (`@number-flow/react`), and multi-step checkout flow.
- **Full-Stack Express + SQLite Backend (`server.ts`)**:
  - Salted `crypto.scryptSync` password hashing + `crypto.timingSafeEqual` verification (`/api/signup`, `/api/login`).
  - Session tokens (`x-session-token`) with 24-hour expiration TTL and automatic cleanup.
  - Auth-guarded order creation, user-scoped order history, and status progression (`/api/orders`, `/api/orders/:userId`, `/api/orders/:id/status`).
  - IP rate limiting (`10` auth attempts / `15` min), origin-restricted CORS (`ALLOWED_ORIGIN`), and HTTP security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`).

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, TypeScript 5.8, Tailwind CSS v4 |
| **Motion & UI** | Motion (`motion/react`), Framer Motion, Radix UI, Lucide React, `@number-flow/react` |
| **Backend** | Express 4, `tsx`, Node.js `crypto` |
| **Database** | SQLite via `better-sqlite3` |
| **Build Tool** | Vite 6 (`@tailwindcss/vite`) |

---

## Project Structure

```text
prc-shop-coffee/
├── .opencode/skills/
│   └── setup-prc-shop-coffee/
│       └── SKILL.md                    # Interactive AI setup interview skill
├── docs/                               # README walkthrough GIF & preview screenshots
├── public/
│   ├── images/
│   │   ├── coffee/                     # 240 sequential canvas frames
│   │   └── demo-avatar.svg             # Default user avatar
│   └── video/Coffee Video.mp4          # Hero background video
├── src/
│   ├── components/
│   │   ├── blocks/                     # Hero, Location, Contact, Subscription
│   │   ├── scrollytelling/             # CanvasScrollEngine, Footer, CTA
│   │   └── ui/                         # Radix primitives, Checkout, Auth, Profile
│   ├── data/products.ts
│   └── App.tsx                         # Main storefront & view router
├── server.ts                           # Express API + SQLite + Vite middleware
├── ATTRIBUTIONS.md                     # Asset & showcase media disclosures
├── LICENSE                             # Apache License 2.0
├── .env.example
├── .gitignore                          # Excludes .env*, *.db, dist/, node_modules/
├── index.html
├── package.json
└── vite.config.ts
```

---

## Prerequisites

- **Node.js** `20.x` or `22.x` LTS and **npm**
- **Native Build Tools** (only if prebuilt binaries for `better-sqlite3` are unavailable for your OS/Node ABI):
  - **Windows:** Visual Studio Build Tools (*Desktop development with C++*)
  - **macOS:** Xcode Command Line Tools (`xcode-select --install`)
  - **Linux:** `build-essential` and `python3`

---

## Quick Start

```bash
git clone <your-repo-url> prc-shop-coffee
cd prc-shop-coffee
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser. On first run, `server.ts` automatically creates a fresh local `database.db` (ignored by Git).

---

## Configuration

| Variable | Required | Default | Description |
|---|---|---|---|
| `PORT` | No | `3000` | Port for Express API + Vite server |
| `ALLOWED_ORIGIN` | No | `http://localhost:<PORT>` | Allowed CORS origin for API requests |

To customize locally:
```bash
cp .env.example .env
```
Never commit `.env` or `database.db` (both are excluded in `.gitignore`).

---

## Available Scripts

| Script | Command | Description |
|---|---|---|
| Full-Stack Dev | `npm run dev` | Runs Express API + Vite middleware on `http://localhost:3000` |
| Production Build | `npm run build` | Builds frontend bundle to `dist/` |
| Static Preview | `npm run preview` | Previews `dist/` only (**no `/api/*` backend**) |
| Type Check | `npm run lint` | Runs `tsc --noEmit` |
| Clean | `npm run clean` | Cross-platform removal of `dist/` |
| Production Server | `NODE_ENV=production npx tsx server.ts` | Serves `dist/` and `/api/*` via Express |

---

## OpenCode AI Setup Skill

This repository includes an interactive OpenCode skill at [`.opencode/skills/setup-prc-shop-coffee/SKILL.md`](.opencode/skills/setup-prc-shop-coffee/SKILL.md).

When cloned and opened in OpenCode, the skill instructs the agent to **interview you first before starting the server**—collecting your store name, contact info, custom hero video/canvas frames/product catalog, and `PORT` / `ALLOWED_ORIGIN` preferences—before verifying TypeScript, building, and launching safely.

---

## Troubleshooting & Limitations

- **Auth or order endpoints return 404 under `npm run preview`**: `vite preview` serves static files only. Always use `npm run dev` or `NODE_ENV=production npx tsx server.ts`.
- **`better-sqlite3` native load error**: Install OS C++ build tools for your Node version and run `npm rebuild better-sqlite3`.
- **In-memory session store**: Active tokens reset when the Express server restarts (intended for local/demo usage; back with SQLite/Redis for production).
- **Testing & audit notes**: No automated test suite is configured; `npm audit` reports `0` critical/high and `2` low/moderate transitive advisories (`esbuild` dev server via `tsx`, `qs` via Express 4).

---

## Licensing & Media Disclosures

- **Repository Code (`Apache-2.0`):** Original source code is licensed under the [Apache License, Version 2.0](LICENSE) (consistent with `// @license SPDX-License-Identifier: Apache-2.0` in [`src/App.tsx`](src/App.tsx)).
- **Showcase Media & Third-Party Assets:** See [`ATTRIBUTIONS.md`](ATTRIBUTIONS.md) for full disclosures. `public/video/Coffee Video.mp4` and `public/images/coffee/ezgif-frame-*.jpg` are included strictly for technical demonstration; deployers launching commercially must replace them with owned/licensed media. Product photography is sourced via Unsplash under the Unsplash License, and npm packages remain under their respective open-source licenses.
