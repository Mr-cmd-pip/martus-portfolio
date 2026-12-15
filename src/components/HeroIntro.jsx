import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue } from 'framer-motion';
import { getLenis } from '../scroll';
import { MARK_LETTERS, MARK_VIEWBOX } from './markPaths';

// Tune the feel here. Times are seconds from the start of the intro.
const INTRO = {
  name: 'Matthew Rimar Martus',
  mark: { stagger: 0.07, dur: 0.22, exitAt: 0.3, exitDur: 0.2 }, // the MRM logo shows first, then gives way to the full name
  image: '/images/projects/resolve.webp', // shown inside the small frame
  sessionKey: 'intro-seen',
  readyCap: 0.8, // max wait for fonts and the image before starting anyway
  hardStop: 3.2, // safety: the overlay is always gone by now
  ease: [0.16, 1, 0.3, 1],
  easeSoft: [0.2, 0, 0, 1],
  letter: { dur: 0.22, start: 0.3, stagger: 0.01 },
  border: { at: 0.55, dur: 0.35, pad: 12 },
  toFrame: { at: 0.85, dur: 0.3, ratio: 1.6, widthVw: 0.3, mobileWidthVw: 0.72, radius: 12 },
  expand: { at: 1.15, dur: 0.6 }, // starts when toFrame ends: they share one keyframe sequence
  settle: { at: 1.7, dur: 0.3 },
};

const wait = (s) => new Promise((r) => setTimeout(r, s * 1000));

/** Resolves when fonts and the frame image are ready, or after the cap. Returns whether the image loaded. */
async function ready() {
  const img = new Image();
  img.src = INTRO.image;
  const assets = Promise.all([document.fonts?.ready, img.decode().then(() => true, () => false)]);
  const res = await Promise.race([assets, wait(INTRO.readyCap)]);
  return Array.isArray(res) ? res[1] : false;
}

/** Wordmark, border, small frame of a project, then the frame grows into the viewport and the real hero settles in. Plays once per session on "/". */
export default function HeroIntro() {
  const [active, setActive] = useState(false);
  const [hasImage, setHasImage] = useState(true);
  const mark = useRef(null);
  const frameImg = useRef(null);
  const letters = useRef([]);
  const logoOpacity = useMotionValue(1);
  const logoY = useMotionValue(0);
  const o0 = useMotionValue(0);
  const o1 = useMotionValue(0);
  const o2 = useMotionValue(0);
  const letterOpacity = [o0, o1, o2];
  const w = useMotionValue(0);
  const h = useMotionValue(0);
  const r = useMotionValue(0);
  const frameOpacity = useMotionValue(0);
  const pathLen = useMotionValue(0);

  // Hand the page back and remove the overlay. Safe to call more than once.
  const end = () => { finish(); setActive(false); };

  // Decide and wait for assets (client only, so the prerendered HTML is the plain hero)
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== 'pending') return undefined;
    let dead = false;
    ready().then((loaded) => { if (!dead) { setHasImage(loaded); setActive(true); } });
    const stop = setTimeout(end, INTRO.hardStop * 1000 + INTRO.readyCap * 1000);
    return () => { dead = true; clearTimeout(stop); };
  }, []);

  useEffect(() => {
    if (!active) return undefined;
    const root = document.documentElement;
    try { sessionStorage.setItem(INTRO.sessionKey, '1'); } catch { /* storage blocked: it just plays again next time */ }
    root.dataset.intro = 'playing';
    getLenis()?.stop();
    const block = (e) => e.preventDefault(); // Lenis scrolls programmatically, so overflow: hidden alone is not enough
    window.addEventListener('wheel', block, { passive: false });
    window.addEventListener('touchmove', block, { passive: false });
    const timers = [];
    const at = (s, fn) => timers.push(setTimeout(fn, s * 1000));

    // Geometry
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const m = mark.current.getBoundingClientRect();
    const { toFrame, expand, settle } = INTRO;
    const { pad } = INTRO.border;
    const boxW = m.width + pad * 2;
    const boxH = m.height + pad * 2;
    const fw = vw * (vw < 640 ? INTRO.toFrame.mobileWidthVw : INTRO.toFrame.widthVw);
    w.set(boxW); h.set(boxH); r.set(0);

    // Logo: M, R, M appear one by one, then the logo lifts away as the name fills in
    letterOpacity.forEach((mv, i) => animate(mv, 1, { duration: INTRO.mark.dur, delay: i * INTRO.mark.stagger, ease: INTRO.ease }));
    animate(logoOpacity, 0, { duration: INTRO.mark.exitDur, delay: INTRO.mark.exitAt, ease: INTRO.easeSoft });
    animate(logoY, -8, { duration: INTRO.mark.exitDur, delay: INTRO.mark.exitAt, ease: INTRO.easeSoft });
    // The full name, letter by letter
    letters.current.forEach((el, i) => el && animate(el, { opacity: [0, 1], y: [8, 0] }, { duration: INTRO.letter.dur, delay: INTRO.letter.start + i * INTRO.letter.stagger, ease: INTRO.ease }));
    // Border draws itself, then hands over to the frame
    animate(pathLen, 1, { duration: INTRO.border.dur, delay: INTRO.border.at, ease: INTRO.easeSoft });
    animate(mark.current.parentElement, { opacity: 0 }, { duration: 0.2, delay: toFrame.at, ease: INTRO.easeSoft });
    // One keyframe sequence per value: a second animate() on the same motion value cancels the first, even with a delay.
    const t1 = toFrame.dur;
    const t2 = expand.dur;
    const grow = (mv, via, to) => animate(mv, [mv.get(), via, to], { duration: t1 + t2, delay: toFrame.at, times: [0, t1 / (t1 + t2), 1], ease: [INTRO.ease, INTRO.ease] });
    grow(w, fw, vw);
    grow(h, fw / toFrame.ratio, vh);
    grow(r, toFrame.radius, 0);
    if (frameImg.current) animate(frameImg.current, { opacity: 1 }, { duration: 0.25, delay: toFrame.at, ease: INTRO.easeSoft });
    // Frame shows with the image, then gives way to the real hero, which fades up
    const fade = settle.at + settle.dur - toFrame.at;
    animate(frameOpacity, [0, 1, 1, 0], { duration: fade, delay: toFrame.at, times: [0, 0.1 / fade, (settle.at - toFrame.at) / fade, 1], ease: 'linear' });
    at(settle.at, () => { root.dataset.intro = 'settle'; });
    at(settle.at + settle.dur + 0.05, end);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('wheel', block);
      window.removeEventListener('touchmove', block);
    };
  }, [active]);

  if (!active) return null;
  const chars = [...INTRO.name];
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1000] bg-bg">
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden border border-line bg-surface"
        style={{ width: w, height: h, borderRadius: r, opacity: frameOpacity }}
      >
        {hasImage && <img ref={frameImg} src={INTRO.image} alt="" decoding="async" className="h-full w-full object-cover object-top opacity-0" />}
      </motion.div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative" style={{ padding: INTRO.border.pad }}>
          <svg className="absolute inset-0 h-full w-full overflow-visible" fill="none">
            <motion.rect x="0.5" y="0.5" style={{ width: 'calc(100% - 1px)', height: 'calc(100% - 1px)', pathLength: pathLen }} stroke="var(--c-ink)" strokeWidth="1" />
          </svg>
          <motion.div style={{ opacity: logoOpacity, y: logoY }} className="absolute inset-0 flex items-center justify-center text-ink">
            <svg viewBox={MARK_VIEWBOX} className="h-[clamp(1.5rem,3.4vw,2.75rem)] w-auto" fill="currentColor">
              {MARK_LETTERS.map((l, i) => (
                <motion.path key={i} d={l.d} transform={`translate(${l.x} 0)`} fillRule={l.evenodd ? 'evenodd' : undefined} style={{ opacity: letterOpacity[i] }} />
              ))}
            </svg>
          </motion.div>
          <p ref={mark} className="whitespace-pre font-display text-[clamp(1.25rem,3vw,2.5rem)] font-medium leading-none tracking-tight text-ink">
            {chars.map((c, i) => (
              <span key={i} ref={(el) => { letters.current[i] = el; }} className="inline-block" style={{ opacity: c === ' ' ? 1 : 0 }}>{c}</span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Unlock scroll, restart smooth scroll, focus main. Safe to call more than once. */
function finish() {
  const root = document.documentElement;
  if (!root.dataset.intro) return;
  delete root.dataset.intro;
  getLenis()?.start();
  document.getElementById('main-content')?.focus({ preventScroll: true });
}
