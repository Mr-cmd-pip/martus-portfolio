import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { siteData } from '../data/portfolio';
import ProjectCard from './ProjectCard';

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

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      // A click on the backdrop lands on the dialog element itself
      onClick={(event) => event.target === dialogRef.current && dialogRef.current.close()}
      className="m-auto max-h-[92dvh] w-[min(64rem,94vw)] overflow-y-auto rounded-2xl border border-card bg-surface p-0 text-ink backdrop:bg-black/60"
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => dialogRef.current.close()}
          aria-label="Close project details"
          className="btn-icon absolute right-3 top-3 z-10 bg-surface/90"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        <ProjectCard project={project} headingId="project-dialog-title" />
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState(FILTERS[0]);
  const [open, setOpen] = useState(null);
  const visible = siteData.projects.filter(filter.match);

  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-heading"
      className="border-b border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">Selected work</p>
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

        <ul role="list" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              <button
                type="button"
                onClick={() => setOpen(project)}
                aria-haspopup="dialog"
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-card bg-surface text-left transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-stronger"
              >
                <span className="relative block aspect-[16/10] w-full overflow-hidden border-b border-card bg-media">
                  {project.screenshot ? (
                    <img
                      src={project.screenshot}
                      alt=""
                      loading="lazy"
                      style={{ objectPosition: project.screenshotPosition ?? 'top' }}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span aria-hidden="true" className="absolute inset-0 flex items-end p-5 font-display text-7xl leading-none text-muted-soft/50">
                      {project.title[0]}
                    </span>
                  )}
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="font-mono text-xs text-muted">{project.role}</span>
                  <span className="mt-1 font-display text-2xl text-ink">{project.title}</span>
                  <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{project.description}</span>
                  <span className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {project.stack?.slice(0, 3).map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
