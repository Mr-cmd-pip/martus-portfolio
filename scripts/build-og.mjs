// Social images (1200x630). Project images are a top crop of the cover screenshot; the home image renders scripts/og.html.
// Usage: node scripts/build-og.mjs   (rebuilds resolve.jpg, lore.jpg and og-preview.png)
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const sharp = require('sharp');
const { chromium } = require('playwright');
const root = (p) => fileURLToPath(new URL(p, import.meta.url));

// cropTo: keep only the top N px of the cover first, so a footer line is not cut in half
for (const [id, cropTo] of [['resolve', 713], ['lore', 600]]) {
  await sharp(root(`../public/images/projects/${id}.webp`)).extract({ left: 0, top: 0, width: 1200, height: cropTo }).resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 82, progressive: true }).toFile(root(`../public/images/og/${id}.jpg`));
  console.log('wrote', id);
}
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto('file://' + root('./og.html'));
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: root('../public/og-preview.png') });
await browser.close();
console.log('wrote og-preview.png');
