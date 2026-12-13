import { Link } from 'react-router-dom';
import ProjectMedia from './ProjectMedia';
import { modeOf, yearOf } from './shelfMeta';

/** One card on the shelf: cover, number, title, category, year, Solo/Team badge. The whole card links to the case study. */
export default function ShelfCard({ project, index, total, active, flat, onActivate, cardRef }) {
  const year = yearOf(project);
  return (
    <li ref={cardRef} className="shelf-card" data-active={active} style={{ '--accent': project.accent }}>
      <Link
        to={`/work/${project.id}`}
        draggable="false"
        tabIndex={flat || active ? 0 : -1}
        aria-hidden={flat || active ? undefined : 'true'}
        onClick={onActivate}
        className="shelf-link"
      >
        <div className="shelf-tilt">
          <div className="shelf-face">
            <ProjectMedia project={project} eager={index === 0} sizes="(min-width: 861px) 600px, 78vw" />
            <div className="shelf-cap flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3.5 py-3">
              <span className="t-label-sm text-muted">{String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}</span>
              <strong className="font-display text-lg font-semibold tracking-tight">{project.title}</strong>
              <span className="flex basis-full items-center justify-between gap-2">
                <span className="t-label-sm text-muted">{project.categories[0]}{year ? ` · ${year}` : ''}</span>
                <span className="t-label-sm border border-control px-2 py-0.5">{modeOf(project) === 'solo' ? 'Solo' : 'Team'}</span>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </li>
  );
}
