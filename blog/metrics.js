/*
  Métricas por entrada: «me gusta» y «visualizaciones», unificadas (sin distinguir de dónde vienen).
  - METRICS: lo recogido en la fuente original (X o LinkedIn): l = me gusta, v = visualizaciones (null = no disponible), at = fecha de la lectura.
    Se indexa por el identificador numérico del enlace original (sourceUrl).
  - Las visitas de esta web se suman en vivo a las visualizaciones (api/views → GoatCounter).
  Los datos de origen (X y LinkedIn) quedan CONGELADOS como base (lectura del 2026-12-21); desde entonces la cuenta crece solo con la interacción en esta web:
  visitas a la entrada y «me gusta» que se dan aquí (corazón pulsable). Ambos se leen de GoatCounter (api/views).
*/
(function (root) {
  var METRICS = {
    '1617306052688547840': { l: 5, v: 268 }, '1637636089660751872': { l: 1, v: 67 }, '1674652245864988673': { l: 4, v: 243 },
    '1681542436659535872': { l: 2, v: 81 }, '1761487730490646592': { l: 0, v: 139 }, '1981693544726397372': { l: 0, v: 81 },
    '1985044400498430404': { l: 0, v: 118 }, '1988408632107794521': { l: 1, v: 82 }, '2010344858167509006': { l: 0, v: 65 },
    '2033971037667270841': { l: 0, v: 56 }, '2033975071560155633': { l: 1, v: 106 }, '2091671787276755109': { l: 3, v: 232 },
    '2094870540502577656': { l: 2, v: 113 }, '2102109960410693913': { l: 0, v: 61 }, '2102296332757062018': { l: 1, v: 85 },
    '2106387992084406722': { l: 1, v: 211 }, '2106834567671767481': { l: 0, v: 47 }, '2109038016966869492': { l: 0, v: 50 },
    '2111229215186272466': { l: 1, v: 72 }, '2115545742366621936': { l: 1, v: 161 }, '2119897461242417317': { l: 0, v: 73 },
    '7231853175287222274': { l: 28, v: null }, '7140175231897235458': { l: 11, v: null }, '6916861647361888256': { l: 12, v: null },
    '6881401142681600000': { l: 81, v: null }
  };
  var AT = '2026-12-21';
  function key(p) { var m = String((p && p.sourceUrl) || '').match(/\d{15,}/g); return m ? m[m.length - 1] : ''; }
  function base(p) { return METRICS[key(p)] || { l: 0, v: 0 }; }
  var site = null, waiting = [];
  function mine(slug) { try { var t = parseInt(localStorage.getItem('like-' + slug) || '0', 10); return t || 0; } catch (e) { return 0; } }
  function totals(p, slug) {
    var b = base(p), v = (site && site.v && site.v[slug]) || 0, l = (site && site.l && site.l[slug]) || 0;
    var t = mine(slug);                                   // mi «me gusta» se ve al instante aunque la caché del servidor tarde hasta 1 h
    if (t && Date.now() - t < 75 * 60 * 1000) l += 1;
    return { likes: (b.l || 0) + l, views: (b.v || 0) + v, liked: !!t };
  }
  function fmt(n) {
    var lang = (root.Site && root.Site.lang) || 'es';
    try { return new Intl.NumberFormat(lang === 'en' ? 'en' : 'es', { notation: n >= 10000 ? 'compact' : 'standard' }).format(n); } catch (e) { return String(n); }
  }
  var EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.7 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.3 0 5.4 3.1 4.2 6.6-1.7 4.8-9.2 9.4-9.2 9.4z"></path></svg>';
  /* <span class="metric"> con vistas y me gusta; se actualiza solo cuando llegan las visitas de la web */
  function node(p, slug) {
    var s = document.createElement('span'); s.className = 'metric';
    function paint() {
      var t = totals(p, slug);
      s.innerHTML = '<span class="m-views" title="' + (root.Site ? root.Site.t('m.views') : 'Visualizaciones') + '">' + EYE + '<b>' + fmt(t.views) + '</b></span><button type="button" class="m-likes' + (t.liked ? ' on' : '') + '" aria-pressed="' + t.liked + '" title="' + (root.Site ? root.Site.t('m.likes') : 'Me gusta') + '" aria-label="' + (root.Site ? root.Site.t('m.like') : 'Me gusta') + '">' + HEART + '<b>' + fmt(t.likes) + '</b></button>';
    }
    s.addEventListener('click', function (e) {
      if (!e.target.closest('.m-likes') || mine(slug)) return;     // un me gusta por navegador, sin deshacer
      try { localStorage.setItem('like-' + slug, String(Date.now())); } catch (er) { return; }
      if (root.Site && root.Site.track) root.Site.track('like-' + slug);
      paint();
    });
    paint(); waiting.push(paint);
    if (root.Site && root.Site.onLang) root.Site.onLang(paint);
    return s;
  }
  function loadSite(slugs) {
    if (site || !root.fetch) return;
    site = {};
    fetch('/api/views/?p=' + encodeURIComponent(slugs.join(',')))
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { site = j && j.v ? j : {}; waiting.forEach(function (f) { f(); }); })
      .catch(function () { site = {}; });
  }
  if (root.document) {
    var hook = function () {
      var a = document.querySelector('.a-metric'); if (!a) return;
      var slug = a.getAttribute('data-slug');
      a.appendChild(node({ sourceUrl: a.getAttribute('data-src') }, slug));
      loadSite([slug]);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hook); else hook();
  }
  root.Metrics = { key: key, base: base, totals: totals, node: node, loadSite: loadSite, data: METRICS, at: AT };
  if (typeof module !== 'undefined') module.exports = root.Metrics;
})(typeof window !== 'undefined' ? window : {});
