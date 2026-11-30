import { ArrowUpRight } from 'lucide-react';

/**
 * One project's details. The top edge carries its route colour so the panel
 * reads as the stop selected on the map above.
 */
export default function ProjectCard({ project, headingId, lineColor, lineLabel }) {
  const repos = project.repos ?? [];
  const liveLinks = project.liveLinks ?? [];
  const hasLinks = repos.length > 0 || liveLinks.length > 0;

  return (
    <article
      className="grid overflow-hidden rounded-2xl border border-card bg-surface lg:grid-cols-12"
      style={lineColor ? { borderTopColor: lineColor, borderTopWidth: 4 } : undefined}
    >
      {/* Screenshot slot, 16:10 like the screenshots themselves */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-card bg-media lg:col-span-7 lg:aspect-auto lg:min-h-[24rem] lg:border-r lg:border-b-0">
        {project.screenshot ? (
          <img
            src={project.screenshot}
            alt={project.screenshotAlt}
            loading="lazy"
            style={{ objectPosition: project.screenshotPosition ?? 'top' }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          // TODO(asset): No screenshot yet. Add one in public/images/projects/ (see src/data/portfolio.js).
          <div className="absolute inset-0 flex items-end p-6 sm:p-8" aria-hidden="true">
            <span className="font-display text-3xl font-semibold text-muted-soft sm:text-4xl">
              {project.title}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col p-6 sm:p-8 lg:col-span-5">
        <p className="text-sm text-muted">
          {project.role}
          {lineLabel && <span className="sr-only">, {lineLabel} line</span>}
        </p>

        <h3 id={headingId} className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
          {project.title}
        </h3>

        {project.roleNote && <p className="mt-1 text-sm text-muted-soft">{project.roleNote}</p>}

        <p className="mt-4 max-w-[60ch] leading-relaxed text-ink-soft">{project.description}</p>

        {project.stack?.length > 0 && (
          <ul role="list" aria-label={`${project.title} technologies`} className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
        )}

        {hasLinks && (
          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-8">
            {[...liveLinks, ...repos].map((link) => {
              const isRepo = repos.includes(link);
              return (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    isRepo
                      ? `${project.title} ${link.label} repository on GitHub (opens in a new tab)`
                      : `${project.title} ${link.label} (opens in a new tab)`
                  }
                  className="inline-flex min-h-11 items-center gap-1.5 font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {link.label}
                  {/* External-link mark: these leave the site */}
                  <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}
