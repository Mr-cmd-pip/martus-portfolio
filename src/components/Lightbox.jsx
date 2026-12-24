import { useEffect, useRef } from 'react';
import Img from './Img';

const nav = 't-label min-h-12 min-w-12 border border-control px-3 transition-colors hover:border-ink disabled:opacity-40';

/** Full-size view of the page's screenshots. Native <dialog> (focus trap, Esc, inert page); arrow keys step through. */
export default function Lightbox({ items, index, onIndex, onClose }) {
  const ref = useRef(null);
  const open = index !== null;
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const item = open ? items[index] : null;
  const step = (n) => onIndex(Math.max(0, Math.min(items.length - 1, index + n)));
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
  };
  return (
    <dialog ref={ref} aria-label="Screenshot viewer" onClose={onClose} onKeyDown={onKeyDown} onClick={(e) => e.target === e.currentTarget && onClose()} data-lenis-prevent className="lightbox">
      {item && (
        <div className="flex max-h-full flex-col gap-3 p-3 md:p-4">
          <div className="flex items-center justify-between gap-4">
            <p className="t-label-sm text-muted" aria-live="polite">{index + 1} / {items.length} · {item.caption}</p>
            <button type="button" onClick={onClose} className={nav}>Close</button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto">
            <Img key={item.src} src={item.src} alt={item.alt} sizes="100vw" eager className="mx-auto h-auto max-h-[72vh] w-auto max-w-full object-contain" />
          </div>
          {items.length > 1 && (
            <div className="flex justify-center gap-2">
              <button type="button" onClick={() => step(-1)} disabled={index === 0} aria-label="Previous screenshot" className={nav}>←</button>
              <button type="button" onClick={() => step(1)} disabled={index === items.length - 1} aria-label="Next screenshot" className={nav}>→</button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
