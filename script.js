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

/* Galerías desplazables */
(function () {
  document.querySelectorAll('.gallery').forEach(function (g) {
    var stage = g.querySelector('.g-stage');
    var slides = Array.prototype.slice.call(g.querySelectorAll('.g-slide'));
    var cap = g.querySelector('.g-caption');
    var prev = g.querySelector('.g-prev'), next = g.querySelector('.g-next');
    var cur = -1, raf = 0;
    if (slides.length === 1) g.classList.add('single');

    function nearest() {
      var c = stage.scrollLeft + stage.clientWidth / 2, best = 0, d = Infinity;
      slides.forEach(function (s, i) {
        var m = Math.abs(s.offsetLeft + s.offsetWidth / 2 - c);
        if (m < d) { d = m; best = i; }
      });
      return best;
    }
    function set(i) {
      if (i === cur) return;
      var cur0 = cur;
      cur = i;
      slides.forEach(function (s, k) { s.classList.toggle('active', k === i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
      var dir = cur0 < 0 ? 0 : (i > cur0 ? 1 : -1);
      cap.textContent = slides[i].dataset.caption || '';
      if (dir && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
        cap.style.setProperty('--cx', (dir * 12) + 'px'); cap.classList.remove('enter'); void cap.offsetWidth; cap.classList.add('enter');
      }
      g.dataset.pos = slides.length < 2 ? 'start' : (i === 0 ? 'start' : (i === slides.length - 1 ? 'end' : 'mid'));
      prev.disabled = i === 0; next.disabled = i === slides.length - 1;
    }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      var s = slides[i];
      stage.scrollTo({ left: s.offsetLeft - (stage.clientWidth - s.offsetWidth) / 2, behavior: 'smooth' });
    }
    stage.addEventListener('scroll', function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () { set(nearest()); });
    }, { passive: true });
    prev.addEventListener('click', function () { go(cur - 1); });
    next.addEventListener('click', function () { go(cur + 1); });
    slides.forEach(function (s, i) { s.addEventListener('click', function () { if (i !== cur) go(i); }); });
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
    });
    window.addEventListener('resize', function () { go(cur < 0 ? 0 : cur); });
    window.addEventListener('sitelang', function () { if (cur >= 0) cap.textContent = slides[cur].dataset.caption || ''; });
    set(0);
  });
})();

/* Vídeos en bucle: solo cargan y se reproducen mientras están en pantalla */
(function () {
  var vids = document.querySelectorAll('.g-frame video');
  if (!vids.length || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (items) {
    items.forEach(function (i) {
      var v = i.target;
      if (i.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }, { threshold: 0.25 });
  vids.forEach(function (v) { io.observe(v); });
})();
