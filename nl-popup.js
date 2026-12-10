/* Aviso flotante de suscripción: abajo, se cierra con la X y no vuelve a molestar un tiempo. */
(function () {
  var KEY = 'nlp', PAUSE_MS = 60 * 60 * 1000; /* pausa de 1 hora al cerrar con la X */
  function get() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  function set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  var st = get();
  if (st.done || (st.until && st.until > Date.now())) return;
  /* No en el portafolio (home); sí en el resto de vistas */
  if (/^\/(index\.html)?$/.test(location.pathname)) return;

  var S = window.Site || { t: function (k) { return k; }, track: function () {}, lang: 'es' };
  var css = document.createElement('style');
  css.textContent =
    '.nlp{position:fixed;z-index:60;left:0;right:0;margin-inline:auto;bottom:24px;width:min(400px,calc(100vw - 32px));box-sizing:border-box;padding:20px 20px 18px;background:var(--surface,#fff);color:var(--ink,#111);border:1px solid var(--divider,#e5e5e5);border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.16);font:inherit;opacity:0;transform:translateY(16px);transition:opacity .28s ease-out,transform .28s ease-out}' +
    '.nlp.on{opacity:1;transform:none}' +
    '.nlp.on.off{opacity:0;transform:translateY(16px);pointer-events:none}' +
    '.nlp-x{position:absolute;top:8px;right:8px;width:32px;height:32px;display:grid;place-items:center;border:0;background:none;color:var(--muted,#666);border-radius:8px;cursor:pointer}' +
    '.nlp-x:hover{color:var(--ink,#111)}.nlp-x svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round}' +
    '.nlp h2{margin:0 28px 6px 0;font-size:17px;font-weight:600;letter-spacing:-.02em;line-height:1.25}' +
    '.nlp p{margin:0;font-size:14px;line-height:1.45;color:var(--muted,#666)}' +
    '.nlp form{display:flex;gap:8px;margin-top:14px}' +
    '.nlp input[type=email]{flex:1;min-width:0;height:40px;padding:0 12px;border:1px solid var(--divider,#e5e5e5);border-radius:8px;background:var(--pill-surface,#f6f6f6);color:inherit;font:inherit;font-size:14px}' +
    '.nlp input[type=email]:focus-visible{outline:2px solid var(--accent,#111);outline-offset:1px}' +
    '.nlp button[type=submit]{height:40px;padding:0 16px;border:0;border-radius:8px;background:var(--ink,#111);color:var(--surface,#fff);font:inherit;font-size:14px;font-weight:500;cursor:pointer;white-space:nowrap}' +
    '.nlp button[type=submit]:disabled{opacity:.6}' +
    '.nlp .nlp-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}' +
    '.nlp .nlp-msg{min-height:0;margin-top:8px;font-size:13px}.nlp .nlp-msg:empty{display:none}' +
    '@media (max-width:600px){.nlp{margin-inline:0;right:12px;left:12px;bottom:calc(28px + env(safe-area-inset-bottom,0px));width:auto}}' +
    '@media (prefers-reduced-motion:reduce){.nlp{transition:none}}';
  document.head.appendChild(css);

  function build() {
    var box = document.createElement('div');
    box.className = 'nlp'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', S.t('nlp.title'));
    box.innerHTML =
      '<button type="button" class="nlp-x" aria-label="' + S.t('nlp.close') + '"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<h2></h2><p></p>' +
      '<form novalidate><input type="email" name="email" required autocomplete="email"><input class="nlp-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button type="submit"></button></form>' +
      '<p class="nlp-msg" role="status" aria-live="polite"></p>';
    var f = box.querySelector('form'), msg = box.querySelector('.nlp-msg'), btn = box.querySelector('button[type=submit]');
    function text() {
      box.querySelector('h2').textContent = S.t('nlp.title');
      box.querySelector('p').textContent = S.t('nlp.desc');
      f.elements.email.placeholder = S.t('nl.ph'); f.elements.email.setAttribute('aria-label', S.t('nl.label'));
      btn.textContent = S.t('nl.btn');
      box.querySelector('.nlp-x').setAttribute('aria-label', S.t('nlp.close'));
    }
    text(); if (S.onLang) S.onLang(text);
    var io = null;
    function close(done) {
      if (io) io.disconnect();
      box.classList.remove('on');
      set(done ? { done: 1 } : { until: Date.now() + PAUSE_MS });
      setTimeout(function () { box.remove(); }, 320);
      S.track(done ? 'newsletter_popup_done' : 'newsletter_popup_close');
    }
    box.querySelector('.nlp-x').addEventListener('click', function () { close(false); });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(false); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (f.elements.email.value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = S.t('nl.invalid'); return; }
      btn.disabled = true; msg.textContent = '…';
      fetch('/api/subscribe/', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, website: f.elements.website.value, lang: S.lang, source: location.pathname + '#popup' }) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (o) {
          if (o.ok) { msg.textContent = S.t('nl.ok'); f.hidden = true; S.track('newsletter_subscribe'); set({ done: 1 }); setTimeout(function () { close(true); }, 2200); }
          else { msg.textContent = S.t(o.j.error === 'not_configured' ? 'nl.soon' : 'nl.err'); btn.disabled = false; }
        })
        .catch(function () { msg.textContent = S.t('nl.err'); btn.disabled = false; });
    });
    document.body.appendChild(box);
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('on'); }); });
    S.track('newsletter_popup_view');
    /* Si en pantalla hay otro formulario de suscripción, el aviso se oculta para no repetirse; vuelve cuando deja de verse */
    var forms = Array.prototype.slice.call(document.querySelectorAll('form[data-nl]')), seen = {};
    if (forms.length && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(function (items) {
        items.forEach(function (i) { seen[forms.indexOf(i.target)] = i.isIntersecting; });
        var any = Object.keys(seen).some(function (k) { return seen[k]; });
        box.classList.toggle('off', any);
        box.setAttribute('aria-hidden', any ? 'true' : 'false');
        if ('inert' in box) box.inert = any;
      }, { threshold: 0.15 });
      forms.forEach(function (f) { io.observe(f); });
    }
  }
  var shown = false;
  function show() { if (shown) return; shown = true; window.removeEventListener('scroll', onScroll); build(); }
  function onScroll() { if (scrollY > innerHeight * 0.6) show(); }
  window.addEventListener('scroll', onScroll, { passive: true });
  setTimeout(show, 9000);
})();
