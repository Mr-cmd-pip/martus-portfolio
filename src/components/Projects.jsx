import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteData } from '../data/portfolio';
import ProjectCard from './ProjectCard';

/*
 * Projects as a route map. Two lines, split by the role already in the data:
 * solo builds on the amber line, team projects on the blue line. Stops share one
 * column grid so the two lines align like a transit map. Selecting a stop shows
 * its project below (ARIA tabs with automatic activation).
 */
const LINES = [
  {
    id: 'solo',
    label: 'Solo',
    color: 'var(--route-amber)',
    match: (project) => project.role === 'Solo Project',
  },
  {
    id: 'team',
    label: 'Team',
    color: 'var(--accent)',
    match: (project) => project.role !== 'Solo Project',
  },
];

const lines = LINES.map((line) => ({
  ...line,
  projects: siteData.projects.filter(line.match),
})).filter((line) => line.projects.length > 0);

// Flat order used for keyboard navigation: along the solo line, then the team line
const stops = lines.flatMap((line) => line.projects.map((project) => ({ project, line })));
const columns = Math.max(...lines.map((line) => line.projects.length));

export default function Projects() {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef([]);
  const current = stops[selected];

  const select = (index, { focus = false } = {}) => {
    const next = (index + stops.length) % stops.length;
    setSelected(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const handleKeyDown = (event) => {
    const keys = {
      ArrowRight: selected + 1,
      ArrowDown: selected + 1,
      ArrowLeft: selected - 1,
      ArrowUp: selected - 1,
      Home: 0,
      End: stops.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key], { focus: true });
  };

  let stopIndex = 0;

  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-heading"
      className="border-b border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="projects-heading" className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Projects
          </h2>
          <p className="max-w-md text-muted">
            Solo builds run on the amber line, team projects on the blue. Pick a stop to see the
            project.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Projects"
          aria-orientation="horizontal"
          onKeyDown={handleKeyDown}
          className="mt-12 space-y-6 sm:space-y-8"
        >
          {lines.map((line) => (
            <div key={line.id} className="grid gap-2 sm:grid-cols-[4.5rem_1fr] sm:gap-4">
              <p aria-hidden="true" className="flex items-center gap-2 text-sm font-medium text-muted sm:h-12">
                <span className="h-1 w-5 rounded-full" style={{ backgroundColor: line.color }} />
                {line.label}
              </p>

              <div
                className="relative grid"
                style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
              >
                {/* The route line runs from the first stop's centre to the last */}
                <span
                  aria-hidden="true"
                  className="absolute top-[22px] h-1 rounded-full"
                  style={{
                    backgroundColor: line.color,
                    left: `calc(100% * 0.5 / ${columns})`,
                    right: `calc(100% * ${columns - line.projects.length + 0.5} / ${columns})`,
                  }}
                />

                {line.projects.map((project) => {
                  const index = stopIndex++;
                  const isSelected = index === selected;
                  return (
                    <button
                      key={project.id}
                      ref={(element) => {
                        tabRefs.current[index] = element;
                      }}
                      type="button"
                      role="tab"
                      id={`project-tab-${project.id}`}
                      aria-selected={isSelected}
                      aria-controls="project-panel"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => select(index)}
                      className="group relative flex min-h-11 flex-col items-center gap-3 rounded-lg px-1 pb-2 text-center"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[14px] block h-5 w-5 rounded-full border-[3px] transition-[background-color,transform] duration-150"
                        style={{
                          borderColor: line.color,
                          backgroundColor: isSelected ? line.color : 'var(--bg-canvas)',
                          transform: isSelected ? 'scale(1.2)' : undefined,
                        }}
                      />
                      <span
                        className={`text-sm leading-tight transition-colors sm:text-base ${
                          isSelected ? 'font-medium text-ink' : 'text-muted group-hover:text-ink'
                        }`}
                      >
                        {project.title}
                        <span className="sr-only">, {line.label} line</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div
          id="project-panel"
          role="tabpanel"
          aria-labelledby={`project-tab-${current.project.id}`}
          className="mt-10"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.project.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard
                project={current.project}
                headingId="project-panel-title"
                lineColor={current.line.color}
                lineLabel={current.line.label}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
