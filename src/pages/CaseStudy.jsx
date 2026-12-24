import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ArchDiagram from '../components/ArchDiagram';
import Button from '../components/Button';
import Figure from '../components/Figure';
import Lightbox from '../components/Lightbox';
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

const Expand = ({ label, children }) => (
  <details data-section>
    <summary className="t-label min-h-11 cursor-pointer py-3">{label}</summary>
    <div className="flex flex-col gap-4 pt-2">{children}</div>
  </details>
);

/** Scroll to a section without touching the URL (no hash, no history entry). */
function jump(e, id) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.querySelectorAll('details[data-section]').forEach((d) => { d.open = true; });
  const lenis = getLenis();
  if (lenis) {
    lenis.resize(); // its cached page height can be stale, which stops the jump short
    lenis.scrollTo(el, { offset: -96 });
  }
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
  return i < 0 ? <NotFound /> : <CaseStudyPage key={slug} i={i} />;
}

/** One case study. Only fields present in data/projects.js and data/caseStudies.js are shown; a section with no data is not rendered. */
function CaseStudyPage({ i }) {
  const { projects } = siteData;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const cs = caseStudies[p.id] ?? {};
  const gallery = cs.gallery ?? [];
  const links = projectLinks(p);
  const [cover, ...screens] = gallery.filter((g) => !g.portrait);
  const hero = cover ?? (p.screenshot ? { src: p.screenshot, alt: p.screenshotAlt, caption: p.title } : null);
  const phone = gallery.filter((g) => g.portrait);
  const flows = cs.flows;
  const compare = cs.compare?.pairs ?? [];

  // Every screenshot on the page, in reading order, for the lightbox
  const shots = [
    hero,
    cs.annotated && { src: cs.annotated.src, alt: cs.annotated.alt, caption: 'Dashboard, annotated' },
    ...compare.flatMap((x) => [x.before, x.after].map((i) => ({ ...i, caption: `${x.caption} ${i.label}` }))),
    ...screens,
    ...phone,
  ].filter((x, n, all) => x && all.findIndex((y) => y && y.src === x.src) === n);
  const [shot, setShot] = useState(null);
  const opener = useRef(null);
  const openShot = (src, el) => { opener.current = el; setShot(shots.findIndex((x) => x.src === src)); };
  const closeShot = () => { setShot(null); opener.current?.focus({ preventScroll: true }); };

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
    ['users', 'Who it is for', cs.users, () => <List items={cs.users} />],
    ['role', 'My role and responsibilities', p.roleNote || cs.contributions, () => (
      <>
        {p.roleNote && <p className="t-lg">{p.roleNote}</p>}
        {cs.contributions && (
          <div className="flex flex-col gap-6">
            {who.filter(([k]) => cs.contributions[k]).map(([k, label]) => (
              <div key={k} className="flex flex-col gap-3"><h3 className="t-label-sm text-muted">{label}</h3><List items={cs.contributions[k]} /></div>
            ))}
          </div>
        )}
      </>
    )],
    ['goals', 'Goals and constraints', cs.goals || cs.constraints, () => (
      <div className="flex flex-col gap-6">
        {cs.goals && <div className="flex flex-col gap-3"><h3 className="t-label-sm text-muted">Goals</h3><List items={cs.goals} /></div>}
        {cs.constraints && <div className="flex flex-col gap-3"><h3 className="t-label-sm text-muted">Constraints</h3><List items={cs.constraints} /></div>}
      </div>
    )],
    ['process', 'Process', cs.process, () => <Titled items={cs.process} />],
    ['flows', 'User flow', cs.flow || flows, () => (
      <>
        {cs.flow && <><p className="t-base">{cs.flow.text}</p><ArchDiagram steps={cs.flow.steps} caption={cs.flow.caption} /></>}
        {flows?.text && <p className="t-base">{flows.text}</p>}
        {flows?.images?.map((g) => <Figure key={g.src} {...g} onOpen={openShot} />)}
      </>
    )],
    ['iterations', cs.compare?.label, compare.length, () => (
      <>
        <p className="t-base">{cs.compare.text}</p>
        {compare.map((x) => (
          <div key={x.before.src} className="grid gap-4 sm:grid-cols-2">
            {[x.before, x.after].map((i) => <Figure key={i.src} src={i.src} alt={i.alt} caption={i.label} onOpen={openShot} sizes="(min-width: 640px) 30vw, 100vw" />)}
          </div>
        ))}
      </>
    )],
    ['decisions', 'Key design decisions', cs.decisions, () => <Titled items={cs.decisions} />],
    ['interface', 'Final interface', cs.annotated || screens.length, () => (
      <div className="flex flex-col gap-10">
        {cs.annotated && (
          <div className="flex flex-col gap-4">
            <div className="relative">
              <Figure src={cs.annotated.src} alt={cs.annotated.alt} onOpen={openShot} />
              {cs.annotated.notes.map((n, k) => (
                <span key={n.title} aria-hidden="true" className="t-label-sm pointer-events-none absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-inverse text-on-inverse ring-2 ring-bg" style={{ left: `${n.x}%`, top: `${n.y}%` }}>{k + 1}</span>
              ))}
            </div>
            <Titled items={cs.annotated.notes} />
          </div>
        )}
        {screens.filter((g) => g.src !== cs.annotated?.src).map((g) => <Figure key={g.src} {...g} onOpen={openShot} />)}
      </div>
    )],
    ['phone', 'On a phone', phone.length, () => (
      <div className="flex flex-wrap items-start gap-6">
        {phone.map((g) => <Figure key={g.src} {...g} onOpen={openShot} className="w-full max-w-60" />)}
      </div>
    )],
    ['walkthrough', 'Walkthrough', cs.video, () => (
      <figure className="flex flex-col gap-2">
        {/* shortcut: no caption track; both recordings are silent. Add <track> if audio is ever added. */}
        <video controls muted playsInline preload="none" poster={cs.video.poster} aria-label={cs.video.label} className="h-auto w-full border border-line bg-surface" width="1280" height={cs.video.src.includes('chronos') ? 819 : 720}>
          <source src={cs.video.src} type="video/mp4" />
        </video>
        <figcaption className="t-label-sm text-muted">{cs.video.caption}</figcaption>
      </figure>
    )],
    ['architecture', 'Technical implementation', cs.architecture, () => (
      <Expand label="Show the architecture">
        {cs.architecture.text && <p className="t-base">{cs.architecture.text}</p>}
        {cs.architecture.steps && <ArchDiagram steps={cs.architecture.steps} caption={cs.architecture.caption} />}
      </Expand>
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
    ['testing', 'Testing and validation', cs.testing, () => <Expand label="Show the test details"><List items={cs.testing} /></Expand>],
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
      <header className="flex flex-col gap-4">
        <p className="t-label text-muted">Case study · {p.kind}</p>
        <h1 className="t-h1">{p.title}</h1>
        <p className="t-lg max-w-[46rem] text-muted">{p.description}</p>
      </header>
      {hero && <Figure src={hero.src} alt={hero.alt} onOpen={openShot} sizes="(min-width: 1440px) 1344px, 100vw" priority />}
      <dl aria-label="At a glance" className="grid gap-x-8 sm:grid-cols-2 md:grid-cols-3">
        {glance.map(([k, v]) => (
          <div key={k} className="flex gap-4 border-t border-line py-3">
            <dt className="t-label w-24 shrink-0 text-muted">{k}</dt>
            <dd className="t-base">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="grid-12 items-start gap-y-12">
        <div className="col-span-4 flex flex-col gap-14 sm:col-span-12 md:col-span-8">
          {toc.length >= TOC_MIN && (
            <details className="border-y border-line md:hidden">
              <summary className="t-label min-h-11 cursor-pointer py-3">On this page</summary>
              <nav aria-label="On this page, mobile" className="pb-3"><Toc items={toc} active={active} /></nav>
            </details>
          )}
          {sections.map(([id, label, , body], n) => (
            <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-h`} className="flex scroll-mt-24 flex-col gap-5 border-t border-line pt-4 outline-none">
              <div className="flex items-baseline gap-4">
                <span aria-hidden="true" className="t-label-sm text-muted">{String(n + 1).padStart(2, '0')}</span>
                <h2 id={`${id}-h`} className="t-h3">{label}</h2>
              </div>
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
      <Lightbox items={shots} index={shot} onIndex={setShot} onClose={closeShot} />
    </article>
  );
}
