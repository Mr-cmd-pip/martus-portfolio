import { Link } from 'react-router-dom';
import { Magnetic } from './MotionPrimitives';

const base = 'group inline-flex min-h-12 w-full items-center justify-center gap-2 sm:w-auto text-base font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40';
const variants = {
  primary: 'border border-inverse bg-inverse px-6 py-3 text-on-inverse',
  secondary: 'border border-ink px-6 py-3 text-ink hover:bg-surface',
  link: 'justify-start py-3 text-ink sm:justify-center',
};

/** Primary / secondary / link. Renders an <a> when href is given. Arrow slides in on hover (150ms) without shifting layout; pass arrow={false} to omit it. */
export default function Button({ variant = 'primary', href, to, magnetic = false, arrow = true, children, className = '', ...rest }) {
  const Tag = to ? Link : href ? 'a' : 'button';
  const props = to ? { to, ...rest } : href ? { href, ...rest } : { type: 'button', ...rest };
  const el = (
    <Tag className={`${base} ${variants[variant]} ${className}`} {...props}>
      <span className={variant === 'link' ? 'link-u' : ''}>{children}</span>
      {variant !== 'link' && arrow && (
        <span aria-hidden="true" className="-ml-2 w-2 -translate-x-1 opacity-0 transition duration-150 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
          →
        </span>
      )}
    </Tag>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
