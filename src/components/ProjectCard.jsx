import { Link } from 'react-router-dom';
import { cardLinks } from './projectLinks';
import ProjectMedia from './ProjectMedia';

/** Grid card: screenshot, category and role, name, purpose, stack, and links. `featured` makes the title and copy larger. */
export default function ProjectCard({ project, featured = false }) {
  const links = cardLinks(project);
  return (
    <article className="flex h-full flex-col gap-5">
      <Link to={`/work/${project.id}`} tabIndex={-1} aria-hidden="true" className="group block overflow-hidden">
        <ProjectMedia project={project} className="transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
      </Link>
      <div className="flex flex-1 flex-col gap-3">
        <p className="t-label-sm text-muted">{project.categories[0]} · {project.role}</p>
        <h3 className={featured ? 't-h2' : 't-h3'}>
          <Link to={`/work/${project.id}`}><span className="link-u">{project.title}</span></Link>
        </h3>
        <p className={`t-base text-muted ${featured ? '' : 'line-clamp-3'}`}>{project.description}</p>
        {project.stack.length > 0 && <p className="t-label-sm">{project.stack.join(' · ')}</p>}
      </div>
      <ul className="flex flex-wrap gap-x-6 border-t border-line pt-1">
        <li>
          <Link to={`/work/${project.id}`} className="inline-flex min-h-11 items-center font-medium">
            <span className="link-u">View case study →</span>
          </Link>
        </li>
        {links.map((l) => (
          <li key={l.url}>
            <a href={l.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-medium">
              <span className="link-u">{l.label} ↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}
