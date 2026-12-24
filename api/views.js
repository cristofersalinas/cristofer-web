/* Interacción en la web por entrada (GoatCounter), con caché de 1 h.
   GET /api/views/?p=slug1,slug2 → { v: { slug: visitas }, l: { slug: me gusta } } */
const SLUG = /^[a-z0-9-]{1,120}$/;
const CODE = 'cristofersalinas';
async function count(path) {
  try {
    const r = await fetch(`https://${CODE}.goatcounter.com/counter/${encodeURIComponent(path)}.json`);
    if (!r.ok) return 0;
    return parseInt(String((await r.json()).count).replace(/\D/g, ''), 10) || 0;
  } catch (e) { return 0; }
}
module.exports = async (req, res) => {
  const slugs = String((req.query && req.query.p) || '').split(',').filter(s => SLUG.test(s)).slice(0, 30);
  const v = {}, l = {};
  await Promise.all(slugs.map(async s => {
    [v[s], l[s]] = await Promise.all([count('/blog/' + s + '/'), count('evento/like-' + s)]);
  }));
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).json({ v, l });
};
