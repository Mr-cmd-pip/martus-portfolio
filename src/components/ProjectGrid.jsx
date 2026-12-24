import { Link } from 'react-router-dom';
import ProjectMedia from './ProjectMedia';
import { cardLinks } from './projectLinks';

const Arrow = () => <span aria-hidden="true" className="arrow">↗</span>;

/** Project cards: preview, name, category, value proposition, my role, stack and links. Everything is visible without hovering. */
export default function ProjectGrid({ list, label, eager = 0, large = false }) {
  return (
    <ul aria-label={label} className={`grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 ${large ? '' : 'md:grid-cols-3'}`}>
      {list.map((p, i) => (
        <li key={p.id} className="group flex flex-col gap-3">
          <Link to={`/work/${p.id}`} tabIndex={-1} aria-hidden="true" draggable="false" className="block">
            <ProjectMedia project={p} eager={i < eager} sizes={large ? '(min-width: 640px) 45vw, 100vw' : '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw'} />
          </Link>
          <div className="flex flex-col gap-1.5">
            <p className="t-label-sm text-muted">{p.kind}</p>
            <h4 className={large ? 't-h2' : 't-h3'}><Link to={`/work/${p.id}`}><span className="link-u">{p.title}</span></Link></h4>
            <p className="t-base max-w-[36rem] text-pretty">{p.pitch}</p>
            <p className="t-label-sm">{p.myRole}</p>
            <p className="t-label-sm text-muted">{p.stack.slice(0, large ? 5 : 4).join(' · ')}</p>
          </div>
          <ul className="t-label mt-auto flex flex-wrap gap-x-5">
            <li>
              <Link to={`/work/${p.id}`} className="inline-flex min-h-11 items-center gap-1.5">
                <span className="link-u">Case study</span><span className="sr-only">: {p.title}</span><Arrow />
              </Link>
            </li>
            {cardLinks(p).map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5">
                  <span className="link-u">{l.label}</span><span className="sr-only"> ({p.title}, opens in a new tab)</span><Arrow />
                </a>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
