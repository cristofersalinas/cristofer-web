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
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h);
    var pad = Math.round(w * 0.075), fam = '"DM Sans", Arial, sans-serif';
    var size = Math.round(w * (story ? 0.095 : 0.066));
    x.textBaseline = 'alphabetic';
    var kick = ((document.querySelector('.kicker') || {}).dataset || {}).orig || (document.querySelector('.kicker') || {}).textContent || '';
    x.fillStyle = '#6b6b6b'; x.font = '600 ' + Math.round(w * (story ? 0.034 : 0.024)) + 'px ' + fam;
    x.fillText(kick.toUpperCase(), pad, story ? h * 0.2 : pad + 20);
    x.fillStyle = '#000000'; x.font = '500 ' + size + 'px ' + fam;
    var lines = wrap(x, title, w - pad * 2);
    if (lines.length > 6) { lines = lines.slice(0, 6); lines[5] = lines[5].replace(/\s*\S*$/, '') + '…'; }
    var lh = size * 1.18, y0 = story ? (h - lines.length * lh) / 2 : (h - lines.length * lh) / 2 + 10;
    lines.forEach(function (l, i) { x.fillText(l, pad, y0 + (i + 1) * lh); });
    x.font = '600 ' + Math.round(w * (story ? 0.044 : 0.03)) + 'px ' + fam; x.fillStyle = '#000000';
    x.fillText('Cristofer Salinas', pad, h - pad - (story ? 110 : 20));
    x.font = '500 ' + Math.round(w * (story ? 0.038 : 0.026)) + 'px ' + fam; x.fillStyle = '#6b6b6b';
    x.fillText(story ? (Site.lang === 'en' ? 'Read it at southamericanrocker.com' : 'Léelo en southamericanrocker.com') : 'southamericanrocker.com/blog', pad, h - pad + (story ? -40 : 24));
    return c;
  }
  function toBlob(c) { return new Promise(function (res) { c.toBlob(res, 'image/png'); }); }
  function ready() { return (document.fonts && document.fonts.load) ? document.fonts.load('500 48px "DM Sans"').catch(function () {}) : Promise.resolve(); }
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

  /* ---------- compartir: botón con el icono de compartir → menú nativo (móvil) o ventana con las opciones (escritorio) ---------- */
  var BRAND = {"x": "<path d=\"M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z\"></path>", "linkedin": "<path d=\"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z\"></path>", "github": "<path d=\"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12\"></path>", "whatsapp": "<path d=\"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z\"></path>", "instagram": "<path d=\"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077\"></path>", "goodreads": "<path d=\"M11.43 23.995c-3.608-.208-6.274-2.077-6.448-5.078.695.007 1.375-.013 2.07-.006.224 1.342 1.065 2.43 2.683 3.026 1.583.496 3.737.46 5.082-.174 1.351-.636 2.145-1.822 2.503-3.577.212-1.042.236-1.734.231-2.92l-.005-1.631h-.059c-1.245 2.564-3.315 3.53-5.59 3.475-5.74-.054-7.68-4.534-7.528-8.606.01-5.241 3.22-8.537 7.557-8.495 2.354-.14 4.605 1.362 5.554 3.37l.059.002.002-2.918 2.099.004-.002 15.717c-.193 7.04-4.376 7.89-8.209 7.811zm6.1-15.633c-.096-3.26-1.601-6.62-5.503-6.645-3.954-.017-5.625 3.592-5.604 6.85-.013 3.439 1.643 6.305 4.703 6.762 4.532.591 6.551-3.411 6.404-6.967z\"></path>"};
  function brand(k) { return '<svg class="brand" viewBox="0 0 24 24" aria-hidden="true">' + BRAND[k] + '</svg>'; }
  var LINEICON = {
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15V6a2 2 0 0 1 2-2h9"></path></svg>',
    image: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="9" cy="9" r="1.5"></circle><path d="m21 15-5-5L5 21"></path></svg>',
    more: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.2"></circle><circle cx="12" cy="12" r="1.2"></circle><circle cx="19" cy="12" r="1.2"></circle></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>'
  };
  var isTouch = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
  var dlg = null;
  function opt(key, icon, label) { return '<button type="button" class="sd-opt" data-share="' + key + '"><span class="sd-ico">' + icon + '</span><span class="sd-lab">' + label + '</span></button>'; }
  function buildDialog() {
    dlg = document.createElement('dialog');
    dlg.className = 'share-dialog';
    dlg.setAttribute('aria-labelledby', 'sd-title');
    dlg.innerHTML =
      '<div class="sd-head"><h2 id="sd-title">' + Site.t('share.title') + '</h2><button type="button" class="sd-close" aria-label="' + Site.t('share.close') + '">' + LINEICON.close + '</button></div>' +
      '<div class="sd-grid">' +
        opt('x', brand('x'), 'X') +
        opt('linkedin', brand('linkedin'), 'LinkedIn') +
        opt('whatsapp', brand('whatsapp'), 'WhatsApp') +
        opt('story', brand('instagram'), Site.t('share.instagram')) +
        opt('imgx', LINEICON.image, Site.t('share.imgx')) +
        (navigator.share ? opt('native', LINEICON.more, Site.t('share.more')) : '') +
      '</div>' +
      '<div class="sd-link"><input type="text" readonly value="' + canonical + '" aria-label="' + Site.t('share.link') + '"><button type="button" data-share="copy">' + Site.t('share.copy') + '</button></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.querySelector('.sd-close').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('.sd-link input').addEventListener('focus', function (e) { e.target.select(); });
    dlg.addEventListener('click', function (e) { var b = e.target.closest('[data-share]'); if (b) act(b.dataset.share, b); });
  }
  function openDialog() {
    if (dlg) { dlg.remove(); dlg = null; }   // se reconstruye para tomar el idioma actual
    buildDialog();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    Site.track('share_open');
  }
  function nativeShare() {
    Site.track('share_native');
    return navigator.share({ title: title, url: withUtm('native') }).catch(function (e) { if (e && e.name !== 'AbortError') openDialog(); });
  }
  function act(k, b) {
    if (k === 'open') { if (isTouch && navigator.share) nativeShare(); else openDialog(); }
    else if (k === 'native') { if (dlg && dlg.open) dlg.close(); nativeShare(); }
    else if (k === 'x') { Site.track('share_x'); window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(withUtm('x')) + '&via=crissttofers', '_blank', 'noopener'); }
    else if (k === 'linkedin') { Site.track('share_linkedin'); window.open('https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(withUtm('linkedin')), '_blank', 'noopener'); }
    else if (k === 'whatsapp') { Site.track('share_whatsapp'); window.open('https://wa.me/?text=' + encodeURIComponent(title + ' ' + withUtm('whatsapp')), '_blank', 'noopener'); }
    else if (k === 'copy') {
      Site.track('share_copy');
      var lab = b.textContent, done = function () { b.textContent = Site.t('share.copied'); setTimeout(function () { b.textContent = lab; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(canonical).then(done, done); else done();
    }
    else if (k === 'imgx' || k === 'story') shareImage(k, b.querySelector('.sd-lab') || b);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-share-bar]'), function (bar) {
    bar.addEventListener('click', function (e) { var b = e.target.closest('[data-share]'); if (b) act(b.dataset.share, b); });
  });

  /* ---------- suscripción ---------- */
  var T0 = Date.now();
  Array.prototype.forEach.call(document.querySelectorAll('[data-nl]'), function (form) {
    var msg = form.querySelector('.nl-msg'), btn = form.querySelector('button[type=submit]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (form.elements.email.value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = Site.t('nl.invalid'); return; }
      btn.disabled = true; msg.textContent = '…';
      fetch('/api/subscribe/', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, website: form.elements.website.value, lang: Site.lang, source: location.pathname, el: Date.now() - T0 }) })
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
