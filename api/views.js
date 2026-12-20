/* Visitas de la web por entrada (GoatCounter), con caché de 1 h. GET /api/views/?p=slug1,slug2 → { slug: visitas } */
const SLUG = /^[a-z0-9-]{1,120}$/;
const CODE = 'cristofersalinas';
module.exports = async (req, res) => {
  const slugs = String((req.query && req.query.p) || '').split(',').filter(s => SLUG.test(s)).slice(0, 60);
  const out = {};
  await Promise.all(slugs.map(async s => {
    try {
      const r = await fetch(`https://${CODE}.goatcounter.com/counter/${encodeURIComponent('/blog/' + s + '/')}.json`);
      if (!r.ok) return;
      const j = await r.json();
      out[s] = parseInt(String(j.count).replace(/\D/g, ''), 10) || 0;
    } catch (e) {}
  }));
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).json(out);
};
