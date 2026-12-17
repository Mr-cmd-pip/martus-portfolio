import { Link } from 'react-router-dom';
import ProjectMedia from './ProjectMedia';
import { projectLinks } from './projectLinks';
import { modeOf, yearOf } from './shelfMeta';

/** Every project at once: cover, title, role, one-line description, stack and links. For people who would rather scan than browse the carousel. */
export default function ProjectGrid({ list }) {
  return (
    <ul aria-label="All projects" className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((p, i) => {
        const year = yearOf(p);
        const links = projectLinks(p).filter((l) => l.kind === 'live' || l.kind === 'repo').slice(0, 3);
        return (
          <li key={p.id} className="flex flex-col gap-4">
            <Link to={`/work/${p.id}`} tabIndex={-1} aria-hidden="true" draggable="false" className="block">
              <ProjectMedia project={p} eager={i < 3} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
            </Link>
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="t-h3"><Link to={`/work/${p.id}`}><span className="link-u">{p.title}</span></Link></h3>
                <span className="t-label-sm shrink-0 border border-control px-2 py-0.5">{modeOf(p) === 'solo' ? 'Solo' : 'Team'}</span>
              </div>
              <p className="t-label-sm text-muted">{[p.role === 'Solo Project' ? null : p.role, year, p.categories[0]].filter(Boolean).join(' · ')}</p>
              <p className="text-balance">{p.description}</p>
              <p className="t-label-sm text-muted">{p.stack.slice(0, 5).join(' · ')}</p>
              <ul className="t-label-sm flex flex-wrap gap-x-4">
                <li><Link to={`/work/${p.id}`} className="inline-flex min-h-11 items-center"><span className="link-u">Case study</span></Link></li>
                {links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center">
                      <span className="link-u">{l.label}</span>
                      <span className="sr-only"> ({p.title}, opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
