import { useRef, useState } from 'react';
import { siteData } from '../data/portfolio';
import Button from './Button';
import Section from './Section';

const Arrow = () => <span aria-hidden="true" className="arrow">↗</span>;

/** The closing section: the email address set large, copy and mail actions, the résumé and the profiles. */
export default function Contact() {
  const { contact, hero } = siteData;
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };
  return (
    <Section id="contact" title="Contact">
      <div className="flex flex-col gap-8">
        <h3 className="t-h1 max-w-[16ch] text-balance">{contact.heading}</h3>
        <p className="t-lg max-w-[38rem] text-muted">{contact.description}</p>
        <p className="border-y border-ink py-5">
          <a href={`mailto:${contact.email}`} className="font-display text-[clamp(1.125rem,5.6vw,4.5rem)] font-medium leading-tight tracking-tight [overflow-wrap:anywhere]">
            <span className="link-u">{contact.email}</span>
          </a>
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button onClick={copy} magnetic>{copied ? 'Copied ✓' : 'Copy email'}</Button>
          <Button href={`mailto:${contact.email}`} variant="secondary">Open mail app</Button>
          <Button href={hero.resumeUrl} variant="secondary" target="_blank" rel="noopener">Résumé (PDF)</Button>
        </div>
        <p className="sr-only" role="status">{copied ? 'Email address copied' : ''}</p>
        <ul aria-label="Profiles" className="t-label flex flex-wrap gap-x-8">
          {contact.socials.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5">
                <span className="link-u">{s.name}</span><span className="sr-only"> (opens in a new tab)</span><Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
