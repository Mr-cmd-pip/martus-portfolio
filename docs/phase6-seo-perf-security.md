# Phase 6: SEO, performance, security (Dec 13, 2026)

## SEO (already in place, verified in the build output)
- Per-route prerendered `<title>`, description, canonical, Open Graph and Twitter tags for `/` and all six `/work/:id` pages; unknown URLs get the branded `404.html`.
- `sitemap.xml` generated from the project list (now with `lastmod`), `robots.txt` points to it.
- JSON-LD Person + WebSite. Fixed: `alumniOf` -> `affiliation` (you are a current student); added "Project management" to `knowsAbout`.
- Not done, by choice: per-project OG images (WebP is poorly supported by social crawlers; would need PNG/JPEG exports of each screenshot).

## Security
- CSP, HSTS (preload), X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy already set. Added `Cross-Origin-Opener-Policy: same-origin`.
- `npm audit --omit=dev`: 0 vulnerabilities. `npm audit` (all): 4 moderate, all via the build-only prerender plugin's HTML parser; nothing from it is shipped.
- No secrets in the repo; the MentalEase `.env` (team repo) is the one exposure found and is for a teammate to rotate.

## Performance (local production build, Lighthouse mobile preset, 3 runs each)
| Build | Perf | simulated LCP | observed LCP | TBT |
|---|---|---|---|---|
| main (before) | 95 | ~3.0 s | ~0.13 s | 0 |
| redesign | 92-94 | ~3.2 s | ~0.1 s | 0-10 ms |
- The simulated LCP is Lighthouse's pessimistic model; the real paint is ~0.1 s in both. The redesign costs ~2 points.
- Added 640 px WebP variants + `srcset`: hero featured image 83 KB -> 27 KB on phones, cards ~60% smaller.
- Other pages: `/work/*` score 100 locally.
- Axe: 0 violations on every route, both themes; no horizontal overflow at 9 widths.
