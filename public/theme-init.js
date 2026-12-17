try {
  var t = localStorage.getItem('theme');
  if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
} catch (e) {}
// Load-time intro: home page only, once per browser session (intro-seen). sessionStorage intro-off is a switch for automated tests. HeroIntro takes over from here. Reduced motion gets a short fade instead.
try {
  if (location.pathname === '/' && !sessionStorage.getItem('intro-off') && !sessionStorage.getItem('intro-seen')) {
    document.documentElement.dataset.intro = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'reduced' : 'pending';
    sessionStorage.setItem('intro-seen', '1');
  }
} catch (e) {}
