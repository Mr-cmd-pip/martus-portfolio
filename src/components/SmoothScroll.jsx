import { useEffect } from 'react';
import { setLenis } from '../scroll';

/** Lenis smooth scroll on fine-pointer devices only. Off for touch and prefers-reduced-motion (native scroll stays). */
export default function SmoothScroll() {
  useEffect(() => {
    const ok = matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!ok) return undefined;
    let lenis;
    let raf;
    let cancelled = false;
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ lerp: 0.1 });
      setLenis(lenis);
      const tick = (time) => {
        lenis.raf(time);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      setLenis(null);
      lenis?.destroy();
    };
  }, []);
  return null;
}
