# Matthew Rimar Martus — Portfolio

Clean, grid-based portfolio. React 18 + Vite 6 + Tailwind 4 + Framer Motion + React Router, prerendered to static HTML (home and one page per project), deployed on Vercel. Light and dark themes.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/ (prerendered pages + sitemap.xml)
npm run preview   # http://localhost:4173, serves the real security headers from vercel.json
```

Check CSP and theme behavior with `build` + `preview`, not `dev`.

## Edit content

Components never hold copy. Edit these files in `src/data/`:

| File | What |
| --- | --- |
| `hero.js` | role line, headline, subtitle, calls to action, résumé path |
| `about.js` | heading, paragraphs, fact list, optional `portrait` |
| `projects.js` | projects, and `selectedWork` (the hero showcase and Selected Work) |
| `caseStudies.js` | long-form case-study text and media; the header comment lists every section |
| `skills.js` | five groups; a skill with `projects` and `how` can be opened |
| `leadership.js`, `education.js`, `experience.js` | the About timeline |
| `awards.js`, `volunteer.js` | extra tables in About, hidden while empty |
| `certifications.js` | Credentials, newest first |
| `profile.js` | name, email, socials, contact copy |

**Add a project:** add an object to `projects.js` with `id`, `title`, `kind`, `pitch`, `myRole`, `categories`, `description`, `stack` and `screenshot`. It gets a page at `/work/<id>`, a sitemap entry and a card in the archive. Never add numbers you can't back up.

**Images:** `node scripts/images.mjs name=path/to/shot.png` writes AVIF and WebP at 640, 1200 and up to 2400 wide into `public/images/projects/` and updates `src/data/images.json`. Capture screenshots at 16:10. Videos go in `public/media/`. Social images: `node scripts/build-og.mjs`. Résumé: edit `scripts/resume.html`, then `node scripts/build-resume.mjs`.

## Test

```bash
npm run build && npm run preview
npm run test:e2e    # Chromium, Firefox, WebKit, iPhone and Pixel profiles
npm run test:a11y   # axe in both themes and overflow at 11 widths (prints JSON; read it)
```

## Contact

No form: visitors copy the email or open their mail app (`src/data/profile.js` → `contact.email`).

## Interactions

- **⌘K / Ctrl+K** palette; `g h` home, `g p` projects, `t` theme, `?` help (`Shortcuts.jsx`).
- **Intro:** under 2 s, once per browser session on `/`, skipped on phones (under 640px) and with Save-Data. A Skip button, any key, wheel, touch or click ends it.
- **Hero showcase:** tabs, arrow keys or swipe. It never rotates on its own.
- **Projects:** Grid (default) or Carousel. The view, the archive filter and the scroll position are restored when you come back.
- **Case studies:** screenshots open in a lightbox (arrow keys, Esc). The page is a separate chunk, awaited before hydration (`src/pages/CaseStudyRoute.jsx`).
- **Easter egg:** Konami code opens Snake.
- Smooth scroll (Lenis) only on fine pointers without reduced motion. All motion is transform/opacity and off under `prefers-reduced-motion`.

## Deploy (Vercel)

Import the repo (Vite is detected: build `npm run build`, output `dist`). `vercel.json` sets security headers; the CSP allows same-origin resources only, so new fonts, scripts or images must live in `public/` or the CSP must be widened on purpose. Turn on **Analytics** in the project settings (`@vercel/analytics` is already wired).

## Notes

- Theme is set before first paint by `public/theme-init.js` (external file because the CSP blocks inline scripts).
- Per-page title, description and canonical come from `src/seo.js`.
- `stackhawk.yml` configures the HawkScan scan against `npm run preview`.
