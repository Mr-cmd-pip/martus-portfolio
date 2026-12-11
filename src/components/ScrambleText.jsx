import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const GLYPHS = '!<>-_/[]{}=+*^?#%&';
const DURATION = 900; // ms for the whole name to resolve

/**
 * Heading that scrambles into place after the boot sequence and again on hover.
 * The real text is the aria-label and the prerendered HTML; the scramble is visual only.
 */
export default function ScrambleText({ text, id, className = '' }) {
  const [shown, setShown] = useState(text);
  const frame = useRef(0);
  const reduced = useReducedMotion();

  const run = () => {
    if (reduced) return;
    cancelAnimationFrame(frame.current);
    const begin = performance.now();
    let last = 0;
    const tick = (now) => {
      const progress = Math.min(1, (now - begin) / DURATION);
      if (now - last > 40 || progress === 1) {
        last = now;
        const settled = Math.floor(progress * text.length);
        setShown(
          [...text]
            .map((char, i) =>
              char === ' ' || i < settled ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            )
            .join('')
        );
      }
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (document.documentElement.dataset.boot) {
      window.addEventListener('boot-done', run, { once: true });
      return () => window.removeEventListener('boot-done', run);
    }
    run();
    return () => cancelAnimationFrame(frame.current);
  }, []);

  return (
    <h1 id={id} aria-label={text} onPointerEnter={run} className={className}>
      {shown.split(' ').map((word, i) => (
        <span key={i} aria-hidden="true">
          {i > 0 && ' '}
          <span className="inline-block whitespace-nowrap">{word}</span>
        </span>
      ))}
    </h1>
  );
}
