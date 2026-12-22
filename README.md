# poeche-ts.net — poecheats.net (PoE Cheats)

Storefront for **Path of Exile** on Windows PC: player ESP, aim settings, utilities, guides, and product availability information.

- **Domain:** [poecheats.net](https://poecheats.net)
- **Local dev:** `npm install` → `npm run dev` → [http://localhost:4321/](http://localhost:4321/)
- **Production build:** `npm run build` → static output in `dist/`
- **QA:** `npm run qa:full` (build + SEO/indexing checks)

Stack: Astro 7, Tailwind, Cloudflare Workers (`wrangler deploy`). See [docs/DEPLOY.md](docs/DEPLOY.md).

## Submission / zip size (100 MB limit)

Before uploading the project folder:

1. Run `npm run submission:check` — verifies **no file > 100 MB** and total **< 100 MB** (excludes `node_modules`, `dist`, `.astro`, `.git`).
2. Do **not** include `node_modules/` or `dist/` in classroom/host uploads; reviewers run `npm install` and `npm run build` locally.
3. Official PoE mark for favicons/footer/forum: drop `assets/poe-logo-source.png`, then run `node scripts/make-favicon.mjs` (or `npm run brand:logos`). Navbar uses `public/images/poe-akm-navbar.png` — not the favicon.
4. Hero and blog shots live in `public/images/poe/` (`poe-gameplay-*.webp`, `phoenix-poe-s2.webp`, `poe-cheat-menu-hero.webp`).