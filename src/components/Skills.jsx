import { Link } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import Section from './Section';

/** A project id as a link to its case study, or plain text when it has no page (Discord Bots). */
function Ref({ id }) {
  const page = siteData.projects.find((p) => p.id === id);
  const p = page ?? siteData.linkOnlyProjects.find((x) => x.id === id);
  if (!p) return null;
  return page ? <Link to={`/work/${id}`} className="inline-flex min-h-8 items-center"><span className="link-u">{p.title}</span></Link> : <>{p.title}</>;
}
const Refs = ({ ids }) => ids.map((id, i) => <span key={id}>{i > 0 && ', '}<Ref id={id} /></span>);

/** Skills as evidence: core skills (two or more projects) with how they were used, then skills from one project, then a quiet line of the rest. */
export default function Skills() {
  const { skills, learning, alsoWorkedWith } = siteData;
  return (
    <Section id="skills" title="Skills">
      <div className="flex flex-col gap-16 overflow-x-clip">
        <div>
          {skills.map((g) => (
            <div key={g.category} className="grid-12 gap-y-4 border-t border-line py-6">
              <h3 className="t-h3 col-span-4 sm:col-span-12 md:col-span-3">{g.category}</h3>
              <div className="col-span-4 flex flex-col gap-6 sm:col-span-12 md:col-span-9">
                <ul>
                  {g.core.map((s) => (
                    <li key={s.name} className="flex flex-col gap-1 border-t border-line py-3 first:border-t-0 first:pt-0 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-4">
                      <strong className="t-base font-medium">{s.name}</strong>
                      <div className="flex flex-col">
                        <p className="t-base text-muted">{s.how}</p>
                        <p className="t-label-sm">Shown in: <Refs ids={s.projects} /></p>
                      </div>
                    </li>
                  ))}
                </ul>
                {g.single?.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <p className="t-label-sm text-muted">Used in one project</p>
                    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {g.single.map((s) => (
                        <li key={s.name} className="flex flex-col gap-0.5 border-t border-line pt-2">
                          <strong className="t-base font-medium">{s.name}</strong>
                          <p className="t-label-sm text-muted">{s.how} · <Ref id={s.project} /></p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {(g.base || g.also) && (
                  <p className="t-label-sm text-muted">
                    {g.base && <>Foundations: {g.base.join(', ')}. </>}
                    {g.also && <>Also worked with: {g.also.join(', ')}.</>}
                  </p>
                )}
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
