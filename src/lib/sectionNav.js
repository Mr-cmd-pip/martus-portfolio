/**
 * Section navigation as a slide: going down the page the old view lifts away and the new one rises
 * in; going up, the reverse (CSS in index.css, keyed on html[data-nav]). Uses the View Transitions
 * API, so no animation library. Without it, or with reduced motion, it falls back to a plain scroll.
 */
let seq = 0;

export function goToSection(target, { push = true } = {}) {
  const html = document.documentElement;
  const id = target.id;
  const token = ++seq;
  if (push && location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);

  const margin = parseFloat(getComputedStyle(html).scrollPaddingTop) || 0;
  const top = target.getBoundingClientRect().top;
  const finish = () => target.focus({ preventScroll: true });
  if (Math.abs(top - margin) < 4) return finish();

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || typeof document.startViewTransition !== 'function') {
    target.scrollIntoView({ block: 'start', behavior: reduce ? 'instant' : 'smooth' });
    return finish();
  }

  html.dataset.nav = top > 0 ? 'down' : 'up';
  const transition = document.startViewTransition(() => {
    // Instant, so the new snapshot is taken at the destination, not mid-scroll.
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  transition.updateCallbackDone.then(finish).catch(() => {});
  transition.finished.finally(() => {
    if (token === seq) delete html.dataset.nav;
  });
}

/** Intercepts in-page links to sections of <main>; returns the cleanup. */
export function installSectionLinks() {
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest?.('a[href^="#"]');
    const id = link ? decodeURIComponent(link.getAttribute('href').slice(1)) : '';
    const target = id && document.getElementById(id);
    // Only page sections: the skip link and anything else keep native behaviour.
    if (!target || target.tagName !== 'SECTION') return;
    e.preventDefault();
    goToSection(target);
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
