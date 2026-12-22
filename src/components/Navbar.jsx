import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import { isHomePath } from '../scroll';
import NavAnchor from './NavAnchor';
import ThemeToggle from './ThemeToggle';

/** Sticky bar with scroll-spy underline; below 1024px the links move into a full-height sheet. */
export default function Navbar() {
  const [activeId, setActiveId] = useState('');
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const sheetRef = useRef(null);
  const links = siteData.navLinks;
  const isHome = isHomePath(useLocation().pathname);

  useEffect(() => {
    if (!isHome) {
      setActiveId('');
      return undefined;
    }
    const targets = links.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!targets.length || !('IntersectionObserver' in window)) return undefined;
    const inView = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? inView.add(e.target.id) : inView.delete(e.target.id)));
        setActiveId(links.find((l) => inView.has(l.id))?.id ?? ''); // '' above the first section
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [links, isHome]);

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    sheetRef.current?.querySelector('a')?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header data-intro-hide="fade" style={{ '--ii': 0 }} className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className="page flex h-16 items-center justify-between gap-3 md:gap-6">
        <NavAnchor href="/" className="min-[360px]:whitespace-nowrap font-display text-base font-medium tracking-tight">
          {siteData.brand.name}
        </NavAnchor>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex gap-8">
            {links.map((l) => (
              <li key={l.id}>
                <NavAnchor
                  href={l.href}
                  aria-current={activeId === l.id ? 'true' : undefined}
                  className={`inline-flex min-h-11 items-center text-base hover:text-ink ${activeId === l.id ? 'text-ink' : 'text-muted'}`}
                >
                  <span className={`link-u ${activeId === l.id ? 'is-active' : ''}`}>{l.label}</span>
                </NavAnchor>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => window.dispatchEvent(new Event('open-palette'))} aria-label="Open command palette" className="t-label-sm hidden min-h-11 items-center gap-2 border border-control px-3 transition-colors duration-150 hover:bg-surface lg:inline-flex">
            Search <span className="text-muted">⌘K</span>
          </button>
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="t-label-sm inline-flex min-h-11 items-center border border-control px-4 md:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-nav" ref={sheetRef} className="fixed inset-x-0 bottom-0 top-16 overflow-auto border-t border-line bg-bg md:hidden">
          <ul className="page flex flex-col gap-4 py-8">
            {links.map((l) => (
              <li key={l.id}>
                <NavAnchor href={l.href} onClick={() => setOpen(false)} className="t-h1 block py-1">
                  {l.label}
                </NavAnchor>
              </li>
            ))}
          </ul>
          <p className="page t-label-sm pb-8 text-muted">{siteData.hero.status}</p>
        </div>
      )}
    </header>
  );
}
