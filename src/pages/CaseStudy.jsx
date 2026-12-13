import { Link, useParams } from 'react-router-dom';
import Button from '../components/Button';
import Carousel from '../components/Carousel';
import { projectLinks } from '../components/projectLinks';
import { caseStudies } from '../data/caseStudies';
import { siteData } from '../data/portfolio';
import NotFound from './NotFound';

const blocks = [['My role', 'roleNote'], ['Problem', 'problem'], ['Solution', 'solution'], ['Result', 'result']];
const who = [['designed', 'What I designed'], ['developed', 'What I built'], ['managed', 'What I managed'], ['others', 'Others and context']];

const Section = ({ title, children }) => (
  <section className="flex flex-col gap-4 border-t border-line pt-4">
    <h2 className="t-label">{title}</h2>
    {children}
  </section>
);
const List = ({ items }) => (
  <ul className="t-base flex list-disc flex-col gap-2 pl-5 marker:text-muted">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

/** /work/:slug. Only fields present in data/projects.js are shown. */
export default function CaseStudy() {
  const { slug } = useParams();
  const { projects } = siteData;
  const i = projects.findIndex((p) => p.id === slug);
  if (i < 0) return <NotFound />;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const cs = caseStudies[p.id] ?? {};
  const gallery = cs.gallery ?? [];
  const slides = p.screenshots ?? (p.screenshot ? [{ src: p.screenshot, alt: p.screenshotAlt }] : []);
  const links = projectLinks(p);
  const meta = [['Role', p.role], ['Team', p.team], ['Timeline', p.timeline], ['Deliverables', p.deliverables?.join(', ')], ['Stack', p.stack.join(', ')]].filter(([, v]) => v);

  return (
    <article className="page flex flex-col gap-12 py-12 md:gap-16 md:py-16">
      <nav aria-label="Breadcrumb" className="t-label flex flex-wrap gap-3">
        <Link to="/projects" className="inline-flex min-h-11 items-center"><span className="link-u">← All projects</span></Link>
        <span aria-hidden="true" className="inline-flex min-h-11 items-center text-muted">/ {p.title}</span>
      </nav>
      <div className="grid-12 items-start gap-y-12">
        <div className="col-span-4 flex flex-col gap-12 sm:col-span-12 md:col-span-8">
          <header className="flex flex-col gap-6">
            <p className="t-label text-muted">Case study</p>
            <h1 className="t-h1">{p.title}</h1>
            <p className="t-lg text-muted">{p.description}</p>
          </header>
          <Carousel slides={gallery.length ? gallery.filter((g) => !g.portrait) : slides} title={p.title} />
          {cs.overview && <Section title="Overview"><p className="t-lg">{cs.overview}</p></Section>}
          {blocks.filter(([, k]) => p[k]).map(([label, k]) => (
            <section key={k} className="flex flex-col gap-3 border-t border-line pt-4">
              <h2 className="t-label">{label}</h2>
              <p className="t-lg">{p[k]}</p>
            </section>
          ))}
          {cs.goals && <Section title="Goals"><List items={cs.goals} /></Section>}
          {cs.contributions && (
            <Section title="My contribution">
              <div className="grid gap-8 sm:grid-cols-2">
                {who.filter(([k]) => cs.contributions[k]).map(([k, label]) => (
                  <div key={k} className="flex flex-col gap-3"><h3 className="t-label-sm text-muted">{label}</h3><List items={cs.contributions[k]} /></div>
                ))}
              </div>
            </Section>
          )}
          {cs.process && (
            <Section title="Process">
              <ol className="flex flex-col gap-4">
                {cs.process.map((x, n) => (
                  <li key={x.title} className="flex gap-4"><span className="t-label text-muted">{String(n + 1).padStart(2, '0')}</span><p className="t-base"><strong>{x.title}.</strong> {x.text}</p></li>
                ))}
              </ol>
            </Section>
          )}
          {cs.challenges && (
            <Section title="Challenges and solutions">
              <div className="flex flex-col">
                {cs.challenges.map((x) => (
                  <details key={x.challenge} className="border-t border-line py-3 first:border-t-0">
                    <summary className="t-base min-h-11 cursor-pointer font-medium">{x.challenge}</summary>
                    <p className="t-base pt-2 text-muted">{x.solution}</p>
                  </details>
                ))}
              </div>
            </Section>
          )}
          {gallery.some((g) => g.portrait) && (
            <Section title="On a phone">
              <div className="flex flex-wrap gap-6">
                {gallery.filter((g) => g.portrait).map((g) => (
                  <figure key={g.src} className="flex max-w-60 flex-col gap-2">
                    <img src={g.src} alt={g.alt} width="390" height="844" loading="lazy" decoding="async" className="h-auto w-full border border-line" />
                    <figcaption className="t-label-sm text-muted">{g.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </Section>
          )}
          {cs.results && <Section title="Results"><List items={cs.results} /></Section>}
          {cs.limits && <Section title="Limits and honesty notes"><List items={cs.limits} /></Section>}
        </div>
        <aside aria-label="Project details" className="col-span-4 flex flex-col sm:col-span-12 md:sticky md:top-24 md:col-span-4">
          <dl>
            {meta.map(([k, v]) => (
              <div key={k} className="flex gap-4 border-t border-line py-4">
                <dt className="t-label w-24 shrink-0 text-muted">{k}</dt>
                <dd className="t-base">{v}</dd>
              </div>
            ))}
          </dl>
          {links.length > 0 && (
            <div className="flex flex-col gap-3 border-t border-line pt-6">
              {links.map((l, n) => (
                <Button key={l.url} href={l.url} target="_blank" rel="noopener" variant={n === 0 && l.kind === 'live' ? 'primary' : 'secondary'}>
                  {l.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                </Button>
              ))}
            </div>
          )}
        </aside>
      </div>
      <nav aria-label="More projects" className="grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
        <Link to={`/work/${prev.id}`} className="flex min-h-12 flex-col gap-1">
          <span className="t-label text-muted">Previous project</span>
          <span className="t-h3 link-u self-start">← {prev.title}</span>
        </Link>
        <Link to={`/work/${next.id}`} className="flex min-h-12 flex-col gap-1 sm:items-end sm:text-right">
          <span className="t-label text-muted">Next project</span>
          <span className="t-h3 link-u self-start sm:self-end">{next.title} →</span>
        </Link>
      </nav>
    </article>
  );
}
