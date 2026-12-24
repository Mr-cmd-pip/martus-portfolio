import images from '../data/images.json';

/** A project screenshot with AVIF and WebP variants and real dimensions, from data/images.json (see scripts/images.mjs). */
export default function Img({ src, alt, sizes = '100vw', eager = false, priority = false, ...rest }) {
  const m = images[src];
  const set = (ext) => m?.files.map(([w, name]) => `/images/projects/${name}.${ext} ${w}w`).join(', ');
  return (
    <picture className="contents">
      {m && <source type="image/avif" srcSet={set('avif')} sizes={sizes} />}
      <img
        src={src}
        srcSet={set('webp')}
        sizes={m ? sizes : undefined}
        alt={alt}
        width={m?.w}
        height={m?.h}
        loading={eager || priority ? 'eager' : 'lazy'}
        decoding="async"
        {...(priority ? { fetchpriority: 'high' } : {})}
        {...rest}
      />
    </picture>
  );
}
