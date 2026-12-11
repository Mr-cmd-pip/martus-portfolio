# Matthew Martus — Portfolio

Light editorial portfolio (dark mode included). React 18 + Vite 6 + Tailwind 4 + Framer Motion, prerendered to static HTML, deployed on Vercel.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/ (prerendered)
npm run preview   # http://localhost:4173, serves the real security headers from vercel.json
```

Check CSP and theme behavior with `build` + `preview`, not `dev`: dev does not send the headers.

## Edit content

All copy lives in **`src/data/portfolio.js`**: hero, about, projects, skills, leadership, certifications, contact, footer facts. Components do not need touching.

- **Project:** add an object to `projects`. `role` of `'Solo Project'` puts it under the Solo filter, any other role under Team. `tags` (`'Web'`, `'UI/UX'`, `'Bots'`, `'Mobile'`) drive the other filter chips. A `screenshot` is optional; without one the card shows a large initial.
- **Screenshots:** save to `public/images/projects/` (JPEG, about 1200px wide) and set the path in the project.
- **Photo / resume:** `public/images/matthew.png` and `public/Matthew-Martus-Resume.pdf`. Replace the files, keep the names.
- **Colors / fonts:** CSS variables at the top of `src/index.css` (`:root` is light, `:root[data-theme="dark"]` is dark). Fonts are self-hosted through `@fontsource` and imported in `src/main.jsx`.

## Deploy (Vercel)

Import the repo; Vercel detects Vite (build `npm run build`, output `dist`). `vercel.json` sets the security headers. The CSP allows only same-origin scripts, styles, fonts, and images, so any new font, analytics script, or external image must be hosted in `public/` or the CSP must be widened deliberately. The contact section is `mailto` + copy-email for the same reason (`form-action 'self'`).

## Notes

- Theme is set before first paint by `public/theme-init.js` (an external file, because inline scripts are blocked by the CSP).
- Motion respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"` plus CSS guards).
- `stackhawk.yml` configures the HawkScan security scan: `hawk scan` against `npm run preview`.
