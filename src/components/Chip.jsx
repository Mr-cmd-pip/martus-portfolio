/** Filter chip / tab. Mono caps, no radius. Pressed = inverse fill. */
export default function Chip({ pressed, children, className = '', ...rest }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={`t-label-sm min-h-11 border px-3 transition-colors duration-150 ${pressed ? 'border-inverse bg-inverse text-on-inverse' : 'border-control text-ink hover:bg-surface'} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
