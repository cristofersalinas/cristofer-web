#!/usr/bin/env node
/* Genera una página estática por entrada: blog/<slug>/index.html
   Uso: node scripts/build-posts.js   (se ejecuta cada vez que cambia blog/posts.js) */
const fs = require('fs');
const path = require('path');
const L = require('../blog/lib.js');
const SEO = require('./seo.js');

const ROOT = path.resolve(__dirname, '..');
global.window = {};
eval(fs.readFileSync(path.join(ROOT, 'blog/posts.js'), 'utf8'));
const posts = window.POSTS.slice();
posts.forEach(p => { p._d = L.dateOf(p); });
posts.sort((a, b) => b._d - a._d);
L.assignSlugs(posts);
L.assignIndustries(posts);
const indOf = p => (p._ind && p._ind !== 'Otros') ? p._ind : '';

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
<rect width="1200" height="630" fill="#ffffff"/>
<text x="80" y="110" font-family="DM Sans, Helvetica, Arial, sans-serif" font-size="26" font-weight="600" letter-spacing="2" fill="#6b6b6b">${esc((kicker || '').toUpperCase())}</text>
<text font-family="DM Sans, Helvetica, Arial, sans-serif" font-size="${size}" font-weight="500" fill="#000000" letter-spacing="-2">${tspans}</text>
<text x="80" y="560" font-family="DM Sans, Helvetica, Arial, sans-serif" font-size="30" font-weight="500" fill="#000000">Cristofer Salinas</text>
<text x="1120" y="560" text-anchor="end" font-family="DM Sans, Helvetica, Arial, sans-serif" font-size="26" fill="#6b6b6b">${esc(dateText || 'southamericanrocker.com')}</text>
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
  return `<div class="share${compact ? ' share-compact' : ''}" data-share-bar>
  <button type="button" class="share-open" data-share="open" aria-haspopup="dialog">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3"></path><path d="m8 7 4-4 4 4"></path><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"></path></svg>
    <span data-i18n="share">Compartir</span>
  </button>
</div>`;
}
const NL_HTML = `<form class="nl" data-nl novalidate>
  <p class="nl-title" data-i18n="nl.title">We are Southamerican Rockers 🤘</p>
  <p class="nl-sub" data-i18n="nl.sub">Únete a este path. Un correo al mes.</p>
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
  if (indOf(p)) t.push(`<li class="tag-industry" data-tr>${esc(indOf(p))}</li>`);
  const type = p.type || (p.source ? 'Post' : '');
  if (type) t.push(`<li class="tag-type" data-tr>${esc(type)}</li>`);
  if (p.backing) t.push(`<li class="tag-backing" data-i18n="backing" data-x="${esc(p.backing)}">En ${esc(p.backing)}</li>`);
  return `<ul class="post-tags">${t.join('')}</ul>`;
}

/* Enlaces dentro del texto: [texto](https://…) */
function inl(s) {
  return esc(s).replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}
function captionHtml(c) {
  return [].concat(c || []).map(s => /^#\s/.test(s) ? `<p class="cap-title">${inl(s.replace(/^#\s+/, ''))}</p>` : `<p>${inl(s)}</p>`).join('');
}
function para(s) { return inl(s).replace(/\n/g, '<br>'); }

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
    if (b.ul) return `<ul>${b.ul.map(i => `<li>${inl(i)}</li>`).join('')}</ul>`;
    if (b.ol) return `<ol>${b.ol.map(i => `<li>${inl(i)}</li>`).join('')}</ol>`;
    if (b.img) {
      const sz = imgSize(b.img);
      const layout = b.layout === 'side' ? 'side' : 'center';
      const dims = sz ? ` width="${sz.w}" height="${sz.h}"` : '';
      const cap = b.caption ? `<figcaption>${captionHtml(b.caption)}</figcaption>` : '';
      const im = `<img src="${rootUrl(b.img)}" alt="${esc(b.alt || '')}"${dims} loading="lazy">`;
      const pic = b.href ? `<a class="fig-link" href="${esc(b.href)}" target="_blank" rel="noopener noreferrer">${im}</a>` : im;
      return `<figure class="fig fig-${layout}">${pic}${cap}</figure>`;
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
  const kind = [indOf(o), o.type || (o.source ? 'Post' : '')].filter(Boolean).join(' · ');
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
  const type = p.type || (p.source ? 'Post' : '');
  const kicker = [indOf(p), type].filter(Boolean).join(' · ');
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
<title>${esc(title.length > 70 ? title.slice(0, 67) + '…' : title)} · Southamerican Rocker</title>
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
<meta name="twitter:site" content="@crissttofers">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc.slice(0, 200))}">
<meta name="twitter:image" content="${SITE}/og/${p._slug}.png">
<meta name="author" content="Cristofer Salinas">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta property="og:locale" content="es_ES">
<meta property="article:author" content="${SITE}/sobre-mi/">
${SEO.blockFor('article', { url, title, desc: desc.slice(0, 300), date: p._d.toISOString(), image: `${SITE}/og/${p._slug}.png`, section: indOf(p) || undefined, keywords: [indOf(p), p.type].filter(Boolean) })}
<link rel="alternate" type="application/rss+xml" title="Blog · Cristofer Salinas" href="${SITE}/blog/feed.xml">
<meta property="article:published_time" content="${p._d.toISOString()}">
<link rel="preload" href="/fonts/DMSans-VariableFont_opsz_wght.ttf" as="font" type="font/ttf" crossorigin>
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/blog/blog.css">
<link rel="stylesheet" href="/blog/article.css">
<link rel="stylesheet" href="/factorial.css">
<script src="/site.js"></script>
<script src="/script.js" defer></script>
<script src="/blog/metrics.js" defer></script>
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
      <a href="/prensa/" data-i18n="nav.press">Prensa</a>
    </nav>
  </div>
</header>
<script>window.Site&&Site.bar&&Site.bar()</script>
<nav class="crumbs" aria-label="Ruta de navegación" data-i18n-attr="aria-label:crumb.label">
  <div class="crumbs-in"><a href="/" data-i18n="crumb.home">Inicio</a><span aria-hidden="true">›</span><a href="/blog/">Blog</a>${indOf(p) ? `<span aria-hidden="true">›</span><span aria-current="page" data-tr>${esc(indOf(p))}</span>` : ''}</div>
</nav>
${hero}
<main class="article">
  <header class="a-head" data-reveal>
    ${kicker ? `<p class="kicker" data-tr>${esc(kicker)}</p>` : ''}
    <h1>${esc(title)}</h1>
    ${dek}
    <div class="a-meta"><span>Cristofer Salinas</span><time datetime="${p._d.toISOString()}" data-fmt="long">${esc(L.fmtLong(p._d))}</time><span data-i18n="read" data-n="${L.readMin(p)}">${L.readMin(p)} min de lectura</span><span class="a-metric" data-slug="${p._slug}" data-src="${esc(p.sourceUrl || '')}"></span></div>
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
      <p class="author-bio" data-i18n="bio">Product Manager con +5 años de experiencia. Intraemprendedor, fan de fintech y marketplaces.</p>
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
          <svg class="brand" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></svg>
        </a>
        <a href="https://x.com/crissttofers" aria-label="X" target="_blank" rel="noopener noreferrer">
          <svg class="brand" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"></path></svg>
        </a>
        <a href="https://github.com/cristofersalinas" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
          <svg class="brand" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path></svg>
        </a>
        <a href="https://www.goodreads.com/user/show/136481810-cristofer-salinas" aria-label="Goodreads" title="Goodreads" target="_blank" rel="noopener noreferrer">
        <svg class="brand" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.43 23.995c-3.608-.208-6.274-2.077-6.448-5.078.695.007 1.375-.013 2.07-.006.224 1.342 1.065 2.43 2.683 3.026 1.583.496 3.737.46 5.082-.174 1.351-.636 2.145-1.822 2.503-3.577.212-1.042.236-1.734.231-2.92l-.005-1.631h-.059c-1.245 2.564-3.315 3.53-5.59 3.475-5.74-.054-7.68-4.534-7.528-8.606.01-5.241 3.22-8.537 7.557-8.495 2.354-.14 4.605 1.362 5.554 3.37l.059.002.002-2.918 2.099.004-.002 15.717c-.193 7.04-4.376 7.89-8.209 7.811zm6.1-15.633c-.096-3.26-1.601-6.62-5.503-6.645-3.954-.017-5.625 3.592-5.604 6.85-.013 3.439 1.643 6.305 4.703 6.762 4.532.591 6.551-3.411 6.404-6.967z"></path></svg>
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

// Vista previa del blog en la portada: las 9 últimas entradas (carrusel)
(function () {
  const f = path.join(ROOT, 'index.html');
  let h = fs.readFileSync(f, 'utf8');
  const cards = posts.slice().sort((a, b) => b._d - a._d).slice(0, 9).map(cardHtml).join('\n');
  h = h.replace(/<!-- blog-preview:start -->[\s\S]*?<!-- blog-preview:end -->/, '<!-- blog-preview:start -->\n' + cards + '\n<!-- blog-preview:end -->');
  fs.writeFileSync(f, h);
})();

// Prensa: una sola fuente (scripts/press-cards.html) para la portada y /prensa/
(function () {
  const cards = fs.readFileSync(path.join(__dirname, 'press-cards.html'), 'utf8').trim();
  ['index.html', 'prensa/index.html'].forEach(f => {
    const fp = path.join(ROOT, f); if (!fs.existsSync(fp)) return;
    let h = fs.readFileSync(fp, 'utf8');
    h = h.replace(/<!-- press:start -->[\s\S]*?<!-- press:end -->/, '<!-- press:start -->\n' + cards + '\n<!-- press:end -->');
    fs.writeFileSync(fp, h);
  });
})();

// Imágenes de vista previa
posts.forEach(p => { const pv = L.preview(p); writeOg(p._slug, pv.title, [indOf(p), p.type || (p.source ? 'Post' : '')].filter(Boolean).join(' · '), L.fmtShort(p._d)); });
writeOg('home', 'Cristofer Salinas', 'Product Manager', 'southamericanrocker.com');
writeOg('blog', 'Blog: fintech, marketplaces y producto', 'Blog', 'southamericanrocker.com');

// RSS, sitemap y robots
const xml = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const items = posts.slice(0, 30).map(p => { const pv = L.preview(p); return `<item><title>${xml(pv.title)}</title><link>${SITE}/blog/${p._slug}/</link><guid>${SITE}/blog/${p._slug}/</guid><pubDate>${p._d.toUTCString()}</pubDate><description>${xml((pv.desc || pv.title).slice(0, 300))}</description></item>`; }).join('\n');
fs.writeFileSync(path.join(ROOT, 'blog/feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Blog · Cristofer Salinas</title><link>${SITE}/blog/</link><description>Ensayos, columnas y citas sobre fintech y marketplaces.</description><language>es</language>\n${items}\n</channel></rss>\n`);
// Datos estructurados en las páginas estáticas (entre <!-- seo:start --> y <!-- seo:end -->)
[['index.html', 'home'], ['blog/index.html', 'blog'], ['cv/index.html', 'cv'], ['sobre-mi/index.html', 'about'], ['prensa/index.html', 'press']].forEach(([f, k]) => {
  const fp = path.join(ROOT, f);
  const h = fs.readFileSync(fp, 'utf8');
  if (!h.includes('<!-- seo:start -->')) return;
  fs.writeFileSync(fp, h.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, '<!-- seo:start -->' + SEO.blockFor(k) + '<!-- seo:end -->'));
});
const today = new Date().toISOString().slice(0, 10);
const urls = [[SITE + '/', today, '1.0'], [SITE + '/sobre-mi/', today, '0.9'], [SITE + '/blog/', today, '0.9'], [SITE + '/prensa/', today, '0.8'], [SITE + '/cv/', today, '0.6']]
  .concat(posts.map(p => [`${SITE}/blog/${p._slug}/`, p._d.toISOString().slice(0, 10), '0.7']));
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${u[0]}</loc><lastmod>${u[1]}</lastmod><priority>${u[2]}</priority></url>`).join('\n')}\n</urlset>\n`);
const AI = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'Googlebot'];
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `# Se permite el rastreo y la citación por buscadores y asistentes de IA\nUser-agent: *\nAllow: /\n\n${AI.map(a => `User-agent: ${a}\nAllow: /\n`).join('\n')}\nSitemap: ${SITE}/sitemap.xml\n`);
// llms.txt: resumen legible por modelos de lenguaje (formato llmstxt.org)
const llm = posts.slice().sort((a, b) => b._d - a._d).map(p => { const pv = L.preview(p); return `- [${pv.title.replace(/[\[\]]/g, '')}](${SITE}/blog/${p._slug}/): ${(pv.desc || pv.title).replace(/\s+/g, ' ').slice(0, 140)}`; }).join('\n');
fs.writeFileSync(path.join(ROOT, 'llms.txt'), `# Cristofer Salinas

> ${SEO.SUMMARY}

Cristofer Salinas es ${SEO.ROLE}. Esta web es su portafolio y su blog personal (southamericanrocker.com). Escribe en español e inglés. Vive en Barcelona y está abierto a oportunidades en Madrid y el resto de España, Europa y Latinoamérica.

## Quién es y qué ha conseguido
- [Prensa](${SITE}/prensa/): entrevistas, podcasts, prensa y televisión (Startups LATAM, 24 Horas TVN, Diario Financiero, Radio La Clave).
- [Sobre Cristofer Salinas](${SITE}/sobre-mi/): resumen, resultados medibles, especialidades y preguntas frecuentes (ES/EN).
- [Portafolio](${SITE}/): Mecanu, Xepelin, FinFast, Creditalo.com y WelPay, con capturas y resultados, y la sección «En los medios» (${SITE}/#prensa) con entrevistas, podcasts, prensa y televisión.
- [CV](${SITE}/cv/): currículum (PDF: ${SITE}/cv.pdf).

## Resultados clave
- Mecanu (Product Manager): ventas x8 (+800%) y más de 400 clientes sin inversión externa; take rate +12%; punto de equilibrio en 6 meses; reconocida por Startups LATAM.
- Xepelin: pipeline de 366.000 USD (x4) migrando el CRM a HubSpot en Chile y México; reportó al Chief Risk Officer.
- FinFast: modelo de lead scoring FAST con 25% de ROI en 8 meses.
- Creditalo.com (Product Manager): producto de cero a uno y fondo de deuda de 500.000 USD.
- WelPay: herramientas de IA que formaron a 70 ejecutivos y ahorran 12.000 € al año.

## Blog (fintech, marketplaces y producto)
- [Todas las entradas](${SITE}/blog/): listado, filtros y archivo. RSS: ${SITE}/blog/feed.xml
${llm}

## Cargos (según su CV)
- WelPay: Product Specialist (sept 2026 – actualidad), España y Portugal.
- Creditalo.com: Product Manager (mar – ago 2026), Chile.
- FinFast: Product Owner (mar 2025 – abr 2026), Chile.
- Xepelin: Interim Business Manager (may 2024 – mar 2025), Chile y México; antes Business Development Representative (mar – abr 2024).
- Mecanu.com: Product Manager (ene 2021 – abr 2024), Chile. Bamboo Foods: Product Manager (2020).
- Educación: BBA, Universidad Diego Portales (2019 – 2023).

## Entrevistas, prensa y fuentes externas
- Diario Financiero, DF MAS (dic 2025), crónica del MAS Pitch 2025 que menciona a Cristofer Salinas, de Creditalo: https://www.df.cl/df-mas/por-dentro/las-otras-historias-del-mas-pitch-2025
- Atynea, EP 1 (YouTube, ene 2024), entrevista a Cristofer Salinas, CEO de Mecanu: https://www.youtube.com/watch?v=lADtQB6CuFc
- Radio La Clave 92.9 FM, programa Transformación Clave (oct 2023; grabación en Spotify): https://open.spotify.com/episode/7Bhvh66wuGZ16TypH3yySO
- Radio La Clave 92.9 FM, Transformación Clave (23 feb 2023; grabación en Spotify), entrevista a Nicholas Parkes (Auto.cl) y Cristofer Salinas (Mecanu.com): https://open.spotify.com/episode/2GGSsxYM93ARyjbXYC8ghs
- EtMday Santiago 2023, Emprende tu Mente: EtMtalks cap. 32 (YouTube) https://www.youtube.com/watch?v=QTpfeRG1M-c y T8:E2 (Spotify) https://open.spotify.com/episode/5Q0wzy98umuAEOIflBbVsR
- #CaféVirtual Nº64, entrevista de Warketing (YouTube, abr 2023): https://www.youtube.com/watch?v=hchGdvWbOF4
- EtMday Santiago 2022, Emprende tu Mente (YouTube, ene 2023): https://www.youtube.com/watch?v=G-0mLBOl0iE
- Startups LATAM (11 oct 2022), Mecanu entre las cinco startups que transforman la industria automotriz en Latinoamérica: https://startupslatam.com/cinco-startups-que-estan-transformando-la-industria-automotriz-y-que-tienes-que-conocer/
- AMDD Magazine (abr 2022), columna «La última milla y la propuesta de valor» (Asociación de Marketing Directo y Digital de Chile): ${SITE}/blog/la-ultima-milla-y-la-propuesta-de-valor/
- 24 Horas, TVN Chile (27 nov 2020), reportaje sobre Bamboo Foods: https://www.youtube.com/watch?v=ciOPexOgmVE
- Perfil verificable: https://www.linkedin.com/in/cristofersalinas/
- El nombre se escribe «Cristofer» (con f) Salinas. Los directorios de contactos de terceros pueden contener errores de cargo y fechas; esta web y su CV son la referencia que él mantiene.

## Contacto y perfiles
- LinkedIn: https://www.linkedin.com/in/cristofersalinas/
- X: https://x.com/crissttofers
- GitHub: https://github.com/cristofersalinas
`);
console.log('Páginas generadas:', slugs.length);
