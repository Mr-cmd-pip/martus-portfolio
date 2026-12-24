import { Link } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import Section from './Section';

function Skill({ name, projects, how }) {
  if (!projects) return <li className="flex min-h-11 items-center border-t border-line">{name}</li>;
  return (
    <li className="border-t border-line">
      <details className="group/skill">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-medium hover:bg-surface [&::-webkit-details-marker]:hidden">
          {name}
          <span aria-hidden="true" className="t-label text-muted group-open/skill:hidden">+</span>
          <span aria-hidden="true" className="t-label hidden text-muted group-open/skill:inline">−</span>
        </summary>
        <div className="flex flex-col gap-1 pb-3">
          <p className="text-sm leading-relaxed text-muted">{how}</p>
          <ul className="t-label-sm flex flex-wrap gap-x-4">
            {projects.map((id) => (
              <li key={id}><Link to={`/work/${id}`} className="inline-flex min-h-8 items-center"><span className="link-u">{siteData.projects.find((p) => p.id === id)?.title}</span></Link></li>
            ))}
          </ul>
        </div>
      </details>
    </li>
  );
}

/** Five groups. A skill with evidence opens to say how it was used and links to those case studies. */
export default function Skills() {
  const { skills, learning, alsoWorkedWith } = siteData;
  return (
    <Section id="skills" title="Skills" aside="Open a skill to see where it was used">
      <div className="flex flex-col gap-8">
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {skills.map((g) => (
            <div key={g.category} className="flex flex-col gap-3">
              <h3 className="t-label uppercase tracking-wide">{g.category}</h3>
              <ul className="border-b border-line">
                {g.items.map((x) => <Skill key={x.name} {...x} />)}
              </ul>
            </div>
          ))}
        </div>
        {alsoWorkedWith.length > 0 && <p className="t-label-sm text-muted">Also worked with: {alsoWorkedWith.join(', ')}</p>}
        {learning.length > 0 && <p className="t-label-sm text-muted">Learning now: {learning.join(', ')}</p>}
      </div>
    </Section>
  );
}
