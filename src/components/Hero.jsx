import { ArrowUpRight, FileText } from 'lucide-react';
import { siteData } from '../data/portfolio';
import { HeroReveal, Magnetic } from './MotionPrimitives';
import ScrambleText from './ScrambleText';
import ShaderBackground from './ShaderBackground';
import FlashcardDemo from './FlashcardDemo';

export default function Hero() {
  const { hero } = siteData;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-line pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      <ShaderBackground />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 sm:px-8 grid-cols-[minmax(0,1fr)] lg:grid-cols-[1.3fr_1fr] lg:gap-10">
        <div>
        <p className="inline-flex items-center gap-2 border-2 border-ink bg-surface px-3 py-1 font-display text-sm text-ink">
          <span aria-hidden="true" className="blink h-2.5 w-2.5 bg-accent" />
          {hero.status}
        </p>

        <ScrambleText
          id="hero-heading"
          text={hero.heading}
          className="mt-8 font-display text-[clamp(2.75rem,8.5vw,6.25rem)] font-semibold leading-[1.02]"
        />

        <HeroReveal delay={0.05}>
          <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed">
            {hero.subtitle}
          </p>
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
                className="inline-flex min-h-12 items-center gap-2 px-4 py-3 font-display text-base text-muted transition-colors hover:text-accent"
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
          <div className="flex flex-col items-start gap-6">
            {hero.avatar && (
              <img
                src={hero.avatar.src}
                alt={hero.avatar.alt}
                width="72"
                height="79"
                decoding="async"
                className="h-auto w-32 border-2 border-ink bg-surface-active [image-rendering:pixelated] shadow-[4px_4px_0_var(--border-stronger)] sm:w-40"
              />
            )}
            <FlashcardDemo />
          </div>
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
