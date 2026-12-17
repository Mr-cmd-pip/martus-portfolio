import { siteData } from '../data/portfolio';
import Section from './Section';

export default function Skills() {
  const { skills, learning, alsoWorkedWith } = siteData;
  return (
    <Section id="skills" title="Skills">
      <div className="flex flex-col gap-16 overflow-x-clip">
        <div>
          {skills.map((g) => (
            <div key={g.category} className="grid-12 gap-y-4 border-t border-line py-6">
              <h3 className="t-h3 col-span-4 sm:col-span-12 md:col-span-3">{g.category}</h3>
              <div className="col-span-4 flex flex-col gap-4 sm:col-span-12 md:col-span-9">
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <li key={i} className="t-label-sm border border-control px-3 py-2">{i}</li>
                  ))}
                </ul>
                {g.shownIn && <p className="t-label-sm text-muted">Shown in: {g.shownIn.join(', ')}</p>}
              </div>
            </div>
          ))}
        </div>

        {alsoWorkedWith.length > 0 && (
          <p className="t-label-sm text-muted">Also worked with: {alsoWorkedWith.join(', ')}</p>
        )}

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
