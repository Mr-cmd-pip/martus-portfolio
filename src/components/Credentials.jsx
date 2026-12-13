import { Link } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import Section from './Section';
import SpecTable from './SpecTable';

/** Leadership roles and certifications. A Dates column appears only if at least one row has a date. */
export default function Credentials() {
  const { leadership, certifications } = siteData;
  const leadDates = leadership.some((l) => l.dates);
  const certDates = certifications.some((c) => c.issuedDate);
  return (
    <Section id="credentials" num="05 — Credentials" title="Credentials">
      <div className="flex flex-col gap-16">
        <div className="flex flex-col gap-4">
          <h3 className="t-label">Leadership</h3>
          <SpecTable
            label="Leadership roles"
            columns={[
              { key: 'role', label: 'Role', span: 4, strong: true },
              { key: 'project', label: 'Project', span: 2, render: (r) => (r.projectId ? <Link to={`/work/${r.projectId}`} className="inline-flex min-h-11 items-center"><span className="link-u">{r.project}</span></Link> : r.project) },
              { key: 'detail', label: 'Focus', span: leadDates ? 4 : 6 },
              ...(leadDates ? [{ key: 'dates', label: 'Dates', span: 2 }] : []),
            ]}
            rows={leadership}
          />
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="t-label">Certifications</h3>
          <SpecTable
            label="Certifications"
            columns={[
              { key: 'title', label: 'Title', span: 5, strong: true },
              { key: 'issuer', label: 'Issuer', span: certDates ? 3 : 5 },
              ...(certDates ? [{ key: 'issuedDate', label: 'Issued', span: 2 }] : []),
              {
                key: 'verify',
                label: 'Verify',
                span: 2,
                render: (r) => (
                  <a href={r.credentialUrl} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-medium text-ink">
                    <span className="link-u">Verify ↗</span>
                    <span className="sr-only"> {r.title} credential (opens in a new tab)</span>
                  </a>
                ),
              },
            ]}
            rows={certifications}
          />
        </div>
      </div>
    </Section>
  );
}
