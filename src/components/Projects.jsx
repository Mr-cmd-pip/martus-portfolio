import { useEffect, useRef, useState } from 'react';
import { siteData } from '../data/portfolio';
import ProjectCard from './ProjectCard';
import Section from './Section';

const FILTERS = ['All Projects', 'Front-End Development', 'UI/UX Design', 'Project Management', 'Full-Stack Development'];
const ORDER = ['waypointr', 'klase', 'japlearn-2']; // one per career direction first, then the rest in data order

/** Filter chips over a scroll-snap carousel of project cards: swipe, drag, arrow keys on the track, or the buttons. */
export default function Projects() {
  const [filter, setFilter] = useState(FILTERS[0]);
  const [index, setIndex] = useState(0);
  const track = useRef(null);
  const drag = useRef(null);
  const justDragged = useRef(false);
  const all = siteData.projects;
  const sorted = [...ORDER.map((id) => all.find((p) => p.id === id)).filter(Boolean), ...all.filter((p) => !ORDER.includes(p.id))];
  const list = sorted.filter((p) => p.categories.includes(filter) || filter === FILTERS[0]);

  const step = () => { const el = track.current; const li = el?.querySelector('li'); return li ? li.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0) : 0; };
  const go = (i) => {
    const el = track.current; if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: Math.max(0, Math.min(i, list.length - 1)) * step(), behavior: reduce ? 'auto' : 'smooth' });
  };
  const onScroll = (e) => { const s = step(); if (s) setIndex(Math.min(list.length - 1, Math.round(e.currentTarget.scrollLeft / s))); };
  useEffect(() => { track.current?.scrollTo({ left: 0 }); setIndex(0); }, [filter]);

  // Mouse drag (touch and trackpad already scroll natively). A drag past 5px swallows the click that ends it.
  const down = (e) => { if (e.pointerType === 'mouse' && e.button === 0) drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false }; };
  const move = (e) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5) { d.moved = true; track.current.style.scrollSnapType = 'none'; }
    if (d.moved) track.current.scrollLeft = d.left - dx;
  };
  const up = () => {
    const d = drag.current; drag.current = null;
    if (d?.moved) {
      justDragged.current = true; setTimeout(() => { justDragged.current = false; }, 60); // the click that ends a drag fires right after pointerup
      track.current.style.scrollSnapType = ''; go(Math.round(track.current.scrollLeft / step()));
    }
  };
  const swallow = (e) => { if (justDragged.current) { e.preventDefault(); e.stopPropagation(); } };

  return (
    <Section id="projects" num="02 — Selected work" title="Projects" aside={`${all.length} projects`}>
      <div className="flex flex-col gap-10">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`t-label-sm min-h-11 border px-4 transition-colors duration-150 ${filter === f ? 'border-inverse bg-inverse text-on-inverse' : 'border-control text-ink hover:bg-surface'}`}
            >
              {f}
            </button>
          ))}
        </div>
        {filter !== FILTERS[0] && (
          <p role="status" className="t-label text-muted">{list.length} {list.length === 1 ? 'project' : 'projects'} in {filter}</p>
        )}
        <div role="group" aria-roledescription="carousel" aria-label="Projects" className="flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <p className="t-label text-muted" aria-live="polite">{String(index + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous project" className="t-label min-h-12 min-w-12 border border-ink transition-colors hover:bg-surface disabled:opacity-40">←</button>
              <button type="button" onClick={() => go(index + 1)} disabled={index >= list.length - 1} aria-label="Next project" className="t-label min-h-12 min-w-12 border border-ink transition-colors hover:bg-surface disabled:opacity-40">→</button>
            </div>
          </div>
          <ul
            ref={track}
            tabIndex={0}
            aria-label="Project cards, scroll sideways"
            onScroll={onScroll}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerLeave={up}
            onClickCapture={swallow}
            onDragStart={(e) => e.preventDefault()}
            className="scroll-thin relative flex cursor-grab select-none snap-x snap-mandatory gap-6 overflow-x-auto active:cursor-grabbing md:gap-8"
          >
            {list.map((p, i) => (
              <li key={p.id} className="w-[88%] shrink-0 snap-start sm:w-[78%] md:w-[64%] lg:w-[58%]">
                <ProjectCard project={p} index={i} total={list.length} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
