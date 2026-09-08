/* ═══════════════════════════════════════════════════════════════
   theme.js — light / dark toggle.
   The actual theme is applied synchronously by a tiny inline script
   in <head> (before first paint, so there's no flash). This file
   just exposes the toggle action and keeps it persisted.
═══════════════════════════════════════════════════════════════ */
(function () {
  var KEY = 'olp_theme';

  function current() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  window.toggleTheme = function () {
    var next = current() === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem(KEY, next); } catch (e) {}
  };
})();
