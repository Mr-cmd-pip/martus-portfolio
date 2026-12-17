import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ShelfCard from './ShelfCard';
import ShelfIndex from './ShelfIndex';
import StatusBadge from './StatusBadge';
import { modeOf, statusOf, yearOf } from './shelfMeta';

const STIFFNESS = 110; // critically damped: damping = 2 * sqrt(110) ~ 21
const DAMPING = 21;
const pad = (n) => String(n).padStart(2, '0');

/** 3D only on wide screens, with motion allowed, on a device that is not obviously weak. Everything else gets the flat row. */
function can3D(wide, reduce) {
  if (!wide.matches || reduce.matches) return false;
  const nav = navigator;
  const weak = nav.connection?.saveData || (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2);
  return !weak;
}

/** CSS-3D coverflow of project cards. Wheel, drag, arrow keys, click-to-centre and an index; falls back to a scroll-snap row. */
export default function ProjectShelf({ list }) {
  const n = list.length;
  const [mode, setMode] = useState('flat'); // flat until mounted: that is what prerender and no-JS see
  const [cur, setCur] = useState(0);
  const [indexOpen, setIndexOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const stage = useRef(null);
  const track = useRef(null);
  const pill = useRef(null);
  const cards = useRef([]);
  const idxBtn = useRef(null);
  const s = useRef({ pos: 0, target: 0, vel: 0, raf: 0, last: 0, cur: 0, moved: false, wheelTimer: 0, goingTo: null, goTimer: 0 });
  const navigate = useNavigate();
  const flat = mode === 'flat';

  useEffect(() => {
    const wide = matchMedia('(min-width: 861px)');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMode(can3D(wide, reduce) ? '3d' : 'flat');
    sync();
    wide.addEventListener('change', sync);
    reduce.addEventListener('change', sync);
    return () => { wide.removeEventListener('change', sync); reduce.removeEventListener('change', sync); };
  }, []);

  const paint = useCallback(() => {
    const st = s.current, el = stage.current;
    if (!el) return;
    const gap = Math.min(el.clientWidth * 0.2, 330);
    cards.current.forEach((c, i) => {
      if (!c) return;
      const d = i - st.pos, ad = Math.abs(d);
      const y = d < 0 ? ad * 90 : ad * 30;
      const ry = Math.max(-62, Math.min(62, -d * 46));
      c.style.transform = `translate3d(calc(-50% + ${(d * gap).toFixed(1)}px),${y.toFixed(1)}px,${(-Math.min(ad, 4) * 260).toFixed(1)}px) rotateY(${ry.toFixed(1)}deg) scale(${(1 - Math.min(ad, 4) * 0.06).toFixed(3)})`;
      c.style.opacity = ad > 4.5 ? 0 : Math.max(0, 1 - Math.max(0, ad - 0.2) * (d < 0 ? 0.4 : 0.22)).toFixed(2);
      c.style.zIndex = 100 - Math.round(ad * 10);
      c.style.pointerEvents = ad > 4.5 ? 'none' : 'auto';
    });
    const c = Math.max(0, Math.min(n - 1, Math.round(st.pos)));
    if (c !== st.cur) { st.cur = c; setCur(c); }
  }, [n]);

  const kick = useCallback(() => {
    const st = s.current;
    if (st.raf) return;
    st.last = performance.now();
    const tick = (t) => {
      const dt = Math.min(0.032, (t - st.last) / 1000); st.last = t;
      st.vel += (STIFFNESS * (st.target - st.pos) - DAMPING * st.vel) * dt;
      st.pos += st.vel * dt;
      paint();
      if (Math.abs(st.target - st.pos) < 0.0008 && Math.abs(st.vel) < 0.002) { st.pos = st.target; st.vel = 0; st.raf = 0; paint(); return; }
      st.raf = requestAnimationFrame(tick);
    };
    st.raf = requestAnimationFrame(tick);
  }, [paint]);

  const go = useCallback((i) => {
    i = Math.max(0, Math.min(n - 1, i));
    if (mode === '3d') { s.current.target = i; kick(); return; }
    const c = cards.current[i], t = track.current, st = s.current;
    st.target = i; st.goingTo = i; clearTimeout(st.goTimer); st.goTimer = setTimeout(() => { st.goingTo = null; }, 1200);
    if (c && t) t.scrollTo({ left: c.offsetLeft - (t.clientWidth - c.offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [mode, n, kick]);

  // Entering a mode: 3D starts from the current card; flat clears the inline 3D styles.
  useEffect(() => {
    const st = s.current;
    if (mode === '3d') { st.pos = st.target = st.cur; st.vel = 0; paint(); }
    else { cancelAnimationFrame(st.raf); st.raf = 0; cards.current.forEach((c) => c && (c.style.cssText = '')); go(st.cur); }
    return () => { cancelAnimationFrame(st.raf); st.raf = 0; };
  }, [mode]); // eslint-disable-line react-hooks/exhaustive-deps

  // Wheel, drag, tilt and the "View" pill. Wheel passes through to page scroll at either end.
  useEffect(() => {
    if (mode !== '3d') return;
    const el = stage.current, st = s.current;
    const gapPx = () => Math.min(el.clientWidth * 0.2, 330);
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    let drag = null;
    const wheel = (e) => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const atEnd = (d > 0 && st.target >= n - 1) || (d < 0 && st.target <= 0);
      el.toggleAttribute('data-lenis-prevent-wheel', !atEnd); // Lenis ignores preventDefault, so tell it directly; at either end the page scrolls on
      if (atEnd) return;
      e.preventDefault();
      st.target = clamp(st.target + d / 420, 0, n - 1); kick();
      clearTimeout(st.wheelTimer); st.wheelTimer = setTimeout(() => { st.target = Math.round(st.target); kick(); }, 140);
    };
    const down = (e) => {
      if (e.button !== 0 || e.target.closest('button, .shelf-desc, .shelf-meta, .shelf-count')) return;
      drag = { x: e.clientX, p: st.pos, lx: e.clientX, lt: performance.now(), v: 0 }; st.moved = false;
    };
    const tilt = (e) => {
      const active = e.target.closest?.('.shelf-card[data-active="true"]');
      const fine = matchMedia('(pointer: fine)').matches;
      const over = !drag && fine && active;
      pill.current.dataset.on = String(!!over);
      if (over) { const r = el.getBoundingClientRect(); pill.current.style.left = `${e.clientX - r.left}px`; pill.current.style.top = `${e.clientY - r.top}px`; }
      cards.current.forEach((c) => {
        const t = c?.querySelector('.shelf-tilt'); if (!t) return;
        if (over && c === active) { const r = c.getBoundingClientRect(); t.style.transform = `rotateY(${(((e.clientX - r.left) / r.width - 0.5) * 12).toFixed(2)}deg) rotateX(${(-((e.clientY - r.top) / r.height - 0.5) * 12).toFixed(2)}deg)`; }
        else t.style.transform = '';
      });
    };
    const move = (e) => {
      if (drag) {
        const dx = e.clientX - drag.x;
        if (Math.abs(dx) > 5 && !st.moved) { st.moved = true; setDragging(true); }
        if (st.moved) {
          const now = performance.now();
          drag.v = ((drag.lx - e.clientX) / gapPx() / Math.max(1, now - drag.lt)) * 1000; drag.lx = e.clientX; drag.lt = now;
          st.pos = clamp(drag.p - dx / gapPx(), -0.3, n - 0.7); st.target = st.pos; st.vel = 0; paint();
        }
      }
      tilt(e);
    };
    const up = () => {
      if (!drag) return;
      if (st.moved) { st.target = clamp(Math.round(st.pos + drag.v * 0.18), 0, n - 1); kick(); setTimeout(() => { st.moved = false; }, 0); }
      drag = null; setDragging(false);
    };
    const leave = () => { pill.current.dataset.on = 'false'; cards.current.forEach((c) => { const t = c?.querySelector('.shelf-tilt'); if (t) t.style.transform = ''; }); };
    const noNativeDrag = (e) => e.preventDefault();
    el.addEventListener('dragstart', noNativeDrag);
    el.addEventListener('wheel', wheel, { passive: false });
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerleave', leave);
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    return () => { el.removeEventListener('wheel', wheel); el.removeEventListener('dragstart', noNativeDrag); el.removeEventListener('pointerdown', down); el.removeEventListener('pointerleave', leave); removeEventListener('pointermove', move); removeEventListener('pointerup', up); clearTimeout(st.wheelTimer); };
  }, [mode, n, kick, paint]);

  // Flat mode: the scroll position decides the current card.
  const onScroll = () => {
    if (!flat) return;
    const t = track.current, mid = t.scrollLeft + t.clientWidth / 2;
    let best = 0, bd = Infinity;
    cards.current.forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
    const st = s.current;
    if (st.goingTo === null) st.target = best; else if (best === st.goingTo) st.goingTo = null;
    if (best !== st.cur) { st.cur = best; setCur(best); }
  };

  const onKeyDown = (e) => {
    if (e.target !== track.current) return;
    const base = Math.round(s.current.target); // step from the target so held keys never lag
    const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown') go(base + 1);
    else if (k === 'ArrowLeft' || k === 'ArrowUp') go(base - 1);
    else if (k === 'Home') go(0);
    else if (k === 'End') go(n - 1);
    else if (k === 'Enter') { navigate(`/work/${list[cur].id}`); return; }
    else return;
    e.preventDefault();
  };

  // A click on a side card centres it; a click on the centred card follows its link. A drag never clicks.
  const activate = (i) => (e) => {
    if (flat) return;
    if (s.current.moved || i !== Math.round(s.current.target)) { e.preventDefault(); if (!s.current.moved) go(i); }
  };

  const p = list[cur] ?? list[0];
  if (!p) return null;
  const year = yearOf(p), status = statusOf(p);
  return (
    <div className="shelf" data-mode={mode} data-dragging={dragging} ref={stage}>
      <p className="sr-only" aria-live="polite">{p.title}, {cur + 1} of {n}</p>
      <ul
        ref={track}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Project cards, use arrow keys"
        className="shelf-track outline-offset-[-2px]"
      >
        {list.map((proj, i) => (
          <ShelfCard
            key={proj.id}
            project={proj}
            index={i}
            total={n}
            active={i === cur}
            flat={flat}
            onActivate={activate(i)}
            cardRef={(el) => { cards.current[i] = el; }}
          />
        ))}
      </ul>

      <div className="shelf-meta" key={`m-${p.id}`}>
        <div className="shelf-fade">
          <h3 className="shelf-title">{p.title}</h3>
          <dl className="t-label-sm mt-5 border-t border-ink">
            {[['Category', p.categories.join(', ')], ['Year', year ?? '—'], ['Team', modeOf(p) === 'solo' ? 'Solo' : 'Team']].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-ink py-2.5">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 border-b border-ink py-2.5">
              <dt className="text-muted">Stack</dt>
              <dd className="flex flex-col items-end gap-0.5 text-sm normal-case tracking-normal">{p.stack.slice(0, 5).map((t) => <span key={t}>{t}</span>)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="shelf-desc flex flex-col items-start gap-3" key={`d-${p.id}`}>
        <div className="shelf-fade flex flex-col gap-3" style={{ alignItems: 'inherit' }}>
          {status && <StatusBadge>{status}</StatusBadge>}
          <p className="max-w-[60ch] text-balance text-[clamp(1.0625rem,1.4vw,1.3125rem)] leading-snug">{p.description}</p>
          <Link to={`/work/${p.id}`} draggable="false" className="t-label-sm inline-flex min-h-11 items-center gap-2 border-b border-ink">Open project <span aria-hidden="true">→</span></Link>
        </div>
      </div>

      <div className="shelf-count flex flex-wrap items-center gap-x-8 gap-y-2">
        <button ref={idxBtn} type="button" onClick={() => setIndexOpen(true)} aria-haspopup="dialog" aria-label={`Index, project ${cur + 1} of ${n}`} className="flex min-h-11 items-baseline gap-3">
          <span className="shelf-count-num" aria-hidden="true">{pad(cur + 1)}<span className="text-muted">/{pad(n)}</span></span>
          <span className="t-label-sm hover:underline" aria-hidden="true">Index</span>
        </button>
        <div className="flex gap-2">
          {[['Previous project', '← Prev', -1, cur === 0], ['Next project', 'Next →', 1, cur === n - 1]].map(([label, text, step, off]) => (
            <button key={label} type="button" aria-label={label} disabled={off} onClick={() => go(Math.round(s.current.target) + step)} className="t-label-sm inline-flex min-h-11 items-center border border-control px-4 transition-colors hover:border-ink disabled:pointer-events-none disabled:opacity-40">
              <span aria-hidden="true">{text}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="shelf-hint t-label-sm text-muted" aria-hidden="true">Scroll, drag or use ← →</p>
      <div ref={pill} className="shelf-pill t-label-sm" aria-hidden="true" data-on="false">View</div>

      <ShelfIndex
        list={list}
        current={cur}
        open={indexOpen}
        onClose={() => setIndexOpen(false)}
        onPick={(i) => { setIndexOpen(false); go(i); }}
      />
    </div>
  );
}
