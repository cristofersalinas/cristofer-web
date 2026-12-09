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
  if (p.industry) t.push(`<li class="tag-industry">${esc(p.industry)}</li>`);
  const type = p.type || (p.source ? 'Post corto' : '');
  if (type) t.push(`<li class="tag-type">${esc(type)}</li>`);
  if (p.backing) t.push(`<li class="tag-backing">En ${esc(p.backing)}</li>`);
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
  const img = o.image ? `<img class="post-img" src="${rootUrl(o.image)}" alt="" loading="lazy"${o.imagePos ? ` style="object-position:${esc(o.imagePos)}"` : ''}>` : '';
  return `<article class="post${o.image ? ' has-image' : ''}">
  <div class="post-main">
    <div class="post-meta"><img class="avatar" src="/img/portrait.jpg" alt="" width="24" height="24"><span class="author">Cristofer Salinas</span><span class="dot">·</span><time datetime="${o._d.toISOString()}">${esc(L.fmtShort(o._d))}</time></div>
    <h3 class="post-title"><a class="post-open" href="/blog/${o._slug}/">${esc(pv.title)}</a></h3>
    ${pv.desc ? `<p class="post-desc">${esc(pv.desc)}</p>` : ''}
    ${tagsHtml(o)}
  </div>${img}
</article>`;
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
    actions.push(`<button class="doc-btn doc-open" type="button" data-title="${esc(title)}" data-pages='${esc(JSON.stringify(p.pages.map(rootUrl)))}' data-open="${p.openAt || 0}">Ver el extracto (${p.pages.length} págs.)</button>`);
    if (p.pdf) actions.push(`<a class="doc-link" href="${rootUrl(p.pdf)}" download>Descargar PDF</a>`);
  }
  if (p.source && p.sourceUrl) actions.push(`<a class="post-origin" href="${esc(p.sourceUrl)}" target="_blank" rel="noopener noreferrer">Ver el post original en ${esc(SRC[p.source] || p.source)} ↗</a>`);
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
${ogImg ? `<meta property="og:image" content="${SITE}${rootUrl(ogImg)}">` : ''}
<meta property="article:published_time" content="${p._d.toISOString()}">
<link rel="preload" href="/fonts/ZalandoSans.ttf" as="font" type="font/ttf" crossorigin>
<link rel="preload" href="/fonts/ZalandoSansSemiExpanded.ttf" as="font" type="font/ttf" crossorigin>
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/blog/blog.css">
<link rel="stylesheet" href="/blog/article.css">
<script src="/blog/article.js" defer></script>
</head>
<body>
<header class="topbar">
  <div class="topbar-inner">
    <a class="brand" href="/">Cristofer Salinas</a>
    <nav class="topnav" aria-label="Principal">
      <a href="/">Portafolio</a>
      <a href="/blog/" aria-current="page">Blog</a>
    </nav>
  </div>
</header>
<nav class="crumbs" aria-label="Ruta de navegación">
  <div class="crumbs-in"><a href="/">Inicio</a><span aria-hidden="true">›</span><a href="/blog/">Blog</a>${p.industry ? `<span aria-hidden="true">›</span><span aria-current="page">${esc(p.industry)}</span>` : ''}</div>
</nav>
${hero}
<main class="article">
  <header class="a-head">
    ${kicker ? `<p class="kicker">${esc(kicker)}</p>` : ''}
    <h1>${esc(title)}</h1>
    ${dek}
    <div class="a-meta"><span>Cristofer Salinas</span><time datetime="${p._d.toISOString()}">${esc(L.fmtLong(p._d))}</time><span>${L.readMin(p)} min de lectura</span></div>
  </header>
  <div class="a-body">
${topFig}
${bodyHtml(p, title)}
  </div>
  <footer class="a-foot">
    ${tagsHtml(p)}
    ${actions.length ? `<div class="a-actions">${actions.join('')}</div>` : ''}
  </footer>
  <section class="author-box" aria-label="Autor">
    <div>
      <p class="kicker">Escrito por</p>
      <p class="author-name">Cristofer Salinas</p>
      <p class="author-bio">Intraemprendedor y fan de fintech y marketplaces. Product Manager con más de 5 años en fintech, lending y marketplaces.</p>
    </div>
    <a class="btn-outline" href="/blog/">Ver el blog →</a>
  </section>
</main>
<section class="more" aria-labelledby="mas">
  <h2 id="mas">Sigue leyendo</h2>
${related}
  <p class="more-cta"><a class="btn-outline" href="/blog/">Ver más entradas →</a></p>
</section>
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
console.log('Páginas generadas:', slugs.length);
