try {
  var t = localStorage.getItem('theme');
  if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
} catch (e) {}
// Load-time intro: home page only, once per browser session (intro-seen), not on phones (under 640px) or with Save-Data. sessionStorage intro-off is a switch for automated tests. HeroIntro takes over from here. Reduced motion gets a short fade instead.
try {
  var small = matchMedia('(max-width: 639px)').matches || (navigator.connection && navigator.connection.saveData); // phones and Save-Data go straight to the work: the intro would delay LCP
  if (!small && location.pathname === '/' && !sessionStorage.getItem('intro-off') && !sessionStorage.getItem('intro-seen')) {
    document.documentElement.dataset.intro = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'reduced' : 'pending';
    sessionStorage.setItem('intro-seen', '1');
  }
} catch (e) {}
