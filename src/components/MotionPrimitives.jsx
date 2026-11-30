import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Subtle scroll-triggered motion wrapper.
 * Keeps opacity at 1 so content is never trapped invisible before scroll,
 * while gently settling into place as it enters the viewport.
 */
export function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ y: 16 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Immediate mount entrance for above-the-fold Hero elements.
 */
export function HeroReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Pulls its child a few pixels toward a nearby pointer and springs back.
 * Fine pointers only; inert under reduced motion. Transform only.
 */
export function Magnetic({ children, strength = 4, radius = 60, className = '' }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // Critically damped: returns without overshoot
  const springX = useSpring(x, { stiffness: 320, damping: 30, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 320, damping: 30, mass: 0.6 });

  useEffect(() => {
    const query = window.matchMedia('(pointer: fine)');
    const update = () => setFinePointer(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!finePointer || prefersReducedMotion) {
      x.set(0);
      y.set(0);
      return undefined;
    }

    let frame = 0;
    let pointer = null;

    const update = () => {
      frame = 0;
      const element = ref.current;
      if (!element || !pointer) return;
      const rect = element.getBoundingClientRect();
      const dx = pointer.x - (rect.left + rect.width / 2);
      const dy = pointer.y - (rect.top + rect.height / 2);
      const reachX = rect.width / 2 + radius;
      const reachY = rect.height / 2 + radius;
      const inside = Math.abs(dx) < reachX && Math.abs(dy) < reachY;
      x.set(inside ? (dx / reachX) * strength : 0);
      y.set(inside ? (dy / reachY) * strength : 0);
    };

    const handleMove = (event) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const reset = () => {
      pointer = null;
      x.set(0);
      y.set(0);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('pointerleave', reset);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [finePointer, prefersReducedMotion, radius, strength, x, y]);

  return (
    <motion.span ref={ref} style={{ x: springX, y: springY }} className={`inline-flex ${className}`}>
      {children}
    </motion.span>
  );
}
