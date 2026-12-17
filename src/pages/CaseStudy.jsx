import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ArchDiagram from '../components/ArchDiagram';
import Button from '../components/Button';
import Carousel from '../components/Carousel';
import { projectLinks } from '../components/projectLinks';
import { modeOf, statusOf } from '../components/shelfMeta';
import { caseStudies } from '../data/caseStudies';
import { siteData } from '../data/portfolio';
import { getLenis } from '../scroll';
import NotFound from './NotFound';

const who = [['designed', 'What I designed'], ['developed', 'What I built'], ['managed', 'What I managed'], ['others', 'Others and context']];
const TOC_MIN = 5; // a table of contents only helps on longer pages

const List = ({ items }) => (
  <ul className="t-base flex list-disc flex-col gap-2 pl-5 marker:text-muted">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);
const Titled = ({ items }) => (
  <ol className="flex flex-col gap-4">
    {items.map((x, n) => (
      <li key={x.title} className="flex gap-4"><span className="t-label text-muted">{String(n + 1).padStart(2, '0')}</span><p className="t-base"><strong>{x.title}.</strong> {x.text}</p></li>
    ))}
  </ol>
);

/** Scroll to a section without touching the URL (no hash, no history entry). */
function jump(e, id) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(el, { offset: -96 });
  else el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  el.focus({ preventScroll: true });
}

/** The section that is currently under the header, for the table of contents. */
function useActive(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      const hit = entries.filter((x) => x.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (hit) setActive(hit.target.id);
    }, { rootMargin: '-96px 0px -65% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids.join()]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

function Toc({ items, active }) {
  return (
    <ol className="t-label-sm flex flex-col">
      {items.map(([id, label]) => (
        <li key={id}>
          <a href={`#${id}`} onClick={(e) => jump(e, id)} aria-current={active === id ? 'location' : undefined} className={`inline-flex min-h-9 w-full items-center border-l-2 pl-3 transition-colors hover:text-ink ${active === id ? 'border-ink text-ink' : 'border-line text-muted'}`}>
            {label}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** /work/:slug. Unknown slugs get the 404 page. */
export default function CaseStudy() {
  const { slug } = useParams();
  const i = siteData.projects.findIndex((p) => p.id === slug);
  return i < 0 ? <NotFound /> : <CaseStudyPage i={i} />;
}

/** One case study. Only fields present in data/projects.js and data/caseStudies.js are shown; a section with no data is not rendered. */
function CaseStudyPage({ i }) {
  const { projects } = siteData;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const cs = caseStudies[p.id] ?? {};
  const gallery = cs.gallery ?? [];
  const slides = p.screenshots ?? (p.screenshot ? [{ src: p.screenshot, alt: p.screenshotAlt }] : []);
  const links = projectLinks(p);
  const phone = gallery.filter((g) => g.portrait);
  const flows = cs.flows;

  // At a glance: one row of facts, each from the data. Rows without data are left out.
  const glance = [
    ['Role', p.role === 'Solo Project' ? null : p.role], // "Solo Project" is already said by Team: Solo
    ['Team', p.team ?? (modeOf(p) === 'solo' ? 'Solo' : null)],
    ['Timeline', p.timeline],
    ['Status', statusOf(p)],
    ['Data', cs.glance?.data],
    ['Deliverables', p.deliverables?.join(', ')],
    ['Stack', p.stack.join(', ')],
  ].filter(([, v]) => v);

  // Sections in reading order: [id, label, has data, body]. The table of contents is built from the same list.
  const sections = [
    ['overview', 'Overview', cs.overview, () => <p className="t-lg">{cs.overview}</p>],
    ['problem', 'Problem', p.problem, () => <p className="t-lg">{p.problem}</p>],
    ['users', 'Target users', cs.users, () => <List items={cs.users} />],
    ['goals', 'Goals', cs.goals, () => <List items={cs.goals} />],
    ['role', 'My role', p.roleNote, () => <p className="t-lg">{p.roleNote}</p>],
    ['contribution', 'My contribution', cs.contributions, () => (
      <div className="grid gap-8 sm:grid-cols-2">
        {who.filter(([k]) => cs.contributions[k]).map(([k, label]) => (
          <div key={k} className="flex flex-col gap-3"><h3 className="t-label-sm text-muted">{label}</h3><List items={cs.contributions[k]} /></div>
        ))}
      </div>
    )],
    ['process', 'Process', cs.process, () => <Titled items={cs.process} />],
    ['flows', 'User flows and wireframes', flows, () => (
      <>
        {flows.text && <p className="t-base">{flows.text}</p>}
        {flows.images?.map((g) => (
          <figure key={g.src} className="flex flex-col gap-2">
            <img src={g.src} alt={g.alt} loading="lazy" decoding="async" className="h-auto w-full border border-line" />
            {g.caption && <figcaption className="t-label-sm text-muted">{g.caption}</figcaption>}
          </figure>
        ))}
      </>
    )],
    ['decisions', 'Design decisions', cs.decisions, () => <Titled items={cs.decisions} />],
    ['architecture', 'Technical architecture', cs.architecture, () => (
      <>
        {cs.architecture.text && <p className="t-base">{cs.architecture.text}</p>}
        {cs.architecture.steps && <ArchDiagram steps={cs.architecture.steps} caption={cs.architecture.caption} />}
      </>
    )],
    ['solution', 'Solution', p.solution, () => <p className="t-lg">{p.solution}</p>],
    ['challenges', 'Challenges and solutions', cs.challenges, () => (
      <div className="flex flex-col">
        {cs.challenges.map((x) => (
          <details key={x.challenge} className="border-t border-line py-3 first:border-t-0">
            <summary className="t-base min-h-11 cursor-pointer font-medium">{x.challenge}</summary>
            <p className="t-base pt-2 text-muted">{x.solution}</p>
          </details>
        ))}
      </div>
    )],
    ['phone', 'On a phone', phone.length, () => (
      <div className="flex flex-wrap gap-6">
        {phone.map((g) => (
          <figure key={g.src} className="flex max-w-60 flex-col gap-2">
            <img src={g.src} alt={g.alt} width="390" height="844" loading="lazy" decoding="async" className="h-auto w-full border border-line" />
            <figcaption className="t-label-sm text-muted">{g.caption}</figcaption>
          </figure>
        ))}
      </div>
    )],
    ['testing', 'Testing and validation', cs.testing, () => <List items={cs.testing} />],
    ['results', 'Verified results', cs.results || p.result, () => (
      <>
        {p.result && <p className="t-lg">{p.result}</p>}
        {cs.results && <List items={cs.results} />}
      </>
    )],
    ['limits', 'Limits and what is not verified', cs.limits, () => <List items={cs.limits} />],
    ['planned', 'Planned, not built', cs.planned, () => <List items={cs.planned} />],
    ['lessons', 'Lessons learned', cs.lessons, () => <List items={cs.lessons} />],
    ['future', 'Future improvements', cs.future, () => <List items={cs.future} />],
  ].filter(([, , has]) => has);
  const toc = sections.map(([id, label]) => [id, label]);
  const active = useActive(toc.map(([id]) => id));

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
          <dl aria-label="At a glance" className="grid gap-x-8 sm:grid-cols-2">
            {glance.map(([k, v]) => (
              <div key={k} className="flex gap-4 border-t border-line py-3">
                <dt className="t-label w-24 shrink-0 text-muted">{k}</dt>
                <dd className="t-base">{v}</dd>
              </div>
            ))}
          </dl>
          <Carousel slides={gallery.length ? gallery.filter((g) => !g.portrait) : slides} title={p.title} />
          {toc.length >= TOC_MIN && (
            <details className="border-y border-line md:hidden">
              <summary className="t-label min-h-11 cursor-pointer py-3">On this page</summary>
              <nav aria-label="On this page, mobile" className="pb-3"><Toc items={toc} active={active} /></nav>
            </details>
          )}
          {sections.map(([id, label, , body]) => (
            <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-h`} className="flex scroll-mt-24 flex-col gap-4 border-t border-line pt-4 outline-none">
              <h2 id={`${id}-h`} className="t-label">{label}</h2>
              {body()}
            </section>
          ))}
        </div>
        <aside aria-label="Project links" className="col-span-4 flex flex-col gap-8 sm:col-span-12 md:sticky md:top-24 md:col-span-4 md:max-h-[calc(100vh-7rem)] md:overflow-y-auto">
          {links.length > 0 && (
            <div className="flex flex-col gap-3">
              {links.map((l, n) => (
                <Button key={l.url} href={l.url} target="_blank" rel="noopener" variant={n === 0 && l.kind === 'live' ? 'primary' : 'secondary'}>
                  {l.label}<span className="sr-only"> (opens in a new tab)</span>
                </Button>
              ))}
            </div>
          )}
          {toc.length >= TOC_MIN && (
            <nav aria-label="On this page" className="hidden flex-col gap-3 border-t border-line pt-4 md:flex">
              <p className="t-label text-muted">On this page</p>
              <Toc items={toc} active={active} />
            </nav>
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
