import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import CommandPalette from './CommandPalette';
import Snake from './Snake';
import { setTheme } from './ThemeToggle';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
const LIST = [['⌘K / Ctrl+K', 'Command palette'], ['g then h', 'Go home'], ['g then p', 'Go to projects'], ['t', 'Toggle theme'], ['?', 'This help']];

/** Global keyboard layer. Single keys are ignored while typing in a field or when a modifier is held. */
export default function Shortcuts() {
  const [palette, setPalette] = useState(false);
  const [help, setHelp] = useState(false);
  const [snake, setSnake] = useState(false);
  const helpRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const pathRef = useRef(pathname);
  pathRef.current = pathname;

  const goSection = useCallback((id) => {
    if (pathRef.current === '/') document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    else navigate(`/#${id}`);
  }, [navigate]);

  useEffect(() => {
    let gAt = 0;
    let seq = 0;
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((v) => !v); return; }
      const typing = e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable], dialog[open]');
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      seq = k === KONAMI[seq] ? seq + 1 : k === KONAMI[0] ? 1 : 0;
      if (seq === KONAMI.length) { seq = 0; setSnake(true); return; }
      if (k === '?') setHelp(true);
      else if (k === 't') setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
      else if (k === 'g') gAt = Date.now();
      else if (Date.now() - gAt < 1000 && (k === 'h' || k === 'p')) { gAt = 0; k === 'h' ? (pathRef.current === '/' ? window.scrollTo({ top: 0 }) : navigate('/')) : goSection('projects'); }
    };
    const onOpen = () => setPalette(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-palette', onOpen);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('open-palette', onOpen); };
  }, [navigate, goSection]);

  useEffect(() => {
    const d = helpRef.current;
    if (help && !d.open) d.showModal();
    if (!help && d.open) d.close();
  }, [help]);

  return (
    <>
      <CommandPalette open={palette} onClose={() => setPalette(false)} goSection={goSection} />
      <dialog ref={helpRef} onClose={() => setHelp(false)} onClick={(e) => e.target === e.currentTarget && setHelp(false)} aria-label="Keyboard shortcuts"
        className="fixed inset-0 m-auto w-[min(28rem,calc(100vw-2rem))] border border-ink bg-bg p-6 text-ink backdrop:bg-black/50">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="t-h3">Keyboard shortcuts</h2>
          <button type="button" onClick={() => setHelp(false)} className="t-label min-h-11 px-2">Close</button>
        </div>
        <dl>{LIST.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-t border-line py-3"><dt className="t-label-sm">{k}</dt><dd className="t-base text-muted">{v}</dd></div>
        ))}</dl>
      </dialog>
      {snake && <Snake onClose={() => setSnake(false)} />}
    </>
  );
}
