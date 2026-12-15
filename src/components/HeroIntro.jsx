import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue } from 'framer-motion';
import { getLenis } from '../scroll';
import { siteData } from '../data/portfolio';
import { MARK_HEIGHT, MARK_LETTERS, MARK_WIDTH } from './markPaths';

// Tune the feel here. Times are seconds from the start of the intro.
const INTRO = {
  readyCap: 0.8, // max wait for fonts before starting anyway
  hardStop: 4, // safety: the page is always handed back by now
  ease: [0.76, 0, 0.24, 1], // movement
  soft: [0.16, 1, 0.3, 1], // fades and entrances
  // The initials become the name: the logo's M, R, M glide to where those letters sit in the name
  // while the other letters rise in around them, then the logo letters hand over to the typeset ones.
  logo: { at: 0.4, dur: 0.6, from: 0.95 },
  split: { at: 0.95, dur: 0.6 },
  fill: { at: 1.05, stagger: 0.012, dur: 0.25, rise: 10 }, // the other letters, one at a time, left to right
  handoff: { at: 1.5, dur: 0.2 },
  // The typeset name is one object all the way: it settles into the window's headline spot, follows it while the window grows,
  // and trades places with the real headline at the end.
  dock: { at: 1.85, dur: 0.55 },
  stage: { share: 0.4, max: 560, phoneShare: 0.62 }, // width of the name on the stage, as a share of the viewport
  frame: { fadeAt: 1.85, fadeDur: 0.3, expandAt: 2.0, expandDur: 0.7, radius: 14, hairline: 1.25 },
  settleAt: 2.7, // the name hands over to the real headline, hero elements stagger in (CSS), then the intro ends
  endAfter: 0.9,
  // Starting size of the window, as a share of the viewport (same aspect ratio as the screen)
  startScale: { desktop: 0.32, tablet: 0.42, phone: 0.56 },
};

const wait = (s) => new Promise((r) => setTimeout(r, s * 1000));
/** Index in the flat letter list where word wi starts, and the first letter of each of the first three words (M, R, M). */
const wordStart = (words, wi) => words.slice(0, wi).reduce((n, w) => n + [...w].length, 0);
const anchorIndexes = (words) => [0, 1, 2].map((wi) => wordStart(words, wi));

/** Logo height in px: matches clamp(2rem, 6vw, 3.75rem). */
const logoHeight = () => Math.min(Math.max(32, window.innerWidth * 0.06), 60);
const startScale = () => (innerWidth >= 1024 ? INTRO.startScale.desktop : innerWidth >= 640 ? INTRO.startScale.tablet : INTRO.startScale.phone);

/** Fonts first, so the name never swaps mid-intro. Never waits longer than the cap. */
const ready = () => Promise.race([Promise.all([document.fonts?.load('500 1em Geist'), document.fonts?.ready]), wait(INTRO.readyCap)]);

/** Logo, then the name, then the real page opens from a small centered window to full screen and its hero settles in.
 *  Plays on every load and reload of "/". Escape or the Skip button jumps to the end. Reduced motion gets a short fade. */
export default function HeroIntro() {
  const [active, setActive] = useState(false);
  const [showSkip, setShowSkip] = useState(true);
  const skipRef = useRef(null);
  const letters = useRef([]);
  const logoEls = useRef([]);
  const nameRef = useRef(null);
  const heading = siteData.hero.heading;
  const words = heading.split(' ');
  const cover = useMotionValue(1);
  const logoOpacity = useMotionValue(0);
  const logoScale = useMotionValue(INTRO.logo.from);
  const nameOpacity = useMotionValue(1);
  const dock = useMotionValue(0);
  const split = useMotionValue(0);
  const handoff = useMotionValue(0);
  const skipOpacity = useMotionValue(0);
  const scale = useMotionValue(1);
  const radius = useMotionValue(0);
  const shellOpacity = useMotionValue(1);

  const end = () => { finish(); setActive(false); };

  // Decide (client only, so the prerendered HTML is the plain page) and wait for fonts
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro === 'reduced') {
      const t = setTimeout(() => delete root.dataset.intro, 400);
      return () => clearTimeout(t);
    }
    if (root.dataset.intro !== 'pending') return undefined;
    let dead = false;
    ready().then(() => { if (!dead) setActive(true); });
    const stop = setTimeout(end, (INTRO.hardStop + INTRO.readyCap) * 1000);
    return () => { dead = true; clearTimeout(stop); };
  }, []);

  useEffect(() => {
    if (!active) return undefined;
    const root = document.documentElement;
    const shell = document.getElementById('app-shell');
    if (!shell) { end(); return undefined; }

    // The shell is the page: a viewport-sized window, scaled down around its center
    const apply = () => {
      const s = scale.get();
      shell.style.transform = s < 0.999 ? `scale(${s})` : '';
      shell.style.borderRadius = s < 0.999 ? `${radius.get() / s}px` : '';
      shell.style.boxShadow = s < 0.999 ? `0 0 0 ${INTRO.frame.hairline / s}px color-mix(in srgb, var(--c-ink) 22%, transparent)` : '';
    };
    const subs = [scale.on('change', apply), radius.on('change', apply), shellOpacity.on('change', (v) => { shell.style.opacity = v; })];
    scale.set(startScale());
    radius.set(INTRO.frame.radius);
    shellOpacity.set(0);
    apply();
    shell.inert = true; // nothing behind the intro is focusable; the Skip button is the only stop
    root.dataset.intro = 'playing';
    getLenis()?.stop();

    const block = (e) => e.preventDefault(); // Lenis scrolls programmatically, so overflow: hidden alone is not enough
    window.addEventListener('wheel', block, { passive: false });
    window.addEventListener('touchmove', block, { passive: false });
    const timers = [];
    const anims = [];
    const at = (s, fn) => timers.push(setTimeout(fn, s * 1000));
    const go = (mv, to, opts) => anims.push(animate(mv, to, opts));
    const { logo, frame } = INTRO;
    // (subs is declared above; the letter handlers below are added to it)

    // Logo fades in, tight and centered
    go(logoOpacity, [0, 1], { duration: logo.dur, delay: logo.at, ease: INTRO.soft });
    go(logoScale, [logo.from, 1], { duration: logo.dur, delay: logo.at, ease: INTRO.soft });

    // The name is the hero headline's twin: same style and width, so it can land exactly on it.
    const h1 = document.querySelector('#app-shell h1');
    const nameEl = nameRef.current;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rects = letters.current.map((el) => el.getBoundingClientRect());
    const box = rects.reduce((u, r) => ({ l: Math.min(u.l, r.left), t: Math.min(u.t, r.top), r: Math.max(u.r, r.right), b: Math.max(u.b, r.bottom) }), { l: 1e9, t: 1e9, r: -1e9, b: -1e9 });
    const natW = box.r - box.l;
    const natH = box.b - box.t;
    const stageS = (vw >= 640 ? Math.min(vw * INTRO.stage.share, INTRO.stage.max) : vw * INTRO.stage.phoneShare) / natW;
    const stageX = vw / 2 - (box.l + natW / 2) * stageS;
    const stageY = vh / 2 - (box.t + natH / 2) * stageS;
    // Stage: centered and small. Docked: on the headline, at whatever scale the page window has right now.
    const place = () => {
      const d = dock.get();
      const h = h1.getBoundingClientRect();
      const ss = scale.get();
      nameEl.style.transform = `translate(${stageX + (h.left - stageX) * d}px, ${stageY + (h.top - stageY) * d}px) scale(${stageS + (ss - stageS) * d})`;
    };
    place();
    let raf;
    const loop = () => { place(); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    subs.push(() => cancelAnimationFrame(raf));

    // Where each logo letter has to go: the first letter of each of the first three words (cap height and baseline measured, not guessed)
    const k = logoHeight() / MARK_HEIGHT;
    const cs = getComputedStyle(nameEl);
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const mt = ctx.measureText('M');
    const capH = mt.actualBoundingBoxAscent * stageS;
    const anchorIdx = anchorIndexes(words);
    const moves = anchorIdx.map((idx, j) => {
      const a = letters.current[idx].getBoundingClientRect();
      const l = MARK_LETTERS[j];
      const targetX = a.left + a.width / 2;
      const targetY = a.top + mt.fontBoundingBoxAscent * stageS - capH / 2; // inline letters: the rect starts at the top of the font's ascent
      return { dx: targetX - (vw / 2 + (l.x + l.w / 2 - MARK_WIDTH / 2) * k), dy: targetY - vh / 2, s: capH / logoHeight() };
    });
    subs.push(split.on('change', (p) => moves.forEach((m, j) => { logoEls.current[j].style.transform = `translate(${m.dx * p}px, ${m.dy * p}px) scale(${1 + (m.s - 1) * p})`; })));
    subs.push(handoff.on('change', (h) => anchorIdx.forEach((idx, j) => { logoEls.current[j].style.opacity = 1 - h; letters.current[idx].style.opacity = h; })));
    go(split, [0, 1], { duration: INTRO.split.dur, delay: INTRO.split.at, ease: INTRO.ease });
    go(handoff, [0, 1], { duration: INTRO.handoff.dur, delay: INTRO.handoff.at, ease: 'linear' });
    // The other letters rise in around them, left to right
    letters.current.forEach((el, i) => el && !anchorIdx.includes(i) && go(el, { opacity: [0, 1], top: [INTRO.fill.rise, 0] }, { duration: INTRO.fill.dur, delay: INTRO.fill.at + i * INTRO.fill.stagger, ease: INTRO.soft }));
    // Dock into the window's headline spot, then trade places with the real headline
    go(dock, [0, 1], { duration: INTRO.dock.dur, delay: INTRO.dock.at, ease: INTRO.ease });
    go(nameOpacity, 0, { duration: 0.12, delay: INTRO.settleAt, ease: 'linear' });
    // The page appears in its small window, then grows to the full viewport as the corners straighten
    go(shellOpacity, [0, 1], { duration: frame.fadeDur, delay: frame.fadeAt, ease: INTRO.soft });
    go(scale, [startScale(), 1], { duration: frame.expandDur, delay: frame.expandAt, ease: INTRO.ease });
    go(radius, [frame.radius, 0], { duration: frame.expandDur, delay: frame.expandAt, ease: INTRO.ease });
    go(skipOpacity, 1, { duration: 0.3, delay: logo.at, ease: INTRO.soft });
    at(frame.expandAt, () => { root.dataset.intro = 'expand'; });
    at(INTRO.settleAt, () => { root.dataset.intro = 'settle'; setShowSkip(false); }); // the hero is in; Skip would only sit on top of it
    at(INTRO.settleAt + INTRO.endAfter, end);

    // Skip: show the page now, let the hero elements fade in, then hand back
    let skipped = false;
    skipRef.current = () => {
      if (skipped) return;
      skipped = true;
      timers.forEach(clearTimeout);
      anims.forEach((a) => a.stop());
      scale.set(1);
      radius.set(0);
      animate(shellOpacity, 1, { duration: 0.25, ease: INTRO.soft });
      animate(cover, 0, { duration: 0.2 });
      animate(skipOpacity, 0, { duration: 0.15 });
      root.dataset.intro = 'settle';
      setShowSkip(false);
      timers.push(setTimeout(end, 900));
    };
    const onKey = (e) => { if (e.key === 'Escape') skipRef.current?.(); };
    window.addEventListener('keydown', onKey);

    return () => {
      timers.forEach(clearTimeout);
      anims.forEach((a) => a.stop());
      subs.forEach((u) => u());
      window.removeEventListener('wheel', block);
      window.removeEventListener('touchmove', block);
      window.removeEventListener('keydown', onKey);
      skipRef.current = null;
    };
  }, [active]);

  if (!active) return null;
  return (
    <>
      <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[999] bg-surface" style={{ opacity: cover }} />
      <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1002] flex items-center justify-center text-ink" style={{ opacity: cover }}>
        <motion.div className="absolute inset-0" style={{ opacity: logoOpacity, scale: logoScale }}>
          {MARK_LETTERS.map((l, i) => {
            const k = logoHeight() / MARK_HEIGHT;
            return (
              <div key={i} ref={(el) => { logoEls.current[i] = el; }} className="absolute" style={{ left: `calc(50% + ${(l.x - MARK_WIDTH / 2) * k}px)`, top: `calc(50% - ${logoHeight() / 2}px)`, width: l.w * k, height: logoHeight() }}>
                <svg viewBox={`0 0 ${l.w} ${MARK_HEIGHT}`} fill="currentColor" className="block h-full w-full">
                  <path d={l.d} fillRule={l.evenodd ? 'evenodd' : undefined} />
                </svg>
              </div>
            );
          })}
        </motion.div>
        <motion.div ref={nameRef} className="t-display absolute left-0 top-0 origin-top-left" style={{ opacity: nameOpacity, width: document.querySelector('#app-shell h1')?.offsetWidth }}>
          {words.map((w, wi) => (
            <span key={wi} className={`inline-block ${wi < words.length - 1 ? 'mr-[0.25em]' : ''}`}>
              {[...w].map((c, ci) => (
                <span key={ci} ref={(el) => { letters.current[wordStart(words, wi) + ci] = el; }} className="relative" style={{ opacity: 0 }}>{c}</span>
              ))}
            </span>
          ))}
        </motion.div>
      </motion.div>
      {showSkip && (
      <motion.button
        type="button"
        onClick={() => skipRef.current?.()}
        aria-keyshortcuts="Escape"
        className="t-label-sm fixed bottom-6 right-6 z-[1003] inline-flex min-h-11 items-center border border-control bg-bg px-4 text-ink transition-colors duration-150 hover:bg-surface"
        style={{ opacity: skipOpacity }}
      >
        Skip intro
      </motion.button>
      )}
    </>
  );
}

/** Give the page back: drop every inline style the intro set, unlock scroll, restart smooth scroll, focus main. Safe to call twice. */
function finish() {
  const root = document.documentElement;
  const shell = document.getElementById('app-shell');
  if (shell) {
    shell.inert = false;
    ['transform', 'borderRadius', 'boxShadow', 'opacity'].forEach((p) => { shell.style[p] = ''; });
  }
  if (!root.dataset.intro) return;
  delete root.dataset.intro;
  getLenis()?.start();
  document.getElementById('main-content')?.focus({ preventScroll: true });
}
