import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { vitePrerenderPlugin } from 'vite-prerender-plugin';

// Security headers live in vercel.json (what production serves). `vite preview` applies
// the same site-wide set, so a local HawkScan scan sees exactly what Vercel sends.
// Not applied to `vite dev`: its HMR client needs inline scripts the CSP would block.
const vercelConfig = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'));
const siteHeaders = Object.fromEntries(
  (vercelConfig.headers.find((rule) => rule.source === '/(.*)')?.headers ?? []).map(
    ({ key, value }) => [key, value]
  )
);

// sitemap.xml is built from the project ids in src/data/projects.js, so it never needs hand-editing
const sitemap = () => ({
  name: 'sitemap',
  apply: 'build',
  closeBundle() {
    const ids = [...readFileSync(new URL('./src/data/projects.js', import.meta.url), 'utf8').matchAll(/^\s+id: '([^']+)'/gm)].map((m) => m[1]);
    const urls = ['/', ...ids.map((id) => `/work/${id}`)].map((u) => `  <url><loc>https://martus-portfolio.vercel.app${u}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`);
    copyFileSync(new URL('./dist/404/index.html', import.meta.url), new URL('./dist/404.html', import.meta.url)); // Vercel looks for /404.html
    rmSync(new URL('./dist/404', import.meta.url), { recursive: true }); // so /404 itself is not a 200 page
    writeFileSync(new URL('./dist/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  },
});

export default defineConfig({
  plugins: [
    react(),
    sitemap(),
    vitePrerenderPlugin({
      renderTarget: '#root',
      prerenderScript: fileURLToPath(new URL('./src/prerender.js', import.meta.url)),
      additionalPrerenderRoutes: ['/404'], // Vercel serves 404.html for unknown URLs
    }),
  ],
  server: {
    port: 5173,
  },
  preview: {
    headers: siteHeaders,
  },
});
