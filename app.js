/* app.js: homepage Resolution Engine (ARIA tablist with automatic activation, illustrative example, Start over).
   Without JS, all four stages render as an ordered list. No timers, no network calls. */
(function () {
  'use strict';
  var engine = document.querySelector('[data-engine]');
  if (!engine) return;
  var tablist = engine.querySelector('[role="tablist"]');
  var tabs = Array.prototype.slice.call(engine.querySelectorAll('[role="tab"]'));
  var panels = Array.prototype.slice.call(engine.querySelectorAll('.stage-panel'));
  var reset = engine.querySelector('[data-engine-reset]');
  var list = engine.querySelector('.stage-panels');
  var exampleOpen = false;
  var current = 0;

  engine.classList.add('is-enhanced');
  tablist.hidden = false;
  list.setAttribute('role', 'presentation');
  Array.prototype.forEach.call(list.children, function (li) { li.setAttribute('role', 'presentation'); });
  panels.forEach(function (p, i) {
    p.setAttribute('role', 'tabpanel');
    p.setAttribute('aria-labelledby', tabs[i].id);
    p.setAttribute('tabindex', '0');
    p.hidden = i !== 0;
    var d = p.querySelector('details');
    d.addEventListener('toggle', function () {
      if (i !== current) return;
      exampleOpen = d.open;
      updateReset();
    });
  });
  if (reset) reset.hidden = false;

  function updateReset() {
    if (!reset) return;
    var atStart = current === 0 && !exampleOpen;
    reset.setAttribute('aria-disabled', atStart ? 'true' : 'false');
  }

  function select(i, focus) {
    if (i === current && !focus) return;
    tabs.forEach(function (t, k) {
      var on = k === i;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (p, k) {
      var on = k === i;
      p.hidden = !on;
      if (on) {
        p.querySelector('details').open = exampleOpen;
        p.classList.remove('is-entering'); void p.offsetWidth; p.classList.add('is-entering');
      }
    });
    current = i;
    if (focus) tabs[i].focus();
    updateReset();
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i); });
    t.addEventListener('keydown', function (e) {
      var n = tabs.length, next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % n;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + n) % n;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = n - 1;
      if (next !== null) { e.preventDefault(); select(next, true); }
    });
  });

  if (reset) reset.addEventListener('click', function () {
    if (reset.getAttribute('aria-disabled') === 'true') return;
    exampleOpen = false;
    current = -1;
    select(0, true);
  });
  updateReset();
})();
