import { useEffect, useRef } from 'react';
import { yearOf } from './shelfMeta';

/** Numbered index of the shelf. Native <dialog>: focus trap, Esc, and focus return come from the browser. */
export default function ShelfIndex({ list, current, open, onClose, onPick }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} aria-labelledby="shelf-index-title" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }} data-lenis-prevent className="shelf-index">
      <div className="sticky top-0 flex items-center justify-between border-b border-ink bg-bg px-5 py-3">
        <h3 id="shelf-index-title" className="t-label">[ Projects — Index ]</h3>
        <button type="button" onClick={onClose} className="t-label-sm min-h-11 min-w-11 hover:underline">Close</button>
      </div>
      <ol>
        {list.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              aria-current={i === current ? 'true' : undefined}
              onClick={() => onPick(i)}
              className={`grid min-h-14 w-full grid-cols-[2.5rem_1fr_auto] items-center gap-3 border-b border-line px-5 py-2 text-left hover:bg-surface sm:grid-cols-[3rem_1fr_auto_3.5rem] ${i === current ? 'bg-surface' : ''}`}
            >
              <span className="t-label-sm text-muted">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-display text-lg font-semibold">{p.title}</span>
              <span className="t-label-sm hidden text-muted sm:block">{p.categories[0]}</span>
              <span className="t-label-sm text-right text-muted">{yearOf(p) ?? '—'}</span>
            </button>
          </li>
        ))}
      </ol>
    </dialog>
  );
}
