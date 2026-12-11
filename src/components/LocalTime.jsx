import { useEffect, useState } from 'react';

const cebu = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit' });

function greetingFor(hour) {
  if (hour < 5) return 'Good night';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  if (hour < 22) return 'Good evening';
  return 'Good night';
}

/**
 * "Good evening · Cebu City 11:42 PM UTC+8". Greeting follows the visitor's own clock; the time is Cebu's.
 * SSR and first render show a neutral "Hello" and a reserved time slot so hydration matches; both fill in after mount.
 */
export default function LocalTime({ className = '' }) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    let timer = 0;
    const tick = () => {
      setNow(new Date());
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    };
    const onVisible = () => {
      window.clearTimeout(timer);
      if (!document.hidden) tick();
    };
    tick();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  return (
    <p className={`t-label-sm tabular-nums text-muted ${className}`}>
      {now ? greetingFor(now.getHours()) : 'Hello'} · Cebu City{' '}
      {now ? (
        <time dateTime={now.toISOString()}>
          {cebu.format(now)} UTC+8<span className="sr-only"> local time</span>
        </time>
      ) : (
        <span aria-hidden="true" className="invisible">12:00 PM UTC+8</span>
      )}
    </p>
  );
}
