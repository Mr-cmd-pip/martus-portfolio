import { useEffect, useMemo, useRef, useState } from 'react';
import { siteData } from '../data/portfolio';
import Chip from './Chip';
import FeaturedProject from './FeaturedProject';
import ProjectCard from './ProjectCard';
import Section from './Section';

const isSolo = (p) => p.role === 'Solo Project';
const FILTERS = [
  { label: 'All', match: () => true },
  { label: 'Solo', match: isSolo },
  { label: 'Team', match: (p) => !isSolo(p) },
  ...['UI/UX', 'Web', 'Bots'].map((tag) => ({ label: tag, match: (p) => p.tags?.includes(tag) })),
].filter((f) => siteData.projects.some(f.match));

const SORTS = {
  featured: { label: 'Featured first', fn: (a, b) => Number(!!b.featured) - Number(!!a.featured) },
  az: { label: 'Title A–Z', fn: (a, b) => a.title.localeCompare(b.title) },
  role: { label: 'Solo first', fn: (a, b) => Number(isSolo(b)) - Number(isSolo(a)) },
};

// Tech chips: most-used first, then A–Z
const TECH = (() => {
  const count = {};
  siteData.projects.forEach((p) => p.stack.forEach((s) => (count[s] = (count[s] ?? 0) + 1)));
  return Object.keys(count).sort((a, b) => count[b] - count[a] || a.localeCompare(b));
})();
const TECH_SHOWN = 8;

export default function Projects() {
  const { projects } = siteData;
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('featured');
  const [tech, setTech] = useState([]);
  const [allTech, setAllTech] = useState(false);
  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  // "Skills in action" tiles send their stack names here
  useEffect(() => {
    const onFilter = (e) => {
      setFilter('All');
      setTech(e.detail.tech);
      if (e.detail.tech.some((t) => TECH.indexOf(t) >= TECH_SHOWN)) setAllTech(true);
    };
    window.addEventListener('filter-tech', onFilter);
    return () => window.removeEventListener('filter-tech', onFilter);
  }, []);
  const featured = projects.find((p) => p.featured) ?? projects[0];

  const shown = useMemo(() => {
    const f = FILTERS.find((x) => x.label === filter) ?? FILTERS[0];
    return projects
      .filter(f.match)
      .filter((p) => !tech.length || p.stack.some((s) => tech.includes(s)))
      .sort(SORTS[sort].fn);
  }, [projects, filter, sort, tech]);

  const syncEdge = () => {
    const el = trackRef.current;
    if (el) setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  };
  useEffect(syncEdge, [shown]);
  const scrollBy = (dir) => {
    const el = trackRef.current;
    const card = el?.querySelector('li');
    if (!el || !card) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: reduce ? 'auto' : 'smooth' });
  };
  const clear = () => { setFilter('All'); setTech([]); };
  const toggleTech = (t) => setTech((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));
  const techShown = allTech ? TECH : TECH.slice(0, TECH_SHOWN);

  return (
    <Section id="projects" num="02 — Selected work" title="Projects" aside={`${projects.length} projects · scroll or use the arrows →`}>
      <div className="flex flex-col gap-12 md:gap-16">
        <FeaturedProject project={featured} />

        <div className="flex flex-col gap-4 border-y border-line py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <Chip key={f.label} pressed={filter === f.label} onClick={() => setFilter(f.label)}>{f.label}</Chip>
              ))}
            </div>
            <label className="t-label-sm flex items-center gap-2">
              Sort
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="t-label-sm min-h-11 border border-control bg-bg px-3 text-ink"
              >
                {Object.entries(SORTS).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
              </select>
            </label>
          </div>
          <div role="group" aria-label="Filter by technology (any selected)" className="flex flex-wrap items-center gap-2">
            <span className="t-label-sm text-muted">Tech</span>
            {techShown.map((t) => <Chip key={t} pressed={tech.includes(t)} onClick={() => toggleTech(t)}>{t}</Chip>)}
            {TECH.length > TECH_SHOWN && (
              <button type="button" onClick={() => setAllTech((v) => !v)} className="t-label-sm min-h-11 px-2 text-muted">
                <span className="link-u">{allTech ? 'Show fewer' : `+${TECH.length - TECH_SHOWN} more`}</span>
              </button>
            )}
          </div>
        </div>

        <p role="status" className="sr-only">Showing {shown.length} of {projects.length} projects</p>
        {shown.length === 0 ? (
          <div className="flex flex-col items-start gap-4 border border-line p-8">
            <p className="t-lg">No projects match those filters.</p>
            <button type="button" onClick={clear} className="t-label min-h-11 border border-ink px-4">Clear filters</button>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <ul
              ref={trackRef}
              onScroll={syncEdge}
              tabIndex={0}
              aria-label="Projects gallery, scrolls horizontally"
              className="scroll-thin -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 scroll-px-4 sm:-mx-8 sm:px-8 sm:scroll-px-8 md:-mx-12 md:px-12 md:scroll-px-12"
            >
              {shown.map((p, i) => (
                <li key={p.id} className="w-[18.75rem] shrink-0 snap-start sm:w-[21.25rem] md:w-[26.25rem]">
                  <ProjectCard project={p} index={projects.indexOf(p)} />
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between">
              <p className="t-label text-muted">{shown.length} of {projects.length}</p>
              <div className="flex gap-2">
                <button type="button" onClick={() => scrollBy(-1)} disabled={edge.start} aria-label="Previous projects" className="t-label min-h-12 min-w-12 border border-ink disabled:opacity-40">←</button>
                <button type="button" onClick={() => scrollBy(1)} disabled={edge.end} aria-label="Next projects" className="t-label min-h-12 min-w-12 border border-ink disabled:opacity-40">→</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
