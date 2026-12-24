import Img from './Img';

/** A screenshot that opens in the lightbox, with a caption. */
export default function Figure({ src, alt, caption, onOpen, sizes = '(min-width: 1024px) 60vw, 100vw', priority = false, portrait = false, className = '' }) {
  return (
    <figure className={`flex flex-col gap-2 ${className}`}>
      <button type="button" onClick={(e) => onOpen(src, e.currentTarget)} className="group block w-full cursor-zoom-in overflow-hidden border border-line bg-surface text-left">
        <Img src={src} alt={alt} sizes={portrait ? '240px' : sizes} priority={priority} className="zoom h-auto w-full" />
        <span className="sr-only">View larger</span>
      </button>
      {caption && <figcaption className="t-label-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
