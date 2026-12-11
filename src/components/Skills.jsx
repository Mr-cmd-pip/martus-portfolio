import { useMemo } from 'react';
import { siteData } from '../data/portfolio';
import Section from './Section';

const norm = (s) => s.replace(/\s+\d+(\.\d+)*$/, '').toLowerCase();

/** Skills that appear in a project's stack, with the projects and the exact stack names (used to filter Projects). */
function usedIn() {
  const out = [];
  for (const group of siteData.skills) {
    for (const item of group.items) {
      const projects = siteData.projects.filter((p) => p.stack.some((s) => norm(s) === item.toLowerCase()));
      if (projects.length) {
        out.push({ item, projects, stackNames: [...new Set(projects.flatMap((p) => p.stack.filter((s) => norm(s) === item.toLowerCase())))] });
      }
    }
  }
  return out;
}

function showProjects(stackNames) {
  window.dispatchEvent(new CustomEvent('filter-tech', { detail: { tech: stackNames } }));
  const el = document.getElementById('projects');
  el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

export default function Skills() {
  const { skills, learning } = siteData;
  const used = useMemo(usedIn, []);
  return (
    <Section id="skills" num="04 — Skills & practices" title="Skills">
      <div className="flex flex-col gap-16 overflow-x-clip">
        <div>
          {skills.map((g) => (
            <div key={g.category} className="grid-12 gap-y-4 border-t border-line py-6">
              <h3 className="t-h3 col-span-4 sm:col-span-12 md:col-span-3">{g.category}</h3>
              <ul className="col-span-4 flex flex-wrap gap-2 sm:col-span-12 md:col-span-9">
                {g.items.map((i) => (
                  <li key={i} className="t-label-sm border border-control px-3 py-2">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-6 border-t border-line pt-6">
          <div className="flex flex-col gap-2">
            <h3 className="t-label">Skills in action</h3>
            <p className="t-base max-w-[40rem] text-muted">Where each skill shows up in a project's stack. Select one to filter the projects above.</p>
          </div>
          <ul className="flex flex-wrap gap-3">
            {used.map(({ item, projects, stackNames }) => {
              const tipId = `tip-${item.replace(/\W/g, '')}`;
              return (
                <li key={item} className="group relative">
                  <button
                    type="button"
                    onClick={() => showProjects(stackNames)}
                    aria-describedby={tipId}
                    className="flex min-h-24 min-w-28 flex-col items-start justify-between gap-4 border border-control p-4 text-left transition-colors duration-150 hover:bg-surface"
                  >
                    <span className="t-h3">{item}</span>
                    <span className="t-label-sm text-muted">{projects.length} {projects.length === 1 ? 'project' : 'projects'}</span>
                  </button>
                  <span
                    id={tipId}
                    role="tooltip"
                    className="t-label-sm pointer-events-none absolute bottom-full left-0 z-10 mb-2 w-max max-w-[16rem] bg-inverse px-3 py-2 text-on-inverse opacity-0 transition-opacity duration-150 group-focus-within:opacity-100 group-hover:opacity-100 motion-reduce:transition-none"
                  >
                    {item} · {projects.map((p) => p.title).join(', ')}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {learning.length > 0 && (
          <div className="flex flex-col gap-3 border border-line bg-surface p-6">
            <h3 className="t-label text-muted">Learning in progress</h3>
            <ul className="flex flex-wrap gap-2">
              {learning.map((l) => <li key={l} className="t-label-sm border border-control px-3 py-2">{l}</li>)}
            </ul>
          </div>
        )}
      </div>
    </Section>
  );
}
