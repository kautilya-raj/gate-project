/* ═══════════════════════════════════════════════════════════════
   animations.js — motion layer built on anime.js (v3, global `anime`)
   Purely additive: never assumes it ran. If the CDN fails to load,
   or the user prefers reduced motion, the app looks and works
   exactly the same, just without the extra motion.
═══════════════════════════════════════════════════════════════ */
(function () {
  var HAS_ANIME = typeof window.anime === 'function';
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MOTION = HAS_ANIME && !REDUCED;

  /* ── cursor glow — smooth, lerped follow, desktop only ── */
  function initCursorGlow() {
    var glow = document.getElementById('cursorGlow');
    if (!glow || REDUCED) return;
    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var cx = tx, cy = ty;
    var shown = false;
    window.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!shown) { shown = true; glow.classList.add('on'); cx = tx; cy = ty; }
    }, { passive: true });
    (function tick() {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      glow.style.setProperty('--cx', cx + 'px');
      glow.style.setProperty('--cy', cy + 'px');
      requestAnimationFrame(tick);
    })();
  }

  /* ── the circular hero dial — segmented ring is pure CSS (see
     style.css .hero-ring); this builds and drives the two live
     parts: a handful of orbiting particles, and a centre waveform
     that reacts to touch/drag and cycles between a few patterns. ── */
  var DIAL = { bars: [], dots: [], mode: 0, raf: null, pointerActive: false, nx: 0 };

  var DIAL_PATTERNS = [
    { name: 'Pulse', fn: function (i, n, t) {
        var peak = 1 - Math.abs((i / (n - 1)) - 0.5) * 2;
        return 0.12 + peak * (0.55 + 0.45 * Math.sin(t * 2.2));
      } },
    { name: 'Wave', fn: function (i, n, t) {
        return 0.5 + 0.5 * Math.sin(t * 2 + i * 0.34);
      } },
    { name: 'Cascade', fn: function (i, n, t) {
        var phase = (t * 1.3 - i * 0.14) % (Math.PI * 2);
        return 0.1 + 0.85 * Math.max(0, Math.sin(phase));
      } },
    { name: 'Flicker', fn: function (i, n, t) {
        var step = Math.floor(t * 6);
        var s = Math.sin(i * 12.9898 + step * 78.233) * 43758.5453;
        return 0.15 + (s - Math.floor(s)) * 0.8;
      } }
  ];

  function buildHeroDial() {
    var orbit = document.getElementById('heroOrbit');
    var wave = document.getElementById('heroWave');
    if (orbit && !orbit.childElementCount) {
      var frag1 = document.createDocumentFragment();
      var count = 10;
      for (var i = 0; i < count; i++) {
        var dot = document.createElement('span');
        var angle = (i / count) * Math.PI * 2;
        dot.style.setProperty('--ox', (Math.cos(angle) * 38).toFixed(2) + '%');
        dot.style.setProperty('--oy', (Math.sin(angle) * 38).toFixed(2) + '%');
        dot.style.transform = 'translate(calc(-50% + var(--ox) + var(--px, 0px)), calc(-50% + var(--oy) + var(--py, 0px)))';
        DIAL.dots.push(dot);
        frag1.appendChild(dot);
      }
      orbit.appendChild(frag1);
      if (MOTION) {
        anime({
          targets: orbit.children,
          scale: [0.6, 1.3],
          opacity: [0.28, 0.85],
          duration: 1500,
          delay: anime.stagger(110),
          direction: 'alternate',
          loop: true,
          easing: 'easeInOutSine'
        });
      }
    }
    if (wave && !wave.childElementCount) {
      var frag2 = document.createDocumentFragment();
      var barCount = 42;
      for (var j = 0; j < barCount; j++) {
        var bar = document.createElement('span');
        var t = j / (barCount - 1);
        var peak = 1 - Math.abs(t - 0.5) * 2; // 1 at centre, 0 at the edges
        bar.style.height = (6 + peak * 78) + 'px';
        DIAL.bars.push(bar);
        frag2.appendChild(bar);
      }
      wave.appendChild(frag2);
    }
    renderDialFrame(0); // paint one static frame immediately, animated or not
  }

  function renderDialFrame(ms) {
    var t = ms / 1000;
    var n = DIAL.bars.length;
    var pattern = DIAL_PATTERNS[DIAL.mode].fn;
    for (var i = 0; i < n; i++) {
      var base = pattern(i, n, t);
      var amt = base;
      if (DIAL.pointerActive) {
        var barPos = n > 1 ? (i / (n - 1)) * 2 - 1 : 0;
        var influence = Math.max(0, 1 - Math.abs(barPos - DIAL.nx) / 0.55);
        amt = base * (1 - influence) + Math.min(1.15, base + influence * 1.3) * influence;
      }
      DIAL.bars[i].style.transform = 'scaleY(' + Math.max(0.08, amt).toFixed(3) + ')';
    }
    if (DIAL.raf) DIAL.raf = requestAnimationFrame(renderDialFrame);
  }
  function startDialLoop() { if (!DIAL.raf) DIAL.raf = requestAnimationFrame(renderDialFrame); }
  function stopDialLoop() { if (DIAL.raf) { cancelAnimationFrame(DIAL.raf); DIAL.raf = null; } }
  function resetBarsStatic() { DIAL.bars.forEach(function (b) { b.style.transform = 'scaleY(1)'; }); }

  function cyclePattern() {
    DIAL.mode = (DIAL.mode + 1) % DIAL_PATTERNS.length;
    var hint = document.getElementById('heroDialHint');
    if (hint) hint.textContent = 'Pattern: ' + DIAL_PATTERNS[DIAL.mode].name + ' — tap to reshape it';
    if (typeof window.showToast === 'function') window.showToast('◈ Pattern: ' + DIAL_PATTERNS[DIAL.mode].name);
    if (!DIAL.raf) renderDialFrame(performance.now());
  }

  /* ── wire touch / mouse / keyboard interaction onto the dial ──
     Mouse: reacts on hover alone. Touch: reacts on actual contact
     (there's no hover to trigger it otherwise). Either way, a quick
     press-and-release (no drag) cycles the pattern. ── */
  function wireHeroDial() {
    var dial = document.getElementById('heroDial');
    if (!dial || dial.__wired) return;
    dial.__wired = true;

    if (!REDUCED) startDialLoop();

    var downX = 0, downY = 0, downT = 0, dragged = false, pressed = false;

    function setPointer(e) {
      var r = dial.getBoundingClientRect();
      DIAL.nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      var ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      DIAL.dots.forEach(function (dot) {
        dot.style.setProperty('--px', (DIAL.nx * 9).toFixed(1) + 'px');
        dot.style.setProperty('--py', (ny * 9).toFixed(1) + 'px');
      });
    }
    function resetPointer() {
      DIAL.dots.forEach(function (dot) {
        dot.style.setProperty('--px', '0px');
        dot.style.setProperty('--py', '0px');
      });
    }
    function activate(e) {
      DIAL.pointerActive = true;
      dial.classList.add('touching');
      startDialLoop();
      setPointer(e);
    }
    function deactivate() {
      DIAL.pointerActive = false;
      dial.classList.remove('touching');
      resetPointer();
      if (REDUCED) { stopDialLoop(); resetBarsStatic(); }
    }

    // hover reactivity — mouse only, and only when motion is welcome;
    // a hover the user didn't ask for shouldn't animate under reduced-motion
    dial.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse' && !REDUCED) activate(e);
    });
    dial.addEventListener('pointermove', function (e) {
      if (pressed && (Math.abs(e.clientX - downX) > 5 || Math.abs(e.clientY - downY) > 5)) dragged = true;
      if (DIAL.pointerActive) setPointer(e);
    });
    dial.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'mouse') deactivate();
    });

    // press-and-release — always works (mouse, touch, pen), and is
    // what triggers reactivity in the first place on touch devices
    dial.addEventListener('pointerdown', function (e) {
      pressed = true;
      downX = e.clientX; downY = e.clientY; downT = Date.now(); dragged = false;
      activate(e);
      try { dial.setPointerCapture(e.pointerId); } catch (err) {}
    });
    function endPress(e) {
      if (!pressed) return;
      pressed = false;
      if (!dragged && Date.now() - downT < 500) cyclePattern();
      if (e.pointerType !== 'mouse') deactivate();
    }
    dial.addEventListener('pointerup', endPress);
    dial.addEventListener('pointercancel', endPress);

    dial.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      if (DIAL._keyHeld) return;
      DIAL._keyHeld = true;
      startDialLoop();
      cyclePattern();
    });
    dial.addEventListener('keyup', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      DIAL._keyHeld = false;
      if (REDUCED) { stopDialLoop(); resetBarsStatic(); }
    });
  }

  /* ── one orchestrated login entrance sequence ──
     Per design principle: a single choreographed moment on load,
     not scattered effects on every element. */
  function runLoginSequence() {
    var left = document.querySelector('#loginPage .hero-left');
    var dial = document.querySelector('#loginPage .hero-dial');
    if (!left || !MOTION) return;
    var eyebrow = left.querySelector('.login-eyebrow');
    var title = left.querySelector('.hero-title');
    var sub = left.querySelector('.hero-sub');
    var ctaRow = left.querySelector('.hero-cta-row');
    var feats = Array.prototype.slice.call(left.querySelectorAll('.login-feat'));

    var seq = [eyebrow, title, sub, ctaRow].filter(Boolean);
    seq.concat(feats).forEach(function (el) {
      el.style.opacity = 0;
      el.style.transform = 'translateY(16px)';
    });
    if (dial) { dial.style.opacity = 0; dial.style.transform = 'scale(0.92)'; }

    var tl = anime.timeline({ easing: 'easeOutExpo' });
    tl.add({ targets: seq, opacity: [0, 1], translateY: [16, 0], duration: 550, delay: anime.stagger(90) })
      .add({ targets: feats, opacity: [0, 1], translateY: [10, 0], duration: 400, delay: anime.stagger(60) }, '-=300');
    if (dial) tl.add({ targets: dial, opacity: [0, 1], scale: [0.92, 1], duration: 700 }, '-=650');
  }

  /* ── magnetic pull on primary CTAs — one signature interaction,
     kept to the two most prominent buttons rather than everywhere ── */
  function attachMagnetic(el, strength) {
    if (el.__magnetic) return;
    el.__magnetic = true;
    el.addEventListener('mousemove', function (e) {
      if (!MOTION) return;
      var r = el.getBoundingClientRect();
      var mx = (e.clientX - r.left - r.width / 2) * strength;
      var my = (e.clientY - r.top - r.height / 2) * strength;
      anime({ targets: el, translateX: mx, translateY: my, duration: 350, easing: 'easeOutQuad' });
    });
    el.addEventListener('mouseleave', function () {
      if (!MOTION) return;
      anime({ targets: el, translateX: 0, translateY: 0, duration: 500, easing: 'easeOutElastic(1, .6)' });
    });
  }
  function wireMagneticButtons() {
    document.querySelectorAll('.continue-btn, .btn-enter').forEach(function (el) { attachMagnetic(el, 0.18); });
  }

  /* ── stat / progress counters — animate the leading number only,
     leaving any nested suffix span untouched ── */
  function animateStatValue(el) {
    if (el.__counted === el.textContent) return;
    var node = el.childNodes[0];
    if (!node || node.nodeType !== 3) return;
    var raw = node.textContent;
    var m = raw.match(/-?\d+/);
    if (!m) return;
    el.__counted = el.textContent;
    var target = parseInt(m[0], 10);
    var prefix = raw.slice(0, m.index);
    var suffix = raw.slice(m.index + m[0].length);
    if (!MOTION) return;
    var obj = { v: 0 };
    anime({
      targets: obj, v: target, duration: 700, easing: 'easeOutExpo', round: 1,
      update: function () { node.textContent = prefix + Math.round(obj.v) + suffix; }
    });
  }
  function animateFill(el) {
    if (!MOTION) return;
    var target = el.style.width || '0%';
    el.style.width = '0%';
    anime({ targets: el, width: target, duration: 700, easing: 'easeOutExpo', delay: 120 });
  }

  /* ── generic stagger-reveal for a grid container's children ── */
  function revealChildren(nodes) {
    if (!MOTION || !nodes.length) return;
    nodes.forEach(function (el) { el.style.opacity = 0; el.style.transform = 'translateY(16px)'; });
    anime({
      targets: nodes, opacity: [0, 1], translateY: [16, 0],
      duration: 480, easing: 'easeOutCubic', delay: anime.stagger(35)
    });
  }

  function observeContainer(id, itemSelector, opts) {
    var el = document.getElementById(id);
    if (!el) return;
    opts = opts || {};
    var mo = new MutationObserver(function () {
      revealChildren(Array.prototype.slice.call(el.querySelectorAll(itemSelector)));
      if (opts.fills) el.querySelectorAll(opts.fills).forEach(animateFill);
    });
    mo.observe(el, { childList: true });
  }

  function observeStats() {
    var el = document.getElementById('statsBar');
    if (!el) return;
    var mo = new MutationObserver(function () {
      el.querySelectorAll('.stat-pill-val').forEach(animateStatValue);
    });
    mo.observe(el, { childList: true });
  }

  function init() {
    initCursorGlow();
    buildHeroDial();
    runLoginSequence();
    wireHeroDial();
    wireMagneticButtons();
    observeStats();
    observeContainer('batchGrid', '.batch-card', { fills: '.batch-progress-fill' });
    observeContainer('subjectsGrid', '.subject-card', { fills: '.subject-progress-fill' });
    observeContainer('lectureList', '.lec-card');
    observeContainer('modalBody', '.modal-item');
    observeContainer('playerRightBody', '.pr-item, .res-card');
    // buttons appear inside grids after the fact — keep wiring new ones
    new MutationObserver(wireMagneticButtons).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
