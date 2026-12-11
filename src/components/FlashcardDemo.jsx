import { useState } from 'react';
import { siteData } from '../data/portfolio';

const RATINGS = ['Again', 'Hard', 'Good', 'Easy'];

/**
 * A small version of the flashcard flow from Memora: tap or press Space to flip,
 * then rate 1 to 4. The deck loops; ratings are not stored.
 */
export default function FlashcardDemo() {
  const [deck, setDeck] = useState(siteData.hero.flashcards);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(0);
  const card = deck[0];

  const rate = () => {
    setFlipped(false);
    setDone((n) => n + 1);
    setDeck(([first, ...rest]) => [...rest, first]);
  };

  const handleKeyDown = (event) => {
    const n = Number(event.key);
    if (flipped && n >= 1 && n <= 4) rate();
  };

  return (
    <div onKeyDown={handleKeyDown} className="w-full max-w-md">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? 'Show question' : 'Show answer'}
        aria-keyshortcuts="Space"
        className="flip block w-full rounded-2xl text-left"
        data-flipped={flipped}
      >
        <span className="flip-inner block">
          <span
            aria-hidden={flipped}
            className="flip-face block min-h-56 rounded-2xl border border-control bg-surface p-7 shadow-sm"
          >
            <span className="text-sm text-muted">Question</span>
            <span className="mt-3 block font-display text-2xl leading-snug text-ink">{card.q}</span>
            <span className="mt-8 block text-sm text-muted">Tap or press Space to flip</span>
          </span>
          <span
            aria-hidden={!flipped}
            className="flip-face flip-back block rounded-2xl bg-ink p-7 text-canvas"
          >
            <span className="text-sm opacity-70">Answer</span>
            <span className="mt-3 block font-display text-2xl leading-snug">{card.a}</span>
          </span>
        </span>
      </button>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div role="group" aria-label="How well did you know it?" className="flex gap-2">
          {RATINGS.map((label, i) => (
            <button
              key={label}
              type="button"
              disabled={!flipped}
              onClick={rate}
              aria-keyshortcuts={String(i + 1)}
              className="btn btn-sm border border-control bg-surface text-ink-soft hover:border-stronger disabled:opacity-40 disabled:hover:border-control"
            >
              <span className="text-muted">{i + 1}</span> {label}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{done} cards reviewed</p>
    </div>
  );
}
