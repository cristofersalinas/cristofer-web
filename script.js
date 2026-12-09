document.documentElement.classList.add('js');
(function () {
  var els = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (items) {
    items.forEach(function (i) { if (i.isIntersecting) { i.target.classList.add('in'); io.unobserve(i.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (e, n) { e.style.transitionDelay = (n < 3 ? n * 90 : 0) + 'ms'; io.observe(e); });
})();

/* Tooltip al hacer clic en el título */
(function () {
  var btns = document.querySelectorAll('.title-btn');
  function close(b) { b.setAttribute('aria-expanded', 'false'); var t = document.getElementById(b.getAttribute('aria-controls')); if (t) t.hidden = true; }
  function closeAll(except) { btns.forEach(function (b) { if (b !== except) close(b); }); }
  btns.forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = b.getAttribute('aria-expanded') === 'true';
      closeAll(b);
      var t = document.getElementById(b.getAttribute('aria-controls'));
      b.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (t) t.hidden = open;
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.title-wrap')) closeAll(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
})();
