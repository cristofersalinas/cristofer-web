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
    /* Puntos de paginación: uno por slide, tocables */
    var dotsEl = document.createElement('div'); dotsEl.className = 'g-dots';
    var dots = slides.map(function (s, i) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', (i + 1) + ' / ' + slides.length);
      b.addEventListener('click', function () { go(i); }); dotsEl.appendChild(b); return b;
    });
    if (slides.length > 1) g.appendChild(dotsEl);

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
      dots.forEach(function (d, k) { d.classList.toggle('on', k === i); if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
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
    /* Arrastre con ratón en toda la galería (en táctil ya desliza el desplazamiento nativo) */
    var drag = null, moved = false;
    g.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0 || slides.length < 2 || e.target.closest('.g-btn,.g-dots')) return;
      drag = { x: e.clientX, left: stage.scrollLeft, id: e.pointerId }; moved = false;
    });
    window.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved) { moved = true; stage.classList.add('dragging'); }
      stage.scrollLeft = drag.left - dx;
    });
    function endDrag(e) {
      if (!drag) return;
      var dx = e.clientX - drag.x; drag = null;
      if (!moved) return;
      stage.classList.remove('dragging');
      var i = nearest(); if (Math.abs(dx) > 40 && i === cur) i = cur + (dx < 0 ? 1 : -1); i = Math.max(cur - 1, Math.min(cur + 1, i));
      go(i);
    }
    window.addEventListener('pointerup', endDrag); window.addEventListener('pointercancel', endDrag);
    g.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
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

    /* Pista de movimiento: una sola vez, si la galería lleva 3,5 s a la vista sin que nadie la toque */
    if (slides.length > 1 && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
      var timer = 0, hinted = false, touched = false;
      var touch = function () { touched = true; clearTimeout(timer); };
      ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (ev) { g.addEventListener(ev, touch, { passive: true }); });
      new IntersectionObserver(function (e) {
        clearTimeout(timer);
        if (!e[0].isIntersecting || hinted || touched) return;
        timer = setTimeout(function () {
          if (hinted || touched || cur !== 0 || !stage.animate) return;
          hinted = true;
          var dx = -Math.round(Math.min(40, stage.clientWidth * 0.08));
          stage.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(' + dx + 'px)', offset: 0.4 }, { transform: 'translateX(0)' }], { duration: 1100, easing: 'ease-in-out' });
        }, 3500);
      }, { threshold: 0.6 }).observe(g);
    }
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


/* Diapositiva de logos: las tarjetas se desplazan hacia la izquierda; cuanto más cerca del centro, más color y opacidad */
(function () {
  var frames = document.querySelectorAll('.g-frame.logos');
  if (!frames.length) return;
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  frames.forEach(function (frame) {
    var view = frame.querySelector('.logos-viewport'), track = frame.querySelector('.logos-track');
    var slide = frame.closest('.g-slide');
    var base = Array.prototype.slice.call(track.children);
    base.forEach(function (c) { var k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.querySelector('img').alt = ''; track.appendChild(k); });
    var cards = Array.prototype.slice.call(track.children);
    var x = 0, last = 0, raf = 0, setW = 0, W = 0, SPEED = 38;
    function measure() {
      W = view.clientWidth;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      setW = base.reduce(function (a, c) { return a + c.offsetWidth + gap; }, 0);
    }
    function paint() {
      var cx = W / 2;
      for (var i = 0; i < cards.length; i++) {
        var c = cards[i], mid = c.offsetLeft - x + c.offsetWidth / 2;
        var d = Math.min(1, Math.abs(mid - cx) / (W * 0.46));
        c.style.opacity = (1 - 0.78 * Math.pow(d, 1.15)).toFixed(3);
        c.style.filter = 'grayscale(' + Math.min(1, d * 1.7).toFixed(3) + ')';
      }
      track.style.transform = 'translate3d(' + (-x).toFixed(2) + 'px,0,0)';
    }
    function tick(t) {
      if (!last) last = t;
      var dt = Math.min(0.05, (t - last) / 1000); last = t;
      x += SPEED * dt; if (x >= setW) x -= setW;
      paint(); raf = requestAnimationFrame(tick);
    }
    function start() { if (!raf && !reduce) { last = 0; raf = requestAnimationFrame(tick); } }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    var visible = false;
    function sync() { if (visible && slide.classList.contains('active') && document.visibilityState === 'visible') start(); else stop(); }
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; sync(); }, { threshold: 0.2 }).observe(frame);
    new MutationObserver(sync).observe(slide, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('resize', function () { measure(); paint(); });
    measure(); x = setW * 0.12; paint();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); paint(); });
    frame.querySelectorAll('img').forEach(function (im) { if (!im.complete) im.addEventListener('load', function () { measure(); paint(); }); });
  });
})();


/* En los medios: muestra las 4 primeras y desvanece el resto hasta pulsar «Ver más» */
(function () {
  var sec = document.getElementById('prensa'); if (!sec) return;
  var wrap = sec.querySelector('.press-wrap'), list = sec.querySelector('.press-list'), btn = sec.querySelector('.press-more');
  var items = list ? list.children : [];
  if (!wrap || !btn || items.length < 5) return;
  document.documentElement.classList.add('js');
  sec.classList.add('can-collapse');
  var open = false;
  function limit() {
    if (!items[3]) return 0;
    var top = list.getBoundingClientRect().top, rows = 0;
    var bottom = items[Math.min(3, items.length - 1)].getBoundingClientRect().bottom - top;
    var next = items[4].getBoundingClientRect().top - top;
    return Math.round(Math.max(bottom, 0) + Math.min(130, Math.max(0, items[4].getBoundingClientRect().height * 0.55)) + (next > bottom ? 0 : 0));
  }
  function apply() { wrap.style.maxHeight = open ? wrap.scrollHeight + 'px' : limit() + 'px'; }
  btn.addEventListener('click', function () {
    open = !open; sec.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open));
    apply();
    if (open) setTimeout(function () { wrap.style.maxHeight = 'none'; }, 520);
  });
  window.addEventListener('resize', function () { if (!open) apply(); });
  window.addEventListener('load', apply);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(apply);
  apply();
})();
