import { Link } from 'react-router-dom';
import { cardLinks } from './projectLinks';
import ProjectMedia from './ProjectMedia';

/** Showcase card: large preview, then name and purpose beside a ruled spec list (role, stack, team, timeline) and links. */
export default function ProjectCard({ project, index, total }) {
  const links = cardLinks(project);
  const spec = [['Role', project.role], ['Stack', project.stack.join(' · ')], ['Team', project.team], ['When', project.timeline]].filter(([, v]) => v);
  return (
    <article aria-label={`${project.title}, project ${index + 1} of ${total}`} className="flex h-full flex-col gap-6">
      <Link to={`/work/${project.id}`} tabIndex={-1} aria-hidden="true" draggable="false" className="group block overflow-hidden">
        <ProjectMedia project={project} eager={index === 0} sizes="(min-width: 1440px) 780px, (min-width: 1024px) 58vw, (min-width: 768px) 64vw, (min-width: 640px) 78vw, 88vw" className="transition-transform duration-500 ease-[var(--ease-entrance)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
      </Link>
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="flex flex-col gap-3">
          <p className="t-label-sm text-muted">{String(index + 1).padStart(2, '0')} · {project.categories[0]}</p>
          <h3 className="t-h2">
            <Link to={`/work/${project.id}`} draggable="false"><span className="link-u">{project.title}</span></Link>
          </h3>
          <p className="t-base line-clamp-4 text-muted">{project.description}</p>
        </div>
        <div className="flex flex-col">
          <dl>
            {spec.map(([k, v]) => (
              <div key={k} className="flex gap-4 border-t border-line py-3">
                <dt className="t-label-sm w-16 shrink-0 text-muted">{k}</dt>
                <dd className="t-base">{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="flex flex-wrap gap-x-6 border-t border-line">
            <li>
              <Link to={`/work/${project.id}`} draggable="false" className="inline-flex min-h-11 items-center font-medium">
                <span className="link-u">Case study →</span>
              </Link>
            </li>
            {links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener" draggable="false" className="inline-flex min-h-11 items-center font-medium">
                  <span className="link-u">{l.label} ↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
