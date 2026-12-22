export function setTheme(next) {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* storage blocked: theme still applies for this visit */
  }
}

/** Light / dark. Labels swap in CSS so prerendered HTML matches whatever theme-init.js set. */
export default function ThemeToggle({ className = '' }) {
  const toggle = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  return (
    <button
      type="button"
      onClick={toggle}
      className={`t-label-sm inline-flex min-h-11 items-center border border-control px-3 transition-colors duration-150 hover:bg-surface ${className}`}
    >
      <span className="max-sm:sr-only">Theme:&nbsp;</span>
      <span className="theme-label-light">Light</span>
      <span className="theme-label-dark">Dark</span>
    </button>
  );
}
