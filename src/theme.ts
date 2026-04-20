export const THEME_JS = `(function() {
  var KEY = 'naafiri-theme';
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  if (stored === 'light' || stored === 'dark') {
    root.setAttribute('data-theme', stored);
  }
  function prefers() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.addEventListener('click', function(e) {
    var t = e.target;
    while (t && t !== document.body) {
      if (t.hasAttribute && t.hasAttribute('data-theme-toggle')) {
        var current = root.getAttribute('data-theme') || prefers();
        var next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem(KEY, next); } catch (err) {}
        return;
      }
      t = t.parentNode;
    }
  });
  document.addEventListener('click', function(e) {
    var facade = e.target && e.target.closest && e.target.closest('.video-facade[data-youtube-id]');
    if (!facade) return;
    e.preventDefault();
    var id = facade.getAttribute('data-youtube-id');
    if (!id) return;
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('loading', 'lazy');
    iframe.setAttribute('title', facade.getAttribute('aria-label') || 'YouTube video');
    iframe.style.width = '100%';
    iframe.style.aspectRatio = '16 / 9';
    iframe.style.border = '0';
    iframe.style.display = 'block';
    facade.replaceWith(iframe);
  });
})();`;
