(function () {
  var TABS = ['todo', 'fintech', 'marketplace', 'citas'];
  var MOVE = Date.UTC(2026, 6, 1); // desde esta fecha escribo desde Madrid; antes, desde Chile
  var list = document.getElementById('post-list');
  var empty = document.getElementById('empty');
  var status = document.getElementById('status');
  var tabs = document.querySelectorAll('[role="tab"]');
  var archiveEl = document.getElementById('archive');
  var typesEl = document.getElementById('types');
  var indsEl = document.getElementById('inds');
  var sortEl = document.getElementById('sort');
  var form = document.getElementById('search');
  var input = document.getElementById('q');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function tzOf(d) { return d.getTime() < MOVE ? 'America/Santiago' : 'Europe/Madrid'; }
  function parts(d) {
    var f = new Intl.DateTimeFormat('en-CA', { timeZone: tzOf(d), year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(d);
    var o = {}; f.forEach(function (x) { o[x.type] = x.value; });
    return o;
  }
  function fmt(d) {
    return d.toLocaleDateString('es', { timeZone: tzOf(d), day: 'numeric', month: 'short', year: 'numeric' }).replace(/\./g, '');
  }
  function monthName(ym) {
    var a = ym.split('-');
    var n = new Date(Date.UTC(+a[0], +a[1] - 1, 1)).toLocaleDateString('es', { timeZone: 'UTC', month: 'long' });
    return n.charAt(0).toUpperCase() + n.slice(1);
  }
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  /* ---------- relevancia ---------- */
  // Puntaje transparente: lo visual, el respaldo de un medio, la extensión y el vocabulario técnico suman.
  var TECH = ['underwriting','factoring','factoraje','take rate','capex','opex','flywheel','longtail','network effects','b2b','b2c','kyc','aml','saas','mrr','arr','gtm','roadmap','unit economics','aggregator','margen','ticket','pipeline','crm','scoring','riesgo','credito','financiamiento','licitac','poliza','garantia','logistica','ultima milla','marketplace','fintech','funding','agentes','claude','cursor','api','mvp','churn','cohorte','roi','distribuidor','proveedor'];
  function score(p) {
    var s = 0;
    if (p.image) s += 30;                                   // tiene algo visual
    if (p.pages || p.pdf) s += 10;                          // además, un documento
    if (p.backing) s += 30;                                 // respaldo de una revista o un diario
    s += 25 * Math.min(1, (p.text || '').length / 1500);    // extensión
    var n = 0; TECH.forEach(function (w) { if (p._hay.indexOf(w) > -1) n++; });
    s += Math.min(20, n * 3);                               // vocabulario técnico
    s += (p.boost || 0);                                    // ajuste manual
    return s;
  }
  function byScore(a, b) { return (b._score - a._score) || (b._d - a._d); }

  var posts = (window.POSTS || []).map(function (p) {
    var d = new Date(p.date.length <= 10 ? p.date + 'T12:00:00Z' : p.date);
    var pt = parts(d);
    p._d = d; p._ym = pt.year + '-' + pt.month; p._y = pt.year;
    p._type = p.type || (p.source ? 'Post corto' : '');
    p._hay = norm([p.title, p.subtitle, p.text, p.industry, p._type].join(' '));
    return p;
  });
  posts.forEach(function (p) { p._score = score(p); });
  posts.sort(function (a, b) { return b._d - a._d; });

  /* ---------- estado (vive en el hash de la URL) ---------- */
  function readState() {
    var h = (location.hash || '').replace(/^#/, '');
    var s = { tab: 'todo', m: '', tipo: '', ind: '', q: '', sort: 'rel' };
    if (TABS.indexOf(h) > -1) { s.tab = h; return s; }
    var sp = new URLSearchParams(h);
    if (TABS.indexOf(sp.get('tab')) > -1) s.tab = sp.get('tab');
    s.m = sp.get('m') || ''; s.tipo = sp.get('tipo') || ''; s.ind = sp.get('ind') || ''; s.q = sp.get('q') || '';
    s.sort = ['recent', 'old'].indexOf(sp.get('sort')) > -1 ? sp.get('sort') : 'rel';
    return s;
  }
  function hashOf(s) {
    var sp = new URLSearchParams();
    if (s.tab !== 'todo') sp.set('tab', s.tab);
    if (s.m) sp.set('m', s.m);
    if (s.tipo) sp.set('tipo', s.tipo);
    if (s.ind) sp.set('ind', s.ind);
    if (s.q) sp.set('q', s.q);
    if (s.sort !== 'rel') sp.set('sort', s.sort);
    var t = sp.toString();
    return t ? '#' + t : location.pathname;
  }
  function withState(s, over) { var o = {}; for (var k in s) o[k] = s[k]; for (var j in over) o[j] = over[j]; return o; }
  function toggle(s, key, val) { var o = {}; o[key] = s[key] === val ? '' : val; return withState(s, o); }
  var state = readState();
  function go(s) { state = s; history.replaceState(null, '', hashOf(s)); render(); }

  /* ---------- vista previa con desvanecido para textos largos ---------- */
  var LINES = 12;      // líneas visibles antes del desvanecido
  var SLACK = 3;       // si sobran menos de estas líneas, se muestra completo
  var clips = [];
  function findClip(tx) { for (var i = 0; i < clips.length; i++) if (clips[i].tx === tx) return clips[i]; }
  function fitClip(c) {
    if (c.open) return;
    var tx = c.tx;
    tx.classList.remove('clipped'); tx.style.maxHeight = '';
    var lh = parseFloat(getComputedStyle(tx).lineHeight) || 24;
    if (tx.scrollHeight > lh * (LINES + SLACK)) {
      tx.style.maxHeight = (lh * LINES) + 'px';
      tx.classList.add('clipped');
      c.btn.hidden = false;
    } else {
      c.btn.hidden = true;
    }
  }
  function toggleClip(c) {
    if (!c) return;
    var tx = c.tx, lh = parseFloat(getComputedStyle(tx).lineHeight) || 24;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!c.open) {
      c.open = true;
      tx.classList.add('opening');
      tx.style.maxHeight = tx.scrollHeight + 'px';
      tx.classList.remove('clipped');
      c.btn.textContent = 'Leer menos'; c.btn.setAttribute('aria-expanded', 'true');
      var done = function () { if (c.open) { tx.style.maxHeight = 'none'; tx.classList.remove('opening'); } };
      reduce ? done() : setTimeout(done, 380);
    } else {
      c.open = false;
      tx.style.maxHeight = tx.scrollHeight + 'px';
      void tx.offsetHeight;
      tx.classList.add('clipped');
      tx.style.maxHeight = (lh * LINES) + 'px';
      c.btn.textContent = 'Leer más'; c.btn.setAttribute('aria-expanded', 'false');
      var top = tx.closest('.post').getBoundingClientRect().top;
      if (top < 0) tx.closest('.post').scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
    }
  }
  var rz;
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { clips.forEach(fitClip); }, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { clips.forEach(fitClip); });

  /* ---------- tarjeta de entrada ---------- */
  function card(p) {
    var art = el('article', 'post');
    var head = el('div', 'post-head'), rest = el('div', 'post-rest'), body = head;

    var meta = el('div', 'post-meta');
    var av = el('img', 'avatar'); av.src = '../img/portrait.jpg'; av.alt = ''; av.width = 24; av.height = 24;
    meta.appendChild(av);
    meta.appendChild(el('span', 'author', 'Cristofer Salinas'));
    meta.appendChild(el('span', 'dot', '·'));
    var tm = el('time', 'date', fmt(p._d)); tm.dateTime = p._d.toISOString();
    meta.appendChild(tm);
    body.appendChild(meta);

    var link = p.sourceUrl || p.url;
    if (p.title) {
      var h = el('h2', 'post-title');
      if (link) { var a = el('a', null, p.title); a.href = link; if (p.sourceUrl) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } h.appendChild(a); } else { h.textContent = p.title; }
      body.appendChild(h);
    }
    if (p.subtitle) body.appendChild(el('p', 'post-sub', p.subtitle));
    body = p.title ? rest : head;
    if (p.text) {
      var tx = el('p', p.title ? 'post-text' : 'post-text post-text-lead', p.text);
      body.appendChild(tx);
      var tg = el('button', 'post-more', 'Leer más');
      tg.type = 'button'; tg.hidden = true; tg.setAttribute('aria-expanded', 'false');
      body.appendChild(tg);
      clips.push({ tx: tx, btn: tg, open: false });
      tg.addEventListener('click', function () { toggleClip(findClip(tx)); });
    }

    body = rest;
    var tags = el('ul', 'post-tags');
    var SRC = { x: 'X', linkedin: 'LinkedIn' };
    [['industry', p.industry], ['type', p._type]].forEach(function (t) {
      if (t[1]) tags.appendChild(el('li', 'tag-' + t[0], t[1]));
    });
    if (p.backing) tags.appendChild(el('li', 'tag-backing', 'En ' + p.backing));
    if (p.source) tags.appendChild(el('li', 'tag-source', SRC[p.source] || p.source));
    if (p.example) tags.appendChild(el('li', 'tag-example', 'Ejemplo'));
    body.appendChild(tags);
    if (p.pages) {
      var row = el('div', 'post-docs');
      var vb = el('button', 'doc-btn', 'Ver el extracto (' + p.pages.length + ' págs.)');
      vb.type = 'button';
      vb.addEventListener('click', function () { openDoc(p); });
      row.appendChild(vb);
      if (p.pdf) { var d = el('a', 'doc-link', 'Descargar PDF'); d.href = p.pdf; d.setAttribute('download', ''); row.appendChild(d); }
      body.appendChild(row);
    }
    if (p.source && p.sourceUrl) {
      var o = el('a', 'post-origin', 'Ver el post original en ' + (SRC[p.source] || p.source) + ' ↗');
      o.href = p.sourceUrl; o.target = '_blank'; o.rel = 'noopener noreferrer';
      body.appendChild(o);
    }

    art.appendChild(head);
    if (p.image) {
      art.classList.add('has-image');
      var img = el('img', 'post-img'); img.src = p.image; img.alt = ''; img.loading = 'lazy'; if (p.imagePos) img.style.objectPosition = p.imagePos;
      art.appendChild(img);
    }
    art.appendChild(rest);
    return art;
  }

  /* ---------- visor de documento ---------- */
  var dlg;
  function openDoc(p) {
    if (!dlg) {
      dlg = el('dialog', 'doc');
      dlg.setAttribute('aria-label', 'Visor del documento');
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      document.body.appendChild(dlg);
    }
    dlg.textContent = '';
    var bar = el('div', 'doc-bar');
    bar.appendChild(el('span', 'doc-title', p.title));
    var cl = el('button', 'doc-close', 'Cerrar'); cl.type = 'button';
    cl.addEventListener('click', function () { dlg.close(); });
    bar.appendChild(cl);
    dlg.appendChild(bar);
    var sc = el('div', 'doc-pages');
    p.pages.forEach(function (src, i) {
      var im = el('img'); im.src = src; im.alt = 'Página ' + (i + 1) + ' de ' + p.pages.length;
      sc.appendChild(im);
    });
    dlg.appendChild(sc);
    dlg.showModal();
    var at = sc.children[p.openAt || 0];
    if (at && (p.openAt || 0) > 0) {
      Promise.all(Array.prototype.map.call(sc.children, function (im) { return im.decode ? im.decode().catch(function () {}) : null; }))
        .then(function () { sc.scrollTop = at.offsetTop - sc.offsetTop - 16; });
    }
  }

  /* ---------- barra lateral: archivo, tipo, industria ---------- */
  function link(text, count, s, over, key, val) {
    var a = el('a', 'side-link');
    var next = withState(s, key ? (function () { var o = {}; o[key] = s[key] === val ? '' : val; return o; })() : over);
    a.href = hashOf(next);
    var on = key && s[key] === val;
    if (on) a.setAttribute('aria-current', 'true');
    a.appendChild(el('span', null, text));
    if (count != null) a.appendChild(el('span', 'count', String(count)));
    a.addEventListener('click', function (e) { e.preventDefault(); go(next); });
    return a;
  }
  function countBy(fn) {
    var m = {}; posts.forEach(function (p) { var k = fn(p); if (k) m[k] = (m[k] || 0) + 1; });
    return m;
  }
  function renderSide() {
    // Archivo por año y mes
    archiveEl.textContent = '';
    var byYear = {};
    posts.forEach(function (p) { (byYear[p._y] = byYear[p._y] || {})[p._ym] = ((byYear[p._y] || {})[p._ym] || 0) + 1; });
    var years = Object.keys(byYear).sort(function (a, b) { return b - a; });
    var activeYear = state.m ? state.m.slice(0, 4) : null;
    years.forEach(function (y, i) {
      var det = el('details', 'year');
      if (activeYear ? activeYear === y : i === 0) det.open = true;
      var total = 0; Object.keys(byYear[y]).forEach(function (k) { total += byYear[y][k]; });
      var sm = el('summary'); sm.appendChild(el('span', null, y)); sm.appendChild(el('span', 'count', String(total)));
      det.appendChild(sm);
      var ul = el('ul');
      Object.keys(byYear[y]).sort().reverse().forEach(function (ym) {
        var li = el('li');
        li.appendChild(link(monthName(ym), byYear[y][ym], state, null, 'm', ym));
        ul.appendChild(li);
      });
      det.appendChild(ul);
      archiveEl.appendChild(det);
    });
    // Tipo e industria
    function fill(target, map, key) {
      target.textContent = '';
      Object.keys(map).sort(function (a, b) { return map[b] - map[a] || a.localeCompare(b); }).forEach(function (k) {
        var li = el('li'); li.appendChild(link(k, map[k], state, null, key, k)); target.appendChild(li);
      });
    }
    fill(typesEl, countBy(function (p) { return p._type; }), 'tipo');
    fill(indsEl, countBy(function (p) { return p.industry; }), 'ind');
  }

  /* ---------- listado ---------- */
  function matches(p) {
    if (state.tab !== 'todo' && p.category !== state.tab) return false;
    if (state.m && p._ym !== state.m) return false;
    if (state.tipo && p._type !== state.tipo) return false;
    if (state.ind && p.industry !== state.ind) return false;
    if (state.q && p._hay.indexOf(norm(state.q)) === -1) return false;
    return true;
  }
  function renderStatus(n) {
    status.textContent = '';
    var active = [];
    if (state.m) active.push(['m', monthName(state.m) + ' ' + state.m.slice(0, 4)]);
    if (state.tipo) active.push(['tipo', state.tipo]);
    if (state.ind) active.push(['ind', state.ind]);
    if (state.q) active.push(['q', '«' + state.q + '»']);
    status.appendChild(el('span', 'count-text', n + (n === 1 ? ' entrada' : ' entradas')));
    active.forEach(function (a) {
      var b = el('button', 'chip-x', a[1] + ' ×'); b.type = 'button';
      b.setAttribute('aria-label', 'Quitar filtro ' + a[1]);
      b.addEventListener('click', function () { var o = {}; o[a[0]] = ''; if (a[0] === 'q') input.value = ''; go(withState(state, o)); });
      status.appendChild(b);
    });
    if (active.length) {
      var c = el('button', 'clear', 'Quitar filtros'); c.type = 'button';
      c.addEventListener('click', function () { input.value = ''; go(withState(state, { m: '', tipo: '', ind: '', q: '' })); });
      status.appendChild(c);
    }
  }
  function render() {
    list.textContent = '';
    clips = [];
    var shown = posts.filter(matches);
    if (state.sort === 'rel') shown.sort(byScore); else if (state.sort === 'old') shown.sort(function (a, b) { return a._d - b._d; });
    sortEl.value = state.sort;
    shown.forEach(function (p) { list.appendChild(card(p)); });
    clips.forEach(fitClip);
    empty.hidden = shown.length > 0;
    renderStatus(shown.length);
    tabs.forEach(function (t) {
      var on = t.dataset.filter === state.tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    renderSide();
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { go(withState(state, { tab: t.dataset.filter })); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (n == null) return;
      var next = tabs[(n + tabs.length) % tabs.length];
      next.focus(); next.click();
    });
  });
  sortEl.addEventListener('change', function () { go(withState(state, { sort: sortEl.value })); });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  input.addEventListener('input', function () { go(withState(state, { q: input.value.trim() })); });
  window.addEventListener('hashchange', function () { state = readState(); input.value = state.q; render(); });
  input.value = state.q;
  render();
})();
