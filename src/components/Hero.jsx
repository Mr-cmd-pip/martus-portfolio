import { Link } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import Button from './Button';
import LocalTime from './LocalTime';
import ProjectMedia from './ProjectMedia';
import StatusBadge from './StatusBadge';

/** Type-led hero: status and local time, the name as a display headline, the three focus areas, intro, calls to action, and a featured project. */
export default function Hero() {
  const { heading, status, headline, focus, subtitle, featuredProject, primaryCta, secondaryCta, tertiaryCta } = siteData.hero;
  const github = siteData.contact.socials.find((s) => s.name === 'GitHub');
  const linkedin = siteData.contact.socials.find((s) => s.name === 'LinkedIn');
  const featured = siteData.projects.find((p) => p.id === featuredProject);
  const words = heading.split(' ');
  return (
    <section aria-label="Introduction" className="page flex flex-col gap-10 py-12 md:gap-12 md:py-16">
      <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" style={{ '--i': 0 }}>
        <StatusBadge>{status}</StatusBadge>
        <LocalTime />
      </div>
      <h1 className="t-display" aria-label={heading}>
        {words.map((w, i) => (
          <span key={w} aria-hidden="true" className={`reveal inline-block ${i < words.length - 1 ? 'mr-[0.25em]' : ''}`} style={{ '--i': i + 1 }}>
            {w}
          </span>
        ))}
      </h1>
      <div className="grid-12 gap-y-12">
        <div className="reveal col-span-4 flex flex-col gap-8 sm:col-span-12 md:col-span-7" style={{ '--i': 4 }}>
          <div className="flex flex-col gap-4">
            <p className="t-h2">{headline}</p>
            <ul className="t-label flex flex-wrap gap-x-6 gap-y-1 text-muted sm:gap-x-3" aria-label="Focus areas">
              {focus.map((f, i) => (
                <li key={f} className="flex gap-3">
                  {i > 0 && <span aria-hidden="true" className="hidden sm:inline">·</span>}
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <p className="t-lg max-w-[40rem] text-muted">{subtitle}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button href={primaryCta.href} magnetic>{primaryCta.label}</Button>
            <Button href={secondaryCta.href} variant="secondary" target="_blank" rel="noopener">{secondaryCta.label}</Button>
            <Button href={tertiaryCta.href} variant="link">{tertiaryCta.label}</Button>
          </div>
          <ul className="t-label flex flex-wrap gap-x-6 gap-y-1" aria-label="Profiles">
            {[github, linkedin].filter(Boolean).map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center">
                  <span className="link-u">{s.name} ↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {featured && (
          <aside aria-label="Featured project" className="reveal col-span-4 flex flex-col gap-4 sm:col-span-12 md:col-span-5" style={{ '--i': 5 }}>
            <p className="t-label text-muted">Featured project</p>
            <Link to={`/work/${featured.id}`} className="group flex flex-col gap-4">
              <ProjectMedia project={featured} eager />
              <span className="flex flex-col gap-2">
                <span className="t-h3">{featured.title}</span>
                <span className="t-base text-muted">{featured.description}</span>
                <span className="t-label"><span className="link-u">Read case study →</span></span>
              </span>
            </Link>
          </aside>
        )}
      </div>
    </section>
  );
}
