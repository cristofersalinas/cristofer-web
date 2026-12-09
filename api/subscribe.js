/* Suscripción al boletín: añade el correo a una audiencia de Resend.
   Variables de entorno en Vercel: RESEND_API_KEY y RESEND_AUDIENCE_ID. Sin ellas responde 503 "not_configured". */
module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method' }); }
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
  if (b.website) return res.status(200).json({ ok: true });                       // honeypot: los bots rellenan este campo
  const email = String(b.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return res.status(400).json({ error: 'invalid' });
  const key = process.env.RESEND_API_KEY, aud = process.env.RESEND_AUDIENCE_ID;
  if (!key || !aud) return res.status(503).json({ error: 'not_configured' });
  try {
    const r = await fetch('https://api.resend.com/audiences/' + aud + '/contacts', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, unsubscribed: false })
    });
    if (!r.ok) return res.status(502).json({ error: 'provider' });
    return res.status(200).json({ ok: true });
  } catch (e) { return res.status(502).json({ error: 'provider' }); }
};
