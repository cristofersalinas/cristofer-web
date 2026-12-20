(function () {
  var TABS = ['todo', 'fintech', 'marketplace', 'notas', 'archivo'];
  var Lib = window.BlogLib;
  var Site = window.Site || { t: function (k) { return k; }, tr: function (v) { return v; }, locale: function () { return 'es'; }, apply: function () {}, onLang: function () {} };
  var list = document.getElementById('post-list');
  var empty = document.getElementById('empty');
  var status = document.getElementById('status');
  var tabs = document.querySelectorAll('[role="tab"]');
  var archiveEl = document.getElementById('archive');
  var archiveM = document.getElementById('archive-m');
  var isMobile = function () { return matchMedia('(max-width:900px)').matches; };
  var typesEl = document.getElementById('types');
  var indsEl = document.getElementById('inds');
  var sortEl = document.getElementById('sort');
  var inputs = Array.prototype.slice.call(document.querySelectorAll('input[data-q]'));
  var forms = Array.prototype.slice.call(document.querySelectorAll('form.search'));
  function setQ(v, except) { inputs.forEach(function (i) { if (i !== except) i.value = v; }); }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function tzOf(d) { return Lib.tzOf(d); }
  function parts(d) {
    var f = new Intl.DateTimeFormat('en-CA', { timeZone: tzOf(d), year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(d);
    var o = {}; f.forEach(function (x) { o[x.type] = x.value; });
    return o;
  }
  function fmt(d) { return Lib.fmtShort(d); }
  function monthName(ym) {
    var a = ym.split('-');
    var n = new Date(Date.UTC(+a[0], +a[1] - 1, 1)).toLocaleDateString(Site.locale(), { timeZone: 'UTC', month: 'long' });
    return n.charAt(0).toUpperCase() + n.slice(1);
  }
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  /* ---------- relevancia ---------- */
  // Puntaje transparente. Suma: algo visual, respaldo de un medio, extensión, empresas nombradas, vocabulario técnico
  // y los temas que más me importan (fintech, estadística, probabilidad): cuantos más toca una entrada, más sube.
  var TECH = ['take rate','capex','opex','flywheel','longtail','network effects','b2b','b2c','saas','mrr','arr','gtm','roadmap','unit economics','aggregator','margen','ticket','pipeline','crm','licitac','poliza','logistica','ultima milla','marketplace','agentes','claude','cursor','api','mvp','churn','roi','distribuidor','proveedor'];
  var TOPICS = {
    fintech: ['fintech','factoring','factoraje','credito','underwriting','lending','prestamo','financiamiento','banco','riesgo','scoring','kyc','aml','pago','tarjeta','seguro','garantia','capital','inversion','funding','deuda','liquidez','cobranza','pyme'],
    marketplace: ['marketplace','take rate','delivery','oferta y demanda','vendedor','comprador','proveedor','distribuidor','logistica','ultima milla','plataforma','aggregator','network effects','flywheel','longtail','mercado'],
    estadistica: ['estadistic','promedio','mediana','desviacion','varianza','correlacion','regresion','muestra','distribucion','cohorte','significancia','a/b','sesgo','outlier','kpi','metrica','tendencia','porcentaje','dato','datos','modelo'],
    probabilidad: ['probabilidad','probable','azar','incertidumbre','aleatori','suerte','esperado','apuesta','bayes','escenario','estocastic','monte carlo','riesgo','excepcion','certeza','chance','prob.']
  };
  // Empresas y productos que, al nombrarse, suben una entrada (nombres normalizados, sin tildes)
  var COMPANIES = ['xepelin','mecanu','creditalo','favo','muni','tiger','monashees','vambe','uber','doordash','apollo','mercado publico','mercado libre','mercadolibre','mercadopago','rappi','kavak','nubank','konfio','belvo','cornershop','cabify','airbnb','amazon','stripe','shopify','openai','anthropic','claude','cursor','factorial','welpay','finfast','amdd'];
  var COMPANY_RE = COMPANIES.map(function (c) { return new RegExp('(^|[^a-z0-9])' + c + '([^a-z0-9]|$)'); });
  function companiesOf(p) { var n = 0; COMPANY_RE.forEach(function (re) { if (re.test(p._hay)) n++; }); return n; }
  // Peso de cada industria: fintech, marketplace e IA pesan más; pymes menos; «Otros» al final
  var IND_RANK = { 'Fintech': 0, 'Marketplace': 1, 'IA': 2, 'Startups': 3, 'Producto': 4, 'Logística': 5, 'Automotriz': 6, 'Empleo': 7, 'Pymes': 8, 'Otros': 99 };
  var IND_BONUS = { 'Fintech': 10, 'Marketplace': 10, 'IA': 10, 'Pymes': -30 };
  // Peso por tipo: la columna de opinión queda entre Marketplace (+10) y Pymes (−10)
  var TYPE_BONUS = { 'Columna de opinión': 5 };
  function indRank(k) { return k in IND_RANK ? IND_RANK[k] : 50; }
  function topicsOf(p) {
    var out = {};
    Object.keys(TOPICS).forEach(function (g) {
      var hits = 0; TOPICS[g].forEach(function (w) { if (p._hay.indexOf(w) > -1) hits++; });
      if (g === 'fintech' && (p.category === 'fintech' || p.industry === 'Fintech')) hits = Math.max(hits, 1) + 1;
      if (g === 'marketplace' && (p.category === 'marketplace' || p.industry === 'Marketplace')) hits = Math.max(hits, 1) + 1;
      if (hits) out[g] = hits;
    });
    return out;
  }
  function score(p) {
    var s = 0;
    if (p.image) s += 30;                                   // tiene algo visual
    if (p.pages || p.pdf) s += 10;                          // además, un documento
    if (p.backing) s += 30;                                 // respaldo de una revista o un diario
    s += 25 * Math.min(1, (p.text || '').length / 1500);    // extensión
    var n = 0; TECH.forEach(function (w) { if (p._hay.indexOf(w) > -1) n++; });
    s += Math.min(20, n * 3);                               // vocabulario técnico
    var t = topicsOf(p);
    Object.keys(t).forEach(function (g) { s += 12 + Math.min(9, (t[g] - 1) * 3); });  // fintech / estadística / probabilidad
    s += TYPE_BONUS[p.type] || 0;                             // tipo de entrada
    s += IND_BONUS[p.industry] || 0;                          // industria con más o menos peso
    if (p.category === 'fintech' || p.category === 'marketplace') s += 15;   // pertenece a fintech o marketplace
    var co = companiesOf(p);
    if (co) s += Math.min(25, 15 + (co - 1) * 5);          // nombra empresas
    if (p.personal) s -= 140;                                // crónica o historia personal escrita

    s += (p.boost || 0);                                    // ajuste manual
    return s;
  }
  function byScore(a, b) { return (b._score - a._score) || (b._d - a._d); }

  var posts = (window.POSTS || []).map(function (p) {
    var d = Lib.dateOf(p);
    var pt = parts(d);
    p._d = d; p._ym = pt.year + '-' + pt.month; p._y = pt.year;
    p._type = p.type || (p.source ? 'Post' : '');
    p._hay = norm([p.title, p.subtitle, p.text, p.industry, p._type].join(' '));
    return p;
  });
  Lib.assignSlugs(posts);
  if (window.Metrics) Metrics.loadSite(posts.map(function (p) { return p._slug; }));
  Lib.assignIndustries(posts);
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

  /* ---------- vista previa y lector ---------- */
  var SRC = Lib.SRC;
  var preview = Lib.preview;
  var CLOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>';
  function tagsOf(p) {
    var tags = el('ul', 'post-tags');
    [['industry', p._ind === 'Otros' ? '' : p._ind], ['type', p._type]].forEach(function (t) {
      if (t[1]) tags.appendChild(el('li', 'tag-' + t[0], Site.tr(t[1])));
    });
    if (p.backing) tags.appendChild(el('li', 'tag-backing', Site.t('backing', { x: p.backing })));
    if (p.example) tags.appendChild(el('li', 'tag-example', Site.t('example')));
    var rt = el('li', 'tag-read'); rt.innerHTML = CLOCK + '<span></span>'; rt.lastChild.textContent = Site.t('read', { n: Lib.readMin(p) });
    tags.appendChild(rt);
    if (window.Metrics) { var mt = el('li', 'tag-metric'); mt.appendChild(Metrics.node(p, p._slug)); tags.appendChild(mt); }
    return tags;
  }
  function metaOf(p, cls) {
    var meta = el('div', cls);
    var tm = el('time', 'date', fmt(p._d)); tm.dateTime = p._d.toISOString();
    meta.appendChild(tm);
    return meta;
  }

  function card(p) {
    var pv = preview(p);
    var art = el('article', 'post');
    var main = el('div', 'post-main');
    main.appendChild(metaOf(p, 'post-meta'));
    var h = el('h2', 'post-title');
    var b = el('a', 'post-open', pv.title); b.href = '/blog/' + p._slug + '/';
    h.appendChild(b);
    main.appendChild(h);
    if (pv.desc) main.appendChild(el('p', 'post-desc', pv.desc));
    main.appendChild(tagsOf(p));
    art.appendChild(main);
    if (p.image) {
      art.classList.add('has-image');
      var img = el('img', 'post-img'); img.src = p.image; img.alt = ''; img.loading = 'lazy'; if (p.imagePos) img.style.objectPosition = p.imagePos;
      art.appendChild(img);
    }
    return art;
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
  /* Archivo: cada año se despliega en sus meses; «Todo AAAA» filtra el año entero. */
  function buildArchive(target, scroll) {
    if (!target) return;
    target.textContent = '';
    var byYear = {};
    posts.forEach(function (p) { (byYear[p._y] = byYear[p._y] || {})[p._ym] = ((byYear[p._y] || {})[p._ym] || 0) + 1; });
    var years = Object.keys(byYear).sort(function (a, b) { return b - a; });
    var activeYear = state.m ? state.m.slice(0, 4) : null;
    years.forEach(function (y, i) {
      var det = el('details', 'year');
      if (activeYear ? activeYear === y : (!scroll && i === 0)) det.open = true;
      var total = 0; Object.keys(byYear[y]).forEach(function (k) { total += byYear[y][k]; });
      var sm = el('summary'); sm.appendChild(el('span', null, y)); sm.appendChild(el('span', 'count', String(total)));
      det.appendChild(sm);
      var ul = el('ul');
      var li0 = el('li'); li0.appendChild(link(Site.t('archive.all', { y: y }), total, state, null, 'm', y)); ul.appendChild(li0);
      Object.keys(byYear[y]).sort().reverse().forEach(function (ym) {
        var li = el('li'); li.appendChild(link(monthName(ym), byYear[y][ym], state, null, 'm', ym)); ul.appendChild(li);
      });
      det.appendChild(ul);
      target.appendChild(det);
    });
    if (scroll) {
      Array.prototype.forEach.call(target.querySelectorAll('a.side-link'), function (a) {
        a.addEventListener('click', function () { setTimeout(function () { list.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); });
      });
    }
  }
  function renderSide() {
    buildArchive(archiveEl, false);
    buildArchive(archiveM, true);
    // Tipo e industria
    function fill(target, map, key) {
      target.textContent = '';
      Object.keys(map).sort(function (a, b) { return (key === 'ind' ? indRank(a) - indRank(b) : 0) || map[b] - map[a] || a.localeCompare(b); }).forEach(function (k) {
        var li = el('li'); li.appendChild(link(Site.tr(k), map[k], state, null, key, k)); target.appendChild(li);
      });
    }
    fill(typesEl, countBy(function (p) { return p._type; }), 'tipo');
    fill(indsEl, countBy(function (p) { return p._ind; }), 'ind');
  }

  /* ---------- listado ---------- */
  function matches(p) {
    if (state.tab !== 'todo' && state.tab !== 'archivo' && p.category !== state.tab) return false;
    if (state.m && (state.m.length === 4 ? p._y !== state.m : p._ym !== state.m)) return false;
    if (state.tipo && p._type !== state.tipo) return false;
    if (state.ind && p._ind !== state.ind) return false;
    if (state.q && p._hay.indexOf(norm(state.q)) === -1) return false;
    return true;
  }
  function renderStatus(n) {
    status.textContent = '';
    var active = [];
    if (state.m) active.push(['m', state.m.length === 4 ? state.m : monthName(state.m) + ' ' + state.m.slice(0, 4)]);
    if (state.tipo) active.push(['tipo', Site.tr(state.tipo)]);
    if (state.ind) active.push(['ind', Site.tr(state.ind)]);
    if (state.q) active.push(['q', '«' + state.q + '»']);
    status.appendChild(el('span', 'count-text', n + ' ' + Site.t(n === 1 ? 'entry' : 'entries')));
    active.forEach(function (a) {
      var b = el('button', 'chip-x', a[1] + ' ×'); b.type = 'button';
      b.setAttribute('aria-label', Site.t('rm.filter', { x: a[1] }));
      b.addEventListener('click', function () { var o = {}; o[a[0]] = ''; if (a[0] === 'q') setQ(''); go(withState(state, o)); });
      status.appendChild(b);
    });
    if (active.length) {
      var c = el('button', 'clear', Site.t('rm.all')); c.type = 'button';
      c.addEventListener('click', function () { setQ(''); go(withState(state, { m: '', tipo: '', ind: '', q: '' })); });
      status.appendChild(c);
    }
  }
  function render() {
    list.textContent = '';
    var shown = posts.filter(matches);
    if (state.sort === 'rel') shown.sort(byScore); else if (state.sort === 'old') shown.sort(function (a, b) { return a._d - b._d; });
    sortEl.value = state.sort;
    shown.forEach(function (p) { list.appendChild(card(p)); });
    empty.hidden = shown.length > 0;
    renderStatus(shown.length);
    if (archiveM) archiveM.hidden = state.tab !== 'archivo';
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
  forms.forEach(function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); }); });
  inputs.forEach(function (i) { i.addEventListener('input', function () { setQ(i.value, i); go(withState(state, { q: i.value.trim() })); }); });
  window.addEventListener('hashchange', function () { state = readState(); setQ(state.q); render(); });
  setQ(state.q);
  render();
  Site.onLang(function () { render(); });
})();
