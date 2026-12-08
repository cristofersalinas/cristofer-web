document.documentElement.classList.add('js');
(function () {
  var els = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (items) {
    items.forEach(function (i) { if (i.isIntersecting) { i.target.classList.add('in'); io.unobserve(i.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (e, n) { e.style.transitionDelay = (n < 3 ? n * 90 : 0) + 'ms'; io.observe(e); });
})();
