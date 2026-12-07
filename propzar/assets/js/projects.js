/* Propzar · projects finder: keyword, type, location, status; state kept in the URL */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var form = $('#finder'), cards = $$('#list .pcard'), count = $('#count'), empty = $('#empty');
  if (!form) return;
  var F = { q: $('#q'), seg: $('#seg'), area: $('#area'), st: $('#st') };
  var p = new URLSearchParams(location.search);
  Object.keys(F).forEach(function (k) { if (p.get(k)) F[k].value = p.get(k); });
  // old links used ?type=
  if (p.get('type') && !p.get('seg')) { var map = { shops: 'commercial', sco: 'commercial', floors: 'floors', plots: 'plots' }; if (map[p.get('type')]) F.seg.value = map[p.get('type')]; }
  function apply(push) {
    var q = F.q.value.trim().toLowerCase(), s = F.seg.value, a = F.area.value, st = F.st.value, n = 0;
    cards.forEach(function (c) {
      var ok = (!q || c.dataset.name.indexOf(q) > -1) && (!s || c.dataset.seg === s) && (!a || c.dataset.area === a) && (!st || c.dataset.status === st);
      c.hidden = !ok; if (ok) n++;
    });
    count.textContent = n + (n === 1 ? ' project' : ' projects');
    empty.classList.toggle('is-on', n === 0);
    if (push) {
      var u = new URLSearchParams(); Object.keys(F).forEach(function (k) { if (F[k].value.trim()) u.set(k, F[k].value.trim()); });
      history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : ''));
    }
    window.PZM.scanReveals();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); apply(true); });
  F.q.addEventListener('input', function () { apply(true); });
  ['seg', 'area', 'st'].forEach(function (k) { F[k].addEventListener('change', function () { apply(true); }); });
  function reset() { Object.keys(F).forEach(function (k) { F[k].value = ''; }); apply(true); F.q.focus(); }
  $('#reset').addEventListener('click', reset);
  $$('[data-reset]').forEach(function (b) { b.addEventListener('click', reset); });
  apply(false);
})();
