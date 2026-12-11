import { siteData } from '../data/portfolio';

export default function About() {
  const { about } = siteData;

  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="border-b border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            {about.photo && (
              <img
                src={about.photo.src}
                alt={about.photo.alt}
                width="720"
                height="788"
                loading="lazy"
                decoding="async"
                className="mb-8 w-48 rounded-2xl bg-media sm:w-60"
              />
            )}
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">About</p>
              <h2
                id="about-heading"
                className="font-display text-4xl leading-tight text-ink sm:text-5xl"
              >
                {about.heading}
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div>
              <div className="space-y-5 text-base leading-relaxed text-muted sm:text-[1.0625rem]">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <dl className="mt-10 divide-y divide-line border-y border-line">
                {about.focusItems.map((item) => (
                  <div
                    key={item.label}
                    className="grid gap-1.5 py-4 sm:grid-cols-3 sm:gap-6"
                  >
                    <dt className="text-sm font-medium text-muted">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-ink sm:col-span-2">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
