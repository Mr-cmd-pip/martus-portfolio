import { useState } from 'react';
import { siteData } from '../data/portfolio';
import ProjectCard from './ProjectCard';
import Section from './Section';

const FEATURED = ['waypointr', 'klase', 'japlearn-2']; // one per career direction: front-end, UI/UX, project management
const FILTERS = ['All Projects', 'Front-End Development', 'UI/UX Design', 'Project Management', 'Full-Stack Development'];

/** Three featured projects, then the rest, in a plain grid. The filter narrows the whole list; nothing is hidden behind scrolling. */
export default function Projects() {
  const { projects } = siteData;
  const [filter, setFilter] = useState(FILTERS[0]);
  const featured = FEATURED.map((id) => projects.find((p) => p.id === id)).filter(Boolean);
  const more = projects.filter((p) => !FEATURED.includes(p.id));
  const matches = projects.filter((p) => p.categories.includes(filter));
  const grid = 'grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-3';
  return (
    <Section id="projects" num="02 — Selected work" title="Projects" aside={`${projects.length} projects`}>
      <div className="flex flex-col gap-12">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`t-label-sm min-h-11 border px-4 transition-colors duration-150 ${filter === f ? 'border-inverse bg-inverse text-on-inverse' : 'border-control text-ink hover:bg-surface'}`}
            >
              {f}
            </button>
          ))}
        </div>
        {filter === FILTERS[0] ? (
          <>
            <ul className={grid}>
              {featured.map((p) => <li key={p.id}><ProjectCard project={p} featured /></li>)}
            </ul>
            <div className="flex flex-col gap-8 border-t border-line pt-8">
              <h3 className="t-label text-muted">More projects</h3>
              <ul className={grid}>
                {more.map((p) => <li key={p.id}><ProjectCard project={p} /></li>)}
              </ul>
            </div>
          </>
        ) : (
          <>
            <p role="status" className="t-label text-muted">{matches.length} {matches.length === 1 ? 'project' : 'projects'} in {filter}</p>
            <ul className={grid}>
              {matches.map((p) => <li key={p.id}><ProjectCard project={p} /></li>)}
            </ul>
          </>
        )}
      </div>
    </Section>
  );
}
