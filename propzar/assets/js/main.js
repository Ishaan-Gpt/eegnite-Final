/* Propzar · shared layer: intro, smooth scroll, reveals, header + dropdowns, menu, enquiry modal, WhatsApp forms, page transitions. */
(function () {
  'use strict';
  var d = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var shot = location.search.indexOf('shot=') > -1;
  // inside a host frame (e.g. a preview viewer): native scrolling and navigation only
  var framed = d.classList.contains('framed');

  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ── scroll lock with owners ── */
  var owners = {};
  var PZM = window.PZM = {
    reduce: reduce,
    lenis: null,
    lock: function (o) { owners[o] = 1; d.classList.add('is-locked'); if (PZM.lenis) PZM.lenis.stop(); },
    unlock: function (o) { delete owners[o]; if (Object.keys(owners).length) return; d.classList.remove('is-locked'); if (PZM.lenis) PZM.lenis.start(); },
    afterIntro: function (fn) {
      var st = d.dataset.intro;
      if (st === 'none' || st === 'done') { fn(); return; }
      var ran = false, once = function () { if (!ran) { ran = true; fn(); } };
      window.addEventListener('intro:reveal', once, { once: true });
      window.addEventListener('intro:done', once, { once: true });
    },
    scrollTo: function (target, opts) {
      var off = -((document.querySelector('.hdr') || {}).offsetHeight || 0) - 16;
      if (PZM.lenis) PZM.lenis.scrollTo(target, Object.assign({ duration: 1.3, offset: typeof target === 'number' ? 0 : off }, opts || {}));
      else {
        var y = typeof target === 'number' ? target : (target.getBoundingClientRect().top + scrollY + off);
        scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      }
    },
    go: function (url, label) {
      var a = document.createElement('a'); a.href = url; a.dataset.label = label || 'Projects'; a.style.display = 'none';
      document.body.appendChild(a); a.click(); a.remove();
    }
  };

  /* ── smooth scroll: Lenis on GSAP's clock ── */
  if (!reduce && !framed && window.Lenis && hasGsap) {
    var lenis = new Lenis({ duration: 1.1, easing: function (t) { return 1 - Math.pow(1 - t, 4); }, smoothWheel: true });
    PZM.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* ── in-page anchors (also index.html#x links while on the home page) ── */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a) return;
    var url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash || url.hash.length < 2) return;
    var el = document.getElementById(url.hash.slice(1));
    if (!el) return;
    e.preventDefault();
    closeMenu();
    PZM.scrollTo(el);
    history.replaceState(null, '', url.hash);
  });

  /* ── intro: the plot is surveyed, the page appears through it ── */
  function runIntro() {
    var el = $('.intro');
    var mode = d.dataset.intro;
    if (!el || mode === 'none' || !hasGsap) { finish(); return; }
    PZM.lock('intro');
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    var rv = function () { window.dispatchEvent(new Event('intro:reveal')); };
    if (mode === 'long') {
      var coord = $('.intro [data-coord]'), obj = { v: 0 };
      tl.fromTo('.intro__grid', { opacity: 0 }, { opacity: .5, duration: .7, ease: 'power2.out' }, 0)
        .fromTo('.intro__svg .guide', { opacity: 0, scale: .9, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: .6, stagger: .08 }, .05)
        .to('.intro__svg .draw', { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut', stagger: .1 }, .15)
        .fromTo('.intro__svg .peg', { scale: 0, opacity: 1, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: .45, ease: 'back.out(2.4)', stagger: .06 }, .8)
        .fromTo('.intro__cap, .intro__corner', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .5, stagger: .05 }, .25)
        .to(obj, { v: 1, duration: 1.2, ease: 'power2.out', onUpdate: function () {
          if (coord) coord.textContent = (28.4595 * obj.v).toFixed(4) + '° N  ' + (77.0266 * obj.v).toFixed(4) + '° E';
        } }, .2)
        .to('.intro__status > div', { yPercent: -50, duration: .5, ease: 'expo.inOut' }, 1.25)
        .to(el, { '--hw': '38vmin', '--hh': '38vmin', duration: .5, ease: 'power3.inOut' }, 1.6)
        .to('.intro__svg, .intro__cap, .intro__corner', { opacity: 0, duration: .3 }, 1.65)
        .to(el, { '--hw': '210vmax', '--hh': '210vmax', duration: .9, ease: 'expo.inOut' }, 2.05)
        .add(rv, 2.2)
        .add(finish, 2.95);
    } else {
      tl.set('.intro__svg, .intro__cap, .intro__corner, .intro__grid', { opacity: 0 })
        .to(el, { '--hw': '210vmax', '--hh': '210vmax', duration: .85, ease: 'expo.inOut' }, .05)
        .add(rv, .2)
        .add(finish, .9);
    }
    setTimeout(function () { if (d.dataset.intro !== 'done') { rv(); finish(); } }, 6000);
  }
  function finish() {
    try { sessionStorage.setItem('pz-intro', '1'); } catch (e) { /* private mode */ }
    if (d.dataset.intro !== 'none') d.dataset.intro = 'done';
    PZM.unlock('intro');
    window.dispatchEvent(new Event('intro:reveal'));
    window.dispatchEvent(new Event('intro:done'));
  }

  /* ── reveals: one IntersectionObserver, soft blur rise ── */
  PZM.scanReveals = function () {
    var els = $$('[data-reveal]:not(.is-in)');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-in', 'was-in'); }); return; }
    var io = PZM._io || (PZM._io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target; t.classList.add('is-in'); io.unobserve(t);
        // once revealed, hover transitions should not inherit the stagger delay
        setTimeout(function () { t.classList.add('was-in'); }, 900 + (parseInt(getComputedStyle(t).getPropertyValue('--d'), 10) || 0));
      });
    }, { rootMargin: '0px 0px -8% 0px' }));
    els.forEach(function (e) { io.observe(e); });
  };

  /* ── count up ── */
  function countUp() {
    var els = $$('[data-count]');
    if (reduce || !hasGsap || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var n = +en.target.dataset.count, o = { v: 0 };
        gsap.to(o, { v: n, duration: 1.6, ease: 'power3.out', onUpdate: function () { en.target.textContent = Math.round(o.v); } });
      });
    }, { threshold: .6 });
    els.forEach(function (e) { e.textContent = '0'; io.observe(e); });
  }

  /* ── header: shadow on scroll, hides on phone scroll-down ── */
  var hdr = $('.hdr'), lastY = scrollY;
  function onScroll() {
    var y = scrollY;
    if (!hdr) return;
    hdr.classList.toggle('is-scrolled', y > 40);
    if (innerWidth < 760 && !d.classList.contains('menu-open')) {
      if (y > lastY + 4 && y > 300) hdr.classList.add('is-hidden');
      else if (y < lastY - 4 || y < 300) hdr.classList.remove('is-hidden');
    } else hdr.classList.remove('is-hidden');
    lastY = y;
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);

  /* ── dropdowns: hover on desktop, click/keyboard everywhere ── */
  $$('.dd').forEach(function (dd) {
    var btn = $('.dd__btn', dd);
    btn.addEventListener('click', function () {
      var open = !dd.classList.contains('is-open');
      $$('.dd.is-open').forEach(function (o) { o.classList.remove('is-open'); $('.dd__btn', o).setAttribute('aria-expanded', 'false'); });
      dd.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    dd.addEventListener('mouseleave', function () { dd.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.dd')) $$('.dd.is-open').forEach(function (o) { o.classList.remove('is-open'); $('.dd__btn', o).setAttribute('aria-expanded', 'false'); }); });

  /* ── mobile menu ── */
  var mnav = $('.mnav'), mbtn = $('.menu-btn');
  function closeMenu() {
    if (!mnav || !mnav.classList.contains('is-open')) return;
    mnav.classList.remove('is-open'); d.classList.remove('menu-open');
    mbtn.setAttribute('aria-expanded', 'false'); mbtn.innerHTML = PZ.ICONS.menu; mbtn.setAttribute('aria-label', 'Open menu');
    PZM.unlock('menu');
  }
  if (mbtn && mnav) {
    mbtn.addEventListener('click', function () {
      if (mnav.classList.contains('is-open')) { closeMenu(); return; }
      closeModal();
      mnav.classList.add('is-open'); d.classList.add('menu-open'); hdr.classList.remove('is-hidden');
      mbtn.setAttribute('aria-expanded', 'true'); mbtn.innerHTML = PZ.ICONS.close; mbtn.setAttribute('aria-label', 'Close menu');
      PZM.lock('menu');
    });
  }

  /* ── enquiry modal: buttons, the query tab, and one gentle timed prompt per session ── */
  var modal = $('#modal'), lastFocus = null;
  function openModal(project) {
    if (!modal || !modal.hidden) return;
    closeMenu();
    lastFocus = document.activeElement;
    var f = $('form', modal), h = $('#modal-h', modal);
    f.dataset.project = project || '';
    h.innerHTML = project ? 'Price details for <em>' + project + '</em>' : 'Register for a <em>site visit</em>';
    modal.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { modal.classList.add('is-open'); }); });
    PZM.lock('modal');
    setTimeout(function () { var i = $('input', modal); if (i) i.focus({ preventScroll: true }); }, 60);
    try { sessionStorage.setItem('pz-pop', '1'); } catch (e) { /* ignore */ }
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    PZM.unlock('modal');
    setTimeout(function () { modal.hidden = true; var f = $('form', modal); f.classList.remove('is-done'); }, reduce ? 0 : 350);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  PZM.openModal = openModal;
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-modal]'); if (o) { e.preventDefault(); openModal(o.dataset.project); return; }
    if (e.target.closest('[data-close]')) closeModal();
  });
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeModal(); closeMenu(); }
    if (e.key === 'Tab' && modal && !modal.hidden) {
      var f = $$('button, input, select, textarea, a[href]', modal).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  var popped = false; try { popped = !!sessionStorage.getItem('pz-pop'); } catch (e) { popped = true; }
  if (modal && !popped && !shot && !framed) setTimeout(function () {
    var busy = document.activeElement && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
    if (!busy && !d.classList.contains('menu-open')) openModal();
  }, 18000);

  /* ── WhatsApp forms: validate, compose, open, confirm ── */
  $$('form[data-wa]').forEach(function (form) {
    var el = function (n) { return form.elements[n]; };
    var bad = function (n, on) { el(n).closest('.field').classList.toggle('is-bad', on); };
    ['name', 'phone'].forEach(function (n) { el(n).addEventListener('input', function () { bad(n, false); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = el('name').value.trim(), phoneV = el('phone').value.replace(/[\s()-]/g, '');
      var okName = name.length >= 2, okPhone = /^(\+?91)?[6-9]\d{9}$/.test(phoneV);
      bad('name', !okName); bad('phone', !okPhone);
      if (!okName || !okPhone) { form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); (okName ? el('phone') : el('name')).focus(); return; }
      var project = (el('project') && el('project').value) || form.dataset.project || '';
      var s = el('seg') && PZ.seg(el('seg').value), a = el('area') && PZ.loc(el('area').value);
      var msg = 'Hello Propzar, I am ' + name + ' (' + phoneV + ').' + (project ? ' I would like details for ' + project + '.' : (form.closest('.modal') ? ' I would like to book a site visit.' : '')) +
        (s ? ' Looking for: ' + s.name + '.' : '') + (a ? ' Area: ' + a.long + '.' : '') + (el('budget') && el('budget').value ? ' Budget: ' + el('budget').value + '.' : '') +
        (el('msg') && el('msg').value.trim() && el('msg').value.trim() !== 'I am interested in ' + project + '.' ? ' ' + el('msg').value.trim() : '');
      var btn = form.querySelector('button[type="submit"]');
      btn.classList.add('is-busy'); btn.disabled = true; btn.querySelector('.lbl').textContent = 'Opening WhatsApp…';
      var w = window.open(PZ.waLink(msg), '_blank'); if (w) { try { w.opener = null; } catch (er) { /* ignore */ } }
      setTimeout(function () {
        btn.classList.remove('is-busy'); btn.disabled = false; btn.querySelector('.lbl').textContent = 'Send on WhatsApp';
        form.classList.add('is-done');
        var p = form.querySelector('.form__done p');
        if (p && !w) p.innerHTML = 'Your browser blocked the new tab. <a class="link" href="' + PZ.waLink(msg) + '" target="_blank" rel="noopener">Open WhatsApp here</a>, or call ' + PZ.SITE.phone + '.';
        var again = form.querySelector('[data-again]'); if (again) again.focus();
      }, 650);
    });
    var again = form.querySelector('[data-again]');
    if (again) again.addEventListener('click', function () { form.reset(); form.classList.remove('is-done'); el('name').focus(); });
  });

  /* ── lazy map embeds ── */
  $$('iframe[data-src]').forEach(function (f) {
    if (!('IntersectionObserver' in window)) { f.src = f.dataset.src; return; }
    var io = new IntersectionObserver(function (ents) { if (ents[0].isIntersecting) { f.src = f.dataset.src; io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(f);
  });

  /* ── page transitions: a drafting sheet rises with the destination's name ── */
  var sheet = $('.sheet');
  function arriving() {
    if (!sheet || !d.classList.contains('pt-arriving')) return;
    try { var l = sessionStorage.getItem('pz-pt-label'); if (l) sheet.querySelector('.sheet__label').textContent = l; sessionStorage.removeItem('pz-pt-label'); } catch (e) { /* ignore */ }
    if (!hasGsap || reduce) { d.classList.remove('pt-arriving'); return; }
    gsap.fromTo(sheet, { yPercent: 0, borderRadius: '0' }, { yPercent: -101, borderRadius: '0 0 50% 50% / 0 0 18vh 18vh', duration: .75, ease: 'expo.inOut', delay: .1,
      onComplete: function () { d.classList.remove('pt-arriving'); gsap.set(sheet, { clearProps: 'all' }); } });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !sheet || reduce || framed || !hasGsap) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    if (!/\.html$|\/$/.test(url.pathname)) return;
    e.preventDefault();
    closeMenu();
    var label = a.dataset.label || 'Propzar';
    sheet.querySelector('.sheet__label').textContent = label;
    try { sessionStorage.setItem('pz-pt-label', label); sessionStorage.setItem('pz-intro', '1'); } catch (er) { /* ignore */ }
    gsap.fromTo(sheet, { yPercent: 101, borderRadius: '50% 50% 0 0 / 18vh 18vh 0 0' }, { yPercent: 0, borderRadius: '0', duration: .5, ease: 'expo.inOut',
      onComplete: function () { location.href = url.href; } });
    setTimeout(function () { location.href = url.href; }, 1400);
  });
  var pref = {};
  ['pointerenter', 'focusin', 'touchstart'].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var a = e.target.closest && e.target.closest('a[href$=".html"]');
      if (!a || pref[a.href]) return;
      pref[a.href] = 1;
      var l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.href; document.head.appendChild(l);
    }, { passive: true, capture: true });
  });
  addEventListener('pageshow', function (e) { if (e.persisted && sheet) { d.classList.remove('pt-arriving'); if (hasGsap) gsap.set(sheet, { clearProps: 'all' }); } });

  /* ── magnetic primary buttons (desktop pointer only) ── */
  if (!reduce && hasGsap && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('[data-magnet]').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        gsap.to(b, { x: x * .18, y: y * .25, duration: 1, ease: 'power4.out' });
      });
      b.addEventListener('pointerleave', function () { gsap.to(b, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1,.35)' }); });
    });
  }

  /* ── boot ── */
  function boot() {
    d.classList.add('motion-ok');
    arriving();
    PZM.scanReveals();
    countUp();
    onScroll();
    runIntro();
    if (document.fonts && document.fonts.ready && window.ScrollTrigger) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
