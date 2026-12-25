import Img from './Img';

/** Screenshot slot, 16:10 unless `aspect` says otherwise. Fixed aspect ratio so images never shift layout.
 *  Without a screenshot: a ruled list from `cover`, else a typographic cover. Zooms slightly when its `.group` is hovered or focused. */
export default function ProjectMedia({ project, className = '', aspect = 'aspect-[16/10]', eager = false, sizes = '(min-width: 1024px) 45vw, 100vw' }) {
  return (
    <div className={`relative ${aspect} overflow-hidden border border-line bg-surface ${className}`}>
      {project.screenshot ? (
        <Img src={project.screenshot} alt={project.screenshotAlt} sizes={sizes} eager={eager} className="zoom h-full w-full object-cover" style={{ objectPosition: project.screenshotPosition ?? 'top' }} />
      ) : project.cover ? (
        <dl className="zoom flex h-full flex-col justify-center px-[8%]">
          {project.cover.map(([name, what]) => (
            <div key={name} className="flex flex-col gap-1 border-t border-line py-3 last:border-b">
              <dt className="t-label">{name}</dt>
              <dd className="t-label-sm text-muted">{what}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <div role="img" aria-label={`${project.title} cover`} className="shelf-ph zoom relative grid h-full place-items-center" style={{ '--accent': project.accent }}>
          <span aria-hidden="true" className="t-h2 px-6 text-center">{project.title}</span>
        </div>
      )}
    </div>
  );
}
