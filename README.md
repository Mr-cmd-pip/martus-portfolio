# Matthew Martus — Portfolio

MARTUS-OS: a retro pixel-desktop portfolio. Each section is a window, the nav is a taskbar, and ⌘K opens a terminal. React 18 + Vite 6 + Tailwind 4 + Framer Motion, prerendered to static HTML, deployed on Vercel. Four themes: light, dark, phosphor green, amber.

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

- **Project:** add an object to `projects`. `role` of `'Solo Project'` puts it under the Solo filter, any other role under Team. `tags` (`'Web'`, `'UI/UX'`, ...) drive the other filter chips. `accent` colors that project's cartridge. A `screenshot` is optional; without one the cartridge shows a pixel initial.
- **Screenshots:** save to `public/images/projects/` (JPEG, about 1200px wide) and set the path in the project.
- **Photo / avatar / resume:** `public/images/matthew.png` (About), `public/images/matthew-pixel.png` (hero), `public/Matthew-Martus-Resume.pdf`. Replace the files, keep the names. The pixel avatar was generated from the photo (a 72x79 canvas, 6 levels per channel, Bayer dither, transparent background).
- **Link preview:** `public/og-preview.png` is a 1200x630 capture of the hero.
- **Themes:** CSS variables at the top of `src/index.css` (`:root` is light; `:root[data-theme="dark" | "green" | "amber"]` override it). Add a name to `THEMES` in `src/components/ThemeToggle.jsx` and a `.theme-label-<name>` rule to add another. Fonts (Pixelify Sans, Inter) are self-hosted through `@fontsource` and imported in `src/main.jsx`.

## Interactions

- **Boot sequence:** once per browser session (`sessionStorage.booted`), skipped by any key/click and by reduced motion. A CSS cover from `theme-init.js` hides the page until it ends, with a 5 s failsafe.
- **Terminal (⌘K, Ctrl+K, `/`):** commands are built in `buildItems()` in `CommandPalette.jsx` from the data file: `goto <section>`, `open <project>`, `theme <name>`, `play snake`, `copy email`, `open <social>`.
- **Easter egg:** Konami code or `play snake`. The game is lazy-loaded (`Snake.jsx`).
- **Hero shader:** `ShaderBackground.jsx`, raw WebGL at 1/6 resolution, 768px and wider, never under reduced motion, paused off screen.
- **Pixel cursor:** `PixelCursor.jsx`, fine pointers only, never under reduced motion.

## Deploy (Vercel)

Import the repo; Vercel detects Vite (build `npm run build`, output `dist`). `vercel.json` sets the security headers. The CSP allows only same-origin scripts, styles, fonts, and images, so any new font, analytics script, or external image must be hosted in `public/` or the CSP must be widened deliberately. The contact section is `mailto` + copy-email for the same reason (`form-action 'self'`).

## Notes

- Theme is set before first paint by `public/theme-init.js` (an external file, because inline scripts are blocked by the CSP).
- Motion respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"` plus CSS guards).
- `stackhawk.yml` configures the HawkScan security scan: `hawk scan` against `npm run preview`.
