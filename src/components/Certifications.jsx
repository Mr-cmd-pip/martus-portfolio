import { ArrowUpRight, FileBadge, FileText, Folder } from 'lucide-react';
import { siteData } from '../data/portfolio';

function FolderHead({ name, count }) {
  return (
    <div className="flex items-center gap-2 border-b-2 border-ink bg-surface-soft px-3 py-2 font-display text-ink">
      <Folder className="h-4 w-4 text-accent" aria-hidden="true" />
      <h3>{name}</h3>
      <span className="ml-auto text-sm text-muted">{count} items</span>
    </div>
  );
}

/** Leadership and certifications as two folders in a file explorer. */
export default function Certifications() {
  return (
    <section id="certifications" tabIndex={-1} aria-labelledby="certifications-heading">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <h2 id="certifications-heading" className="font-display text-3xl text-ink sm:text-4xl">
          Leadership &amp; certifications
        </h2>
        <p className="mt-3 max-w-[60ch] text-muted">
          Team roles from my projects, plus foundational certifications in C, cloud, AI, and cybersecurity.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="min-w-0 border-2 border-ink">
            <FolderHead name="leadership" count={siteData.leadership.length} />
            <ul role="list">
              {siteData.leadership.map((item) => (
                <li key={item.project} className="file-row">
                  <FileText className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-display text-lg text-ink">{item.role}</p>
                    <p className="text-sm text-muted">
                      {item.project}. {item.detail}
                    </p>
                    {item.dates && <p className="text-sm text-muted">{item.dates}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 border-2 border-ink">
            <FolderHead name="certifications" count={siteData.certifications.length} />
            <ul role="list">
              {siteData.certifications.map((cert) => (
                <li key={cert.title} className="file-row">
                  <FileBadge className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg text-ink">{cert.title}</p>
                    <p className="text-sm text-muted">
                      {cert.issuer}
                      {cert.issuedDate ? `, ${cert.issuedDate}` : ''}
                    </p>
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 shrink-0 items-center gap-1 font-display text-sm text-ink underline decoration-2 underline-offset-4 hover:text-accent"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only"> {cert.title} (opens in a new tab)</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
