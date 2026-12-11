import Button from './Button';
import ProjectMedia from './ProjectMedia';
import { projectLinks } from './ProjectCard';

/** Spotlight: screenshot on 8 columns, meta on 4. */
export default function FeaturedProject({ project }) {
  const links = projectLinks(project);
  const live = links.find((l) => l.kind === 'live');
  const repo = links.find((l) => l.kind === 'repo');
  return (
    <article aria-label={`Featured project: ${project.title}`} className="grid-12 gap-y-8">
      <ProjectMedia project={project} eager className="col-span-4 sm:col-span-12 md:col-span-8" />
      <div className="col-span-4 flex flex-col gap-6 sm:col-span-12 md:col-span-4">
        <p className="t-label text-muted">Featured</p>
        <h3 className="t-h1">{project.title}</h3>
        <p className="t-label text-muted">{project.role}</p>
        <p className="t-lg text-muted">{project.description}</p>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="t-label-sm border border-control px-3 py-2">{s}</li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Button to={`/work/${project.id}`} magnetic>Read case study</Button>
          {live && <Button href={live.url} variant="secondary" target="_blank" rel="noopener">{live.label} ↗</Button>}
          {repo && <Button href={repo.url} variant="link" target="_blank" rel="noopener">{repo.label} ↗</Button>}
        </div>
      </div>
    </article>
  );
}
