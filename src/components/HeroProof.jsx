import { Link } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import ProjectMedia from './ProjectMedia';
import { modeOf } from './shelfMeta';

/** The featured projects beside the hero headline: the first one large, the rest side by side. Each links to its case study. */
export default function HeroProof() {
  const { featured } = siteData.hero;
  const list = featured.map((id) => siteData.projects.find((p) => p.id === id)).filter(Boolean);
  return (
    <ul aria-label="Featured projects" className="grid grid-cols-2 gap-4">
      {list.map((p, i) => (
        <li key={p.id} className={i === 0 ? 'col-span-2' : ''}>
          <Link to={`/work/${p.id}`} className="group flex flex-col gap-2">
            <ProjectMedia project={p} eager aspect={i === 0 ? 'aspect-[5/2]' : 'aspect-video'} sizes={i === 0 ? '(min-width: 768px) 40vw, 100vw' : '(min-width: 768px) 20vw, 50vw'} className="transition-colors group-hover:border-ink" />
            <span className="flex items-baseline justify-between gap-3">
              <strong className="font-display text-lg font-medium tracking-tight link-u">{p.title}</strong>
              <span className="t-label-sm text-muted">{modeOf(p) === 'solo' ? 'Solo' : 'Team'}{i === 0 ? ` · ${p.categories[0]}` : ''}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
