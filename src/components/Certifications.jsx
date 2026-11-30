import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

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
            <Reveal>
              <h2
                id="certifications-heading"
                className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl"
              >
                Certifications
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Completed foundational certifications across C programming, cloud architecture, artificial intelligence, and cybersecurity.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.05}>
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
                      <h3 className="font-display text-base font-medium text-ink sm:text-lg">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-muted">
                        {cert.issuer}
                        {cert.issuedDate ? ` · ${cert.issuedDate}` : ''}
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
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
