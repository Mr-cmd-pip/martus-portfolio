import { Link } from 'react-router-dom';
import { modeOf, yearOf } from './shelfMeta';

/** Plain list for the projects that are not on the shelf. Each row opens its case study. */
export default function MoreProjects({ list }) {
  if (!list.length) return null;
  return (
    <div className="mt-16 md:mt-24">
      <h3 className="t-label mb-4 text-muted">More projects</h3>
      <ul>
        {list.map((p) => (
          <li key={p.id} className="border-t border-line last:border-b">
            {p.linkOnly ? (
              <div className="grid-12 items-baseline gap-y-1 py-4">
                <strong className="t-h3 col-span-4 sm:col-span-12 md:col-span-4">{p.title}</strong>
                <span className="col-span-4 text-muted sm:col-span-12 md:col-span-5">{p.roleNote ?? p.description}</span>
                <span className="t-label-sm col-span-4 flex flex-wrap gap-x-4 sm:col-span-12 md:col-span-3 md:justify-end">
                  {p.repos.map((r) => (
                    <a key={r.url} href={r.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center">
                      <span className="link-u">{r.label}</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ))}
                </span>
              </div>
            ) : (
            <Link to={`/work/${p.id}`} className="grid-12 min-h-11 items-baseline gap-y-1 py-4">
              <strong className="t-h3 col-span-4 sm:col-span-12 md:col-span-4"><span className="link-u">{p.title}</span></strong>
              <span className="col-span-4 text-muted sm:col-span-12 md:col-span-5">{p.roleNote ?? p.description}</span>
              <span className="t-label-sm col-span-4 text-muted sm:col-span-12 md:col-span-3 md:text-right">
                {modeOf(p) === 'solo' ? 'Solo' : 'Team'}{p.role === 'Solo Project' ? '' : ` · ${p.role}`}{yearOf(p) ? `, ${yearOf(p)}` : ''}
              </span>
            </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
