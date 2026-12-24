import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import ProjectMedia from './ProjectMedia';

const SIZES = '(min-width: 1024px) 56vw, 100vw';

/** The featured projects in the hero: one large preview, switched by tabs, arrow keys or a swipe. Never rotates on its own. */
export default function Showcase() {
  const list = siteData.selectedWork.map((id) => siteData.projects.find((p) => p.id === id)).filter(Boolean);
  const [on, setOn] = useState(0);
  const [seen, setSeen] = useState(() => new Set([0])); // images are fetched when first asked for, not all four up front
  const tabs = useRef([]);
  const touch = useRef(null);
  const swiped = useRef(false);

  const want = (i) => setSeen((s) => (s.has(i) ? s : new Set(s).add(i)));
  const show = (i, focus) => {
    const n = (i + list.length) % list.length;
    want(n);
    setOn(n);
    if (focus) tabs.current[n]?.focus();
  };
  const onKeyDown = (e) => {
    const next = { ArrowRight: on + 1, ArrowLeft: on - 1, Home: 0, End: list.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    show(next, true);
  };
  const up = (e) => {
    const dx = e.clientX - (touch.current ?? e.clientX);
    touch.current = null;
    swiped.current = Math.abs(dx) > 40;
    if (swiped.current) show(on + (dx < 0 ? 1 : -1));
  };

  return (
    <div role="group" aria-label="Featured projects" className="flex flex-col gap-3">
      <div role="tablist" aria-label="Choose a featured project" onKeyDown={onKeyDown} className="grid grid-cols-4 border-b border-line">
        {list.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${p.id}`}
            aria-selected={i === on}
            aria-controls="showcase-panel"
            tabIndex={i === on ? 0 : -1}
            onClick={() => show(i)}
            onPointerEnter={() => want(i)}
            className={`t-label-sm -mb-px flex min-h-11 items-center gap-2 border-b-2 text-left transition-colors hover:text-ink ${i === on ? 'border-ink text-ink' : 'border-transparent text-muted'}`}
          >
            <span aria-hidden="true" className="hidden sm:inline">{String(i + 1).padStart(2, '0')}</span>
            {p.title}
          </button>
        ))}
      </div>
      <div id="showcase-panel" role="tabpanel" aria-labelledby={`tab-${list[on].id}`} className="flex flex-col gap-3">
        <Link
          to={`/work/${list[on].id}`}
          tabIndex={-1}
          aria-hidden="true"
          draggable="false"
          onPointerDown={(e) => { if (e.pointerType !== 'mouse') touch.current = e.clientX; swiped.current = false; }}
          onPointerUp={up}
          onClick={(e) => swiped.current && e.preventDefault()}
          className="stack group touch-pan-y"
        >
          {list.map((p, i) => (
            <div key={p.id} data-on={i === on}>
              {seen.has(i) ? <ProjectMedia project={p} eager={i === 0} sizes={SIZES} /> : <div className="aspect-[16/10] border border-line bg-surface" />}
            </div>
          ))}
        </Link>
        <div className="stack" aria-live="polite">
          {list.map((p, i) => (
            <div key={p.id} data-on={i === on} className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <div className="flex flex-col gap-1">
                <p className="flex flex-wrap items-baseline gap-x-3">
                  <strong className="font-display text-xl font-medium tracking-tight">{p.title}</strong>
                  <span className="t-label-sm text-muted">{p.kind}</span>
                </p>
                <p className="max-w-[34rem] text-sm leading-relaxed text-muted">{p.pitch}</p>
              </div>
              <Link to={`/work/${p.id}`} className="t-label inline-flex min-h-11 shrink-0 items-center gap-1.5">
                <span className="link-u">Case study</span>
                <span className="sr-only">: {p.title}</span>
                <span aria-hidden="true" className="arrow">↗</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
