import { ArrowUpRight, FileText } from 'lucide-react';
import { siteData } from '../data/portfolio';
import { HeroReveal, Magnetic } from './MotionPrimitives';
import KineticName from './KineticName';
import CebuTime from './CebuTime';
import FlashcardDemo from './FlashcardDemo';

export default function Hero() {
  const { hero } = siteData;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative border-b border-line pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pt-36 lg:pb-36"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 sm:px-8 grid-cols-[minmax(0,1fr)] lg:grid-cols-[1.2fr_1fr] lg:gap-10">
        <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-control bg-surface px-3 py-1 text-sm text-ink-soft">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
          {hero.status}
        </p>

        <KineticName
          id="hero-heading"
          text={hero.heading}
          className="mt-8 font-serif text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.92] tracking-[-0.03em]"
        />

        <HeroReveal delay={0.05}>
          <p className="mt-10 max-w-[60ch] text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed">
            {hero.subtitle}
          </p>
          <CebuTime className="mt-4" />
        </HeroReveal>

        <HeroReveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href={hero.primaryCta.href}
                className="btn btn-primary"
              >
                {hero.primaryCta.label}
              </a>
            </Magnetic>

            <a
              href={hero.secondaryCta.href}
              className="btn btn-secondary"
            >
              <span>{hero.secondaryCta.label}</span>
            </a>

            {hero.resumeUrl && (
              <a
                href={hero.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </HeroReveal>

        </div>

        <HeroReveal delay={0.2} className="lg:justify-self-end">
          <FlashcardDemo />
        </HeroReveal>

        {hero.highlights?.length > 0 && (
          <HeroReveal delay={0.15}>
            <dl className="mt-16 flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-8 sm:mt-20">
              {hero.highlights.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs font-medium text-muted">{label}</dt>
                  <dd className="mt-1 text-sm font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </HeroReveal>
        )}
      </div>
    </section>
  );
}
