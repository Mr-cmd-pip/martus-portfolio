import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/portfolio';

const isSolo = (project) => project.role === 'Solo Project';

const FILTERS = [
  { label: 'All', match: () => true },
  { label: 'Solo', match: isSolo },
  { label: 'Team', match: (project) => !isSolo(project) },
  ...['UI/UX', 'Web', 'Bots'].map((tag) => ({
    label: tag,
    match: (project) => project.tags?.includes(tag),
  })),
].filter((filter) => siteData.projects.some(filter.match));

const pad = (n) => String(n).padStart(2, '0');
const hostOf = (url) => new URL(url).host.replace(/^www\./, '');

function ProjectCard({ project, index, total }) {
  const live = project.liveLinks?.[0];
  const links = [
    ...(project.liveLinks ?? []).map((link) => ({ ...link, kind: 'live' })),
    ...(project.repos ?? []).map((link) => ({ ...link, kind: 'repo' })),
  ];

  const browser = (
    <div className="browser">
      <div className="browser-bar">
        <span className="dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="url">{live ? hostOf(live.url) : 'screenshot coming soon'}</span>
        {live && <span className="live-dot">LIVE</span>}
      </div>
      <div className="browser-view">
        {project.screenshot ? (
          <img
            src={project.screenshot}
            alt={project.screenshotAlt}
            loading="lazy"
            style={{ objectPosition: project.screenshotPosition ?? 'top' }}
          />
        ) : (
          <span aria-hidden="true" className="browser-glyph">{project.title[0]}</span>
        )}
      </div>
    </div>
  );

  return (
    <li className="pcard" style={{ '--i': index, '--ac': project.accent ?? '#7C8CFF' }}>
      <article className="pcard-inner" aria-labelledby={`project-${project.id}`}>
        <div className="pcard-glow" aria-hidden="true" />
        <div className="pcard-info">
          <div className="pcard-top">
            <span className="pnum" aria-hidden="true">
              {pad(index + 1)}
              <small>/{pad(total)}</small>
            </span>
            <span className="pkicker">{project.role}</span>
          </div>
          <h3 id={`project-${project.id}`}>{project.title}</h3>
          {project.roleNote && <p className="prole">{project.roleNote}</p>}
          <p className="pdesc">{project.description}</p>
          {project.stack?.length > 0 && (
            <ul role="list" aria-label={`${project.title} technologies`} className="ptags">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          )}
          {links.length > 0 && (
            <div className="plinks">
              {links.map((link, i) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`plink ${i === 0 ? 'primary' : ''}`}
                  aria-label={`${project.title}: ${link.label} (opens in a new tab)`}
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>

        {live ? (
          // The preview is a second route to the first link, so keep it out of the tab order
          <a
            href={live.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className="pcard-media"
          >
            {browser}
          </a>
        ) : (
          <div className="pcard-media">{browser}</div>
        )}
      </article>
    </li>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState(FILTERS[0]);
  const listRef = useRef(null);
  const visible = siteData.projects.filter(filter.match);

  // Each card shrinks and dims as the next one slides over it. --p goes 0 to 1.
  useEffect(() => {
    const list = listRef.current;
    const wide = window.matchMedia('(min-width: 1024px)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cards = [...list.children];
    let frame = 0;

    const reset = () => cards.forEach((card) => card.style.removeProperty('--p'));

    const paint = () => {
      frame = 0;
      if (!wide.matches || calm.matches) return reset();
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return card.style.setProperty('--p', '0');
        const stuck = parseFloat(getComputedStyle(card).top);
        const height = card.offsetHeight;
        const p = (stuck + height - next.getBoundingClientRect().top) / height;
        card.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(3));
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    wide.addEventListener('change', schedule);
    calm.addEventListener('change', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      wide.removeEventListener('change', schedule);
      calm.removeEventListener('change', schedule);
      if (frame) cancelAnimationFrame(frame);
      reset();
    };
  }, [filter]);

  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-heading"
      className="border-b border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
          Selected work · {siteData.projects.length} projects
        </p>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="projects-heading" className="font-display text-4xl text-ink sm:text-5xl">
            Things I&apos;ve shipped
          </h2>

          <div role="group" aria-label="Filter projects" className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {FILTERS.map((item) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={`btn btn-sm shrink-0 border ${
                  filter === item
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-control bg-surface text-ink-soft hover:border-stronger'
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

        <ul ref={listRef} role="list" className="mt-12 flex flex-col gap-8">
          {visible.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} total={visible.length} />
          ))}
        </ul>
      </div>
    </section>
  );
}
