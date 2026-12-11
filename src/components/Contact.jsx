import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { siteData } from '../data/portfolio';
import { Magnetic } from './MotionPrimitives';

export default function Contact() {
  const { contact } = siteData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable; mailto link remains directly usable
    }
  };

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-heading">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="term">
          <p aria-hidden="true" className="font-display text-accent">
            $ contact --open
          </p>
          <h2 id="contact-heading" className="mt-3 font-display text-3xl leading-tight text-ink sm:text-5xl">
            {contact.heading}
          </h2>
          <p className="mt-4 max-w-[56ch] text-muted">{contact.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic className="max-w-full">
              <a href={`mailto:${contact.email}`} className="btn btn-primary max-w-full">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="break-all py-2 text-left leading-tight">{contact.email}</span>
              </a>
            </Magnetic>

            <button type="button" onClick={handleCopyEmail} className="btn btn-secondary">
              {/* Feedback: the check pops in when the copy succeeds */}
              <motion.span
                key={copied ? 'copied' : 'copy'}
                initial={copied ? { opacity: 0, scale: 0.6 } : false}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
                )}
              </motion.span>
              <span>{copied ? 'Copied' : 'Copy email'}</span>
            </button>
          </div>

          {/* Pre-rendered live region for screen reader copy confirmation */}
          <p className="sr-only" role="status" aria-live="polite">
            {copied ? `Copied ${contact.email} to clipboard.` : ''}
          </p>

          <p aria-hidden="true" className="mt-10 font-display text-accent">
            $ ls ./elsewhere
          </p>
          <ul role="list" className="mt-3 grid gap-3 sm:grid-cols-3">
            {contact.socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-14 items-center justify-between gap-3 border-2 border-ink px-3 py-2 transition-colors hover:bg-ink hover:text-canvas"
                >
                  <span className="min-w-0">
                    <span className="block font-display text-lg">{social.name}</span>
                    <span className="block truncate text-sm opacity-75">{social.handle}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p aria-hidden="true" className="mt-6 font-display text-accent">
            $ <span className="boot-cursor" />
          </p>
        </div>
      </div>
    </section>
  );
}
