import { siteData } from '../data/portfolio';
import MoreProjects from './MoreProjects';
import ProjectShelf from './ProjectShelf';
import Section from './Section';
import { byShelfOrder } from './shelfMeta';

/** The projects shelf, then the "More projects" list. Order: `order` in data/projects.js, then newest year first. */
export default function Projects() {
  const all = byShelfOrder(siteData.projects);
  const list = all.filter((p) => !p.more);
  const more = [...all.filter((p) => p.more), ...siteData.linkOnlyProjects];
  return (
    <Section id="projects" title="Projects" aside={`${list.length} projects`}>
      <ProjectShelf list={list} />
      <MoreProjects list={more} />
    </Section>
  );
}
