import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import { setTheme } from './ThemeToggle';

/** Native <dialog> (focus trap, Esc, inert background). Up/Down moves, Enter runs. */
export default function CommandPalette({ open, onClose, goSection }) {
  const ref = useRef(null);
  const [q, setQ] = useState('');
  const [i, setI] = useState(0);
  const navigate = useNavigate();

  const commands = useMemo(() => [
    ...siteData.navLinks.map((l) => ({ group: 'Go to', label: l.label, run: () => goSection(l.id) })),
    ...siteData.projects.map((p) => ({ group: 'Projects', label: p.title, run: () => navigate(`/work/${p.id}`) })),
    { group: 'Actions', label: 'Toggle theme', run: () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark') },
    { group: 'Actions', label: 'Copy email address', run: () => navigator.clipboard?.writeText(siteData.contact.email) },
    { group: 'Actions', label: 'Open resume (PDF)', run: () => window.open(siteData.hero.resumeUrl, '_blank', 'noopener') },
  ], [navigate, goSection]);

  const list = commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) { setQ(''); setI(0); d.showModal(); }
    if (!open && d.open) d.close();
  }, [open]);

  const run = (c) => { onClose(); c?.run(); };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((n) => Math.min(n + 1, list.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setI((n) => Math.max(n - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); run(list[i]); }
  };

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()} onKeyDown={onKeyDown} aria-label="Command palette" data-lenis-prevent
      className="fixed inset-0 m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] border border-ink bg-bg p-0 text-ink backdrop:bg-black/50">
      <input
        value={q}
        onChange={(e) => { setQ(e.target.value); setI(0); }}
        placeholder="Type a command or project…"
        aria-label="Search commands"
        role="combobox"
        aria-expanded="true"
        aria-controls="palette-list"
        aria-activedescendant={list[i] ? `cmd-${i}` : undefined}
        className="t-lg min-h-14 w-full border-b border-line bg-bg px-4 outline-none"
      />
      <ul id="palette-list" role="listbox" className="scroll-thin max-h-[50vh] overflow-y-auto py-2">
        {list.length === 0 && <li className="t-base px-4 py-3 text-muted">No matches.</li>}
        {list.map((c, n) => (
          <li key={`${c.group}-${c.label}`} id={`cmd-${n}`} role="option" aria-selected={n === i} onMouseMove={() => setI(n)} onClick={() => run(c)}
            className={`flex min-h-11 cursor-pointer items-center justify-between gap-4 px-4 ${n === i ? 'bg-inverse text-on-inverse' : ''}`}>
            <span className="t-base">{c.label}</span>
            <span className="t-label-sm opacity-70">{c.group}</span>
          </li>
        ))}
      </ul>
      <p className="t-label-sm border-t border-line px-4 py-3 text-muted">↑↓ move · Enter run · Esc close · ? shortcuts</p>
    </dialog>
  );
}
