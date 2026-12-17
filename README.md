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
| `hero.js` | role line, headline, subtitle, featured project ids (hero thumbnails), calls to action, resume path |
| `about.js` | heading, paragraphs, facts, optional `now: { building, learning }` |
| `projects.js` | projects (see below) |
| `skills.js` | skill groups, `alsoWorkedWith` line, optional `learning` list |
| `leadership.js`, `certifications.js` | tables in Credentials |
| `experience.js`, `education.js`, `awards.js`, `volunteer.js` | tables in About. **Empty list = section hidden.** |
| `profile.js` | name, location, email, socials, footer facts |
| `nav.js` | nav links |

**Add a project:** add an object to `projects.js` (`id` becomes the URL `/work/<id>`; a page and sitemap entry are generated at build). It appears on the Projects shelf automatically. Fields the shelf uses: `title`, `categories` (the first is shown), `year` (a four-digit string; anything else shows as a dash), `description`, `stack` (first five shown), `screenshot` (leave `null` and a styled placeholder cover appears), `accent` (the soft glow colour), and optional `mode: 'solo' | 'team'` (otherwise `team` or any role other than "Solo Project" means Team), `status` (otherwise "Live demo" shows when there is a live link), `order` (a number pins the project earlier on the shelf; the rest go newest year first, then in file order), `more: true` (leave it off the shelf and list it under "More projects", still with its case-study page), `linkOnly: true` (list it under "More projects" with links to its repos and no case-study page). Optional `problem`, `solution`, `result`, `team`, `timeline`, `screenshots: [{ src, alt }]` appear on the case-study page only when present. Role, live and GitHub links appear on the case-study page, not the shelf. Never add numbers you can't back up.

**Case studies:** `caseStudies.js` has the long-form text; the header comment lists every optional section (`users`, `decisions`, `flows`, `architecture`, `testing`, `planned`, `lessons`, `future`, `glance.data`). A section with no data is not shown, and a table of contents appears on pages with 5 or more sections. The at-a-glance band comes from `role`, `team`, `timeline`, `status`, `deliverables` and `stack` in `projects.js`.

**Hero:** the three thumbnails beside the headline are the ids in `hero.featured`; each needs a `screenshot`.

**Projects shelf:** `ProjectShelf.jsx` is a CSS-3D coverflow (wheel, drag, arrow keys, click a side card, numbered Index). It switches to a plain swipe row below 861px wide, with reduced motion, when Save-Data is on, or on low-memory or 2-core devices (`can3D` in that file). Spring feel is `STIFFNESS` and `DAMPING` at the top of the file.

**Images:** run `node scripts/optimize-images.mjs path/to/image.png` (makes a 1200px WebP), put it in `public/images/projects/`, point the project at it, delete the original. Resume: edit `scripts/resume.html`, then `node scripts/build-resume.mjs` (writes `public/Matthew-Rimar-Martus-Resume.pdf`). Social images (1200×630): `node scripts/build-og.mjs` rebuilds the Resolve and Lore images and the home image (`public/og-preview.png`, from `scripts/og.html`); the other projects' images in `public/images/og/` are screenshots cropped by hand.

## Contact

No form: visitors copy the email or open their mail app (`src/data/profile.js` → `contact.email`).

## Interactions

- **⌘K / Ctrl+K** palette; `g h` home, `g p` projects, `t` theme, `?` help (`Shortcuts.jsx`).
- **Intro:** about 2 s, once per browser session on `/`, skipped on phones (under 640px) and with Save-Data (`intro-seen` in sessionStorage; see `public/theme-init.js`). Any key, wheel, touch or click skips it, and the page stays readable to assistive tech while it plays.
- **Projects view:** Carousel (default) or Grid, with Prev/Next buttons and a position counter on the carousel.
- **Easter egg:** Konami code opens Snake.
- Smooth scroll (Lenis) only on fine pointers without reduced motion. All motion is transform/opacity and off under `prefers-reduced-motion`.

## Deploy (Vercel)

Import the repo (Vite is detected: build `npm run build`, output `dist`). `vercel.json` sets security headers; the CSP allows same-origin resources only, so new fonts, scripts or images must live in `public/` or the CSP must be widened on purpose. Turn on **Analytics** in the project settings (`@vercel/analytics` is already wired).

## Notes

- Theme is set before first paint by `public/theme-init.js` (external file because the CSP blocks inline scripts).
- Per-page title, description and canonical come from `src/seo.js`.
- `stackhawk.yml` configures the HawkScan scan against `npm run preview`.
