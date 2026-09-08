/* ═══════════════════════════════════════════════════════════════
   router.js — connects every screen to the browser's back/forward
   buttons using the History API. Purely additive: it wraps the
   existing navigation functions from script.js (goTo, selectChapter,
   openSubject, openPlayer) rather than replacing any app logic.

   URL scheme (hash-based, no server routing needed):
     #/login
     #/batches
     #/subjects
     #/lectures/<subjectId>/<chapterIdx>
     #/player/<subjectId>/<chapterIdx>/<lectureNum>
═══════════════════════════════════════════════════════════════ */
(function () {
  var SUPPRESS = false; // true while replaying a popstate, so we don't re-push history

  function buildHash(page) {
    if (page === 'lectures') {
      var sid = (typeof activeSubjectId !== 'undefined' && activeSubjectId) ? activeSubjectId : '';
      var cidx = (typeof activeChapterIdx !== 'undefined') ? activeChapterIdx : 0;
      return '#/lectures/' + encodeURIComponent(sid) + '/' + cidx;
    }
    if (page === 'player') {
      var sid2 = (typeof activeSubjectId !== 'undefined' && activeSubjectId) ? activeSubjectId : '';
      var cidx2 = (typeof activeChapterIdx !== 'undefined') ? activeChapterIdx : 0;
      var lnum = (typeof currentLecture !== 'undefined' && currentLecture) ? currentLecture.num : 0;
      return '#/player/' + encodeURIComponent(sid2) + '/' + cidx2 + '/' + lnum;
    }
    return '#/' + page;
  }

  function wrap(name, after) {
    if (typeof window[name] !== 'function' || window[name].__routed) return;
    var orig = window[name];
    var wrapped = function () {
      var result = orig.apply(this, arguments);
      if (!SUPPRESS) after.apply(this, arguments);
      return result;
    };
    wrapped.__routed = true;
    window[name] = wrapped;
  }

  function init() {
    wrap('goTo', function (page) {
      var el = document.getElementById(page + 'Page');
      // goTo already ran by the time we get here, so every page shows
      // 'active' on the target — use the previous history entry's page
      // (if any) to decide push vs replace instead.
      var url = buildHash(page);
      var lastPage = history.state && history.state.page;
      if (lastPage === page) history.replaceState({ page: page }, '', url);
      else history.pushState({ page: page }, '', url);
    });

    wrap('selectChapter', function () {
      history.replaceState({ page: 'lectures' }, '', buildHash('lectures'));
    });

    window.addEventListener('popstate', function (e) {
      var hash = location.hash || '#/login';
      SUPPRESS = true;
      try { applyRoute(hash); } finally { SUPPRESS = false; }
    });

    if (!history.state) {
      history.replaceState({ page: 'login' }, '', '#/login');
    }
  }

  function applyRoute(hash) {
    var parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    var page = parts[0] || 'login';
    var loggedIn = typeof currentUser !== 'undefined' && !!currentUser;

    if (page !== 'login' && !loggedIn) { window.goTo('login'); return; }

    if (page === 'lectures' && typeof openSubject === 'function') {
      var sid = decodeURIComponent(parts[1] || '');
      var cidx = parseInt(parts[2], 10) || 0;
      if (sid) {
        openSubject(sid);
        if (cidx && typeof selectChapter === 'function') selectChapter(cidx);
      } else {
        window.goTo('subjects');
      }
      return;
    }
    if (page === 'player' && typeof openPlayer === 'function') {
      var sid2 = decodeURIComponent(parts[1] || '');
      var cidx2 = parseInt(parts[2], 10) || 0;
      var lnum = parseInt(parts[3], 10) || 0;
      if (sid2) openPlayer(sid2, cidx2, lnum);
      else window.goTo('subjects');
      return;
    }
    if (page === 'login' || page === 'batches' || page === 'subjects') {
      window.goTo(page);
      return;
    }
    window.goTo(loggedIn ? 'batches' : 'login');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
