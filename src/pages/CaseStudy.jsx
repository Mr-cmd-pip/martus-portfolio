import { Link, useParams } from 'react-router-dom';
import Button from '../components/Button';
import Carousel from '../components/Carousel';
import { projectLinks } from '../components/ProjectCard';
import { siteData } from '../data/portfolio';
import NotFound from './NotFound';

const blocks = [['My role', 'roleNote'], ['Problem', 'problem'], ['Solution', 'solution'], ['Result', 'result']];

/** /work/:slug. Only fields present in data/projects.js are shown. */
export default function CaseStudy() {
  const { slug } = useParams();
  const { projects } = siteData;
  const i = projects.findIndex((p) => p.id === slug);
  if (i < 0) return <NotFound />;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];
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
          <Carousel slides={slides} title={p.title} />
          {blocks.filter(([, k]) => p[k]).map(([label, k]) => (
            <section key={k} className="flex flex-col gap-3 border-t border-line pt-4">
              <h2 className="t-label">{label}</h2>
              <p className="t-lg">{p[k]}</p>
            </section>
          ))}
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
                <Button key={l.url} href={l.url} target="_blank" rel="noopener" arrow={false} variant={n === 0 && l.kind === 'live' ? 'primary' : 'secondary'}>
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
