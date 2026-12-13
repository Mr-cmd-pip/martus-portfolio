import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import ProjectMedia from './ProjectMedia';

export function projectLinks(project) {
  return [
    ...(project.liveLinks ?? []).map((l) => ({ ...l, kind: 'live' })),
    ...(project.repos ?? []).map((l) => ({ ...l, kind: 'repo' })),
  ];
}

const extra = [['Problem', 'problem'], ['Solution', 'solution'], ['Result', 'result'], ['Team', 'team'], ['Timeline', 'timeline']];

/** Gallery card. The image is the disclosure button: hover or focus slides a bar up (200ms), click expands role / details / links. */
export default function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const links = projectLinks(project);
  return (
    <article className="flex flex-col gap-4">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${open ? 'Hide' : 'Show'} details for ${project.title}`}
        onClick={() => setOpen((v) => !v)}
        className="group relative block w-full overflow-hidden text-left"
      >
        <ProjectMedia project={project} />
        <span className="t-label-sm absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-inverse px-4 py-3 text-on-inverse transition-transform duration-200 group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none [@media(hover:none)]:translate-y-0">
          <span>{open ? 'Hide details' : 'View details'}</span>
          <span aria-hidden="true">{open ? '−' : '+'}</span>
        </span>
      </button>
      <div className="flex gap-4">
        <span className="t-label mt-2 text-muted">{String(index + 1).padStart(2, '0')}</span>
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="t-h3"><Link to={`/work/${project.id}`}><span className="link-u">{project.title}</span></Link></h3>
          <p className="t-label-sm text-muted">{project.role}</p>
          {project.stack.length > 0 && <p className="t-base text-muted">{project.stack.join(' · ')}</p>}
        </div>
      </div>
      <div id={panelId} hidden={!open} className="flex flex-col gap-4 border-t border-line pt-4">
        {project.roleNote && <p className="t-base text-muted"><span className="t-label-sm text-ink">Role </span>{project.roleNote}</p>}
        <p className="t-base">{project.description}</p>
        {extra.filter(([, k]) => project.summary?.[k] ?? project[k]).map(([label, k]) => (
          <p key={k} className="t-base"><span className="t-label-sm text-muted">{label} </span>{project.summary?.[k] ?? project[k]}</p>
        ))}
        <Link to={`/work/${project.id}`} className="inline-flex min-h-11 items-center font-medium"><span className="link-u">Read case study →</span></Link>
        {links.length > 0 && (
          <ul className="flex flex-wrap gap-x-6">
            {links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-medium">
                  <span className="link-u">{l.label} ↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
