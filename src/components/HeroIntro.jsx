import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue } from 'framer-motion';
import { getLenis } from '../scroll';
import { MARK_LETTERS, MARK_VIEWBOX } from './markPaths';

// Tune the feel here. Times are seconds from the start of the intro.
const INTRO = {
  name: 'Matthew Rimar Martus',
  sessionKey: 'intro-seen',
  readyCap: 0.8, // max wait for fonts before starting anyway
  hardStop: 4, // safety: the page is always handed back by now
  ease: [0.76, 0, 0.24, 1], // movement
  soft: [0.16, 1, 0.3, 1], // fades and entrances
  logo: { at: 0.4, dur: 0.6, from: 0.95, outAt: 1.0, outDur: 0.3 },
  name_: { at: 0.9, dur: 0.05, outAt: 1.65, outDur: 0.2 },
  letter: { dur: 0.25, stagger: 0.012, rise: 10 }, // the name reveals one letter at a time
  frame: { fadeAt: 1.8, fadeDur: 0.25, expandAt: 1.85, expandDur: 0.7, radius: 14, hairline: 1.25 },
  settleAt: 2.55, // hero elements stagger in (CSS), then the intro ends
  endAfter: 0.9,
  // Starting size of the window, as a share of the viewport (same aspect ratio as the screen)
  startScale: { desktop: 0.32, tablet: 0.42, phone: 0.56 },
};

const wait = (s) => new Promise((r) => setTimeout(r, s * 1000));
const startScale = () => (innerWidth >= 1024 ? INTRO.startScale.desktop : innerWidth >= 640 ? INTRO.startScale.tablet : INTRO.startScale.phone);

/** Fonts first, so the name never swaps mid-intro. Never waits longer than the cap. */
const ready = () => Promise.race([Promise.all([document.fonts?.load('500 1em Geist'), document.fonts?.ready]), wait(INTRO.readyCap)]);

/** Logo, then the name, then the real page opens from a small centered window to full screen and its hero settles in.
 *  Plays once per session on "/". Escape or the Skip button jumps to the end. Reduced motion gets a short fade. */
export default function HeroIntro() {
  const [active, setActive] = useState(false);
  const [showSkip, setShowSkip] = useState(true);
  const skipRef = useRef(null);
  const letters = useRef([]);
  const cover = useMotionValue(1);
  const logoOpacity = useMotionValue(0);
  const logoScale = useMotionValue(INTRO.logo.from);
  const nameOpacity = useMotionValue(0);
  const skipOpacity = useMotionValue(0);
  const scale = useMotionValue(1);
  const radius = useMotionValue(0);
  const shellOpacity = useMotionValue(1);

  const end = () => { finish(); setActive(false); };

  // Decide (client only, so the prerendered HTML is the plain page) and wait for fonts
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro === 'reduced') {
      try { sessionStorage.setItem(INTRO.sessionKey, '1'); } catch { /* ignore */ }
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
    try { sessionStorage.setItem(INTRO.sessionKey, '1'); } catch { /* storage blocked: it just plays again next time */ }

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
    const { logo, name_: name, frame } = INTRO;

    // Logo in, then out. One keyframe sequence per value: a second animate() would cancel the first.
    const logoSpan = logo.outAt + logo.outDur - logo.at;
    go(logoOpacity, [0, 1, 1, 0], { duration: logoSpan, delay: logo.at, times: [0, logo.dur / logoSpan, (logo.outAt - logo.at) / logoSpan, 1], ease: 'linear' });
    go(logoScale, [logo.from, 1], { duration: logo.dur, delay: logo.at, ease: INTRO.soft });
    // Name in, then out
    const nameSpan = name.outAt + name.outDur - name.at;
    go(nameOpacity, [0, 1, 1, 0], { duration: nameSpan, delay: name.at, times: [0, name.dur / nameSpan, (name.outAt - name.at) / nameSpan, 1], ease: 'linear' });
    // Name: each letter rises in, one after another
    letters.current.forEach((el, i) => el && go(el, { opacity: [0, 1], y: [INTRO.letter.rise, 0] }, { duration: INTRO.letter.dur, delay: name.at + i * INTRO.letter.stagger, ease: INTRO.soft }));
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
        <motion.svg viewBox={MARK_VIEWBOX} fill="currentColor" className="absolute h-[clamp(2rem,6vw,3.75rem)] w-auto" style={{ opacity: logoOpacity, scale: logoScale }}>
          {MARK_LETTERS.map((l, i) => (
            <path key={i} d={l.d} transform={`translate(${l.x} 0)`} fillRule={l.evenodd ? 'evenodd' : undefined} />
          ))}
        </motion.svg>
        <motion.p className="absolute whitespace-pre font-display text-[clamp(1.25rem,5.2vw,3rem)] font-medium leading-none tracking-tight" style={{ opacity: nameOpacity }}>
          {[...INTRO.name].map((c, i) => (
            <span key={i} ref={(el) => { letters.current[i] = el; }} className="inline-block" style={{ opacity: 0 }}>{c}</span>
          ))}
        </motion.p>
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
