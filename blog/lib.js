/* Utilidades compartidas entre el listado del blog (navegador) y el generador de páginas (Node). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BlogLib = factory();
})(typeof window !== 'undefined' ? window : this, function () {
  var MOVE = Date.UTC(2026, 6, 1); // desde esta fecha escribo desde Madrid; antes, desde Chile
  var SRC = { x: 'X', linkedin: 'LinkedIn' };

  function dateOf(p) { return new Date(p.date.length <= 10 ? p.date + 'T12:00:00Z' : p.date); }
  function tzOf(d) { return d.getTime() < MOVE ? 'America/Santiago' : 'Europe/Madrid'; }
  function loc() { return (typeof window !== 'undefined' && window.Site) ? window.Site.locale() : 'es'; }
  function fmtShort(d) {
    return d.toLocaleDateString(loc(), { timeZone: tzOf(d), day: 'numeric', month: 'short', year: 'numeric' }).replace(/\./g, '');
  }
  function fmtLong(d) {
    return d.toLocaleDateString(loc(), { timeZone: tzOf(d), day: 'numeric', month: 'long', year: 'numeric' });
  }

  function flat(s) {
    return (s || '').replace(/\[([^\]]+)\]\(https?:\/\/[^)\s]+\)/g, '$1').replace(/^\s*[-–•]\s+/, '').replace(/\s*\n\s*[-–•]\s+/g, ' · ').replace(/\s*\n+\s*/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* Texto plano de la entrada (para la vista previa) */
  function plain(p) {
    if (p.text) return p.text.trim();
    var out = [];
    (p.body || []).forEach(function (b) { if (typeof b === 'string') out.push(b); else if (b.ul || b.ol) out.push((b.ul || b.ol).join('\n')); });
    return out.join('\n\n').trim();
  }

  /* Título (1–2 líneas) y descripción de la vista previa. Los posts sin título (X) usan su primera frase. */
  function previewRaw(p) {
    var text = plain(p);
    if (p.title) return { title: p.title, desc: p.subtitle ? flat(p.subtitle) : flat(text) };
    if (/^[-–•]\s+/.test(text)) {   // empieza con una lista: el primer ítem es el título
      var items = text.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
      var head = flat(items[0]);
      return { title: head, desc: flat(items.slice(1).join('\n')) + (text.split(/\n\s*\n/).length > 1 ? ' ' + flat(text.split(/\n\s*\n/).slice(1).join('\n\n')) : '') };
    }
    var paras = text.split(/\n\s*\n/);
    var first = flat(paras[0]), rest = flat(paras.slice(1).join('\n\n'));
    if (first.length > 120) {
      var m = first.match(/^(.{20,200}?[.!?:])\s+(.+)$/);
      if (m) { first = m[1]; rest = flat(m[2] + ' ' + rest); }
    }
    return { title: first, desc: rest };
  }

  /* Si la entrada tiene summary (gancho corto), esa es la descripción; si no, subtítulo o inicio del texto. */
  function preview(p) {
    var pv = previewRaw(p);
    if (p.summary) pv.desc = flat(p.summary);
    return pv;
  }

  function slugify(s) {
    var t = (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    if (t.length > 60) t = t.slice(0, 60).replace(/-[^-]*$/, '');
    return t || 'entrada';
  }
  /* Asigna p._slug a cada entrada (único y estable mientras no cambie el título). */
  function assignSlugs(posts) {
    var used = {};
    posts.forEach(function (p) {
      var base = p.slug || slugify(preview(p).title), s = base, n = 2;
      while (used[s]) s = base + '-' + (n++);
      used[s] = 1; p._slug = s;
    });
    return posts;
  }

  /* Bloques de contenido: párrafos, listas e imágenes con pie. */
  function textBlocks(text) {
    var blocks = [];
    String(text).split(/\n\s*\n/).forEach(function (para) {
      var lines = para.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
      var cur = null;
      function kind(l) { return /^[-–•]\s+/.test(l) ? 'ul' : (/^\d+[.)]\s+/.test(l) ? 'ol' : 'p'); }
      lines.forEach(function (l) {
        var k = kind(l);
        if (!cur || cur.k !== k) { cur = { k: k, items: [] }; blocks.push(cur); }
        cur.items.push(k === 'p' ? l : l.replace(/^([-–•]|\d+[.)])\s+/, ''));
      });
    });
    return blocks.map(function (b) { return b.k === 'p' ? { p: b.items.join('\n') } : (b.k === 'ul' ? { ul: b.items } : { ol: b.items }); });
  }
  function blocksOf(p) {
    if (p.body) {
      var out = [];
      p.body.forEach(function (b) { if (typeof b === 'string') out = out.concat(textBlocks(b)); else out.push(b); });
      return out;
    }
    return textBlocks(p.text || '');
  }
  function wordsOf(p) {
    var n = 0;
    blocksOf(p).forEach(function (b) {
      var t = b.p || (b.ul || b.ol || []).join(' ') || '';
      if (b.caption) t += ' ' + [].concat(b.caption).join(' ');
      n += (t.trim().match(/\S+/g) || []).length;
    });
    return n;
  }
  function readMin(p) { return Math.max(1, Math.round(wordsOf(p) / 190)); }

  /* Agrupa las industrias: «General», las vacías y las que solo tienen una entrada van a «Otros». Escribe p._ind. */
  function assignIndustries(posts) {
    var n = {};
    posts.forEach(function (p) { if (p.industry) n[p.industry] = (n[p.industry] || 0) + 1; });
    posts.forEach(function (p) { p._ind = (!p.industry || p.industry === 'General' || n[p.industry] < 2) ? 'Otros' : p.industry; });
    return posts;
  }
  return { assignIndustries: assignIndustries, SRC: SRC, dateOf: dateOf, tzOf: tzOf, fmtShort: fmtShort, fmtLong: fmtLong, flat: flat, plain: plain, preview: preview, slugify: slugify, assignSlugs: assignSlugs, blocksOf: blocksOf, wordsOf: wordsOf, readMin: readMin };
});
