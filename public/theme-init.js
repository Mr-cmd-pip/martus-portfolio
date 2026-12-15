try {
  var t = localStorage.getItem('theme');
  if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
} catch (e) {}
// Load-time intro: only on the home page, once per session, never under reduced motion. HeroIntro takes over from here.
try {
  if (location.pathname === '/' && !sessionStorage.getItem('intro-seen') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.dataset.intro = 'pending';
  }
} catch (e) {}
