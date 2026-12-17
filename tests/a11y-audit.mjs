import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const axeSrc = require('fs').readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const BASE = process.argv[2] || 'https://martus-portfolio.vercel.app';
const routes = ['/', '/work/memora', '/work/waypointr', '/work/japlearn-2', '/work/klase', '/work/readkomi', '/work/mentalease', '/work/nope'];
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const browser = await chromium.launch();
const out = { overflow: [], axe: [], console: [] };

for (const theme of ['light', 'dark']) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: theme, bypassCSP: true });
  await ctx.addInitScript(() => sessionStorage.setItem('intro-off', '1')); // the intro makes the page inert for ~2s; scan the page itself
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') out.console.push(`${theme} ${page.url()} ${m.text().slice(0, 140)}`); });
  for (const r of routes) {
    await page.goto(BASE + r, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.documentElement.dataset.theme);
    await page.addScriptTag({ content: axeSrc });
    const res = await page.evaluate(async () => {
      const x = await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] });
      return x.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes.slice(0, 3).map((n) => n.target.join(' ') + ' :: ' + (n.any[0]?.message || n.all[0]?.message || '').slice(0, 110)) }));
    });
    for (const v of res) out.axe.push({ theme, route: r, ...v });
  }
  if (theme === 'light') {
    for (const w of widths) {
      await page.setViewportSize({ width: w, height: 800 });
      for (const r of ['/', '/work/japlearn-2', '/work/waypointr']) {
        await page.goto(BASE + r, { waitUntil: 'networkidle' });
        const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
        if (o.sw > o.cw) out.overflow.push(`${w}px ${r}: scrollWidth ${o.sw} > ${o.cw}`);
      }
    }
  }
  await ctx.close();
}
await browser.close();
console.log(JSON.stringify(out, null, 1));
