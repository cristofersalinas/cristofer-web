/* Tema (claro/oscuro) e idioma (es/en) de todo el sitio. Se carga en el <head>, sin defer, para evitar el parpadeo.
   - Tema: guarda 'light' | 'dark' en localStorage. Sin elección, sigue al sistema.
   - Idioma: guarda 'es' | 'en'. Sin elección, usa el idioma del navegador.
   - El texto base de las páginas está en español; los textos en inglés viven en DICT. */
(function () {
  var root = document.documentElement;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- tema ---------- */
  var theme = get('theme');
  if (theme === 'light' || theme === 'dark') root.setAttribute('data-theme', theme);
  function isDark() {
    var t = root.getAttribute('data-theme');
    return t ? t === 'dark' : window.matchMedia('(prefers-color-scheme:dark)').matches;
  }

  /* ---------- idioma ---------- */
  var lang = get('lang');
  if (lang !== 'es' && lang !== 'en') lang = /^es\b/i.test(navigator.language || '') ? 'es' : 'en';
  root.setAttribute('lang', lang);

  var DICT = {
    'nav.portfolio': ['Portafolio', 'Portfolio'],
    'nav.blog': ['Blog', 'Blog'],
    'nav.press': ['Prensa', 'Press'],
    'tab.todo': ['Todo', 'All'], 'tab.fintech': ['Fintech', 'Fintech'], 'tab.marketplace': ['Marketplace', 'Marketplace'], 'tab.notas': ['Notas', 'Notes'],
    'tabs.label': ['Filtrar entradas', 'Filter posts'],
    'sort': ['Ordenar', 'Sort'],
    'sort.rel': ['Relevancia', 'Relevance'], 'sort.recent': ['Más recientes', 'Newest'], 'sort.old': ['Más antiguos', 'Oldest'],
    'sort.title': ['Relevancia: imagen o documento, respaldo de un medio, extensión, empresas nombradas, vocabulario técnico y temas (fintech, estadística, probabilidad). Baja con las historias personales',
                   'Relevance: image or document, media backing, length, named companies, technical vocabulary and topics (fintech, statistics, probability). Lowered for personal stories'],
    'empty': ['Todavía no hay entradas en esta categoría.', 'No posts in this category yet.'],
    'search': ['Buscar en el blog', 'Search the blog'],
    'side.archive': ['Archivo', 'Archive'], 'side.type': ['Tipo', 'Type'], 'side.industry': ['Industria', 'Industry'],
    'side.label': ['Explorar el blog', 'Explore the blog'],
    'hi': ['Hola, soy Cristofer 👋', 'Hi, I’m Cristofer 👋'],
    'bio.long': ['Intraemprendedor. Construí el área de Revenue de una financiera con +10k pymes. Cofundé Mecanu, de 0 a +400 clientes, y Creditalo.com, plataforma de riesgo crediticio con IA donde levanté 500k US$ en deuda. Reporté directo al Chief Risk Officer de Xepelin, fintech Serie B, en Chile y México, y participé del plan de stock options.',
                 'Intrapreneur. I built the Revenue area at a financial company with 10k+ SMEs. I co-founded Mecanu, from 0 to 400+ customers, and Creditalo.com, an AI credit-risk platform where I raised US$500K in debt. I reported directly to the Chief Risk Officer at Xepelin, a Series B fintech, in Chile and Mexico, and took part in the stock option plan.'],
    'm.views': ['Visualizaciones', 'Views'], 'm.likes': ['Me gusta', 'Likes'], 'm.like': ['Dar me gusta', 'Like this post'],
    'nlp.title': ['We are Southamerican Rockers 🤘', 'We are Southamerican Rockers 🤘'],
    'nlp.desc': ['Únete a este path. Un correo al mes.', 'Join this path. One email a month.'],
    'nlp.close': ['Cerrar', 'Close'],
    'tab.archivo': ['Archivo', 'Archive'], 'archive.all': ['Todo {y}', 'All {y}'],
    'bp.title': ['Del blog', 'From the blog'], 'bp.all': ['Visitar el blog →', 'Visit the blog →'],
    'bio': ['Product Manager con +5 años de experiencia. Intraemprendedor, fan de fintech y marketplaces.',
            'Product Manager with 5+ years of experience. Intrapreneur, fan of fintech and marketplaces.'],
    'portfolio.link': ['Ver mi portafolio', 'See my portfolio'],
    'entry': ['entrada', 'post'], 'entries': ['entradas', 'posts'],
    'rm.filter': ['Quitar filtro {x}', 'Remove filter {x}'], 'rm.all': ['Quitar filtros', 'Clear filters'],
    'crumb.home': ['Inicio', 'Home'], 'crumb.label': ['Ruta de navegación', 'Breadcrumb'],
    'read': ['{n} min de lectura', '{n} min read'],
    'written': ['Escrito por', 'Written by'], 'author': ['Autor', 'Author'],
    'see.blog': ['Ver el blog →', 'See the blog →'], 'see.more': ['Ver más entradas →', 'More posts →'],
    'keep.reading': ['Sigue leyendo', 'Keep reading'],
    'doc.open': ['Ver el extracto ({n} págs.)', 'View the excerpt ({n} pp.)'], 'doc.dl': ['Descargar PDF', 'Download PDF'],
    'doc.viewer': ['Visor del documento', 'Document viewer'], 'doc.close': ['Cerrar', 'Close'], 'doc.page': ['Página {i} de {n}', 'Page {i} of {n}'],
    'origin': ['Ver el post original en {x} ↗', 'See the original post on {x} ↗'],
    'sw.lang': ['Cambiar idioma', 'Switch language'], 'sw.theme': ['Cambiar entre modo claro y oscuro', 'Switch between light and dark mode'],
    'backing': ['En {x}', 'In {x}'], 'example': ['Ejemplo', 'Example'],
    'share.title': ['Compartir esta entrada', 'Share this post'], 'share.close': ['Cerrar', 'Close'], 'share.instagram': ['Instagram', 'Instagram'], 'share.more': ['Más opciones…', 'More options…'], 'share.link': ['Enlace', 'Link'],
    'share': ['Compartir', 'Share'], 'share.native': ['Compartir', 'Share'], 'share.x': ['X', 'X'], 'share.linkedin': ['LinkedIn', 'LinkedIn'], 'share.whatsapp': ['WhatsApp', 'WhatsApp'],
    'share.copy': ['Copiar enlace', 'Copy link'], 'share.copied': ['Enlace copiado', 'Link copied'],
    'share.imgx': ['Imagen para X', 'Image for X'], 'share.imgx.ok': ['Imagen descargada', 'Image downloaded'],
    'share.story': ['Historia de Instagram', 'Instagram story'], 'share.story.ok': ['Imagen descargada: añade el enlace', 'Image saved: add the link sticker'],
    'nl.title': ['We are Southamerican Rockers 🤘', 'We are Southamerican Rockers 🤘'],
    'nl.sub': ['Únete a este path. Un correo al mes.', 'Join this path. One email a month.'],
    'nl.ph': ['tu@correo.com', 'you@email.com'], 'nl.label': ['Correo electrónico', 'Email address'], 'nl.btn': ['Suscribirme', 'Subscribe'],
    'nl.ok': ['Listo, gracias por suscribirte.', 'Done, thanks for subscribing.'], 'nl.invalid': ['Escribe un correo válido.', 'Enter a valid email.'],
    'nl.err': ['No se pudo suscribir. Inténtalo de nuevo.', 'Could not subscribe. Please try again.'],
    'nl.soon': ['La suscripción estará disponible muy pronto.', 'Subscriptions will be available very soon.'],
    'cv.title': ['CV', 'CV'], 'cv.download': ['Descargar PDF', 'Download PDF'], 'cv.open': ['Abrir en pestaña nueva', 'Open in new tab'], 'cv.page': ['Página {i} del CV', 'CV page {i}'],
    'title.blog': ['Blog de Cristofer Salinas sobre fintech, marketplaces y producto', 'Cristofer Salinas’ blog on fintech, marketplaces and product']
  };
  /* Valores del contenido (tipo, industria) que se muestran traducidos; el valor original sigue siendo la clave de filtro */
  var VALUES = {
    'Columna de opinión': 'Opinion column', 'Ensayo': 'Essay', 'Artículo': 'Article',
    'Producto': 'Product', 'Otros': 'Other', 'IA': 'AI', 'Empleo': 'Jobs', 'Pymes': 'SMBs', 'Logística': 'Logistics', 'Automotriz': 'Automotive'
  };

  function t(key, vars) {
    var e = DICT[key]; var s = e ? e[lang === 'en' ? 1 : 0] : key;
    if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }
  function tr(v) { return lang === 'en' && VALUES[v] ? VALUES[v] : v; }
  function locale() { return lang === 'en' ? 'en' : 'es'; }

  function apply(rootEl) {
    var r = rootEl || document;
    Array.prototype.forEach.call(r.querySelectorAll('[data-i18n]'), function (n) {
      var vars = n.dataset.n ? { n: n.dataset.n } : n.dataset.x ? { x: n.dataset.x } : null;
      n.textContent = t(n.dataset.i18n, vars);
    });
    Array.prototype.forEach.call(r.querySelectorAll('[data-i18n-attr]'), function (n) {
      n.dataset.i18nAttr.split(';').forEach(function (pair) { var a = pair.split(':'); n.setAttribute(a[0], t(a[1])); });
    });
    Array.prototype.forEach.call(r.querySelectorAll('[data-tr]'), function (n) {
      if (n.dataset.orig == null) n.dataset.orig = n.textContent;
      n.textContent = n.dataset.orig.split(' · ').map(tr).join(' · ');
    });
    Array.prototype.forEach.call(r.querySelectorAll('time[data-fmt]'), function (n) {
      var d = new Date(n.getAttribute('datetime'));
      var tz = d.getTime() < Date.UTC(2026, 6, 1) ? 'America/Santiago' : 'Europe/Madrid';
      var o = n.dataset.fmt === 'long' ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'short', year: 'numeric' };
      o.timeZone = tz;
      n.textContent = d.toLocaleDateString(locale(), o).replace(/\./g, '');
    });
    var ttl = document.querySelector('title[data-i18n]'); if (ttl) ttl.textContent = t(ttl.dataset.i18n);
  }

  var listeners = [];
  function setLang(l) {
    lang = l; set('lang', l); root.setAttribute('lang', l);
    apply(); syncSwitches();
    listeners.forEach(function (fn) { fn(l); });
  }
  function setTheme(th) { set('theme', th); root.setAttribute('data-theme', th); syncSwitches(); }

  /* ---------- interruptores (minimalistas, en la barra superior) ---------- */
  var SUN = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3"></circle><path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1"></path></svg>';
  var MOON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 9.6A5.5 5.5 0 0 1 6.4 2.5a5.6 5.6 0 1 0 7.1 7.1z"></path></svg>';
  var btnLang, btnTheme;
  function syncSwitches() {
    if (btnLang) { btnLang.textContent = lang === 'en' ? 'ES' : 'EN'; btnLang.setAttribute('aria-label', t('sw.lang')); btnLang.title = t('sw.lang'); }
    if (btnTheme) { btnTheme.innerHTML = isDark() ? SUN : MOON; btnTheme.setAttribute('aria-label', t('sw.theme')); btnTheme.title = t('sw.theme'); }
  }
  function bar() {
    var nav = document.querySelector('.topnav');
    if (nav && !nav.querySelector('.sw')) {
      var box = document.createElement('span'); box.className = 'sw-box';
      btnLang = document.createElement('button'); btnLang.type = 'button'; btnLang.className = 'sw sw-lang';
      btnTheme = document.createElement('button'); btnTheme.type = 'button'; btnTheme.className = 'sw sw-theme';
      btnLang.addEventListener('click', function () { setLang(lang === 'en' ? 'es' : 'en'); });
      btnTheme.addEventListener('click', function () { setTheme(isDark() ? 'light' : 'dark'); });
      box.appendChild(btnLang); box.appendChild(btnTheme); nav.appendChild(box);
      syncSwitches();
    }
    var tb = document.querySelector('.topbar'); if (tb) apply(tb);
  }
  var wired = false;
  function mount() {
    bar(); apply();
    if (!wired) { wired = true; window.matchMedia('(prefers-color-scheme:dark)').addEventListener('change', syncSwitches); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

  /* ---------- métricas (sin cookies, no hace falta aviso de cookies) ---------- */
  var ANALYTICS = { goatcounter: 'cristofersalinas' };   // opcional: código de GoatCounter (p. ej. 'cristofer' para cristofer.goatcounter.com)
  function track(name, data) {
    try { if (window.va) window.va('event', Object.assign({ name: name }, data || {})); } catch (e) {}
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'evento/' + name, title: name, event: true }); } catch (e) {}
  }
  (function analytics() {
    if (/^(localhost|127\.|\[::1\])/.test(location.hostname)) return;
    function add(src, attrs) { var s = document.createElement('script'); s.src = src; s.defer = true; for (var k in attrs || {}) s.setAttribute(k, attrs[k]); document.head.appendChild(s); }
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
    add('/_vercel/insights/script.js');            // Vercel Web Analytics: visitas, páginas, orígenes, países, dispositivos
    add('/_vercel/speed-insights/script.js');      // Vercel Speed Insights: Core Web Vitals reales
    if (ANALYTICS.goatcounter) add('https://gc.zgo.at/count.js', { 'data-goatcounter': 'https://' + ANALYTICS.goatcounter + '.goatcounter.com/count' });
  })();

  window.Site = { bar: bar, track: track, t: t, tr: tr, locale: locale, apply: apply, onLang: function (fn) { listeners.push(fn); }, get lang() { return lang; } };
})();

;(function(){function l(){var s=document.createElement('script');s.src='/nl-popup.js';s.defer=true;document.head.appendChild(s);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',l);else l();})();
;(function(){function l(){var s=document.createElement('script');s.src='/titles-en.js';s.defer=true;document.head.appendChild(s);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',l);else l();})();
