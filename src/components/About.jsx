import { siteData } from '../data/portfolio';

/** About as a system-info window: portrait on the left, key/value facts on the right. */
export default function About() {
  const { about } = siteData;

  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
          {about.photo && (
            <img
              src={about.photo.src}
              alt={about.photo.alt}
              width="72"
              height="79"
              loading="lazy"
              decoding="async"
              className="h-auto w-48 self-start border-2 border-ink bg-surface-active [image-rendering:pixelated] shadow-[5px_5px_0_var(--border-stronger)] sm:w-60"
            />
          )}

          <div className="min-w-0">
            <p aria-hidden="true" className="font-display text-lg text-accent">
              matthew@martus-os
            </p>
            <h2 id="about-heading" className="mt-1 font-display text-3xl leading-tight text-ink sm:text-4xl">
              {about.heading}
            </h2>

            <dl className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-[max-content_1fr]">
              {about.focusItems.map((item) => (
                <div key={item.label} className="contents">
                  <dt className="font-display text-accent">{item.label}</dt>
                  <dd className="mb-2 text-ink sm:mb-0">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 max-w-[62ch] space-y-4 border-t-2 border-dashed border-line pt-6 text-muted">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
