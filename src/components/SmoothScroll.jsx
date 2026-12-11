import { useEffect } from 'react';

/** Lenis smooth scroll on fine-pointer devices only. Off for touch and prefers-reduced-motion (native scroll stays). */
export default function SmoothScroll() {
  useEffect(() => {
    const ok = matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!ok) return undefined;
    let lenis;
    let onClick;
    let raf;
    let cancelled = false;
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ lerp: 0.1 });
      // Own anchor handling: only same-page "#id" links with a target (router links like /#projects go through the router)
      onClick = (event) => {
        const a = event.target instanceof Element && event.target.closest('a[href^="#"]');
        const target = a && document.getElementById(a.getAttribute('href').slice(1));
        if (!target || event.defaultPrevented || event.metaKey || event.ctrlKey) return;
        event.preventDefault();
        lenis.scrollTo(target);
        history.pushState(null, '', a.getAttribute('href'));
      };
      document.addEventListener('click', onClick);
      const tick = (time) => {
        lenis.raf(time);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      if (onClick) document.removeEventListener('click', onClick);
      lenis?.destroy();
    };
  }, []);
  return null;
}
