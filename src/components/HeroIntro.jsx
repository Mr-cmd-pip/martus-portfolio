import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue } from 'framer-motion';
import { getLenis } from '../scroll';
import { siteData } from '../data/portfolio';
import { MARK_HEIGHT, MARK_LETTERS, MARK_WIDTH } from './markPaths';

// Tune the feel here. Times are seconds from the start of the intro.
const INTRO = {
  readyCap: 0.5, // max wait for fonts before starting anyway
  hardStop: 3, // safety: the page is always handed back by now
  ease: [0.76, 0, 0.24, 1], // movement
  soft: [0.16, 1, 0.3, 1], // fades and entrances
  // The initials become the name: the logo's M, R, M glide to where those letters sit in the name
  // while the other letters rise in around them, then the logo letters hand over to the typeset ones.
  logo: { at: 0.1, dur: 0.35, from: 0.95 },
  split: { at: 0.45, dur: 0.4 },
  fill: { at: 0.5, stagger: 0.008, dur: 0.18, rise: 10 }, // the other letters, one at a time, left to right
  handoff: { at: 0.85, dur: 0.12 },
  // The typeset name is one object: it moves from the center to the hero headline while the cover fades away,
  // then trades places with the real headline.
  dock: { at: 0.8, dur: 0.45 },
  cover: { at: 0.8, dur: 0.4 },
  stage: { share: 0.4, max: 560, phoneShare: 0.62 }, // width of the name on the stage, as a share of the viewport
  settleAt: 1.25, // the name hands over to the real headline and the hero elements stagger in (CSS)
  endAfter: 0.5,
  skipEnd: 0.5, // after any input: the page is handed back this soon
};

const wait = (s) => new Promise((r) => setTimeout(r, s * 1000));
/** Index in the flat letter list where word wi starts, and the first letter of each of the first three words (M, R, M). */
const wordStart = (words, wi) => words.slice(0, wi).reduce((n, w) => n + [...w].length, 0);
const anchorIndexes = (words) => [0, 1, 2].map((wi) => wordStart(words, wi));

/** Logo height in px: matches clamp(2rem, 6vw, 3.75rem). */
const logoHeight = () => Math.min(Math.max(32, window.innerWidth * 0.06), 60);

/** Fonts first, so the name never swaps mid-intro. Never waits longer than the cap. */
const ready = () => Promise.race([Promise.all([document.fonts?.load('500 1em Geist'), document.fonts?.ready]), wait(INTRO.readyCap)]);

/** Logo, then the name; the name moves into the hero headline as the cover fades and the hero settles in.
 *  Plays once per browser session on "/" (theme-init.js sets intro-seen). Any input (key, wheel, touch, click) jumps to the end. Reduced motion gets a short fade. */
export default function HeroIntro() {
  const [active, setActive] = useState(false);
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

    const subs = [];
    root.dataset.intro = 'playing';
    getLenis()?.stop();

    const timers = [];
    const anims = [];
    const at = (s, fn) => timers.push(setTimeout(fn, s * 1000));
    const go = (mv, to, opts) => anims.push(animate(mv, to, opts));
    const { logo } = INTRO;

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
    // Stage: centered and small. Docked: on the headline, at full size.
    const place = () => {
      const d = dock.get();
      const h = h1.getBoundingClientRect();
      nameEl.style.transform = `translate(${stageX + (h.left - stageX) * d}px, ${stageY + (h.top - stageY) * d}px) scale(${stageS + (1 - stageS) * d})`;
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
    // Move to the headline's spot, then trade places with the real headline
    go(dock, [0, 1], { duration: INTRO.dock.dur, delay: INTRO.dock.at, ease: INTRO.ease });
    go(nameOpacity, 0, { duration: 0.12, delay: INTRO.settleAt, ease: 'linear' });
    go(cover, [1, 0], { duration: INTRO.cover.dur, delay: INTRO.cover.at, ease: 'linear' });
    at(INTRO.settleAt, () => { root.dataset.intro = 'settle'; });
    at(INTRO.settleAt + INTRO.endAfter, end);

    // Any input: show the page now, let the hero elements fade in, then hand back
    let skipped = false;
    skipRef.current = () => {
      if (skipped) return;
      skipped = true;
      timers.forEach(clearTimeout);
      anims.forEach((a) => a.stop());
      animate(cover, 0, { duration: 0.2 });
      animate(nameOpacity, 0, { duration: 0.12 });
      root.dataset.intro = 'settle';
      timers.push(setTimeout(end, INTRO.skipEnd * 1000));
    };
    // Any input skips it: the intro never makes anyone wait or fights their scrolling
    const onInput = () => skipRef.current?.();
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    inputs.forEach((t) => window.addEventListener(t, onInput, { passive: true }));

    return () => {
      timers.forEach(clearTimeout);
      anims.forEach((a) => a.stop());
      subs.forEach((u) => u());
        inputs.forEach((t) => window.removeEventListener(t, onInput));
      skipRef.current = null;
    };
  }, [active]);

  if (!active) return null;
  return (
    <>
      <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[999] bg-bg" style={{ opacity: cover }} />
      <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1002] flex items-center justify-center text-ink">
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
      {/* Any key or pointer press already skips; this makes that visible */}
      <button type="button" data-intro-skip onClick={() => skipRef.current?.()} className="t-label fixed bottom-6 right-6 z-[1003] min-h-11 px-4 text-muted hover:text-ink">
        Skip intro
      </button>
    </>
  );
}

/** Give the page back: drop every inline style the intro set, unlock scroll, restart smooth scroll, focus main. Safe to call twice. */
function finish() {
  const root = document.documentElement;
  if (!root.dataset.intro) return;
  delete root.dataset.intro;
  getLenis()?.start();
  document.getElementById('main-content')?.focus({ preventScroll: true });
}
