import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/** 2px accent bar under the sticky header showing how far down the page you are. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const smoothed = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothed }}
      className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent"
    />
  );
}
