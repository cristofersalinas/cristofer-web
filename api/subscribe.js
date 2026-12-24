/* Suscripción al boletín: añade el correo a Resend y te avisa por correo con los datos del suscriptor y el total.
   Variable de entorno en Vercel: RESEND_API_KEY (obligatoria). Sin ella responde 503 "not_configured".
   Opcionales: RESEND_SEGMENT_ID (añade el contacto a ese segmento), NOTIFY_TO (a quién avisar; por defecto c@southamericanrocker.com),
   NOTIFY_FROM (remitente del aviso; debe ser del dominio verificado en Resend). */
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const hdr = (req, k) => { const v = req.headers[k]; return Array.isArray(v) ? v[0] : (v || ''); };

function countryName(code) {
  try { return code ? (new Intl.DisplayNames(['es'], { type: 'region' }).of(code) || code) : ''; } catch (e) { return code || ''; }
}
function decodeUri(s) { try { return decodeURIComponent(s || ''); } catch (e) { return s || ''; } }
function device(ua) {
  ua = ua || '';
  const os = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Mac OS X/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : /Linux/.test(ua) ? 'Linux' : '';
  const br = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : '';
  return [os, br].filter(Boolean).join(' · ');
}

/* Cuenta los suscriptores activos de Resend (y cuántos llegaron esta semana / este mes). */
async function summary(H) {
  const now = Date.now(), DAY = 864e5;
  let after = '', total = 0, unsub = 0, week = 0, month = 0, latest = [];
  for (let page = 0; page < 20; page++) {
    const r = await fetch('https://api.resend.com/contacts?limit=100' + (after ? '&after=' + after : ''), { headers: H });
    if (!r.ok) break;
    const j = await r.json();
    const rows = j.data || [];
    rows.forEach(c => {
      if (c.unsubscribed) { unsub++; return; }
      total++;
      const t = Date.parse(c.created_at);
      if (now - t < 7 * DAY) week++;
      if (now - t < 30 * DAY) month++;
      latest.push({ email: c.email, t });
    });
    if (!j.has_more || !rows.length) break;
    after = rows[rows.length - 1].id;
    await new Promise(ok => setTimeout(ok, 550));    // el límite de Resend es 2 peticiones por segundo
  }
  latest.sort((a, b) => b.t - a.t);
  return { total, unsub, week, month, latest: latest.slice(0, 5) };
}

async function notify(req, H, email, b, isNew) {
  const to = (process.env.NOTIFY_TO || 'c@southamericanrocker.com').trim();
  const from = (process.env.NOTIFY_FROM || 'Blog <blog@southamericanrocker.com>').trim();
  const code = hdr(req, 'x-vercel-ip-country');
  const country = countryName(code), region = decodeUri(hdr(req, 'x-vercel-ip-country-region')), city = decodeUri(hdr(req, 'x-vercel-ip-city'));
  const tz = hdr(req, 'x-vercel-ip-timezone');
  const when = new Date().toLocaleString('es-ES', { timeZone: 'Europe/Madrid', dateStyle: 'full', timeStyle: 'short' });
  const place = [city, region, country].filter(Boolean).join(', ');
  const ref = hdr(req, 'referer');
  const page = String(b.source || '').slice(0, 200) || (ref ? new URL(ref).pathname : '');
  let sum = null; try { sum = await summary(H); } catch (e) {}
  const rows = [
    ['Correo', email],
    ['Cuándo', when + ' (hora de Madrid)'],
    ['Lugar', place || 'No disponible'],
    ['Zona horaria', tz || 'No disponible'],
    ['Idioma de la web', b.lang === 'en' ? 'Inglés' : b.lang === 'es' ? 'Español' : (b.lang || 'No disponible')],
    ['Se suscribió desde', page ? 'southamericanrocker.com' + page : 'No disponible'],
    ['Dispositivo', device(hdr(req, 'user-agent')) || 'No disponible'],
    ['Idioma del navegador', (hdr(req, 'accept-language').split(',')[0] || 'No disponible')]
  ];
  const tr = ([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#6b6b6b;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;color:#000">${esc(v)}</td></tr>`;
  const sumHtml = sum ? `<table style="border-collapse:collapse;margin-top:6px">
      <tr><td style="padding:6px 14px 6px 0;color:#6b6b6b">Suscriptores activos</td><td style="padding:6px 0;font-weight:600">${sum.total}</td></tr>
      <tr><td style="padding:6px 14px 6px 0;color:#6b6b6b">Nuevos en los últimos 7 días</td><td style="padding:6px 0">${sum.week}</td></tr>
      <tr><td style="padding:6px 14px 6px 0;color:#6b6b6b">Nuevos en los últimos 30 días</td><td style="padding:6px 0">${sum.month}</td></tr>
      <tr><td style="padding:6px 14px 6px 0;color:#6b6b6b">Bajas</td><td style="padding:6px 0">${sum.unsub}</td></tr></table>
    <p style="margin:16px 0 4px;color:#6b6b6b">Los últimos suscriptores</p>
    <ul style="margin:0;padding-left:18px">${sum.latest.map(l => `<li>${esc(l.email)}</li>`).join('')}</ul>` : '<p style="color:#6b6b6b">No pude calcular el total en este momento.</p>';
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#000;font-size:15px;line-height:1.5">
    <h1 style="font-size:20px;margin:0 0 4px">Nuevo suscriptor${isNew ? '' : ' (ya estaba en la lista)'}</h1>
    <p style="margin:0 0 16px;color:#6b6b6b">${esc(email)}</p>
    <table style="border-collapse:collapse">${rows.map(tr).join('')}</table>
    <h2 style="font-size:16px;margin:28px 0 4px">Resumen de la lista</h2>${sumHtml}
    <p style="margin:28px 0 0;font-size:12px;color:#9a9a9a">Aviso automático de southamericanrocker.com. Los datos de lugar y dispositivo son aproximados y los entrega el servidor.</p></div>`;
  const text = rows.map(r => r.join(': ')).join('\n') + (sum ? `\n\nSuscriptores activos: ${sum.total}\nNuevos (7 días): ${sum.week}\nNuevos (30 días): ${sum.month}\nBajas: ${sum.unsub}` : '');
  const subject = `Nuevo suscriptor${sum ? ' · ' + sum.total + ' en total' : ''}: ${email}`;
  await fetch('https://api.resend.com/emails', { method: 'POST', headers: H, body: JSON.stringify({ from, to: [to], subject, html, text }) });
}


/* ---------- Defensas contra abuso ----------
   Límites por instancia (best effort: las funciones serverless no comparten memoria). El límite global por IP
   debe reforzarse en Vercel → Firewall → regla de rate limit sobre /api/subscribe (ver README). */
const ORIGINS = /^https:\/\/(www\.)?southamericanrocker\.com$|^https:\/\/[a-z0-9-]+\.vercel\.app$|^http:\/\/localhost:\d+$/;
const DISPOSABLE = /@(mailinator|guerrillamail|sharklasers|yopmail|10minutemail|tempmail|temp-mail|trashmail|throwawaymail|getnada|maildrop|dispostable|fakeinbox|mintemail)\./i;
const hits = new Map();           // ip → [marcas de tiempo]
let notifs = [];                  // avisos enviados en la última hora
function limited(ip) {
  const now = Date.now(), W = 3600e3;
  const a = (hits.get(ip) || []).filter(t => now - t < W);
  a.push(now); hits.set(ip, a);
  if (hits.size > 5000) hits.clear();
  return a.length > 5;            // máx. 5 intentos por IP y hora
}
function mayNotify() {
  const now = Date.now(); notifs = notifs.filter(t => now - t < 3600e3);
  if (notifs.length >= 10) return false;   // máx. 10 avisos por hora: protege tu cuota de envío de Resend
  notifs.push(now); return true;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method' }); }
  res.setHeader('Cache-Control', 'no-store');
  const origin = hdr(req, 'origin');
  if (!ORIGINS.test(origin)) return res.status(403).json({ error: 'origin' });         // solo desde tu propia web
  const ip = (hdr(req, 'x-forwarded-for').split(',')[0] || hdr(req, 'x-real-ip') || 'x').trim();
  if (limited(ip)) return res.status(429).json({ error: 'rate' });
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
  if (b.website) return res.status(200).json({ ok: true });                       // honeypot: los bots rellenan este campo
  if (typeof b.el !== 'number' || b.el < 1500) return res.status(200).json({ ok: true });   // demasiado rápido para una persona
  const email = String(b.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 || email.split('@').length !== 2) return res.status(400).json({ error: 'invalid' });
  if (DISPOSABLE.test(email)) return res.status(200).json({ ok: true });            // correos desechables: se ignoran sin avisar
  const key = (process.env.RESEND_API_KEY || '').trim().replace(/^["']|["']$/g, ''), seg = (process.env.RESEND_SEGMENT_ID || '').trim();
  if (!key) return res.status(503).json({ error: 'not_configured' });
  try {
    const H = { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' };
    const r = await fetch('https://api.resend.com/contacts', { method: 'POST', headers: H, body: JSON.stringify({ email, unsubscribed: false }) });
    if (!r.ok && r.status !== 409) { let m = ''; try { m = (await r.json()).message || ''; } catch (e) {} return res.status(502).json({ error: 'provider' }); }
    if (seg) await fetch('https://api.resend.com/contacts/' + encodeURIComponent(email) + '/segments/' + seg, { method: 'POST', headers: H }).catch(() => {});
    if (r.status !== 409) { try { if (mayNotify()) await notify(req, H, email, b, true); } catch (e) { /* el aviso nunca debe romper la suscripción */ } }
    return res.status(200).json({ ok: true });
  } catch (e) { return res.status(502).json({ error: 'provider' }); }
};
