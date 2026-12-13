import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const ease = [0.2, 0, 0, 1];

/**
 * Line 1 is the current role, line 2 the rest. Rotates every 3s (300ms out, 300ms in, transform + opacity).
 * Static under reduced motion; pauses on hover/focus and when the tab is hidden. Screen readers get the full list once.
 */
export default function RotatingRoles({ roles }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused || roles.length < 2) return undefined;
    const id = window.setInterval(() => !document.hidden && setIndex((i) => (i + 1) % roles.length), 3000);
    return () => window.clearInterval(id);
  }, [reduce, paused, roles.length]);

  const rest = roles.filter((_, i) => i !== index).join(' / ');
  return (
    <p
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="flex min-h-[5.75rem] flex-col sm:min-h-[5.5rem]"
    >
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true" className="flex flex-col">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease }}
            className="flex flex-col"
          >
            <span className="t-h2">{roles[index]}</span>
            <span className="t-h3 text-muted">{rest}</span>
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}
