import { Link } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import Button from './Button';
import Section from './Section';
import SpecTable from './SpecTable';

const BACKGROUND = [
  ['Experience', 'experience', (r) => r.role, (r) => r.org],
  ['Education', 'education', (r) => r.program, (r) => r.school],
  ['Awards', 'awards', (r) => r.title, (r) => r.org],
  ['Volunteer and organizations', 'volunteer', (r) => r.role, (r) => r.org],
];

/** Photo on 5 columns, text on 7. Background tables (experience, education, awards, volunteer) appear only when they have entries. */
export default function About() {
  const { about, hero } = siteData;
  const now = [about.now?.building && ['Building', about.now.building], about.now?.learning && ['Learning', about.now.learning]].filter(Boolean);
  const groups = BACKGROUND.map(([label, key, what, where]) => ({ label, key, rows: siteData[key].map((r) => ({ ...r, _what: what(r), _where: where(r) })) })).filter((g) => g.rows.length);

  return (
    <Section id="about" title="About">
      <div className="flex flex-col gap-16 md:gap-24">
        <div className="grid-12 gap-y-10">
          <div className="col-span-4 flex flex-col gap-8 sm:col-span-12 md:col-span-9 lg:col-span-8">
            <h3 className="t-h1">{about.heading}</h3>
            {about.paragraphs.map((t, i) => (
              <p key={t} className={`t-lg ${i ? 'text-muted' : ''}`}>{t}</p>
            ))}
            <ul aria-label="What I do">
              {about.strengths.map((x) => (
                <li key={x.label} className="flex flex-col gap-1 border-t border-line py-3 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-4">
                  <strong className="t-base font-medium">{x.label}</strong>
                  <div className="flex flex-col">
                    <p className="t-base text-muted">{x.text}</p>
                    <p className="t-label-sm">
                      {x.projects.map((id, i) => {
                        const p = siteData.projects.find((q) => q.id === id);
                        return p && <span key={id}>{i > 0 && ', '}<Link to={`/work/${id}`} className="inline-flex min-h-8 items-center"><span className="link-u">{p.title}</span></Link></span>;
                      })}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            {about.approach && <p className="t-lg">{about.approach}</p>}
            <dl>
              {about.focusItems.map((f) => (
                <div key={f.label} className="flex flex-col gap-1 border-t border-line py-3 sm:flex-row sm:gap-4">
                  <dt className="t-label w-52 shrink-0 text-muted">{f.label}</dt>
                  <dd className="t-base">{f.value}</dd>
                </div>
              ))}
            </dl>
            {now.length > 0 && (
              <div className="flex flex-col gap-2 border border-line bg-surface p-6">
                <p className="t-label text-muted">Now</p>
                {now.map(([k, v]) => <p key={k} className="t-lg"><span className="t-label-sm text-muted">{k} </span>{v}</p>)}
              </div>
            )}
            <div>
              <Button href={hero.resumeUrl} variant="secondary" target="_blank" rel="noopener">Download resume (PDF)</Button>
            </div>
          </div>
        </div>

        {groups.map((g) => (
          <div key={g.key} className="flex flex-col gap-4">
            <h3 className="t-label">{g.label}</h3>
            <SpecTable
              label={g.label}
              columns={[
                { key: 'dates', label: 'When', span: 3 },
                { key: '_what', label: 'What', span: 4, strong: true },
                { key: '_where', label: 'Where', span: 5, render: (r) => [r._where, r.detail].filter(Boolean).join(' — ') },
              ]}
              rows={g.rows}
            />
          </div>
        ))}
      </div>
    </Section>
  );
}
