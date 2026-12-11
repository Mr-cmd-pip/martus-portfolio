import { useState } from 'react';
import { siteData } from '../data/portfolio';

export default function Footer() {
  const facts = siteData.footer?.facts ?? [];
  const [factIndex, setFactIndex] = useState(0);
  const [announce, setAnnounce] = useState('');

  const showNextFact = () => {
    const next = (factIndex + 1) % facts.length;
    setFactIndex(next);
    setAnnounce(facts[next]);
  };

  return (
    <footer className="py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {siteData.brand.fullName}
          <br />
          {siteData.brand.location}
        </p>

        {facts.length > 1 && (
          <>
            <button
              type="button"
              onClick={showNextFact}
              title="Another fact"
              className="inline-flex min-h-10 items-center self-start text-left text-muted transition-colors hover:text-ink sm:self-auto"
            >
              {facts[factIndex]}
            </button>
            <p className="sr-only" role="status" aria-live="polite">
              {announce}
            </p>
          </>
        )}

        <a
          href="#top"
          className="inline-flex min-h-10 items-center self-start font-display text-muted underline decoration-2 underline-offset-4 transition-colors hover:text-accent sm:self-auto"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
