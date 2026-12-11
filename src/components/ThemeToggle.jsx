import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

/** Light/dark switch. Icons swap in CSS so prerendered HTML matches whatever theme-init.js set. */
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
  }, []);

  const toggle = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage blocked: theme still applies for this visit */
    }
    setDark(!dark);
  };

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
