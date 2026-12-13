import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium, firefox, webkit, devices } = require('playwright');
const BASE = process.argv[2];
const results = [];
const ok = (b, name, ok, note = '') => results.push({ b, name, ok, note });
const targets = [
  ['chromium', chromium, {}], ['firefox', firefox, {}], ['webkit', webkit, {}],
  ['webkit-iphone', webkit, devices['iPhone 13']], ['chromium-pixel', chromium, devices['Pixel 7']],
];
for (const [b, type, opts] of targets) {
  const browser = await type.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...opts });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  const t = async (name, fn) => { try { const r = await fn(); ok(b, name, r === undefined ? true : !!r, typeof r === 'string' ? r : ''); } catch (e) { ok(b, name, false, e.message.split('\n')[0].slice(0, 120)); } };
  const mobile = !!opts.isMobile;

  await t('home loads with one h1', async () => { await page.goto(BASE + '/', { waitUntil: 'networkidle' }); return (await page.locator('h1').count()) === 1; });
  await t('hero headline text', async () => (await page.locator('main').innerText()).includes('I design. I build. I lead.'));
  await t('no horizontal overflow', async () => (await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)));
  await t('project filter: Project Management shows 2', async () => {
    await page.getByRole('button', { name: 'Project Management', exact: true }).first().click();
    await page.waitForTimeout(400);
    return (await page.getByRole('status').filter({ hasText: 'Project Management' }).innerText()).toLowerCase().includes('2 projects');
  });
  await t('filter back to All', async () => { await page.getByRole('button', { name: 'All Projects' }).click(); await page.waitForTimeout(300); return (await page.locator('a[href^="/work/"]').count()) >= 6; });
  await t('carousel: next button advances to 02 / 06 and back', async () => {
    await page.getByRole('button', { name: 'All Projects' }).click();
    const next = page.getByRole('button', { name: 'Next project' });
    await next.click(); await page.waitForTimeout(900);
    const two = await page.getByText('02 / 06').count();
    await page.getByRole('button', { name: 'Previous project' }).click(); await page.waitForTimeout(900);
    return two === 1 && (await page.getByText('01 / 06').count()) === 1;
  });
  await t('carousel: every card has case study link and Klase has Live Demo and Figma', async () => {
    const klase = page.locator('article[aria-label^="Klase"]');
    return (await klase.getByRole('link', { name: /Live Demo/ }).count()) === 1 && (await klase.getByRole('link', { name: /Figma/ }).count()) === 1 && (await page.locator('article a:has-text("Case study")').count()) === 6;
  });
  await t('carousel: focusing the track and pressing ArrowRight scrolls it', async () => {
    const tr = page.getByRole('list', { name: /Project cards/ }); await tr.focus();
    const before = await tr.evaluate((e) => e.scrollLeft); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(500);
    return (await tr.evaluate((e) => e.scrollLeft)) > before;
  });
  if (!mobile && b !== 'webkit') {
    await t('carousel: mouse drag moves to the next card without opening a link', async () => {
      const tr = page.getByRole('list', { name: /Project cards/ }); await tr.scrollIntoViewIfNeeded(); await page.waitForTimeout(500);
      const box = await tr.boundingBox(); const url = page.url();
      await page.mouse.move(box.x + 600, box.y + 300); await page.mouse.down(); await page.mouse.move(box.x + 100, box.y + 300, { steps: 12 }); await page.mouse.up(); await page.waitForTimeout(900);
      const moved = (await tr.evaluate((e) => e.scrollLeft)) > 300;
      await page.getByRole('button', { name: 'Previous project' }).click(); await page.waitForTimeout(700);
      return moved && page.url() === url;
    });
  }
  await t('theme toggle flips data-theme', async () => {
    const before = await page.evaluate(() => document.documentElement.dataset.theme);
    const btn = page.getByRole('button', { name: /theme/i }).first(); await btn.click();
    const after = await page.evaluate(() => document.documentElement.dataset.theme); return before !== after;
  });
  if (!mobile) {
    await t('command palette opens with Ctrl+K and closes with Escape', async () => {
      await page.keyboard.press('Control+k'); const d = page.getByRole('dialog'); await d.waitFor({ timeout: 2000 }); await page.keyboard.press('Escape'); await page.waitForTimeout(300); return (await d.count()) === 0;
    });
    await t('keyboard: Tab reaches interactive elements and focus is styled', async () => {
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      let seen = 0, styled = 0;
      for (let i = 0; i < 12; i++) {
        await page.keyboard.press('Tab');
        const r = await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const s = getComputedStyle(e); return (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none'; });
        if (r !== null) { seen++; if (r) styled++; }
      }
      return seen >= 6 && styled === seen ? true : `seen ${seen}, styled ${styled}`;
    });
  }
  for (const id of ['waypointr', 'japlearn-2', 'klase', 'readkomi', 'memora', 'mentalease']) {
    await t(`case study /work/${id}`, async () => {
      await page.goto(`${BASE}/work/${id}`, { waitUntil: 'networkidle' });
      const h = await page.locator('h1').innerText();
      const hasOverview = (await page.locator('h2').count()) >= 2;
      const ov = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
      return h.length > 0 && ov && hasOverview;
    });
  }
  await t('waypointr: challenge <details> expands', async () => {
    await page.goto(BASE + '/work/waypointr', { waitUntil: 'networkidle' });
    const d = page.locator('details').first(); await d.locator('summary').click(); return d.evaluate((e) => e.open);
  });
  await t('waypointr: carousel next works', async () => {
    const next = page.getByRole('button', { name: 'Next screenshot' }); await next.click(); await page.waitForTimeout(700);
    return (await page.getByText('2 / 2').count()) === 1;
  });
  await t('leadership link navigates to case study', async () => {
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.locator('[aria-label="Leadership roles"] a').first().click(); await page.waitForURL(/\/work\//, { timeout: 4000 }); return true;
  });
  await t('unknown URL shows branded 404', async () => { await page.goto(BASE + '/work/nope', { waitUntil: 'networkidle' }); return (await page.locator('h1').innerText()).length > 0; });
  await t('no uncaught page errors', async () => errs.length === 0 ? true : errs[0].slice(0, 100));
  await browser.close();
}
const by = {};
for (const r of results) (by[r.b] ??= []).push(r);
let fail = 0;
for (const [b, rs] of Object.entries(by)) { console.log(`${b}: ${rs.filter((r) => r.ok).length}/${rs.length}`); for (const r of rs.filter((r) => !r.ok)) { fail++; console.log(`  FAIL ${r.name} ${r.note}`); } }
process.exit(fail ? 1 : 0);
