import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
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

export default defineConfig({
  plugins: [
    react(),
    vitePrerenderPlugin({
      renderTarget: '#root',
      prerenderScript: fileURLToPath(new URL('./src/prerender.js', import.meta.url)),
    }),
  ],
  server: {
    port: 5173,
  },
  preview: {
    headers: siteHeaders,
  },
});
