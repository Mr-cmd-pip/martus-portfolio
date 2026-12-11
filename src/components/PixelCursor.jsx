import { useEffect, useRef } from 'react';

const TRAIL = 6;
const GRID = 4; // snap to a 4px grid for the stepped, pixel look
const INTERACTIVE = 'a, button, summary, [role="option"], input, textarea, select, label';

/**
 * Pixel trail behind the real cursor (the native cursor stays). The lead square grows over
 * anything clickable. Fine pointers only, and never under reduced motion.
 */
export default function PixelCursor() {
  const root = useRef(null);

  useEffect(() => {
    const ok = matchMedia('(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)');
    const el = root.current;
    if (!ok.matches || !el) return undefined;

    const dots = [...el.children];
    const pos = dots.map(() => ({ x: -50, y: -50 }));
    let target = { x: -50, y: -50 };
    let frame = 0;
    let idle = 0;

    const tick = () => {
      let moving = false;
      pos.forEach((p, i) => {
        const lead = i === 0 ? target : pos[i - 1];
        const k = i === 0 ? 0.5 : 0.45;
        const nx = p.x + (lead.x - p.x) * k;
        const ny = p.y + (lead.y - p.y) * k;
        if (Math.abs(nx - p.x) > 0.1 || Math.abs(ny - p.y) > 0.1) moving = true;
        p.x = nx;
        p.y = ny;
        const size = dots[i].offsetWidth;
        dots[i].style.transform = `translate(${Math.round((p.x - size / 2) / GRID) * GRID}px, ${Math.round((p.y - size / 2) / GRID) * GRID}px)`;
      });
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (event) => {
      target = { x: event.clientX, y: event.clientY };
      el.dataset.on = '1';
      el.dataset.hot = event.target.closest?.(INTERACTIVE) ? '1' : '';
      window.clearTimeout(idle);
      kick();
    };
    const onLeave = () => {
      el.dataset.on = '';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="pixel-cursor">
      {Array.from({ length: TRAIL }, (_, i) => (
        <i key={i} style={{ '--i': i }} />
      ))}
    </div>
  );
}
