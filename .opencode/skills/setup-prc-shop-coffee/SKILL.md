---
name: setup-prc-shop-coffee
description: Guide a user through personalizing branding, product media, environment config, verifying dependencies/SQLite, and running the PRC Shop full-stack React + Express + SQLite coffee storefront safely. Always ask setup questions before starting the server unless demo mode is requested. Use when setting up prc-shop-coffee in OpenCode.
compatibility: opencode
metadata:
  audience: developers
  workflow: interactive-project-setup
  project: prc-shop-coffee
---

## Phase 1: Mandatory Setup Interview (Stop Before Running)

When a user clones this repository and asks to set it up, **do NOT immediately run `npm run dev`**. Ask the user these setup questions first so their own brand details and assets can be wired in cleanly:

1. **Store Branding & Contact Details:**
   - Store/brand name (default demo: `PRC Shop`), contact email, phone number, street address, and opening hours.
   - Social handles/URLs (Instagram, Twitter/X, Threads).
2. **Media & Product Assets:**
   - Ask if they want to upload/provide their own hero video (`public/video/Coffee Video.mp4`), default user avatar (`public/images/demo-avatar.svg`), 240-frame canvas animation sequence (`public/images/coffee/ezgif-frame-001.jpg`..`240.jpg`), or product/testimonial images, or keep the built-in demo assets.
3. **Catalog & Server Configuration:**
   - Whether to customize coffee products/pricing (`src/data/products.ts`) now or keep the 3 sample blends.
   - Local server port (`PORT`, default `3000`) and allowed CORS origin (`ALLOWED_ORIGIN`, default `http://localhost:3000`).

If the user replies *"run the demo as-is"*, skip Phase 2 customization and proceed to Phase 3.

## Phase 2: Apply User Customization Safely

1. Place any uploaded media into `public/video/` or `public/images/` and update paths if filenames changed.
2. Update brand/contact/location details in:
   - `index.html` (`<title>`, Open Graph, Twitter tags)
   - `src/components/blocks/contact-section.tsx`, `src/components/blocks/location-section.tsx`, `src/components/scrollytelling/PremiumFooter.tsx`, `src/components/ui/profile-card.tsx`
   - `src/data/products.ts` (if customizing catalog)
3. Optionally create `.env` from `.env.example` for `PORT` and `ALLOWED_ORIGIN`. Never commit `.env` or `database.db`.

## Phase 3: Install, Verify & Launch

1. Check Node.js (`>= 20`) and npm:
   ```bash
   node -v
   npm -v
   ```
2. Install exact lockfile dependencies:
   ```bash
   npm ci
   ```
3. Verify TypeScript and production bundle:
   ```bash
   npm run lint
   npm run build
   ```
4. Launch the full-stack Express + Vite server (`http://localhost:3000`):
   ```bash
   npm run dev
   ```
   Do **not** use `npm run preview` to test auth or orders (`preview` is static-only and does not mount `server.ts`).

## Guardrails

- Never stage or commit `database.db`, `*.db`, `*.sqlite`, `.env*`, `node_modules/`, or `dist/`.
- Keep `vite.config.ts` `loadEnv(..., 'VITE_')` filtering intact so server environment variables are never exposed to client JavaScript.
- Preserve the `// @license SPDX-License-Identifier: Apache-2.0` header in `src/App.tsx`.
- Remind the user that `server.ts` stores sessions in memory with a 24h TTL and is built for local/demo usage unless backed by persistent session storage.
