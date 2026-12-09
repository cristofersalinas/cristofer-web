#!/usr/bin/env node
/* Envía una entrada del blog a todos los suscriptores (Resend Broadcasts).
   Uso: RESEND_API_KEY=... RESEND_AUDIENCE_ID=... NEWSLETTER_FROM="Cristofer <c@southamericanrocker.com>" node scripts/send-newsletter.js <slug> [--send]
   Sin --send crea el borrador (se revisa y se envía desde resend.com/broadcasts). */
const fs = require('fs'), path = require('path');
const L = require('../blog/lib.js');
const ROOT = path.resolve(__dirname, '..');
global.window = {}; eval(fs.readFileSync(path.join(ROOT, 'blog/posts.js'), 'utf8'));
const posts = window.POSTS.slice(); posts.forEach(p => { p._d = L.dateOf(p); }); posts.sort((a, b) => b._d - a._d); L.assignSlugs(posts);
const slug = process.argv[2]; const p = posts.find(x => x._slug === slug);
const { RESEND_API_KEY: key, RESEND_AUDIENCE_ID: aud, NEWSLETTER_FROM: from } = process.env;
if (!p || !key || !aud || !from) { console.error('Uso: ver cabecera del script. Faltan slug o variables de entorno.'); process.exit(1); }
const pv = L.preview(p); const url = `https://www.southamericanrocker.com/blog/${p._slug}/?utm_source=newsletter&utm_medium=email`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#161b1c"><h1 style="font-size:24px;line-height:1.25">${esc(pv.title)}</h1><p style="font-size:16px;line-height:1.55;color:#444">${esc((pv.desc || '').slice(0, 300))}</p><p><a href="${url}" style="display:inline-block;background:#2d2720;color:#fff;padding:12px 18px;border-radius:6px;text-decoration:none">Leer la entrada</a></p><hr style="border:0;border-top:1px solid #ddd;margin:32px 0"><p style="font-size:12px;color:#777">Recibes esto porque te suscribiste en southamericanrocker.com. <a href="{{{RESEND_UNSUBSCRIBE_URL}}}">Darme de baja</a></p></div>`;
const H = { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' };
(async () => {
  const r = await fetch('https://api.resend.com/broadcasts', { method: 'POST', headers: H, body: JSON.stringify({ audience_id: aud, from, subject: pv.title, html }) });
  const j = await r.json(); if (!r.ok) { console.error(j); process.exit(1); }
  console.log('Borrador creado:', j.id);
  if (process.argv.includes('--send')) { const s = await fetch(`https://api.resend.com/broadcasts/${j.id}/send`, { method: 'POST', headers: H, body: '{}' }); console.log('Envío:', s.status); }
})();
