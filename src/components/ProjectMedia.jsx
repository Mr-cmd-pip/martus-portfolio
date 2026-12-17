/** Screenshot slot, 16:10 unless `aspect` says otherwise. Fixed aspect ratio so images never shift layout. */
export default function ProjectMedia({ project, className = '', aspect = 'aspect-[16/10]', eager = false, sizes = '(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw' }) {
  return (
    <div className={`relative ${aspect} overflow-hidden border border-line bg-surface ${className}`}>
      {project.screenshot ? (
        <img
          src={project.screenshot}
          srcSet={`${project.screenshot.replace('.webp', '-640.webp')} 640w, ${project.screenshot} 1200w`}
          sizes={sizes}
          alt={project.screenshotAlt}
          width="1200"
          height="750"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover"
          style={{ objectPosition: project.screenshotPosition ?? 'top' }}
        />
      ) : (
        <div role="img" aria-label={`Placeholder cover for ${project.title}`} className="shelf-ph relative grid h-full place-items-center" style={{ '--accent': project.accent }}>
          <span aria-hidden="true" className="font-display text-[clamp(4rem,10vw,6rem)] font-medium leading-none tracking-tight" style={{ color: 'color-mix(in srgb, var(--accent) 55%, var(--c-ink))' }}>{project.title[0]}</span>
          <span className="t-label-sm absolute bottom-2 left-3 text-muted">Placeholder cover · screenshot coming soon</span>
        </div>
      )}
    </div>
  );
}
