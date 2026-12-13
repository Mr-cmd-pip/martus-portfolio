import { siteData } from '../data/portfolio';
import ProjectShelf from './ProjectShelf';
import Section from './Section';
import { byShelfOrder } from './shelfMeta';

/** The projects shelf. Order: `order` in data/projects.js, then newest year first. */
export default function Projects() {
  const list = byShelfOrder(siteData.projects);
  return (
    <Section id="projects" num="02 — Selected work" title="Projects" aside={`${list.length} projects`}>
      <ProjectShelf list={list} />
    </Section>
  );
}
