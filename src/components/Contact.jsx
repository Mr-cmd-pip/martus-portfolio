import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { siteData } from '../data/portfolio';
import { Magnetic, Reveal } from './MotionPrimitives';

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
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <h2
                id="contact-heading"
                className="font-display text-3xl font-semibold leading-tight text-ink sm:text-5xl"
              >
                {contact.heading}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {contact.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic className="max-w-full">
                  <a
                    href={`mailto:${contact.email}`}
                    className="btn btn-primary max-w-full"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{contact.email}</span>
                  </a>
                </Magnetic>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-secondary"
                >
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
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pt-8">
            <Reveal delay={0.08}>
              <h3 className="text-xs font-medium text-muted">
                Elsewhere
              </h3>
              <ul
                role="list"
                className="mt-4 divide-y divide-line border-y border-line"
              >
                {contact.socials.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-14 items-center justify-between py-3 transition-colors"
                    >
                      <div>
                        <span className="block text-sm font-medium text-ink transition-colors group-hover:text-accent">
                          {social.name}
                        </span>
                        <span className="block font-mono text-xs text-muted">
                          {social.handle}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-muted"
                        aria-hidden="true"
                      />
                    </a>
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
