(function () {
  try {
    var saved = localStorage.getItem('smatpren-theme');
    var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0d0f11' : '#f3f1ec');
  } catch {
    document.documentElement.dataset.theme = 'light';
  }
})();
