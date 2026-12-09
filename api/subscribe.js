/* Suscripción al boletín: añade el correo a una audiencia de Resend.
   Variable de entorno en Vercel: RESEND_API_KEY (obligatoria). Sin ella responde 503 "not_configured".
   Opcional: RESEND_SEGMENT_ID añade además el contacto a ese segmento (para enviar boletines solo a esa lista). */
module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method' }); }
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
  if (b.website) return res.status(200).json({ ok: true });                       // honeypot: los bots rellenan este campo
  const email = String(b.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return res.status(400).json({ error: 'invalid' });
  const key = (process.env.RESEND_API_KEY || '').trim().replace(/^["']|["']$/g, ''), seg = (process.env.RESEND_SEGMENT_ID || '').trim();
  if (!key) return res.status(503).json({ error: 'not_configured' });
  try {
    const H = { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' };
    const r = await fetch('https://api.resend.com/contacts', { method: 'POST', headers: H, body: JSON.stringify({ email, unsubscribed: false }) });
    if (!r.ok && r.status !== 409) { let m = ''; try { m = (await r.json()).message || ''; } catch (e) {} return res.status(502).json({ error: 'provider', status: r.status, message: m }); }
    if (seg) await fetch('https://api.resend.com/contacts/' + encodeURIComponent(email) + '/segments/' + seg, { method: 'POST', headers: H }).catch(() => {});
    return res.status(200).json({ ok: true });
  } catch (e) { return res.status(502).json({ error: 'provider' }); }
};
