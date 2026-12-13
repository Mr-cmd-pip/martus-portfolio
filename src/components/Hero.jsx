import { siteData } from '../data/portfolio';
import Button from './Button';
import GithubGraph from './GithubGraph';
import LocalTime from './LocalTime';
import RotatingRoles from './RotatingRoles';
import StatusBadge from './StatusBadge';

/** Type-led hero: status and local time, the name as a display headline, roles, intro, calls to action, GitHub contributions. */
export default function Hero() {
  const { heading, status, roles, subtitle, primaryCta, secondaryCta, resumeUrl } = siteData.hero;
  const words = heading.split(' ');
  return (
    <section aria-label="Introduction" className="page flex flex-col gap-10 py-12 md:gap-12 md:py-16">
      <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" style={{ '--i': 0 }}>
        <StatusBadge>{status}</StatusBadge>
        <LocalTime />
      </div>
      <h1 className="t-display" aria-label={heading}>
        {words.map((w, i) => (
          <span key={w} aria-hidden="true" className="reveal inline-block" style={{ '--i': i + 1 }}>
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </h1>
      <div className="grid-12 gap-y-12">
        <div className="reveal col-span-4 flex flex-col gap-8 sm:col-span-12 md:col-span-6" style={{ '--i': 4 }}>
          <RotatingRoles roles={roles} />
          <p className="t-lg max-w-[40rem] text-muted">{subtitle}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button href={primaryCta.href} magnetic>{primaryCta.label}</Button>
            <Button href={secondaryCta.href} variant="secondary" magnetic>{secondaryCta.label}</Button>
            <Button href={resumeUrl} variant="link" target="_blank" rel="noopener">Resume (PDF)</Button>
          </div>
        </div>
        <div className="reveal col-span-4 sm:col-span-12 md:col-span-5 md:col-start-8" style={{ '--i': 5 }}>
          <GithubGraph />
        </div>
      </div>
    </section>
  );
}
