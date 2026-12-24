import { siteData } from '../data/portfolio';
import ProjectGrid from './ProjectGrid';
import ProjectShelf from './ProjectShelf';
import Section from './Section';
import { useSessionState } from './useSessionState';

const VIEWS = [['grid', 'Grid'], ['carousel', 'Carousel']];
const FILTERS = ['All', 'UI/UX Design', 'Front-End Development', 'Full-Stack Development', 'Project Management'];
const chip = 't-label-sm inline-flex min-h-11 items-center border border-control px-4 transition-colors hover:border-ink aria-pressed:border-inverse aria-pressed:bg-inverse aria-pressed:text-on-inverse';

function Toggle({ label, options, value, onChange, className = '' }) {
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {options.map(([id, text]) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)} className={chip}>{text}</button>
      ))}
    </div>
  );
}

/** Selected Work and the Project Archive (grid, the default), or every project on the carousel. View and filter are remembered. */
export default function Projects() {
  const { projects, selectedWork } = siteData;
  const [view, setView] = useSessionState('projects-view', 'grid', VIEWS.map(([id]) => id));
  const [filter, setFilter] = useSessionState('projects-filter', 'All', FILTERS);
  const selected = selectedWork.map((id) => projects.find((p) => p.id === id)).filter(Boolean);
  const archive = projects.filter((p) => !selectedWork.includes(p.id));
  const shown = archive.filter((p) => filter === 'All' || p.categories.includes(filter));
  const count = (f) => (f === 'All' ? archive.length : archive.filter((p) => p.categories.includes(f)).length);
  return (
    <Section id="projects" title="Projects" aside={`${projects.length} projects`} actions={<Toggle label="Project view" options={VIEWS} value={view} onChange={setView} />}>
      {view === 'carousel' ? <ProjectShelf list={projects} /> : (
        <div className="flex flex-col gap-16 md:gap-20">
          <div className="flex flex-col gap-6">
            <h3 className="t-label uppercase tracking-wide">Selected work</h3>
            <ProjectGrid list={selected} label="Selected work" large eager={2} />
          </div>
          <div className="flex flex-col gap-6 border-t border-ink pt-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <h3 className="t-label uppercase tracking-wide">Project archive</h3>
              <Toggle label="Filter the archive" options={FILTERS.map((f) => [f, `${f.replace(' Development', '')} (${count(f)})`])} value={filter} onChange={setFilter} />
            </div>
            <p className="sr-only" role="status">{shown.length} projects shown</p>
            <div key={filter} className="reveal"><ProjectGrid list={shown} label="Project archive" /></div>
          </div>
        </div>
      )}
    </Section>
  );
}
