import { useState } from 'react';
import { siteData } from '../data/portfolio';
import Button from './Button';
import ContactForm from './ContactForm';
import Section from './Section';
import StatusBadge from './StatusBadge';

export default function Contact() {
  const { contact, hero } = siteData;
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };
  return (
    <Section id="contact" num="09 — Contact" title="Contact">
      <div className="grid-12 gap-y-12">
        <div className="col-span-4 flex flex-col gap-8 sm:col-span-12 md:col-span-5">
          <StatusBadge>Open to internships</StatusBadge>
          <h3 className="t-h2">{contact.heading}</h3>
          <p className="t-lg text-muted">{contact.description}</p>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <Button onClick={copy} magnetic>{copied ? 'Copied ✓' : 'Copy email'}</Button>
            <Button href={`mailto:${contact.email}`} variant="secondary">Open mail app</Button>
          </div>
          <p className="sr-only" role="status">{copied ? 'Email address copied' : ''}</p>
          <p className="t-label-sm text-muted">{contact.email}</p>
          <ul className="border-t border-line">
            {contact.socials.map((s) => (
              <li key={s.name} className="border-b border-line">
                <a href={s.url} target="_blank" rel="noopener" className="flex min-h-12 items-center justify-between gap-4 py-2">
                  <span className="t-base font-medium"><span className="link-u">{s.name}</span><span className="sr-only"> (opens in a new tab)</span></span>
                  <span className="t-label-sm text-muted">{s.handle} ↗</span>
                </a>
              </li>
            ))}
            <li className="border-b border-line">
              <a href={hero.resumeUrl} target="_blank" rel="noopener" className="flex min-h-12 items-center justify-between py-2">
                <span className="t-base font-medium"><span className="link-u">Resume</span></span>
                <span className="t-label-sm text-muted">PDF ↗</span>
              </a>
            </li>
          </ul>
        </div>
        <div className="col-span-4 sm:col-span-12 md:col-span-6 md:col-start-7">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
