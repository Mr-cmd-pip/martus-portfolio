import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export function setTheme(next) {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* storage blocked: theme still applies for this visit */
  }
}

/** Light/dark switch. Icons swap in CSS so prerendered HTML matches whatever theme-init.js set. */
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  // Also follows changes made elsewhere (the command menu)
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setDark(root.dataset.theme === 'dark');
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const toggle = () => setTheme(dark ? 'light' : 'dark');

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Dark mode"
      className="btn-icon"
    >
      <Sun className="theme-icon-light h-4 w-4" aria-hidden="true" />
      <Moon className="theme-icon-dark h-4 w-4" aria-hidden="true" />
    </button>
  );
}
