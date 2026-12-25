import { siteData } from '../data/portfolio';
import Button from './Button';
import LocalTime from './LocalTime';
import Showcase from './Showcase';

/** Type-led hero: status and local time, the name as a display headline, then the role, headline and calls to action beside the featured-project showcase. */
export default function Hero() {
  const { heading, status, role, headline, subtitle, primaryCta, secondaryCta } = siteData.hero;
  const github = siteData.contact.socials.find((s) => s.name === 'GitHub');
  const linkedin = siteData.contact.socials.find((s) => s.name === 'LinkedIn');
  const words = heading.split(' ');
  return (
    <section aria-label="Introduction" className="page flex flex-col gap-6 py-8 md:gap-8 md:py-10">
      <div className="reveal" style={{ '--i': 0 }}>
        <div data-intro-hide="rise" style={{ '--ii': 1 }} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="t-label-sm flex items-center gap-2"><span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-ink" />{status}</p>
          <LocalTime />
        </div>
      </div>
      <h1 data-intro-name className="t-display" aria-label={heading}>
        {words.map((w, i) => (
          <span key={w} aria-hidden="true" className={`reveal inline-block ${i < words.length - 1 ? 'mr-[0.25em]' : ''}`} style={{ '--i': i + 1 }}>
            {w}
          </span>
        ))}
      </h1>
      <div className="grid-12 gap-y-6 md:gap-y-10">
        <div className="reveal col-span-4 flex flex-col gap-6 max-md:contents sm:col-span-12 md:col-span-6 lg:col-span-5" style={{ '--i': 4 }}>
          <div data-intro-hide="rise" style={{ '--ii': 2 }} className="flex flex-col gap-3 max-md:col-span-full">
            <p className="t-label">{role}</p>
            <p className="t-h2 text-balance">{headline}</p>
          </div>
          <p data-intro-hide="rise" style={{ '--ii': 3 }} className="t-lg max-w-[34rem] text-muted max-md:order-2 max-md:col-span-full">{subtitle}</p>
          <div data-intro-hide="rise" style={{ '--ii': 4 }} className="flex flex-col gap-3 max-md:col-span-full sm:flex-row sm:flex-wrap sm:items-center">
            <Button href={primaryCta.href} magnetic>{primaryCta.label} <span aria-hidden="true" className="arrow">{primaryCta.mark}</span></Button>
            <Button href={secondaryCta.href} variant="secondary" target="_blank" rel="noopener">{secondaryCta.label} <span aria-hidden="true" className="arrow arrow-down">{secondaryCta.mark}</span><span className="sr-only"> (PDF, opens in a new tab)</span></Button>
          </div>
          <ul data-intro-hide="rise" style={{ '--ii': 5 }} className="t-label flex flex-wrap gap-x-6 gap-y-1 max-md:col-span-full" aria-label="Profiles">
            {[github, linkedin].filter(Boolean).map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center">
                  <span className="link-u">{s.name}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div data-intro-hide="rise" style={{ '--ii': 4 }} className="col-span-4 max-md:order-1 sm:col-span-12 md:-mt-3 md:col-span-6 lg:col-start-7">
          <Showcase />
        </div>
      </div>
    </section>
  );
}
