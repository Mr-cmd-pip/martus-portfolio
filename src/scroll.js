// One place for in-page navigation: smooth scroll, then a clean /section URL via replaceState (no hash, no history entry).
export const SECTIONS = ['about', 'projects', 'skills', 'credentials', 'contact'];
export const isHomePath = (p) => p === '/' || SECTIONS.includes(p.slice(1));
export const sectionOf = (p) => (SECTIONS.includes(p.slice(1)) ? p.slice(1) : '');

let lenis; // set by SmoothScroll on fine-pointer devices; otherwise native smooth scroll is used
export const setLenis = (l) => { lenis = l; };
export const getLenis = () => lenis;

/** id '' means top. Returns false when the section is not on the page. */
export function scrollToSection(id) {
  const el = id ? document.getElementById(id) : null;
  if (id && !el) return false;
  if (lenis) {
    lenis.resize(); // its cached page height can be stale, which stops the jump short
    lenis.scrollTo(el ?? 0);
  }
  else {
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (el) el.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }
  history.replaceState(history.state, '', id ? `/${id}` : '/');
  return true;
}

/** Click handler for same-page links ('/', '/about', ...) while on the home page. Router links already call preventDefault. */
export function onDocumentClick(event) {
  const a = event.target instanceof Element && event.target.closest('a[href]');
  if (!a || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || a.target) return;
  if (a.getAttribute('href') === '#main-content') { // skip link: move focus, keep the URL clean
    event.preventDefault();
    document.getElementById('main-content')?.focus();
    return;
  }
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || !isHomePath(location.pathname) || !isHomePath(url.pathname) || url.hash) return;
  if (scrollToSection(sectionOf(url.pathname))) event.preventDefault();
}
