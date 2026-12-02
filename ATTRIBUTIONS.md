# ATTRIBUTIONS & Disclosures — PRC Shop (Demo Coffee Storefront)

This repository's original source code is licensed under the [Apache License, Version 2.0](LICENSE)
(matching the SPDX header in [`src/App.tsx`](src/App.tsx)). Third-party assets, placeholder showcase
media, and dependencies remain under their own respective terms detailed below.

## 1. Demo Storefront Disclosure

- **Non-Commercial Showcase:** PRC Shop is a technical e-commerce demonstration only. No real
  orders, payments, shipments, or external communications take place.
- **Session Storage:** Express auth sessions (`server.ts`) are stored in-memory for demo use and reset
  when the server restarts. Replace with persistent session/token infrastructure before production.

## 2. Third-Party Photography (Unsplash)

Product imagery in [`src/data/products.ts`](src/data/products.ts) and metadata tags in [`index.html`](index.html)
use Unsplash URLs under the [Unsplash License](https://unsplash.com/license):

| Product | Image URL |
|---|---|
| The Perfect Brew & OG Banner | `https://images.unsplash.com/photo-1611854779393-1b2da9d400fe` |
| Midnight Espresso Blend | `https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04` |
| Cold Brew Reserve | `https://images.unsplash.com/photo-1461023058943-07fcbe16d735` |

## 3. Local Demo Media Assets

- `public/images/demo-avatar.svg` — Original inline SVG placeholder avatar created for this repository (`Apache-2.0`).
- `public/video/Coffee Video.mp4` and `public/images/coffee/ezgif-frame-001.jpg`..`240.jpg` — Included solely for
  technical demonstration of the timeline video hero and 240-frame canvas scrollytelling engine. They are **not**
  redistributed as Apache-2.0 open-source assets; if you fork or deploy this storefront commercially, replace these
  video/frame files with your own owned or commercially licensed brand media (guided by `.opencode/skills/setup-prc-shop-coffee/SKILL.md`).

## 4. Open-Source Libraries & Icons

- UI Icons (`lucide-react`): ISC License.
- Core dependencies (`react`, `express`, `better-sqlite3`, `framer-motion`, `motion`, `@radix-ui/*`, `tailwindcss`, `vite`):
  Permissive open-source licenses (`MIT`, `Apache-2.0`, `ISC`, `BSD`, `MPL-2.0`, `CC-BY-4.0`, `0BSD`; zero GPL/AGPL dependencies).
