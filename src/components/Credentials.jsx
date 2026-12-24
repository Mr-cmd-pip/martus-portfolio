import { siteData } from '../data/portfolio';
import Section from './Section';

/** Certifications, newest first. Project roles live in the About timeline. */
export default function Credentials() {
  const { certifications } = siteData;
  return (
    <Section id="credentials" title="Credentials">
      <ul aria-label="Certifications">
        {certifications.map((c) => (
          <li key={c.title} className="border-t border-line last:border-b">
            <a href={c.credentialUrl} target="_blank" rel="noopener" className="grid-12 min-h-11 items-baseline gap-y-1 py-4 transition-colors hover:bg-surface focus-visible:bg-surface">
              <span className="t-label col-span-4 text-muted sm:col-span-3 md:col-span-3">{c.issuedDate}</span>
              <strong className="t-h3 col-span-4 sm:col-span-9 md:col-span-5">{c.title}</strong>
              <span className="t-base col-span-2 text-muted sm:col-span-6 sm:col-start-4 md:col-span-2 md:col-start-auto">{c.issuer}</span>
              <span className="t-label col-span-2 text-right sm:col-span-3 md:col-span-2">
                <span className="link-u">Verify</span> <span aria-hidden="true" className="arrow">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
