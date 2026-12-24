import { Link } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import Button from './Button';
import Section from './Section';
import SpecTable from './SpecTable';

const OTHER = [['Awards', 'awards'], ['Volunteer and organizations', 'volunteer']];

/** Who Matthew is, the facts at a glance, and a timeline: formal experience (when there is any), project roles and education. */
export default function About() {
  const { about, hero, leadership, experience, education } = siteData;
  const now = [about.now?.building && ['Building', about.now.building], about.now?.learning && ['Learning', about.now.learning]].filter(Boolean);
  const timeline = [
    ...experience.map((r) => ({ dates: r.dates, title: r.role, sub: r.org, detail: r.detail })),
    ...leadership.map((r) => ({ dates: r.dates, title: r.role, sub: r.project, id: r.projectId, tag: r.context, detail: r.detail })),
    ...education.map((r) => ({ dates: r.dates, title: r.program, sub: r.school, tag: 'Education', detail: r.detail })),
  ];
  return (
    <Section id="about" title="About">
      <div className="flex flex-col gap-16 md:gap-20">
        <div className="grid-12 gap-y-10">
          <div className="col-span-4 flex flex-col items-start gap-6 sm:col-span-12 md:col-span-7">
            <h3 className="t-h2 text-balance">{about.heading}</h3>
            {about.portrait && <img {...about.portrait} alt={about.portrait.alt} loading="lazy" decoding="async" className="h-auto w-full max-w-xs border border-line grayscale" />}
            {about.paragraphs.map((t, i) => (
              <p key={t} className={`t-lg max-w-[38rem] ${i ? 'text-muted' : ''}`}>{t}</p>
            ))}
            {now.map(([k, v]) => <p key={k} className="t-base"><span className="t-label-sm text-muted">{k} now </span>{v}</p>)}
            <Button href={hero.resumeUrl} variant="secondary" target="_blank" rel="noopener">Download résumé (PDF)</Button>
          </div>
          <dl className="col-span-4 self-start border-b border-line sm:col-span-12 md:col-span-5">
            {about.facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1 border-t border-line py-3 sm:flex-row sm:gap-4">
                <dt className="t-label w-36 shrink-0 text-muted">{f.label}</dt>
                <dd className="t-base">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="t-label uppercase tracking-wide">Experience and education</h3>
          <ol aria-label="Timeline">
            {timeline.map((r) => (
              <li key={r.title} className="grid-12 gap-y-2 border-t border-line py-5">
                <p className="t-label col-span-4 text-muted sm:col-span-12 md:col-span-3">{r.dates}</p>
                <div className="col-span-4 flex flex-col gap-0.5 sm:col-span-12 md:col-span-4">
                  <p className="t-h3">{r.title}</p>
                  {r.id ? <Link to={`/work/${r.id}`} className="inline-flex min-h-8 items-center self-start"><span className="link-u">{r.sub}</span></Link> : <p>{r.sub}</p>}
                </div>
                <div className="col-span-4 flex flex-col gap-1 sm:col-span-12 md:col-span-5">
                  {r.tag && <p className="t-label-sm text-muted">{r.tag}</p>}
                  <p className="t-base text-muted">{r.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {OTHER.filter(([, key]) => siteData[key].length).map(([label, key]) => (
          <div key={key} className="flex flex-col gap-4">
            <h3 className="t-label">{label}</h3>
            <SpecTable label={label} columns={[{ key: 'dates', label: 'When', span: 3 }, { key: 'title', label: 'What', span: 4, strong: true, render: (r) => r.title ?? r.role }, { key: 'org', label: 'Where', span: 5 }]} rows={siteData[key]} />
          </div>
        ))}
      </div>
    </Section>
  );
}
