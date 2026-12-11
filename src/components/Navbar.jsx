import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { siteData } from '../data/portfolio';
import ScrollProgress from './ScrollProgress';
import ThemeToggle from './ThemeToggle';

// Loaded on first open so it stays out of the initial bundle
const loadPalette = () => import('./CommandPalette');
const CommandPalette = lazy(loadPalette);

function isEditable(element) {
  return (
    element instanceof HTMLElement &&
    (element.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName))
  );
}

/** Sticky navigation with IntersectionObserver-based scrollspy. */
export default function Navbar() {
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const firstMobileLinkRef = useRef(null);
  const mobileNavRef = useRef(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  // SSR renders ⌘; switched to Ctrl after mount on non-Apple platforms
  const [isApple, setIsApple] = useState(true);
  const paletteOpenerRef = useRef(null);

  const openPalette = () => {
    paletteOpenerRef.current = document.activeElement;
    setPaletteOpen(true);
  };

  const closePalette = ({ returnFocus = true } = {}) => {
    setPaletteOpen(false);
    if (!returnFocus) return;
    window.requestAnimationFrame(() => {
      const opener = paletteOpenerRef.current;
      if (opener?.isConnected && opener !== document.body) opener.focus();
    });
  };

  useEffect(() => {
    const platform = navigator.userAgentData?.platform ?? navigator.platform ?? '';
    setIsApple(/mac|iphone|ipad|ipod/i.test(platform));
  }, []);

  useEffect(() => {
    const handleShortcut = (event) => {
      const isModK = (event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k';
      const isSlash =
        event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && !isEditable(event.target);
      if (!isModK && !isSlash) return;

      // Don't stack on top of another open dialog (e.g. project details)
      const otherDialogOpen = [...document.querySelectorAll('dialog[open]')].some(
        (dialog) => dialog.getAttribute('aria-label') !== 'Command menu'
      );
      if (otherDialogOpen) return;

      event.preventDefault();
      if (isModK && paletteOpen) {
        closePalette();
      } else if (!paletteOpen) {
        setMenuOpen(false);
        openPalette();
      }
    };

    document.addEventListener('keydown', handleShortcut);
    return () => document.removeEventListener('keydown', handleShortcut);
  }, [paletteOpen]);

  useEffect(() => {
    const sectionIds = siteData.navLinks.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (
        mobileNavRef.current?.contains(event.target) ||
        toggleBtnRef.current?.contains(event.target)
      ) {
        return;
      }

      setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    firstMobileLinkRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen]);

  const handleMobileClose = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center font-display text-base font-semibold tracking-tight text-ink transition-colors hover:text-accent"
        >
          {siteData.brand.name}
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {siteData.navLinks.map((link) => {
              const isCurrent = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`group relative inline-flex flex-col py-2 text-sm font-medium transition-colors duration-150 ${
                      isCurrent
                        ? 'is-current text-ink'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={`nav-indicator absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-accent transition-[transform,opacity] duration-200 ${
                        isCurrent
                          ? 'scale-x-100 opacity-100'
                          : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-60'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
            <li className="hidden lg:block">
              <button
                type="button"
                onClick={openPalette}
                onPointerEnter={loadPalette}
                onFocus={loadPalette}
                aria-label="Open command menu"
                aria-keyshortcuts={isApple ? 'Meta+K /' : 'Control+K /'}
                className="inline-flex h-11 w-[4.5rem] items-center justify-center gap-1 rounded-lg transition-colors hover:bg-surface-soft"
              >
                <kbd className="kbd">{isApple ? '⌘' : 'Ctrl'}</kbd>
                <kbd className="kbd">K</kbd>
              </button>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
        <ThemeToggle />
        {/* Mobile menu toggle (min 44x44 target) */}
        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-control bg-surface text-ink transition-colors hover:border-accent/60 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          ref={mobileNavRef}
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-line bg-canvas px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {siteData.navLinks.map((link, index) => {
              const isCurrent = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    ref={index === 0 ? firstMobileLinkRef : undefined}
                    href={link.href}
                    onClick={handleMobileClose}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`flex min-h-11 items-center justify-between rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                      isCurrent
                        ? 'bg-surface-active text-ink'
                        : 'text-muted hover:bg-surface-soft hover:text-ink'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isCurrent && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                      />
                    )}
                  </a>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  paletteOpenerRef.current = toggleBtnRef.current;
                  setPaletteOpen(true);
                }}
                className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-base font-medium text-muted transition-colors hover:bg-surface-soft hover:text-ink"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Search</span>
              </button>
            </li>
          </ul>
        </nav>
      )}

      <ScrollProgress />

      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette onClose={closePalette} />
        </Suspense>
      )}
    </header>
  );
}
