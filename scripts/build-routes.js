#!/usr/bin/env node
/* Genera las redirecciones de vercel.json: URLs cortas que llevan a un filtro del blog o a una sección del portafolio.
   Uso: node scripts/build-routes.js   (ejecútalo cuando cambien las categorías/industrias en blog/posts.js o los proyectos de index.html) */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
global.window = {};
eval(fs.readFileSync(path.join(ROOT, 'blog/posts.js'), 'utf8'));
const posts = window.POSTS;
const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const routes = {};      // ruta corta -> destino
const RESERVED = ['blog', 'img', 'fonts', 'docs', 'scripts', 'cv', 'index'];
const add = (from, to) => { if (from && !RESERVED.includes(from) && !routes[from]) routes[from] = to; };

// 1) Secciones del portafolio (ids de index.html, en orden de prioridad)
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
[...html.matchAll(/<(?:article|footer|div)[^>]*\bid="([a-z0-9-]+)"/g)].map(m => m[1])
  .filter(id => !id.startsWith('tip-') && id !== 'search').forEach(id => add(id, '/#' + id));
add('proyectos', '/#trabajos'); add('portafolio', '/#trabajos');

// 2) Categorías del blog (las pestañas)
const blogJs = fs.readFileSync(path.join(ROOT, 'blog/blog.js'), 'utf8');
const tabs = (blogJs.match(/TABS\s*=\s*\[([^\]]*)\]/)[1].match(/'([^']+)'/g) || []).map(t => t.replace(/'/g, '')).filter(t => t !== 'todo');
tabs.forEach(t => add(t, '/blog/#' + t));

// 3) Industrias del blog (filtro ind=)
const L = require('../blog/lib.js');
const gposts = posts.map(p => Object.assign({}, p)); L.assignIndustries(gposts);
const inds = [...new Set(gposts.map(p => p._ind).filter(Boolean))];
inds.forEach(i => add(slug(i), '/blog/#ind=' + encodeURIComponent(i)));

// 4) Tipos de texto (filtro tipo=) bajo /tipo/<x>
const types = [...new Set(posts.map(p => p.type || (p.source ? 'Post' : '')).filter(Boolean))];
types.forEach(t => add('tipo/' + slug(t), '/blog/#tipo=' + encodeURIComponent(t)));

// 5) Alias (plurales, sin acento, en inglés)
const alias = { general: 'otros', empleo: 'otros', pymes: 'otros', producto: 'otros', logistica: 'otros', automotriz: 'otros', marketplaces: 'marketplace', cita: 'notas', citas: 'notas', pensamientos: 'notas', startup: 'startups', pyme: 'pymes', ai: 'ia', logistica: 'logistica', jobs: 'empleo', writing: 'blog' };
Object.entries(alias).forEach(([a, b]) => { if (routes[b]) add(a, routes[b]); else if (b === 'blog') add(a, '/blog/'); });

const redirects = [];
Object.entries(routes).forEach(([from, to]) => {
  redirects.push({ source: '/' + from, destination: to, permanent: false });
  redirects.push({ source: '/' + from + '/', destination: to, permanent: false });
});
fs.writeFileSync(path.join(ROOT, 'vercel.json'), JSON.stringify({ trailingSlash: true, cleanUrls: false, redirects }, null, 2) + '\n');
console.log(Object.entries(routes).map(([f, t]) => '/' + f + ' -> ' + t).join('\n'));
