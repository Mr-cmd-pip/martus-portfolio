import { useEffect, useState } from 'react';

const formatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Manila',
  hour: 'numeric',
  minute: '2-digit',
});

/**
 * Quiet live local time for Cebu. SSR and the first client render show only the
 * place (time reserved but invisible), so hydration matches; the time fills in after mount.
 */
export default function CebuTime({ className = '' }) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    let timer = 0;

    const tick = () => {
      setNow(new Date());
      // Re-run just after the next minute boundary
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    };

    const handleVisibility = () => {
      window.clearTimeout(timer);
      if (!document.hidden) tick();
    };

    tick();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    // Read like a departure board: place, then the time
    <p className={`flex items-baseline gap-3 tabular-nums ${className}`}>
      <span className="text-sm text-muted">Cebu</span>
      {now ? (
        <time dateTime={now.toISOString()} className="font-display text-lg font-semibold text-ink">
          {formatter.format(now)}
          <span className="sr-only"> local time</span>
        </time>
      ) : (
        // Reserves the width of the time so nothing shifts when it appears
        <span aria-hidden="true" className="invisible font-display text-lg font-semibold">
          12:00 PM
        </span>
      )}
    </p>
  );
}
