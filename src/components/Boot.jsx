import { useEffect, useState } from 'react';
import { siteData } from '../data/portfolio';

const DELAY = 260; // ms between boot lines

/**
 * One-time boot sequence per browser session. A CSS cover (html[data-boot], set by
 * theme-init.js) hides the page from the first paint; this component types the lines,
 * then removes the cover. Any key, click or tap skips it. Reduced motion never sees it.
 */
export default function Boot() {
  const [active, setActive] = useState(false);
  const [shown, setShown] = useState(0);

  const lines = [
    'MARTUS-OS v1.0',
    '> memory check ........ ok',
    `> loading projects ..... ${siteData.projects.length} found`,
    '> mounting skills.sys .. ok',
    `> welcome, ${siteData.brand.name.split(' ')[0].toLowerCase()}`,
  ];

  const finish = () => {
    try {
      sessionStorage.setItem('booted', '1');
    } catch {
      /* storage blocked: intro may replay on reload */
    }
    delete document.documentElement.dataset.boot;
    setActive(false);
    window.dispatchEvent(new Event('boot-done'));
  };

  useEffect(() => {
    if (document.documentElement.dataset.boot) setActive(true);
  }, []);

  useEffect(() => {
    if (!active) return undefined;
    const timer = window.setInterval(() => setShown((n) => n + 1), DELAY);
    const skip = (event) => {
      if (event.type === 'keydown' && event.key === 'Tab') return;
      finish();
    };
    window.addEventListener('keydown', skip);
    window.addEventListener('pointerdown', skip);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
    };
  }, [active]);

  useEffect(() => {
    if (active && shown > lines.length + 1) finish();
  }, [active, shown]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[70] flex flex-col justify-center bg-canvas px-8 font-display text-lg text-accent sm:px-[12vw] sm:text-2xl">
      <div aria-hidden="true">
        {lines.slice(0, shown).map((line) => (
          <p key={line}>{line}</p>
        ))}
        <span className="boot-cursor" />
      </div>
      <button
        type="button"
        onClick={finish}
        className="mt-10 self-start border-2 border-accent px-3 py-1 text-base text-accent hover:bg-accent hover:text-on-accent"
      >
        Skip intro
      </button>
    </div>
  );
}
