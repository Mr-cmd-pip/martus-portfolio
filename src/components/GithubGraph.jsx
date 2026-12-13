import { useEffect, useRef, useState } from 'react';

const USER = 'Mr-cmd-pip';
const PROFILE = `https://github.com/${USER}`;
const API = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`;
const KEY = 'gh-contrib';
const TTL = 60 * 60 * 1000;
const WEEKS = 53;

async function load() {
  try {
    const hit = JSON.parse(sessionStorage.getItem(KEY));
    if (hit && Date.now() - hit.at < TTL) return hit.data;
  } catch { /* no cache */ }
  const res = await fetch(API);
  if (!res.ok) throw new Error(res.status);
  const { total, contributions } = await res.json();
  const data = { total: total.lastYear, days: contributions };
  try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), data })); } catch { /* storage full or blocked */ }
  return data;
}

const fmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric', timeZone: 'UTC' });
const tip = (d) => `${d.count} ${d.count === 1 ? 'contribution' : 'contributions'} on ${fmt.format(new Date(d.date))}`;

/** Last 12 months of GitHub contributions, fetched on mount from a public no-auth API. Same box on loading, error and success. */
export default function GithubGraph() {
  const [state, setState] = useState({ status: 'loading' });
  const scrollRef = useRef(null);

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

  const { status, data } = state;
  // Pad so each column is a Sunday-to-Saturday week
  const offset = data ? new Date(data.days[0].date).getUTCDay() : 0;

  return (
    <div>
      <div className="flex flex-col gap-6 border border-control bg-bg p-6 sm:p-8">
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-muted">
          <span className="t-label">GitHub contributions</span>
          <span className="t-label-sm">{status === 'ok' ? `${data.total} contributions in the last year` : ' '}</span>
        </div>
        <div ref={scrollRef} tabIndex={0} aria-label="Contribution graph, scrolls horizontally" className="scroll-thin overflow-x-auto pb-2">
          {status === 'error' ? (
            <p className="t-base flex min-h-24 items-center text-muted">
              Couldn't load contributions.&nbsp;<a href={PROFILE} className="link-u text-ink">View GitHub profile</a>
            </p>
          ) : (
            <div
              role="img"
              aria-label={status === 'ok' ? `${data.total} GitHub contributions in the last year` : 'Loading GitHub contributions'}
              className={`gh ${status === 'loading' ? 'gh-skeleton' : ''}`}
            >
              {status === 'loading'
                ? Array.from({ length: WEEKS * 7 }, (_, i) => <i key={i} className="gh-0" />)
                : data.days.map((d, i) => (
                    <i key={d.date} title={tip(d)} className={`gh-${d.level}`} style={i === 0 ? { gridRowStart: offset + 1 } : undefined} />
                  ))}
            </div>
          )}
        </div>
        <div className="t-label-sm flex items-center justify-end gap-2 text-muted" aria-hidden="true">
          Less
          <span className="gh-key flex gap-[3px]">{[0, 1, 2, 3, 4].map((l) => <i key={l} className={`gh-${l} h-[10px] w-[10px]`} />)}</span>
          More
        </div>
      </div>
      <p className="t-label-sm mt-3 text-muted">
        <a href={PROFILE} className="link-u">Live from GitHub.</a>
      </p>
    </div>
  );
}
