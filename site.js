/* site.js: shared capsule nav behavior for every page (menu disclosure, current section, footer year). */
(function () {
  'use strict';
  var btn = document.querySelector('.menu-btn');
  var panel = document.getElementById('menu-panel');
  function setOpen(open, returnFocus) {
    if (!btn || !panel) return;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var label = btn.querySelector('.menu-label');
    if (label) label.textContent = open ? 'Close' : 'Menu';
    panel.hidden = !open;
    if (!open && returnFocus) btn.focus();
  }
  if (btn && panel) {
    btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') setOpen(false, true);
    });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    panel.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !panel.contains(e.relatedTarget) && e.relatedTarget !== btn) setOpen(false);
    });
    document.addEventListener('click', function (e) {
      if (btn.getAttribute('aria-expanded') === 'true' && !panel.contains(e.target) && !btn.contains(e.target)) setOpen(false);
    });
    window.matchMedia('(min-width: 900px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
  }

  // Current section marker (homepage only: links with data-nav whose target exists here)
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[data-nav]'));
  var targets = links.map(function (a) { return document.getElementById(a.getAttribute('data-nav')); });
  if ('IntersectionObserver' in window && targets.every(Boolean) && location.pathname.replace(/index\.html$/, '') === '/') {
    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
      var current = null;
      targets.forEach(function (t) { if (visible[t.id]) current = current || t.id; });
      links.forEach(function (a) {
        if (a.getAttribute('data-nav') === current) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  }

  var y = document.querySelectorAll('[data-year]');
  for (var i = 0; i < y.length; i++) y[i].textContent = String(new Date().getFullYear());
})();
