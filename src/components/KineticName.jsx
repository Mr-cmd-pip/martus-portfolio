import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const REACH = 80; // px from a letter's centre at which the tint starts

/**
 * Hero name split into letters. The entrance is CSS (see .kinetic-letter in index.css).
 * On fine pointers, letters near the cursor tint toward the accent. Colour only.
 */
export default function KineticName({ text, id, className = '' }) {
  const headingRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const words = text.replace(/\.$/, '').split(' ');
  let letterIndex = 0;

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading || prefersReducedMotion) return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    const letters = [...heading.querySelectorAll('.kinetic-letter:not(.kinetic-dot)')];
    let frame = 0;
    let pointer = null;

    const paint = () => {
      frame = 0;
      for (const letter of letters) {
        let near = 0;
        if (pointer) {
          const rect = letter.getBoundingClientRect();
          const distance = Math.hypot(
            pointer.x - (rect.left + rect.width / 2),
            pointer.y - (rect.top + rect.height / 2)
          );
          near = Math.max(0, 1 - distance / REACH);
        }
        letter.style.setProperty('--near', near.toFixed(2));
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    const handleMove = (event) => {
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };

    const handleLeave = () => {
      pointer = null;
      schedule();
    };

    heading.addEventListener('pointermove', handleMove);
    heading.addEventListener('pointerleave', handleLeave);

    return () => {
      heading.removeEventListener('pointermove', handleMove);
      heading.removeEventListener('pointerleave', handleLeave);
      if (frame) window.cancelAnimationFrame(frame);
      letters.forEach((letter) => letter.style.removeProperty('--near'));
    };
  }, [prefersReducedMotion]);

  return (
    <h1 ref={headingRef} id={id} className={className}>
      <span className="sr-only">{text.replace(/\.$/, '')}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={`${word}-${wordIndex}`}>
            <span className="kinetic-word">
              {[...word].map((character) => {
                const index = letterIndex++;
                return (
                  <span key={index} className="kinetic-letter" style={{ '--i': index }}>
                    {character}
                  </span>
                );
              })}
              {wordIndex === words.length - 1 && (
                <span className="kinetic-letter kinetic-dot" style={{ '--i': letterIndex }}>
                  .
                </span>
              )}
            </span>
            {wordIndex < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </h1>
  );
}
