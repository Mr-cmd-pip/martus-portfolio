import { useState } from 'react';
import { siteData } from '../data/portfolio';
import MoreProjects from './MoreProjects';
import ProjectGrid from './ProjectGrid';
import ProjectShelf from './ProjectShelf';
import Section from './Section';
import { byShelfOrder } from './shelfMeta';

const VIEWS = [['carousel', 'Carousel'], ['grid', 'Grid']];

/** The projects section: the carousel or a grid of the same projects, then the "More projects" list. Order: `order` in data/projects.js, then newest year first. */
export default function Projects() {
  const [view, setView] = useState('carousel');
  const all = byShelfOrder(siteData.projects);
  const list = all.filter((p) => !p.more);
  const more = [...all.filter((p) => p.more), ...siteData.linkOnlyProjects];
  return (
    <Section id="projects" title="Projects" aside={`${list.length} projects`}>
      <div role="group" aria-label="Project view" className="mb-6 flex justify-end gap-2">
        {VIEWS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={view === id}
            onClick={() => setView(id)}
            className="t-label-sm inline-flex min-h-11 items-center border border-control px-4 transition-colors hover:border-ink aria-pressed:border-inverse aria-pressed:bg-inverse aria-pressed:text-on-inverse"
          >
            {label}
          </button>
        ))}
      </div>
      {view === 'carousel' ? <ProjectShelf list={list} /> : <ProjectGrid list={list} />}
      <MoreProjects list={more} />
    </Section>
  );
}
