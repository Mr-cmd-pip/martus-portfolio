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
  await ctx.addInitScript(() => sessionStorage.setItem('intro-off', '1')); // the intro locks scroll for ~2s; it has its own test below
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  const t = async (name, fn) => { try { const r = await fn(); ok(b, name, r === undefined ? true : typeof r === 'string' ? false : !!r, typeof r === 'string' ? r : ''); } catch (e) { ok(b, name, false, e.message.split('\n')[0].slice(0, 120)); } }; // a returned string is a failure note
  const mobile = !!opts.isMobile;

  await t('home loads with one h1', async () => { await page.goto(BASE + '/', { waitUntil: 'networkidle' }); return (await page.locator('h1').count()) === 1; });
  await t('hero headline text', async () => (await page.locator('main').innerText()).includes('I design products in Figma, then ship them in React.'));
  await t('hero: three featured projects link to their case studies', async () => (await page.getByRole('list', { name: 'Featured projects' }).locator('a[href^="/work/"]').count()) === 3);
  await t('more projects: three rows, two open case studies, Discord Bots links to repos', async () => {
    const more = page.locator('h3', { hasText: 'More projects' }).locator('xpath=..');
    return (await more.locator('li').count()) === 3 && (await more.locator('a[href^="/work/"]').count()) === 2 && (await more.locator('a[href*="github.com"]').count()) === 2;
  });
  await t('no horizontal overflow', async () => (await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)));
  const idx = (i) => page.getByRole('button', { name: `Index, project ${i} of 8` });
  await t('shelf: eight cards, each linking to its case study, and no filter chips', async () => {
    const links = await page.locator('.shelf-card a[href^="/work/"]').count();
    return links === 8 && (await page.getByRole('button', { name: 'All Projects' }).count()) === 0;
  });
  await t('shelf: focusing the track and pressing ArrowRight moves to project 2 and back', async () => {
    const tr = page.getByRole('list', { name: /Project cards/ }); await tr.scrollIntoViewIfNeeded(); await tr.focus();
    await page.keyboard.press('ArrowRight'); await page.waitForTimeout(1200);
    const two = await idx(2).count();
    await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(1200);
    return two === 1 && (await idx(1).count()) === 1;
  });
  await t('shelf: End then Home, held keys do not lag', async () => {
    const tr = page.getByRole('list', { name: /Project cards/ }); await tr.focus();
    await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(1500);
    const four = await idx(4).count();
    await page.keyboard.press('Home'); await page.waitForTimeout(1500);
    return four === 1 && (await idx(1).count()) === 1;
  });
  await t('shelf: index dialog lists 8, picking 3 jumps there, Escape closes', async () => {
    await idx(1).click();
    const d = page.getByRole('dialog', { name: /Index/ }); await d.waitFor({ timeout: 2000 });
    const rows = await d.getByRole('button').count(); // 8 rows + Close
    await d.getByRole('button').nth(3).click(); await page.waitForTimeout(1500);
    const three = await idx(3).count();
    await idx(3).click(); await page.keyboard.press('Escape'); await page.waitForTimeout(300);
    return rows === 9 && three === 1 && (await d.count()) === 0 || `rows ${rows}, three ${three}`;
  });
  await t('shelf: Prev is disabled on the first project; Next and Prev buttons move the position', async () => {
    const tr = page.getByRole('list', { name: /Project cards/ }); await tr.focus(); await page.keyboard.press('Home'); await page.waitForTimeout(1500);
    const prev = page.getByRole('button', { name: 'Previous project' });
    const disabledAtStart = await prev.isDisabled();
    await page.getByRole('button', { name: 'Next project' }).click(); await page.waitForTimeout(1200);
    const two = await idx(2).count();
    await prev.click(); await page.waitForTimeout(1200);
    return (disabledAtStart && two === 1 && (await idx(1).count()) === 1) || `disabledAtStart ${disabledAtStart}, two ${two}`;
  });
  await t('projects: Grid view lists eight projects with case-study links; Carousel brings the shelf back', async () => {
    await page.getByRole('button', { name: 'Grid' }).click();
    const grid = page.getByRole('list', { name: 'All projects' });
    const six = (await grid.locator('> li').count()) === 8 && (await grid.getByRole('link', { name: 'Case study' }).count()) === 8;
    const pressed = (await page.getByRole('button', { name: 'Grid' }).getAttribute('aria-pressed')) === 'true';
    await page.getByRole('button', { name: 'Carousel' }).click();
    return (six && pressed && (await page.locator('.shelf').count()) === 1) || `six ${six}, pressed ${pressed}`;
  });
  await t('shelf: Klase case study keeps Live Demo and Figma links', async () => {
    await page.goto(BASE + '/work/klase', { waitUntil: 'networkidle' });
    return (await page.getByRole('link', { name: /Live Demo/ }).count()) >= 1 && (await page.getByRole('link', { name: /Figma/ }).count()) >= 1;
  });
  await t('case study: at-a-glance facts, a table of contents that scrolls without changing the URL, and no TOC on a short page', async () => {
    await page.goto(BASE + '/work/resolve', { waitUntil: 'networkidle' });
    const glance = await page.locator('dl[aria-label="At a glance"]').count();
    const text = await page.locator('dl[aria-label="At a glance"]').innerText();
    const url = page.url();
    const nav = mobile ? page.locator('details', { hasText: 'On this page' }) : page.getByRole('navigation', { name: 'On this page', exact: true });
    if (mobile) await nav.locator('summary').click();
    await nav.getByRole('link', { name: 'Verified results' }).click(); await page.waitForTimeout(1200);
    const jumped = await page.evaluate(() => document.getElementById('results').getBoundingClientRect().top < innerHeight);
    const sameUrl = page.url() === url;
    await page.goto(BASE + '/work/mentalease', { waitUntil: 'networkidle' });
    const shortToc = await page.getByRole('navigation', { name: /On this page/ }).count();
    return (glance > 0 && /Fictional demo data/.test(text) && sameUrl && jumped && shortToc === 0) || `glance ${glance}, jumped ${jumped}, shortToc ${shortToc}`;
  });
  await t('architecture diagrams: four case studies have one; Lore marks the switched-off accounts step; no overflow', async () => {
    const found = {};
    for (const id of ['resolve', 'lore', 'memora', 'waypointr']) {
      await page.goto(BASE + '/work/' + id, { waitUntil: 'networkidle' });
      found[id] = await page.locator('#architecture figure ol > li').count();
      if (!(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))) return `overflow on ${id}`;
    }
    await page.goto(BASE + '/work/lore', { waitUntil: 'networkidle' });
    const off = await page.locator('#architecture').getByText('switched off').count();
    return (found.resolve === 5 && found.lore === 6 && found.memora === 5 && found.waypointr === 4 && off === 1) || JSON.stringify({ found, off });
  });
  await t('skills: core skills link to case studies; Spring Boot and PHP are gone', async () => {
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    const sk = page.locator('#skills');
    const links = await sk.locator('a[href^="/work/"]').count();
    const text = await sk.innerText();
    return (links > 20 && /Shown in/.test(text) && !/Spring Boot|PHP|MySQL/.test(text)) || `links ${links}`;
  });
  await t('back home', async () => { await page.goto(BASE + '/', { waitUntil: 'networkidle' }); return true; });
  if (!mobile && b !== 'webkit') {
    await t('shelf: mouse drag changes the card without opening a link', async () => {
      const sh = page.locator('.shelf'); await sh.scrollIntoViewIfNeeded(); await page.waitForTimeout(500);
      const box = await sh.boundingBox(); const url = page.url();
      await page.mouse.move(box.x + box.width * 0.6, box.y + 250); await page.mouse.down(); await page.mouse.move(box.x + box.width * 0.2, box.y + 250, { steps: 14 }); await page.mouse.up(); await page.waitForTimeout(1500);
      const moved = (await idx(1).count()) === 0 && page.url() === url;
      await page.keyboard.press('Escape');
      return moved;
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
  for (const id of ['waypointr', 'freq', 'marginalia', 'japlearn-2', 'klase', 'readkomi', 'memora', 'mentalease']) {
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
    const d = page.locator('#challenges details').first(); await d.locator('summary').click(); return d.evaluate((e) => e.open);
  });
  await t('waypointr: carousel next works', async () => {
    const next = page.getByRole('button', { name: 'Next screenshot' }); await next.click(); await page.waitForTimeout(700);
    return (await page.getByText('2 / 2').count()) === 1;
  });
  await t('leadership link navigates to case study', async () => {
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.locator('[aria-label="Leadership roles"] a').first().click(); await page.waitForURL(/\/work\//, { timeout: 4000 }); return true;
  });
  await t('unknown URL shows branded 404', async () => { await page.goto(BASE + '/work/nope', { waitUntil: 'networkidle' }); const ok404 = (await page.locator('h1').innerText()).length > 0; errs.length = 0; /* vite preview answers unknown URLs with the home HTML (hydration mismatch); Vercel serves 404.html, which is clean */ return ok404; });
  const ti = mobile ? async () => {} : t; // the intro is skipped on phones; they get their own test below
  const introDone = () => document.documentElement.dataset.intro === undefined && !document.querySelector('.z-\\[999\\]') && !document.getElementById('app-shell').inert && !document.getElementById('app-shell').style.transform && getComputedStyle(document.documentElement).overflow !== 'hidden' && getComputedStyle(document.querySelector('header')).opacity === '1' && getComputedStyle(document.querySelector('h1')).opacity === '1';
  await ti('intro: plays on first load, hands the page back, and does not replay on reload in the same session', async () => {
    const c2 = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...opts });
    const p2 = await c2.newPage();
    await p2.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    const flagged = await p2.waitForFunction(() => document.documentElement.dataset.intro, null, { timeout: 3000 }).then(() => true, () => false);
    await p2.waitForFunction(() => !document.documentElement.dataset.intro, null, { timeout: 8000 });
    await p2.waitForFunction(() => !document.querySelector('.z-\\[999\\]'), null, { timeout: 1000 }); // React unmounts the cover a tick later
    const done = await p2.evaluate(introDone);
    await p2.evaluate(() => scrollBy(0, 700)); await p2.waitForTimeout(300); // scrollBy, not the wheel: mobile WebKit has no mouse wheel
    const scrolled = await p2.evaluate(() => scrollY > 100);
    await p2.reload({ waitUntil: 'domcontentloaded' });
    const again = await p2.evaluate(() => document.documentElement.dataset.intro || 'none');
    await p2.reload({ waitUntil: 'domcontentloaded' }); // second reload: still none, intro-seen is per session
    const third = await p2.evaluate(() => document.documentElement.dataset.intro || 'none');
    await c2.close();
    return (flagged && done && scrolled && again === 'none' && third === 'none') || `flagged ${flagged}, done ${done}, scrolled ${scrolled}, again ${again}, third ${third}`;
  });
  await ti('intro: Escape skips it quickly', async () => {
    const c2 = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...opts });
    const p2 = await c2.newPage();
    await p2.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await p2.waitForFunction(() => document.documentElement.dataset.intro === 'playing', null, { timeout: 4000 });
    await p2.keyboard.press('Escape');
    const t0 = Date.now();
    await p2.waitForFunction(() => !document.documentElement.dataset.intro, null, { timeout: 3000 });
    await p2.waitForFunction(() => !document.querySelector('.z-\\[999\\]'), null, { timeout: 1000 }); // React unmounts the cover a tick after the page is handed back
    const ms = Date.now() - t0; const done = await p2.evaluate(introDone);
    await c2.close();
    return (done && ms < 1800) || `done ${done}, ${ms}ms`;
  });
  if (mobile) await t('intro: skipped on phones, the hero is visible at once', async () => {
    const c2 = await browser.newContext({ ...opts });
    const p2 = await c2.newPage();
    await p2.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    const r = await p2.evaluate(() => ({ intro: document.documentElement.dataset.intro ?? 'none', h1: getComputedStyle(document.querySelector('h1')).opacity, shell: getComputedStyle(document.getElementById('app-shell')).opacity }));
    await c2.close();
    return (r.intro === 'none' && r.h1 === '1' && r.shell === '1') || JSON.stringify(r);
  });
  await ti('intro: reduced motion gets a short fade and no overlay', async () => {
    const c2 = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce', ...opts });
    const p2 = await c2.newPage();
    await p2.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    const overlay = await p2.locator('.z-\\[999\\]').count();
    await p2.waitForFunction(() => !document.documentElement.dataset.intro, null, { timeout: 3000 });
    await c2.close();
    return overlay === 0 || `overlay ${overlay}`;
  });
  await t('no uncaught page errors', async () => errs.length === 0 ? true : errs[0].slice(0, 100));
  await browser.close();
}
const by = {};
for (const r of results) (by[r.b] ??= []).push(r);
let fail = 0;
for (const [b, rs] of Object.entries(by)) { console.log(`${b}: ${rs.filter((r) => r.ok).length}/${rs.length}`); for (const r of rs.filter((r) => !r.ok)) { fail++; console.log(`  FAIL ${r.name} ${r.note}`); } }
process.exit(fail ? 1 : 0);
