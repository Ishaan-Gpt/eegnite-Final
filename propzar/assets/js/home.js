/* Propzar · home: hero slider + search, featured carousel, neighbourhood tabs, affordable filter, method chapter */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.PZM.reduce;
  var G = typeof window.gsap !== 'undefined' && window.ScrollTrigger;

  /* ── hero entrance after the intro ── */
  window.PZM.afterIntro(function () {
    var items = $$('.hero [data-hero]');
    if (!G || reduce) { items.forEach(function (e) { e.style.opacity = 1; }); return; }
    gsap.fromTo(items, { opacity: 0, y: 28, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1, ease: 'expo.out', stagger: .09, clearProps: 'filter,transform' });
  });

  /* ── hero slider: crossfade + Ken Burns, captions link to the project ── */
  var slides = $$('.hero__slide'), dots = $$('.hero__dots button'), now = $('.hero__now');
  var data = []; try { data = JSON.parse($('#slides').textContent); } catch (e) { /* ignore */ }
  var cur = 0, timer = null;
  function show(i) {
    if (!slides.length) return;
    cur = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) {
      var on = k === cur, img = $('img', s);
      if (on && img.loading === 'lazy') img.loading = 'eager';
      s.classList.toggle('is-on', on);
      if (on) { img.style.animation = 'none'; void img.offsetWidth; img.style.animation = ''; }
    });
    dots.forEach(function (b, k) { b.classList.toggle('is-on', k === cur); if (k === cur) { var i2 = $('i', b); i2.style.animation = 'none'; void i2.offsetWidth; i2.style.animation = ''; } });
    if (now && data[cur]) { now.href = data[cur].h; now.dataset.label = data[cur].n; $('[data-now-n]', now).textContent = '0' + (cur + 1) + ' / 0' + slides.length; $('[data-now-t]', now).textContent = data[cur].t; }
  }
  function play() { stop(); if (reduce || slides.length < 2) { $('.hero__dots') && $('.hero__dots').classList.add('is-paused'); return; } timer = setInterval(function () { show(cur + 1); }, 6000); }
  function stop() { if (timer) clearInterval(timer); timer = null; }
  dots.forEach(function (b, k) { b.addEventListener('click', function () { show(k); play(); }); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else play(); });
  // preload the next slides once the page is idle
  addEventListener('load', function () { slides.forEach(function (s) { var im = $('img', s); if (im.loading === 'lazy') { var p = new Image(); p.src = im.currentSrc || im.src; } }); });
  play();

  /* ── hero search → projects page with filters ── */
  var search = $('#search');
  if (search) search.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = [], s = search.elements.seg.value, k = search.elements.q.value.trim();
    if (s) q.push('seg=' + encodeURIComponent(s)); if (k) q.push('q=' + encodeURIComponent(k));
    window.PZM.go('projects.html' + (q.length ? '?' + q.join('&') : ''), 'Projects');
  });

  /* ── featured carousel ── */
  var car = $('#car');
  if (car) {
    var prev = $('[data-car="prev"]'), next = $('[data-car="next"]'), bar = $('.car__bar i');
    var step = function () { var c = car.querySelector('.car__item'); return c ? c.offsetWidth + parseFloat(getComputedStyle(car).columnGap || 22) : 300; };
    var sync = function () {
      var max = car.scrollWidth - car.clientWidth;
      if (prev) prev.disabled = car.scrollLeft < 4;
      if (next) next.disabled = car.scrollLeft > max - 4;
      if (bar) { var vis = car.clientWidth / car.scrollWidth; bar.style.transform = 'translateX(' + ((max > 0 ? car.scrollLeft / max : 0) * (1 / vis - 1) * 100).toFixed(2) + '%) scaleX(1)'; bar.style.width = (vis * 100).toFixed(2) + '%'; }
    };
    if (prev) prev.addEventListener('click', function () { car.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }); });
    if (next) next.addEventListener('click', function () { car.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }); });
    car.addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    car.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); } if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); } });
    // vertical wheel should keep scrolling the page, not get trapped (Lenis): only horizontal intent scrolls the rail
    car.setAttribute('data-lenis-prevent-horizontal', '');
    sync();
  }

  /* ── neighbourhoods: tabs change counts and dim empty corridors ── */
  var tabs = $$('.tabs button'), tiles = $$('.tile');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (o) { o.setAttribute('aria-selected', o === t ? 'true' : 'false'); });
      var s = t.dataset.seg;
      tiles.forEach(function (tile) {
        var n = s ? (JSON.parse(tile.dataset.counts)[s] || 0) : +tile.dataset.all;
        var tn = $('.tile__n', tile);
        tn.innerHTML = '<i data-n>' + (n || 'Enquire') + '</i>' + (n ? (n === 1 ? ' project' : ' projects') : '');
        tile.classList.toggle('is-zero', n === 0);
        if (!reduce && G) gsap.fromTo($('.tile__n', tile), { scale: .8 }, { scale: 1, duration: .5, ease: 'back.out(3)' });
      });
    });
  });

  /* ── affordable: status chips ── */
  var chips = $$('#affordable .chip'), rows = $$('#affList .rcard');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (o) { o.classList.toggle('is-on', o === c); });
      var st = c.dataset.st;
      rows.forEach(function (r) { r.hidden = !!st && r.dataset.status !== st; });
      if (G) ScrollTrigger.refresh();
    });
  });

  /* ── method: plot → plan → papers → keys (sticky chapter, scrubbed) ── */
  function chapter(trigger, scrub) {
    var tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: trigger, start: 'top top', end: 'bottom bottom', scrub: scrub || .8, invalidateOnRefresh: true } });
    tl.to({}, { duration: 1 }, 0);
    return tl;
  }
  function ft(tl, el, from, to, at, dur, ease) {
    to = Object.assign({ duration: dur, ease: ease || 'power2.out', immediateRender: false }, to);
    tl.fromTo(el, from, to, at);
  }
  var method = $('.method');
  if (method) {
    var steps = $$('.step', method), ticks = $$('.method__ticks button', method);
    var art = $('.method__art svg', method);
    var walk = art && art.querySelector('#walk'), bead = art && art.querySelector('#walkBead');
    var len = walk ? walk.getTotalLength() : 0;
    var placeBead = function (p) { if (!walk) return; var q = walk.getPointAtLength(len * Math.max(0, Math.min(1, p))); bead.setAttribute('cx', q.x.toFixed(1)); bead.setAttribute('cy', q.y.toFixed(1)); };
    if (reduce || !G) {
      method.classList.add('is-static');
      $$('.draw', art).forEach(function (p) { p.style.strokeDashoffset = 0; });
      placeBead(1);
    } else {
      var mt = chapter(method, .9);
      var S = [[0, .24], [.25, .5], [.51, .75], [.76, 1]];
      steps.forEach(function (s, i) {
        var kids = s.children;
        if (i > 0) ft(mt, kids, { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: .012 }, S[i][0] + .01, .05, 'power3.out');
        if (i < steps.length - 1) ft(mt, kids, { opacity: 1, y: 0 }, { opacity: 0, y: -30, stagger: .008 }, S[i][1] - .035, .03, 'power2.in');
      });
      var D = function (sel, at, dur) { var els = $$(sel, art); if (els.length) ft(mt, els, { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: dur / (els.length * 3) }, at, dur, 'power1.inOut'); };
      var Pop = function (sel, at, dur) { var els = $$(sel, art); if (els.length) ft(mt, els, { scale: 0, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, stagger: .01 }, at, dur, 'back.out(2)'); };
      var Fade = function (sel, at, dur, to) { var els = $$(sel, art); if (els.length) ft(mt, els, { opacity: 0 }, { opacity: to || 1, stagger: .006 }, at, dur); };
      D('.s1 .draw', .02, .1); Pop('.s1 .peg', .09, .06); Fade('.s1 .lbl', .1, .06);
      D('.s2 .draw', .27, .12); Fade('.s2 .lbl', .36, .06); D('#walk', .4, .08);
      ft(mt, bead, { opacity: 0 }, { opacity: 1 }, .4, .01);
      mt.fromTo({ p: 0 }, { p: 0 }, { p: 1, duration: .08, ease: 'none', immediateRender: false, onUpdate: function () { placeBead(this.targets()[0].p); } }, .4);
      D('.s3 .draw', .53, .07); Pop('.s3 .pop', .6, .06);
      ft(mt, art.querySelector('.door-leaf'), { rotate: 0, svgOrigin: '330 480' }, { rotate: -82, svgOrigin: '330 480' }, .79, .08, 'power2.inOut');
      Fade('.s4 .room', .8, .08, .9); Pop('.s4 .pop', .86, .06);
      gsap.set(steps.slice(1).reduce(function (a, s) { return a.concat([].slice.call(s.children)); }, []), { opacity: 0 });
      ScrollTrigger.create({ trigger: method, start: 'top top', end: 'bottom bottom', onUpdate: function (self) {
        var p = self.progress;
        ticks.forEach(function (b, i) { var v = Math.max(0, Math.min(1, (p - S[i][0]) / (S[i][1] - S[i][0]))); b.style.setProperty('--p', v.toFixed(3)); b.classList.toggle('is-on', p >= S[i][0] && (p < S[i][1] || i === 3)); });
      } });
      ticks.forEach(function (b, i) {
        b.addEventListener('click', function () {
          var y = method.offsetTop + (S[i][0] + .12) * (method.offsetHeight - innerHeight);
          window.PZM.scrollTo(y, { duration: 1.4 });
        });
      });
    }
  }

  if (G) addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
