try {
  var t = localStorage.getItem('theme');
  if (['light', 'dark', 'green', 'amber'].indexOf(t) < 0) t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
} catch (e) {}
try {
  if (!sessionStorage.getItem('booted') && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.dataset.boot = '1';
} catch (e) {}
