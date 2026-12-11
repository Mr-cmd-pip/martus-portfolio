# Matthew Martus — Portfolio

Clean, grid-based portfolio. React 18 + Vite 6 + Tailwind 4 + Framer Motion + React Router, prerendered to static HTML (home and one page per project), deployed on Vercel. Light and dark themes.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/ (prerendered pages + sitemap.xml)
npm run preview   # http://localhost:4173, serves the real security headers from vercel.json
```

Check CSP and theme behavior with `build` + `preview`, not `dev`. `/api/contact` only runs on Vercel (or `vercel dev`).

## Edit content

Components never hold copy. Edit these files in `src/data/`:

| File | What |
| --- | --- |
| `hero.js` | headline, rotating roles, subtitle, flashcards, resume path |
| `about.js` | photo, heading, paragraphs, facts, optional `now: { building, learning }` |
| `projects.js` | projects (see below) |
| `skills.js` | skill groups, optional `learning` list |
| `leadership.js`, `certifications.js` | tables in Credentials |
| `experience.js`, `education.js`, `awards.js`, `volunteer.js` | tables in About. **Empty list = section hidden.** |
| `profile.js` | name, location, email, socials, footer facts |
| `nav.js` | nav links |

**Add a project:** add an object to `projects.js` (`id` becomes the URL `/work/<id>`; a page and sitemap entry are generated at build). `role: 'Solo Project'` goes under the Solo filter, anything else under Team. Optional `problem`, `solution`, `result`, `team`, `timeline`, `screenshots: [{ src, alt }]` appear on the case-study page only when present. Never add numbers you can't back up.

**Images:** run `node scripts/optimize-images.mjs path/to/image.png` (makes a 1200px WebP), put it in `public/images/projects/`, point the project at it, delete the original. Resume: replace `public/Matthew-Martus-Resume.pdf`. Link preview: replace `public/og-preview.png` (1200×630).

## Contact form

`api/contact.js` validates on the server, drops honeypot and too-fast submissions, allows 3 messages per 10 minutes per IP (best effort, in memory), and sends through Resend. Set in Vercel → Settings → Environment Variables:

- `RESEND_API_KEY`
- `CONTACT_TO` — inbox that receives messages
- `CONTACT_FROM` — a sender verified in Resend, e.g. `Portfolio <contact@yourdomain>`

Without them the form tells visitors to email directly. The CSP already allows the form (`connect-src 'self'`); the provider call is server-side.

## Interactions

- **⌘K / Ctrl+K** palette; `g h` home, `g p` projects, `t` theme, `?` help (`Shortcuts.jsx`).
- **Easter egg:** Konami code opens Snake.
- Smooth scroll (Lenis) only on fine pointers without reduced motion. All motion is transform/opacity and off under `prefers-reduced-motion`.

## Deploy (Vercel)

Import the repo (Vite is detected: build `npm run build`, output `dist`). `vercel.json` sets security headers; the CSP allows same-origin resources only, so new fonts, scripts or images must live in `public/` or the CSP must be widened on purpose. Turn on **Analytics** in the project settings (`@vercel/analytics` is already wired).

## Notes

- Theme is set before first paint by `public/theme-init.js` (external file because the CSP blocks inline scripts).
- Per-page title, description and canonical come from `src/seo.js`.
- `stackhawk.yml` configures the HawkScan scan against `npm run preview`.
