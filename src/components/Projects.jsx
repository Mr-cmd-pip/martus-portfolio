import { useEffect, useRef, useState } from 'react';
import { siteData } from '../data/portfolio';
import ProjectCard from './ProjectCard';
import Section from './Section';

export default function Projects() {
  const { projects } = siteData;
  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const syncEdge = () => {
    const el = trackRef.current;
    if (el) setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  };
  useEffect(syncEdge, []);
  const scrollBy = (dir) => {
    const el = trackRef.current;
    const card = el?.querySelector('li');
    if (!el || !card) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: reduce ? 'auto' : 'smooth' });
  };
  return (
    <Section id="projects" num="02 — Selected work" title="Projects" aside={`${projects.length} projects · scroll or use the arrows →`}>
      <div className="flex flex-col gap-6">
        <ul
          ref={trackRef}
          onScroll={syncEdge}
          tabIndex={0}
          aria-label="Projects gallery, scrolls horizontally"
          className="scroll-thin -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 scroll-px-4 sm:-mx-8 sm:px-8 sm:scroll-px-8 md:-mx-12 md:px-12 md:scroll-px-12"
        >
          {projects.map((p, i) => (
            <li key={p.id} className="w-[18.75rem] shrink-0 snap-start sm:w-[21.25rem] md:w-[26.25rem]">
              <ProjectCard project={p} index={i} />
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between">
          <p className="t-label text-muted">{projects.length} of {projects.length}</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => scrollBy(-1)} disabled={edge.start} aria-label="Previous projects" className="t-label min-h-12 min-w-12 border border-ink disabled:opacity-40">←</button>
            <button type="button" onClick={() => scrollBy(1)} disabled={edge.end} aria-label="Next projects" className="t-label min-h-12 min-w-12 border border-ink disabled:opacity-40">→</button>
          </div>
        </div>
      </div>
    </Section>
  );
}
