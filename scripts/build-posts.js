#!/usr/bin/env node
/* Genera una página estática por entrada: blog/<slug>/index.html
   Uso: node scripts/build-posts.js   (se ejecuta cada vez que cambia blog/posts.js) */
const fs = require('fs');
const path = require('path');
const L = require('../blog/lib.js');

const ROOT = path.resolve(__dirname, '..');
global.window = {};
eval(fs.readFileSync(path.join(ROOT, 'blog/posts.js'), 'utf8'));
const posts = window.POSTS.slice();
posts.forEach(p => { p._d = L.dateOf(p); });
posts.sort((a, b) => b._d - a._d);
L.assignSlugs(posts);

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rootUrl = p => '/' + String(p).replace(/^\.\.\//, '').replace(/^\//, '');
const SRC = L.SRC;
const SITE = 'https://www.southamericanrocker.com';
const { execFileSync } = require('child_process');

/* Imagen de vista previa (1200x630) para X, LinkedIn y WhatsApp. Usa rsvg-convert si está instalado (brew install librsvg). */
const FONTCONF = path.join(ROOT, 'scripts/fonts.conf');
function wrapLines(text, max, lines) {
  const words = String(text).split(/\s+/); const out = []; let cur = '';
  words.forEach(w => { if ((cur + ' ' + w).trim().length > max && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
  if (cur) out.push(cur);
  if (out.length > lines) { out.length = lines; out[lines - 1] = out[lines - 1].replace(/[ ,.;:]*\S*$/, '') + '…'; }
  return out;
}
function ogSvg(title, kicker, dateText) {
  const size = title.length > 90 ? 52 : title.length > 55 ? 62 : 74;
  const max = Math.floor(1040 / (size * 0.5));
  const lines = wrapLines(title, max, 4);
  const startY = 330 - (lines.length - 1) * (size * 0.62);
  const tspans = lines.map((l, i) => `<tspan x="80" y="${Math.round(startY + i * size * 1.22)}">${esc(l)}</tspan>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#fde6c8"/>
<text x="80" y="110" font-family="Zalando Sans, Helvetica, Arial, sans-serif" font-size="26" font-weight="600" letter-spacing="2" fill="#7a5a2f">${esc((kicker || '').toUpperCase())}</text>
<text font-family="Zalando Sans, Helvetica, Arial, sans-serif" font-size="${size}" font-weight="700" fill="#2d2720" letter-spacing="-1.5">${tspans}</text>
<text x="80" y="560" font-family="Zalando Sans, Helvetica, Arial, sans-serif" font-size="30" font-weight="600" fill="#2d2720">Cristofer Salinas</text>
<text x="1120" y="560" text-anchor="end" font-family="Zalando Sans, Helvetica, Arial, sans-serif" font-size="26" fill="#7a5a2f">${esc(dateText || 'southamericanrocker.com')}</text>
</svg>`;
}
let ogOk = true;
function writeOg(name, title, kicker, dateText) {
  if (!ogOk) return false;
  const dir = path.join(ROOT, 'og'); fs.mkdirSync(dir, { recursive: true });
  const svg = path.join(dir, name + '.svg'), png = path.join(dir, name + '.png');
  fs.writeFileSync(svg, ogSvg(title, kicker, dateText));
  try { execFileSync('rsvg-convert', [svg, '-o', png], { env: Object.assign({}, process.env, { FONTCONFIG_FILE: FONTCONF }), stdio: 'ignore' }); }
  catch (e) { ogOk = false; console.warn('rsvg-convert no disponible: se omiten las imágenes de vista previa'); }
  fs.rmSync(svg, { force: true });
  return ogOk;
}

/* Botones de compartir y formulario de suscripción (el comportamiento vive en blog/engage.js) */
function shareHtml(compact) {
  const b = (k, label, cls = '') => `<button type="button" class="share-btn ${cls}" data-share="${k}" data-i18n="share.${k}">${label}</button>`;
  return `<div class="share${compact ? ' share-compact' : ''}" data-share-bar>
  <span class="share-label" data-i18n="share">Compartir</span>
  ${b('native', 'Compartir', 'share-native')}
  ${b('x', 'X')}${b('linkedin', 'LinkedIn')}${b('whatsapp', 'WhatsApp')}${b('copy', 'Copiar enlace')}
  ${compact ? '' : b('imgx', 'Imagen para X') + b('story', 'Historia de Instagram')}
</div>`;
}
const NL_HTML = `<form class="nl" data-nl novalidate>
  <p class="nl-title" data-i18n="nl.title">Recibe las entradas nuevas por correo</p>
  <p class="nl-sub" data-i18n="nl.sub">Una vez por entrada. Sin spam; te das de baja cuando quieras.</p>
  <div class="nl-row">
    <input type="email" name="email" required autocomplete="email" placeholder="tu@correo.com" data-i18n-attr="placeholder:nl.ph;aria-label:nl.label">
    <input class="nl-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button type="submit" data-i18n="nl.btn">Suscribirme</button>
  </div>
  <p class="nl-msg" role="status" aria-live="polite"></p>
</form>`;

function imgSize(file) {
  try {
    const b = fs.readFileSync(path.join(ROOT, file));
    if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length) {
        if (b[i] !== 0xff) { i++; continue; }
        const m = b[i + 1];
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
        i += 2 + b.readUInt16BE(i + 2);
      }
    } else if (b.slice(1, 4).toString() === 'PNG') return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  } catch (e) {}
  return null;
}

function tagsHtml(p) {
  const t = [];
  if (p.industry) t.push(`<li class="tag-industry" data-tr>${esc(p.industry)}</li>`);
  const type = p.type || (p.source ? 'Post corto' : '');
  if (type) t.push(`<li class="tag-type" data-tr>${esc(type)}</li>`);
  if (p.backing) t.push(`<li class="tag-backing" data-i18n="backing" data-x="${esc(p.backing)}">En ${esc(p.backing)}</li>`);
  if (p.source) t.push(`<li class="tag-source">${esc(SRC[p.source] || p.source)}</li>`);
  return `<ul class="post-tags">${t.join('')}</ul>`;
}

function captionHtml(c) {
  return [].concat(c || []).map(s => /^#\s/.test(s) ? `<p class="cap-title">${esc(s.replace(/^#\s+/, ''))}</p>` : `<p>${esc(s)}</p>`).join('');
}
function para(s) { return esc(s).replace(/\n/g, '<br>'); }

function bodyHtml(p, title) {
  let blocks = L.blocksOf(p);
  // Si el título salió de la primera frase del texto (posts de X), no lo repetimos en el cuerpo.
  if (!p.title && blocks.length && blocks[0].ul && L.flat(blocks[0].ul[0]) === title) {
    const rest = blocks[0].ul.slice(1);
    blocks = rest.length ? [{ ul: rest }].concat(blocks.slice(1)) : blocks.slice(1);
  } else if (!p.title && blocks.length && blocks[0].p) {
    const full = L.flat(blocks[0].p);
    if (full === title) blocks = blocks.slice(1);
    else if (full.indexOf(title) === 0) blocks[0] = { p: full.slice(title.length).trim() };
  }
  return blocks.map(b => {
    if (b.p) return `<p>${para(b.p)}</p>`;
    if (b.ul) return `<ul>${b.ul.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;
    if (b.ol) return `<ol>${b.ol.map(i => `<li>${esc(i)}</li>`).join('')}</ol>`;
    if (b.img) {
      const sz = imgSize(b.img);
      const layout = b.layout === 'side' ? 'side' : 'center';
      const dims = sz ? ` width="${sz.w}" height="${sz.h}"` : '';
      const cap = b.caption ? `<figcaption>${captionHtml(b.caption)}</figcaption>` : '';
      return `<figure class="fig fig-${layout}"><img src="${rootUrl(b.img)}" alt="${esc(b.alt || '')}"${dims} loading="lazy">${cap}</figure>`;
    }
    return '';
  }).join('\n');
}

function relatedFor(p) {
  const others = posts.filter(o => o !== p);
  others.sort((a, b) => ((b.category === p.category) - (a.category === p.category)) * 2 + ((b.industry === p.industry) - (a.industry === p.industry)) || (b._d - a._d));
  return others.slice(0, 3);
}
function cardHtml(o) {
  const pv = L.preview(o);
  const img = o.image ? `<img class="rel-img" src="${rootUrl(o.image)}" alt="" loading="lazy"${o.imagePos ? ` style="object-position:${esc(o.imagePos)}"` : ''}>` : '';
  const kind = [o.industry, o.type || (o.source ? 'Post corto' : '')].filter(Boolean).join(' · ');
  return `<a class="rel-card" href="/blog/${o._slug}/">
  ${img}
  <span class="rel-meta"><time datetime="${o._d.toISOString()}" data-fmt="short">${esc(L.fmtShort(o._d))}</time>${kind ? ' · <span data-tr>' + esc(kind) + '</span>' : ''}</span>
  <span class="rel-title">${esc(pv.title)}</span>
  ${pv.desc ? `<span class="rel-desc">${esc(pv.desc)}</span>` : ''}
</a>`;
}

function page(p) {
  const pv = L.preview(p);
  const title = pv.title;
  const hero = p.hero ? `<div class="hero"><img src="${rootUrl(p.hero)}" alt=""${p.heroPos ? ` style="object-position:${esc(p.heroPos)}"` : ''}></div>` : '';
  let topFig = '';
  const hasImgBlock = (p.body || []).some(b => b && b.img);
  if (p.image && !p.hero && !hasImgBlock) {
    const sz = imgSize(p.image); const dims = sz ? ` width="${sz.w}" height="${sz.h}"` : '';
    topFig = `<figure class="fig fig-center fig-top"><img src="${rootUrl(p.image)}" alt=""${dims}></figure>`;
  }
  const dek = p.title && p.subtitle ? `<p class="dek">${esc(p.subtitle)}</p>` : '';
  const type = p.type || (p.source ? 'Post corto' : '');
  const kicker = [p.industry, type].filter(Boolean).join(' · ');
  const actions = [];
  if (p.pages) {
    actions.push(`<button class="doc-btn doc-open" type="button" data-i18n="doc.open" data-n="${p.pages.length}" data-title="${esc(title)}" data-pages='${esc(JSON.stringify(p.pages.map(rootUrl)))}' data-open="${p.openAt || 0}">Ver el extracto (${p.pages.length} págs.)</button>`);
    if (p.pdf) actions.push(`<a class="doc-link" href="${rootUrl(p.pdf)}" download data-i18n="doc.dl">Descargar PDF</a>`);
  }
  if (p.source && p.sourceUrl) actions.push(`<a class="post-origin" data-i18n="origin" data-x="${esc(SRC[p.source] || p.source)}" href="${esc(p.sourceUrl)}" target="_blank" rel="noopener noreferrer">Ver el post original en ${esc(SRC[p.source] || p.source)} ↗</a>`);
  const desc = pv.desc || title;
  const ogImg = p.hero || p.image;
  const url = `${SITE}/blog/${p._slug}/`;
  const related = relatedFor(p).map(cardHtml).join('\n');

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title.length > 70 ? title.slice(0, 67) + '…' : title)} · Cristofer Salinas</title>
<meta name="description" content="${esc(desc.slice(0, 160))}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc.slice(0, 200))}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og/${p._slug}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:site_name" content="Cristofer Salinas">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:creator" content="@crissttofers">
<link rel="alternate" type="application/rss+xml" title="Blog · Cristofer Salinas" href="${SITE}/blog/feed.xml">
<meta property="article:published_time" content="${p._d.toISOString()}">
<link rel="preload" href="/fonts/ZalandoSans.ttf" as="font" type="font/ttf" crossorigin>
<link rel="preload" href="/fonts/ZalandoSansSemiExpanded.ttf" as="font" type="font/ttf" crossorigin>
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/blog/blog.css">
<link rel="stylesheet" href="/blog/article.css">
<script src="/site.js"></script>
<script src="/script.js" defer></script>
<script src="/blog/article.js" defer></script>
<script src="/blog/engage.js" defer></script>
</head>
<body>
<header class="topbar">
  <div class="topbar-inner">
    <a class="brand" href="/">Cristofer Salinas</a>
    <nav class="topnav" aria-label="Principal">
      <a href="/" data-i18n="nav.portfolio">Portafolio</a>
      <a href="/blog/" aria-current="page" data-i18n="nav.blog">Blog</a>
    </nav>
  </div>
</header>
<nav class="crumbs" aria-label="Ruta de navegación" data-i18n-attr="aria-label:crumb.label">
  <div class="crumbs-in"><a href="/" data-i18n="crumb.home">Inicio</a><span aria-hidden="true">›</span><a href="/blog/">Blog</a>${p.industry ? `<span aria-hidden="true">›</span><span aria-current="page" data-tr>${esc(p.industry)}</span>` : ''}</div>
</nav>
${hero}
<main class="article">
  <header class="a-head" data-reveal>
    ${kicker ? `<p class="kicker" data-tr>${esc(kicker)}</p>` : ''}
    <h1>${esc(title)}</h1>
    ${dek}
    <div class="a-meta"><span>Cristofer Salinas</span><time datetime="${p._d.toISOString()}" data-fmt="long">${esc(L.fmtLong(p._d))}</time><span data-i18n="read" data-n="${L.readMin(p)}">${L.readMin(p)} min de lectura</span></div>
    ${shareHtml(true)}
  </header>
  <div class="a-body" data-reveal>
${topFig}
${bodyHtml(p, title)}
  </div>
  <div class="a-foot" data-reveal>
    ${tagsHtml(p)}
    ${actions.length ? `<div class="a-actions">${actions.join('')}</div>` : ''}
  </div>
  <section class="engage" data-reveal>
    ${shareHtml(false)}
    ${NL_HTML}
  </section>
  <section class="author-box" aria-label="Autor" data-i18n-attr="aria-label:author" data-reveal>
    <div>
      <p class="kicker" data-i18n="written">Escrito por</p>
      <p class="author-name">Cristofer Salinas</p>
      <p class="author-bio" data-i18n="bio">Intraemprendedor y fan de fintech y marketplaces. Product Manager con más de 5 años en fintech, lending y marketplaces.</p>
    </div>
    <a class="btn-outline" href="/blog/" data-i18n="see.blog">Ver el blog →</a>
  </section>
</main>
<section class="more" aria-labelledby="mas">
  <h2 id="mas" data-i18n="keep.reading">Sigue leyendo</h2>
  <div class="rel-grid" data-reveal>
${related}
  </div>
  <p class="more-cta"><a class="btn-outline" href="/blog/" data-i18n="see.more">Ver más entradas →</a></p>
</section>
<div class="site-foot">
  <footer>
    <div class="footer-inner">
      <div class="place">Barcelona, 2026</div>
      <nav class="social-links" aria-label="Redes">
        <a href="https://linkedin.com/in/cristofersalinas" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
        <a href="https://x.com/crissttofers" aria-label="X" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"></path></svg>
        </a>
        <a href="https://github.com/cristofersalinas" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
        </a>
      </nav>
    </div>
  </footer>
</div>
</body>
</html>
`;
}

// --- escribir páginas ---
const manifest = path.join(ROOT, 'blog/_generated.json');
let prev = [];
try { prev = JSON.parse(fs.readFileSync(manifest, 'utf8')); } catch (e) {}
const slugs = posts.map(p => p._slug);
prev.filter(s => slugs.indexOf(s) === -1).forEach(s => fs.rmSync(path.join(ROOT, 'blog', s), { recursive: true, force: true }));
posts.forEach(p => {
  const dir = path.join(ROOT, 'blog', p._slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(p));
});
fs.writeFileSync(manifest, JSON.stringify(slugs, null, 1) + '\n');

// Imágenes de vista previa
posts.forEach(p => { const pv = L.preview(p); writeOg(p._slug, pv.title, [p.industry, p.type || (p.source ? 'Post corto' : '')].filter(Boolean).join(' · '), L.fmtShort(p._d)); });
writeOg('home', 'Cristofer Salinas', 'Product Manager', 'southamericanrocker.com');
writeOg('blog', 'Blog: fintech, marketplaces y producto', 'Blog', 'southamericanrocker.com');

// RSS, sitemap y robots
const xml = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const items = posts.slice(0, 30).map(p => { const pv = L.preview(p); return `<item><title>${xml(pv.title)}</title><link>${SITE}/blog/${p._slug}/</link><guid>${SITE}/blog/${p._slug}/</guid><pubDate>${p._d.toUTCString()}</pubDate><description>${xml((pv.desc || pv.title).slice(0, 300))}</description></item>`; }).join('\n');
fs.writeFileSync(path.join(ROOT, 'blog/feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Blog · Cristofer Salinas</title><link>${SITE}/blog/</link><description>Ensayos, columnas y citas sobre fintech y marketplaces.</description><language>es</language>\n${items}\n</channel></rss>\n`);
const urls = [SITE + '/', SITE + '/blog/'].concat(posts.map(p => `${SITE}/blog/${p._slug}/`));
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('Páginas generadas:', slugs.length);
