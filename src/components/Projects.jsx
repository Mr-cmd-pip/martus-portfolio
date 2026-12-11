import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { siteData } from '../data/portfolio';

const isSolo = (project) => project.role === 'Solo Project';

const FILTERS = [
  { label: 'All', match: () => true },
  { label: 'Solo', match: isSolo },
  { label: 'Team', match: (project) => !isSolo(project) },
  ...['UI/UX', 'Web'].map((tag) => ({
    label: tag,
    match: (project) => project.tags?.includes(tag),
  })),
].filter((filter) => siteData.projects.some(filter.match));

const hostOf = (url) => new URL(url).host.replace(/^www\./, '');

function Shot({ project, className }) {
  return project.screenshot ? (
    <img
      src={project.screenshot}
      alt={project.screenshotAlt}
      loading="lazy"
      decoding="async"
      style={{ objectPosition: project.screenshotPosition ?? 'top' }}
    />
  ) : (
    <span aria-hidden="true" className={className}>{project.title[0]}</span>
  );
}

function Cartridge({ project, onOpen }) {
  return (
    <li style={{ '--ac': project.accent ?? '#7C8CFF' }}>
      <button type="button" className="cart" onClick={(event) => onOpen(project, event.currentTarget)}>
        <span className="cart-grip" aria-hidden="true" />
        <span className="cart-label">
          <span className="cart-title">{project.title}</span>
          <span className="cart-shot">
            {project.screenshot ? <Shot project={project} /> : <Shot project={project} className="cart-glyph" />}
          </span>
        </span>
        <span className="cart-meta">
          <b>{project.role}</b>
          {project.roleNote}
          <span className="sr-only">. Open project details</span>
        </span>
      </button>
    </li>
  );
}

function ProjectDialog({ project, onClose, dialogRef }) {
  const links = [
    ...(project.liveLinks ?? []).map((link) => ({ ...link, kind: 'live' })),
    ...(project.repos ?? []).map((link) => ({ ...link, kind: 'repo' })),
  ];
  const live = project.liveLinks?.[0];

  return (
    <dialog
      ref={dialogRef}
      className="pdialog"
      aria-labelledby="project-dialog-title"
      style={{ '--ac': project.accent ?? '#7C8CFF' }}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
    >
      <div className="win-bar">
        <span aria-hidden="true">{project.id}.exe</span>
        <button type="button" className="pdialog-close" onClick={() => dialogRef.current?.close()}>
          <X className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">Close</span>
        </button>
      </div>

      <div className="grid gap-6 p-5 sm:p-7 md:grid-cols-[1.1fr_1fr]">
        <div className="min-w-0">
          <div className="pdialog-shot">
            {project.screenshot ? <Shot project={project} /> : <Shot project={project} className="cart-glyph" />}
          </div>
          <p className="mt-2 font-display text-sm text-muted">
            {live ? hostOf(live.url) : 'Screenshot coming soon'}
          </p>
        </div>

        <div className="min-w-0">
          <h3 id="project-dialog-title" className="font-display text-3xl text-ink">{project.title}</h3>
          <p className="mt-2 inline-block bg-ink px-2 font-display text-sm text-canvas">{project.role}</p>
          {project.roleNote && <p className="mt-3 text-sm text-muted">{project.roleNote}</p>}
          <p className="mt-4 text-ink-soft">{project.description}</p>
          {project.stack?.length > 0 && (
            <ul role="list" aria-label={`${project.title} technologies`} className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li key={tech} className="chip">{tech}</li>
              ))}
            </ul>
          )}
          {links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {links.map((link, i) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn-sm ${i === 0 ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState(FILTERS[0]);
  const [selected, setSelected] = useState(null);
  const shelfRef = useRef(null);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const visible = siteData.projects.filter(filter.match);

  useEffect(() => {
    if (selected) dialogRef.current?.showModal();
  }, [selected]);

  // The command menu can open a project: filter to All first so it is on the shelf
  useEffect(() => {
    const onOpenProject = (event) => {
      const project = siteData.projects.find((item) => item.id === event.detail);
      if (!project) return;
      setFilter(FILTERS[0]);
      openerRef.current = document.getElementById('projects');
      setSelected(project);
    };
    window.addEventListener('open-project', onOpenProject);
    return () => window.removeEventListener('open-project', onOpenProject);
  }, []);

  const open = (project, opener) => {
    openerRef.current = opener;
    setSelected(project);
  };

  const close = () => {
    setSelected(null);
    openerRef.current?.focus();
  };

  const nudge = (direction) => {
    const shelf = shelfRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    shelf.scrollBy({ left: direction * (shelf.firstElementChild.offsetWidth + 28), behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-heading" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="projects-heading" className="font-display text-4xl text-ink sm:text-5xl">
            Things I&apos;ve built
          </h2>

          <div role="group" aria-label="Filter projects" className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {FILTERS.map((item) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={`btn btn-sm shrink-0 ${
                  filter === item ? 'border-ink bg-ink text-canvas' : 'border-ink bg-surface text-ink hover:bg-surface-active'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" role="status">
          Showing {visible.length} of {siteData.projects.length} projects
        </p>

        <ul ref={shelfRef} role="list" tabIndex={0} aria-label="Project cartridges, scroll sideways" className="shelf mt-10">
          {visible.map((project) => (
            <Cartridge key={project.id} project={project} onOpen={open} />
          ))}
        </ul>

        <div className="mt-2 flex items-center justify-between gap-4">
          <p className="font-display text-sm text-muted">Pick a cartridge to open it.</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => nudge(-1)} className="btn-icon">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Scroll projects left</span>
            </button>
            <button type="button" onClick={() => nudge(1)} className="btn-icon">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Scroll projects right</span>
            </button>
          </div>
        </div>
      </div>

      {selected && <ProjectDialog project={selected} onClose={close} dialogRef={dialogRef} />}
    </section>
  );
}
