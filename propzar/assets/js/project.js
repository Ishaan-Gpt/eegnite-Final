/* Propzar · project page: photo gallery */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var slides = $$('.gal__slide'), thumbs = $$('.gal__thumbs button'), n = $('.gal__n i'), cur = 0;
  if (!slides.length) return;
  function show(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('is-on', k === cur); if (k === cur) { var im = $('img', s); if (im.loading === 'lazy') im.loading = 'eager'; } });
    thumbs.forEach(function (t, k) { t.classList.toggle('is-on', k === cur); t.setAttribute('aria-current', k === cur ? 'true' : 'false'); });
    if (n) n.textContent = cur + 1;
    var t = thumbs[cur]; if (t && t.parentNode.scrollWidth > t.parentNode.clientWidth) t.parentNode.scrollTo({ left: t.offsetLeft - 40, behavior: 'smooth' });
  }
  $('.gal__btn--p').addEventListener('click', function () { show(cur - 1); });
  $('.gal__btn--n').addEventListener('click', function () { show(cur + 1); });
  thumbs.forEach(function (t, k) { t.addEventListener('click', function () { show(k); }); });
  var main = $('.gal__main'), x0 = null;
  main.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  main.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
  document.addEventListener('keydown', function (e) {
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || !$('#modal').hidden) return;
    if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1);
  });
})();
