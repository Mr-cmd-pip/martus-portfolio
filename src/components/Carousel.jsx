import { useRef, useState } from 'react';

/** Screenshot carousel: scroll-snap slides (swipe, arrow keys on the focused track), buttons and a counter when there is more than one. */
export default function Carousel({ slides, title }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  if (!slides.length) {
    return <div className="t-label-sm grid aspect-[16/10] place-items-center border border-line bg-surface text-muted">Screenshots coming soon</div>;
  }
  const go = (i) => {
    const el = ref.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el?.scrollTo({ left: i * el.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  };
  return (
    <div role="group" aria-roledescription="carousel" aria-label={`${title} screenshots`} className="flex flex-col gap-4">
      <ul
        ref={ref}
        tabIndex={slides.length > 1 ? 0 : undefined}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="scroll-thin flex snap-x snap-mandatory overflow-x-auto"
      >
        {slides.map((s, i) => (
          <li key={s.src} aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`} className="w-full shrink-0 snap-start">
            <div className="aspect-[16/10] overflow-hidden border border-line bg-surface">
              <img src={s.src} alt={s.alt} width="1200" height="750" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" className="h-full w-full object-cover object-top" />
            </div>
          </li>
        ))}
      </ul>
      {slides.length > 1 && (
        <div className="flex items-center justify-between">
          <p className="t-label text-muted" aria-live="polite">{index + 1} / {slides.length}</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous screenshot" className="t-label min-h-12 min-w-12 border border-ink disabled:opacity-40">←</button>
            <button type="button" onClick={() => go(index + 1)} disabled={index === slides.length - 1} aria-label="Next screenshot" className="t-label min-h-12 min-w-12 border border-ink disabled:opacity-40">→</button>
          </div>
        </div>
      )}
    </div>
  );
}
