// Renders scripts/resume.html to public/Matthew-Rimar-Martus-Resume.pdf. Edit the HTML, then: node scripts/build-resume.mjs
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const src = fileURLToPath(new URL('./resume.html', import.meta.url));
const out = fileURLToPath(new URL('../public/Matthew-Rimar-Martus-Resume.pdf', import.meta.url));
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('file://' + src);
await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
await browser.close();
console.log('wrote', out);
