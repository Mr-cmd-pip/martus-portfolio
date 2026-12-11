import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Gamepad2, Hash, Palette, Rocket } from 'lucide-react';
import { siteData } from '../data/portfolio';
import { setTheme, THEMES } from './ThemeToggle';

function buildItems() {
  const sections = siteData.navLinks.map((link) => ({
    id: `section-${link.id}`,
    label: `goto ${link.label.toLowerCase()}`,
    kind: 'Section',
    icon: Hash,
    run: { type: 'section', target: link.id, href: link.href },
  }));

  const socials = siteData.contact.socials.map((social) => ({
    id: `link-${social.name.toLowerCase()}`,
    label: `open ${social.name.toLowerCase()}`,
    hint: social.handle,
    kind: 'Link',
    icon: ArrowUpRight,
    run: { type: 'external', url: social.url },
  }));

  const themes = THEMES.map((name) => ({
    id: `theme-${name}`,
    label: `theme ${name}`,
    hint: 'Switch the color theme',
    kind: 'Theme',
    icon: Palette,
    run: { type: 'theme', value: name },
  }));

  const projects = siteData.projects.map((project) => ({
    id: `project-${project.id}`,
    label: `open ${project.id}`,
    hint: project.title,
    kind: 'Project',
    icon: Rocket,
    run: { type: 'project', target: 'projects', href: '#projects', projectId: project.id },
  }));

  const actions = [
    {
      id: 'action-play',
      label: 'play snake',
      hint: 'Or try the Konami code',
      kind: 'Game',
      icon: Gamepad2,
      run: { type: 'game' },
    },
    {
      id: 'action-copy-email',
      label: 'copy email',
      hint: siteData.contact.email,
      kind: 'Action',
      icon: Copy,
      run: { type: 'copy', value: siteData.contact.email },
    },
  ];

  // Only offered once a resume file is set in portfolio.js
  if (siteData.hero.resumeUrl) {
    actions.push({
      id: 'action-resume',
      label: 'open resume',
      kind: 'Link',
      icon: FileText,
      run: { type: 'external', url: siteData.hero.resumeUrl },
    });
  }

  return [...sections, ...projects, ...themes, ...actions, ...socials];
}

/**
 * Accessible command menu: native modal <dialog>, combobox input with listbox,
 * arrow keys to move, Enter to run, Esc to close.
 */
export default function CommandPalette({ onClose }) {
  const items = useMemo(buildItems, []);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const normalized = query.trim().toLowerCase();
  const results = normalized
    ? items.filter((item) =>
        [item.label, item.kind, item.hint].some((value) => value?.toLowerCase().includes(normalized))
      )
    : items;
  const activeItem = results[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();
    inputRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [normalized]);

  useEffect(() => {
    if (!activeItem) return;
    listRef.current
      ?.querySelector(`#${activeItem.id}`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [activeItem]);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const runItem = async (item) => {
    if (!item) return;
    const { run } = item;

    if (run.type === 'copy') {
      try {
        await navigator.clipboard.writeText(run.value);
        setCopied(true);
      } catch {
        // Clipboard unavailable; the email is still shown in the Contact section
      }
      return;
    }

    if (run.type === 'theme') {
      setTheme(run.value);
      onClose();
      return;
    }

    if (run.type === 'game') {
      onClose({ returnFocus: false });
      window.requestAnimationFrame(() => window.dispatchEvent(new Event('play-snake')));
      return;
    }

    if (run.type === 'external') {
      window.open(run.url, '_blank', 'noopener,noreferrer');
      onClose();
      return;
    }

    // Section (or project): close, then move both scroll and focus to it
    onClose({ returnFocus: false });
    window.requestAnimationFrame(() => {
      if (run.projectId) window.dispatchEvent(new CustomEvent('open-project', { detail: run.projectId }));
      const section = document.getElementById(run.target);
      if (!section) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      section.focus({ preventScroll: true });
      window.history.pushState(null, '', run.href);
    });
  };

  const handleInputKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (results.length) setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.length) setActiveIndex((index) => (index - 1 + results.length) % results.length);
    } else if (event.key === 'Home' && event.ctrlKey) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End' && event.ctrlKey) {
      event.preventDefault();
      setActiveIndex(Math.max(0, results.length - 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      runItem(activeItem);
    }
  };

  // Keep Tab inside the dialog (input <-> close button)
  const handleDialogKeyDown = (event) => {
    if (event.key !== 'Tab') return;
    const focusable = [...event.currentTarget.querySelectorAll('input, button:not([disabled])')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command menu"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={handleDialogKeyDown}
      className="mx-auto mt-[10vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden border-2 border-ink bg-surface p-0 text-ink shadow-[8px_8px_0_var(--border-stronger)] backdrop:bg-black/70"
    >
      <div aria-hidden="true" className="win-bar">
        <span>terminal</span>
        <span className="win-ctrl">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="flex items-center gap-3 border-b-2 border-ink px-4">
        <span aria-hidden="true" className="font-display text-xl text-accent">$</span>
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="command-menu-list"
          aria-activedescendant={activeItem?.id}
          aria-autocomplete="list"
          aria-label="Type a command: sections, projects, themes, links"
          placeholder="type a command"
          autoComplete="off"
          spellCheck="false"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleInputKeyDown}
          className="h-14 min-w-0 flex-1 bg-transparent font-display text-lg text-ink outline-none placeholder:text-muted focus-visible:outline-none"
        />
        <button
          type="button"
          onClick={() => onClose()}
          aria-label="Close command menu"
          className="inline-flex h-11 min-w-11 items-center justify-center"
        >
          <kbd className="kbd">Esc</kbd>
        </button>
      </div>

      <ul
        ref={listRef}
        id="command-menu-list"
        role="listbox"
        aria-label="Results"
        className="max-h-[min(24rem,60vh)] overflow-y-auto p-2"
      >
        {results.map((item, index) => {
          const isActive = index === activeIndex;
          const isCopy = item.run.type === 'copy';
          const Icon = isCopy && copied ? Check : item.icon;
          return (
            <li
              key={item.id}
              id={item.id}
              role="option"
              aria-selected={isActive}
              onMouseDown={(event) => event.preventDefault()}
              onMouseMove={() => setActiveIndex(index)}
              onClick={() => runItem(item)}
              className={`flex min-h-11 cursor-pointer items-center gap-3 px-3 py-2 text-sm transition-colors ${
                isActive ? 'bg-ink text-canvas' : 'text-ink-soft'
              }`}
            >
              <Icon
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
              />
              <span className="shrink-0 whitespace-nowrap font-display text-base">
                {isCopy && copied ? 'copied' : item.label}
              </span>
              {item.hint && (
                <span className="min-w-0 truncate text-xs opacity-70">{item.hint}</span>
              )}
              <span className="ml-auto shrink-0 text-xs opacity-70">{item.kind}</span>
            </li>
          );
        })}
      </ul>

      {results.length === 0 && (
        <p className="px-5 pb-5 text-sm text-muted">No matches for “{query.trim()}”</p>
      )}

      <p className="sr-only" role="status" aria-live="polite">
        {copied ? `Copied ${siteData.contact.email} to clipboard.` : `${results.length} results`}
      </p>
    </dialog>
  );
}
