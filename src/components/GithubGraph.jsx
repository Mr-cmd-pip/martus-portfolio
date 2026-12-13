import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const USER = 'Mr-cmd-pip';
const PROFILE = `https://github.com/${USER}`;
const API = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`;
const KEY = 'gh-contrib';
const TTL = 60 * 60 * 1000;
const WEEKS = 53;
const COL = 13; // 10px square + 3px gap
const DAY_LABELS = { 1: 'Mon', 3: 'Wed', 5: 'Fri' };

async function load() {
  try {
    const hit = JSON.parse(sessionStorage.getItem(KEY));
    if (hit && Date.now() - hit.at < TTL) return hit.data;
  } catch { /* no cache */ }
  const res = await fetch(API);
  if (!res.ok) throw new Error(res.status);
  const { contributions } = await res.json();
  const data = { total: contributions.reduce((n, d) => n + d.count, 0), days: contributions };
  try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), data })); } catch { /* storage full or blocked */ }
  return data;
}

const dateFmt = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const monthFmt = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
const describe = (d) => `${d.count === 0 ? 'No contributions' : d.count === 1 ? '1 contribution' : `${d.count} contributions`} on ${dateFmt.format(new Date(d.date))}`;

function stats(days) {
  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  let current = 0;
  let i = days.length - 1;
  if (days[i].count === 0) i -= 1; // today may not have a contribution yet
  while (i >= 0 && days[i].count > 0) { current += 1; i -= 1; }
  const year = days[days.length - 1].date.slice(0, 4);
  const thisYear = days.filter((d) => d.date.startsWith(year)).reduce((n, d) => n + d.count, 0);
  return { longest, current, year, thisYear };
}

/** One label per month at its first week column; a label closer than 3 columns to the previous one is skipped. */
function monthLabels(cells) {
  const out = [];
  let lastKey = '';
  let lastCol = -9;
  for (let c = 0; c * 7 < cells.length; c++) {
    const first = cells.slice(c * 7, c * 7 + 7).find(Boolean);
    const key = first.date.slice(0, 7);
    if (key === lastKey) continue;
    lastKey = key;
    if (c - lastCol < 3) continue;
    lastCol = c;
    out.push({ key, col: c, text: monthFmt.format(new Date(first.date)) });
  }
  return out;
}

/** Last 12 months of GitHub contributions, fetched on mount from a public no-auth API. Same box on loading, error and success. */
export default function GithubGraph() {
  const [state, setState] = useState({ status: 'loading' });
  const [active, setActive] = useState(null); // index of the square whose tooltip is open
  const [pos, setPos] = useState(null);
  const [month, setMonth] = useState(null);
  const [level, setLevel] = useState(null);
  const [tabIdx, setTabIdx] = useState(null);
  const scrollRef = useRef(null);
  const cardRef = useRef(null);
  const tipRef = useRef(null);
  const cellRefs = useRef([]);

  useEffect(() => {
    let live = true;
    load().then(
      (data) => live && setState({ status: 'ok', data }),
      () => live && setState({ status: 'error' })
    );
    return () => { live = false; };
  }, []);

  useEffect(() => { // show the most recent weeks first on narrow screens
    if (state.status === 'ok' && scrollRef.current) scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
  }, [state.status]);

  useEffect(() => { // a tap outside the squares closes the tooltip (touch browsers do not always blur)
    const close = (e) => { if (!e.target.closest?.('.gh button')) setActive(null); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);

  useLayoutEffect(() => { // above the square, arrow on its centre, clamped inside the card
    const sq = cellRefs.current[active];
    const tip = tipRef.current;
    if (active === null || !sq || !tip) return;
    const s = sq.getBoundingClientRect();
    const c = cardRef.current.getBoundingClientRect();
    const center = s.left - c.left + s.width / 2;
    const left = Math.min(Math.max(center - tip.offsetWidth / 2, 8), c.width - tip.offsetWidth - 8);
    setPos({ left, top: s.top - c.top - tip.offsetHeight - 8, arrow: Math.min(Math.max(center - left, 8), tip.offsetWidth - 8) });
  }, [active]);

  const { status, data } = state;
  // Pad the first week so every column runs Sunday to Saturday
  const offset = data ? new Date(data.days[0].date).getUTCDay() : 0;
  const cells = data ? [...Array(offset).fill(null), ...data.days] : [];
  const months = data ? monthLabels(cells) : [];
  const s = data ? stats(data.days) : null;
  const startIdx = tabIdx ?? cells.length - 1;

  const onKeyDown = (e, i) => {
    const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = i + step;
    if (cells[next]) { setTabIdx(next); cellRefs.current[next]?.focus(); }
  };

  return (
    <div>
      <div ref={cardRef} className="relative flex flex-col gap-6 border border-control bg-bg p-6 sm:p-8">
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-muted">
          <span className="t-label">GitHub contributions</span>
          <span className="t-label-sm">{status === 'ok' ? `${data.total} contributions in the last year` : ' '}</span>
        </div>

        {status === 'error' ? (
          <p className="t-base flex min-h-24 items-center text-muted">
            Couldn't load contributions.&nbsp;<a href={PROFILE} className="link-u text-ink">View GitHub profile</a>
          </p>
        ) : (
          <div className="flex gap-2">
            <div aria-hidden="true" className="t-label-sm grid w-7 shrink-0 grid-rows-[repeat(7,10px)] gap-y-[3px] pt-[18px] leading-[10px] text-muted">
              {[0, 1, 2, 3, 4, 5, 6].map((r) => <span key={r} className="leading-[10px]">{DAY_LABELS[r]}</span>)}
            </div>
            <div ref={scrollRef} className="scroll-thin min-w-0 overflow-x-auto pb-2">
              <div className="w-max">
                <div aria-hidden="true" className="t-label-sm relative h-[18px] text-muted">
                  {months.map((m) => (
                    <span
                      key={m.key}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && setMonth(m.key)}
                      onPointerLeave={() => setMonth(null)}
                      style={{ left: m.col * COL }}
                      className={`absolute top-0 cursor-default ${month === m.key ? 'text-ink' : ''}`}
                    >
                      {m.text}
                    </span>
                  ))}
                </div>
                <div
                  role="img"
                  aria-label={status === 'ok' ? `${data.total} GitHub contributions in the last year` : 'Loading GitHub contributions'}
                  className={`gh ${status === 'loading' ? 'gh-skeleton' : ''}`}
                >
                  {status === 'loading'
                    ? Array.from({ length: WEEKS * 7 }, (_, i) => <i key={i} className="gh-0" />)
                    : cells.map((d, i) => {
                        if (!d) return <i key={`pad${i}`} />;
                        const dim = (month && !d.date.startsWith(month)) || (level !== null && d.level !== level);
                        return (
                          <button
                            key={d.date}
                            ref={(el) => { cellRefs.current[i] = el; }}
                            type="button"
                            tabIndex={i === startIdx ? 0 : -1}
                            aria-label={describe(d)}
                            data-active={active === i ? '' : undefined}
                            className={`gh-${d.level} ${dim ? 'gh-dim' : ''}`}
                            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
                            onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(null)}
                            onClick={() => { setTabIdx(i); setActive(i); }}
                            onFocus={() => setActive(i)}
                            onBlur={() => setActive(null)}
                            onKeyDown={(e) => onKeyDown(e, i)}
                          />
                        );
                      })}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="t-label-sm flex items-center justify-end gap-2 text-muted" aria-hidden="true">
          Less
          <span className="gh-key flex gap-[3px]">
            {[0, 1, 2, 3, 4].map((l) => (
              <i key={l} className={`gh-${l} h-[10px] w-[10px]`} onPointerEnter={(e) => e.pointerType === 'mouse' && setLevel(l)} onPointerLeave={() => setLevel(null)} />
            ))}
          </span>
          More
        </div>

        <dl className="grid grid-cols-3 gap-4 border-t border-line pt-4">
          {[
            [`In ${s?.year ?? ''}`, s?.thisYear],
            ['Longest streak', s && `${s.longest} ${s.longest === 1 ? 'day' : 'days'}`],
            ['Current streak', s && `${s.current} ${s.current === 1 ? 'day' : 'days'}`],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col gap-1">
              <dt className="t-label-sm text-muted">{label}</dt>
              <dd className="t-label min-h-[1.4em] text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        {active !== null && (
          <div
            ref={tipRef}
            aria-hidden="true"
            style={pos ? { left: pos.left, top: pos.top } : { visibility: 'hidden' }}
            className="t-label-sm pointer-events-none absolute z-10 w-max max-w-[calc(100%-1rem)] bg-inverse px-3 py-2 normal-case text-on-inverse"
          >
            {describe(cells[active])}
            <span style={{ left: pos?.arrow }} className="absolute top-full h-0 w-0 -translate-x-1/2 border-x-[5px] border-t-[5px] border-x-transparent border-t-inverse" />
          </div>
        )}
      </div>
      <p className="t-label-sm mt-3 text-muted">
        <a href={PROFILE} className="link-u">Live from GitHub.</a>
      </p>
    </div>
  );
}
