/* Guarda una foto de las métricas (datos de origen + visitas de la web) en metrics-history.json.
   Uso: node scripts/snapshot-metrics.js   (el archivo no se publica: está en .vercelignore) */
const fs = require('fs');
const path = require('path');
const L = require('../blog/lib.js');
const M = require('../blog/metrics.js');
global.window = {};
new Function('window', fs.readFileSync(path.join(__dirname, '../blog/posts.js'), 'utf8'))(global.window);
const posts = global.window.POSTS.map(p => { p._d = L.dateOf(p); return p; });
L.assignSlugs(posts);
(async () => {
  const rows = {};
  for (const p of posts) {
    const get = async path => { try { const r = await fetch(`https://cristofersalinas.goatcounter.com/counter/${encodeURIComponent(path)}.json`); return r.ok ? parseInt(String((await r.json()).count).replace(/\D/g, ''), 10) || 0 : null; } catch (e) { return null; } };
    const site = await get('/blog/' + p._slug + '/'), likesWeb = await get('evento/like-' + p._slug);
    const b = M.base(p);
    rows[p._slug] = { titulo: (p.title || p.text || '').replace(/\s+/g, ' ').slice(0, 60), fuente: p.source || '', likes: b.l, vistas_fuente: b.v, vistas_web: site, likes_web: likesWeb };
  }
  const f = path.join(__dirname, '../metrics-history.json');
  const hist = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : [];
  hist.push({ fecha: new Date().toISOString().slice(0, 10), datos_fuente_al: M.at, posts: rows });
  fs.writeFileSync(f, JSON.stringify(hist, null, 1) + '\n');
  console.log('Instantánea guardada:', Object.keys(rows).length, 'entradas');
})();
