import { Palette } from 'lucide-react';

export const THEMES = ['light', 'dark', 'green', 'amber'];

export function setTheme(next) {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* storage blocked: theme still applies for this visit */
  }
}

/** Cycles light, dark, green, amber. Labels swap in CSS so prerendered HTML matches whatever theme-init.js set. */
export default function ThemeToggle() {
  const cycle = () => {
    const current = THEMES.indexOf(document.documentElement.dataset.theme);
    setTheme(THEMES[(current + 1) % THEMES.length]);
  };

  return (
    <button
      type="button"
      onClick={cycle}
      className="inline-flex h-11 items-center gap-2 border-2 border-ink bg-surface px-3 font-display text-sm text-ink transition-colors hover:bg-ink hover:text-canvas"
    >
      <Palette className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">Theme: </span>
      {THEMES.map((name) => (
        <span key={name} className={`theme-label theme-label-${name}`}>
          {name}
        </span>
      ))}
    </button>
  );
}
