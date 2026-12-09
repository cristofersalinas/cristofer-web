/* Compartir (X, LinkedIn, WhatsApp, copiar, imagen para X, historia de Instagram) y suscripción al boletín. */
(function () {
  var Site = window.Site || { t: function (k) { return k; }, track: function () {}, lang: 'es' };
  var canonical = (document.querySelector('link[rel="canonical"]') || {}).href || location.href.split('#')[0].split('?')[0];
  var title = (document.querySelector('.a-head h1') || {}).textContent || document.title;
  function withUtm(src) { return canonical + '?utm_source=' + src + '&utm_medium=social&utm_campaign=share'; }
  function flash(btn, key) {
    var old = btn.textContent; btn.textContent = Site.t(key); btn.disabled = true;
    setTimeout(function () { btn.textContent = old; btn.disabled = false; }, 1600);
  }

  /* ---------- imágenes (se dibujan en el navegador con la tipografía del sitio) ---------- */
  function wrap(ctx, text, maxW) {
    var words = text.split(/\s+/), lines = [], cur = '';
    words.forEach(function (w) {
      var test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test;
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function card(w, h, story) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d');
    x.fillStyle = '#fde6c8'; x.fillRect(0, 0, w, h);
    var pad = Math.round(w * 0.075), fam = 'headingFont, "Zalando Sans", Arial, sans-serif';
    var size = Math.round(w * (story ? 0.095 : 0.066));
    x.textBaseline = 'alphabetic';
    var kick = ((document.querySelector('.kicker') || {}).dataset || {}).orig || (document.querySelector('.kicker') || {}).textContent || '';
    x.fillStyle = '#7a5a2f'; x.font = '600 ' + Math.round(w * (story ? 0.034 : 0.024)) + 'px ' + fam;
    x.fillText(kick.toUpperCase(), pad, story ? h * 0.2 : pad + 20);
    x.fillStyle = '#2d2720'; x.font = '700 ' + size + 'px ' + fam;
    var lines = wrap(x, title, w - pad * 2);
    if (lines.length > 6) { lines = lines.slice(0, 6); lines[5] = lines[5].replace(/\s*\S*$/, '') + '…'; }
    var lh = size * 1.18, y0 = story ? (h - lines.length * lh) / 2 : (h - lines.length * lh) / 2 + 10;
    lines.forEach(function (l, i) { x.fillText(l, pad, y0 + (i + 1) * lh); });
    x.font = '600 ' + Math.round(w * (story ? 0.044 : 0.03)) + 'px ' + fam; x.fillStyle = '#2d2720';
    x.fillText('Cristofer Salinas', pad, h - pad - (story ? 110 : 20));
    x.font = '500 ' + Math.round(w * (story ? 0.038 : 0.026)) + 'px ' + fam; x.fillStyle = '#7a5a2f';
    x.fillText(story ? (Site.lang === 'en' ? 'Read it at southamericanrocker.com' : 'Léelo en southamericanrocker.com') : 'southamericanrocker.com/blog', pad, h - pad + (story ? -40 : 24));
    return c;
  }
  function toBlob(c) { return new Promise(function (res) { c.toBlob(res, 'image/png'); }); }
  function ready() { return (document.fonts && document.fonts.load) ? document.fonts.load('700 48px headingFont').catch(function () {}) : Promise.resolve(); }
  function slug() { return (location.pathname.split('/').filter(Boolean).pop() || 'entrada'); }
  function shareImage(kind, btn) {
    var story = kind === 'story';
    return ready().then(function () { return toBlob(card(story ? 1080 : 1600, story ? 1920 : 900, story)); }).then(function (blob) {
      var file = new File([blob], (story ? 'historia-' : 'x-') + slug() + '.png', { type: 'image/png' });
      Site.track(story ? 'share_story' : 'share_image_x');
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        return navigator.share({ files: [file], text: story ? '' : title + ' ' + withUtm('x') }).catch(function () {});
      }
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      if (!story) window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(withUtm('x')), '_blank', 'noopener');
      flash(btn, story ? 'share.story.ok' : 'share.imgx.ok');
    });
  }

  /* ---------- botones ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-share-bar]'), function (bar) {
    var nat = bar.querySelector('[data-share="native"]');
    if (nat && !navigator.share) nat.hidden = true;
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-share]'); if (!b) return;
      var k = b.dataset.share;
      if (k === 'native') { Site.track('share_native'); navigator.share({ title: title, url: withUtm('native') }).catch(function () {}); }
      else if (k === 'x') { Site.track('share_x'); window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(withUtm('x')) + '&via=crissttofers', '_blank', 'noopener'); }
      else if (k === 'linkedin') { Site.track('share_linkedin'); window.open('https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(withUtm('linkedin')), '_blank', 'noopener'); }
      else if (k === 'whatsapp') { Site.track('share_whatsapp'); window.open('https://wa.me/?text=' + encodeURIComponent(title + ' ' + withUtm('whatsapp')), '_blank', 'noopener'); }
      else if (k === 'copy') {
        Site.track('share_copy');
        var done = function () { flash(b, 'share.copied'); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(canonical).then(done, done); else done();
      }
      else if (k === 'imgx' || k === 'story') shareImage(k, b);
    });
  });

  /* ---------- suscripción ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-nl]'), function (form) {
    var msg = form.querySelector('.nl-msg'), btn = form.querySelector('button[type=submit]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (form.elements.email.value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = Site.t('nl.invalid'); return; }
      btn.disabled = true; msg.textContent = '…';
      fetch('/api/subscribe/', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, website: form.elements.website.value, lang: Site.lang, source: location.pathname }) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (o) {
          if (o.ok) { msg.textContent = Site.t('nl.ok'); form.reset(); Site.track('newsletter_subscribe'); }
          else msg.textContent = Site.t(o.j.error === 'not_configured' ? 'nl.soon' : 'nl.err');
        })
        .catch(function () { msg.textContent = Site.t('nl.err'); })
        .then(function () { btn.disabled = false; });
    });
  });
})();
