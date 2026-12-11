import { useRef, useState } from 'react';
import { siteData } from '../data/portfolio';

const RATINGS = ['Again', 'Hard', 'Good', 'Easy'];

/**
 * Flashcard flow from Memora: click or Space flips, then rate 1 to 4 (or click). The deck loops; ratings are not stored.
 * Esc flips back. Faces share one grid cell so the card never changes height.
 */
export default function Flashcard() {
  const [deck, setDeck] = useState(siteData.hero.flashcards);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(0);
  const frontRef = useRef(null);
  const firstRateRef = useRef(null);
  const total = siteData.hero.flashcards.length;
  const card = deck[0];
  const number = (done % total) + 1;

  const flipTo = (value) => {
    setFlipped(value);
    window.requestAnimationFrame(() => (value ? firstRateRef : frontRef).current?.focus());
  };
  const rate = () => {
    setDone((n) => n + 1);
    setDeck(([first, ...rest]) => [...rest, first]);
    flipTo(false);
  };
  const onKeyDown = (event) => {
    if (!flipped) return;
    if (event.key === 'Escape') flipTo(false);
    const n = Number(event.key);
    if (n >= 1 && n <= 4) rate();
  };

  return (
    <div onKeyDown={onKeyDown}>
      <div className="flip" data-flipped={flipped}>
        <div className="flip-inner">
          <button
            ref={frontRef}
            type="button"
            onClick={() => flipTo(true)}
            aria-keyshortcuts="Space"
            tabIndex={flipped ? -1 : 0}
            aria-hidden={flipped}
            className="flip-face flip-front flex flex-col justify-between gap-8 border border-control bg-bg p-6 text-left sm:p-8"
          >
            <span className="flex w-full justify-between gap-4 text-muted">
              <span className="t-label">Q {String(number).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
              <span className="t-label-sm">Click or Space to flip</span>
            </span>
            <span className="t-h3">{card.q}</span>
          </button>
          <div aria-hidden={!flipped} className="flip-face flip-back flex flex-col justify-between gap-8 border border-control bg-bg p-6 sm:p-8">
            <div className="flex justify-between gap-4 text-muted">
              <span className="t-label">A {String(number).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
              <span className="t-label-sm">Rate your recall</span>
            </div>
            <p className="t-h3">{card.a}</p>
            <div role="group" aria-label="How well did you know it?" className="grid grid-cols-4 gap-2">
              {RATINGS.map((label, i) => (
                <button
                  key={label}
                  ref={i === 0 ? firstRateRef : undefined}
                  type="button"
                  tabIndex={flipped ? 0 : -1}
                  onClick={rate}
                  aria-keyshortcuts={String(i + 1)}
                  className="t-label min-h-12 border border-ink transition-colors duration-150 hover:bg-surface"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="t-label-sm mt-3 text-muted">Four facts, one at a time.</p>
      <p className="sr-only" role="status">{done} cards reviewed</p>
    </div>
  );
}
