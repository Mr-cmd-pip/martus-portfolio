import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/portfolio';

export default function Certifications() {
  return (
    <section
      id="certifications"
      tabIndex={-1}
      aria-labelledby="certifications-heading"
      className="border-b border-line py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div>
              <h2
                id="certifications-heading"
                className="font-display text-4xl leading-tight text-ink sm:text-5xl"
              >
                Leadership &amp; certifications
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Team roles from my projects, plus foundational certifications in C, cloud, AI, and cybersecurity.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">Leadership</h3>
            <ul role="list" className="mb-12 divide-y divide-line border-y border-line">
              {siteData.leadership.map((item) => (
                <li key={item.project} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <p className="font-display text-2xl text-ink">{item.role}</p>
                    {item.dates && <p className="font-mono text-xs text-muted">{item.dates}</p>}
                  </div>
                  <p className="mt-0.5 text-sm text-muted">
                    {item.project}. {item.detail}
                  </p>
                </li>
              ))}
            </ul>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">Certifications</h3>
            <div>
              <ul
                role="list"
                className="divide-y divide-line border-y border-line"
              >
                {siteData.certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <h3 className="font-display text-xl text-ink">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-muted">
                        {cert.issuer}
                        {cert.issuedDate ? `, ${cert.issuedDate}` : ''}
                      </p>
                    </div>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 self-start text-sm font-medium text-muted transition-colors hover:text-accent sm:self-center"
                      >
                        <span>Verify</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
