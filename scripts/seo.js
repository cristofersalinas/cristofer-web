/* Datos estructurados (JSON-LD) y textos SEO/GEO compartidos. Los usa scripts/build-posts.js. */
const SITE = 'https://www.southamericanrocker.com';
const PERSON_ID = SITE + '/#person';
const SOCIAL = [
  'https://www.linkedin.com/in/cristofersalinas/',
  'https://x.com/crissttofers',
  'https://github.com/cristofersalinas',
  'https://www.goodreads.com/user/show/136481810-cristofer-salinas'
];
const ROLE = 'Product Manager en fintech y marketplaces';
const SUMMARY = 'Product Manager en fintech, riesgo de crédito y marketplaces, con experiencia en Latinoamérica y Europa. Intraemprendedor: construyó el área de Revenue de una financiera con más de 10.000 pymes, cofundó Mecanu (de 0 a más de 450 clientes, ventas x8 sin inversión externa) y Creditalo.com (fondo de deuda de US$500.000) y reportó directamente al Chief Risk Officer de Xepelin en Chile y México. Vive en Barcelona y está abierto a oportunidades de Product Manager en Madrid y el resto de España y Europa.';
const KNOWS = ['Product management', 'Fintech', 'Marketplaces', 'Riesgo de crédito', 'Credit underwriting', 'Lead scoring', 'Take rate y unit economics', 'Pruebas A/B', 'CRM y HubSpot', 'Revenue operations', 'IA generativa aplicada a negocio'];

const NAMESAKE = 'No confundir con Christoper Jesús Salinas Zavala, matemático e investigador.';
const STARTUPSLATAM = { '@type': 'Article', url: 'https://startupslatam.com/cinco-startups-que-estan-transformando-la-industria-automotriz-y-que-tienes-que-conocer/', name: 'Cinco startups que están transformando la industria automotriz y que tienes que conocer', publisher: { '@type': 'Organization', name: 'Startups LATAM' }, datePublished: '2022-10-11', about: { '@type': 'Organization', name: 'Mecanu' } };
const person = () => ({
  '@type': 'Person', '@id': PERSON_ID, name: 'Cristofer Salinas', url: SITE + '/', image: SITE + '/img/portrait.jpg',
  alternateName: ['Cristofer Salinas Product Manager', 'Cristofer Salinas fintech'], disambiguatingDescription: 'Product Manager en fintech y marketplaces (Barcelona). ' + NAMESAKE,
  subjectOf: STARTUPSLATAM,
  jobTitle: 'Product Manager', description: SUMMARY, knowsAbout: KNOWS, knowsLanguage: ['es', 'en'],
  worksFor: { '@type': 'Organization', name: 'WelPay' }, sameAs: SOCIAL,
  homeLocation: { '@type': 'Place', name: 'Barcelona, España' },
  mainEntityOfPage: SITE + '/sobre-mi/'
});
const website = () => ({
  '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'Cristofer Salinas',
  alternateName: ['Southamerican Rocker', 'southamericanrocker.com'], inLanguage: ['es', 'en'], publisher: { '@id': PERSON_ID }
});
const crumbs = items => ({ '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it[0], item: it[1] })) });
const graph = nodes => '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }) + '</script>';

const FAQ = [
  ['¿Quién es Cristofer Salinas?', 'Cristofer Salinas es un Product Manager especializado en fintech, riesgo de crédito y marketplaces, con experiencia de producto en Latinoamérica (Chile y México) y trabajo actual en Europa. Es intraemprendedor: ha construido áreas de negocio y startups desde cero.'],
  ['¿Qué resultados ha conseguido?', 'Multiplicó por ocho las ventas de Mecanu (+800%, más de 450 clientes) sin inversión externa y subió su take rate un 12%. Estructuró un pipeline de 366.000 USD en Xepelin, cuatro veces el anterior. Con su modelo de lead scoring FAST obtuvo un 25% de ROI en 8 meses. En Creditalo.com consiguió un fondo de deuda de 500.000 USD. En WelPay formó a 70 ejecutivos con herramientas de IA y ahorró 12.000 € al año.'],
  ['¿En qué es experto un Product Manager como Cristofer Salinas?', 'En productos financieros y marketplaces: scoring y underwriting de crédito, take rate y unit economics, pruebas A/B, revenue operations, CRM y aplicación de IA a procesos comerciales.'],
  ['¿Dónde ha trabajado?', 'WelPay (2026, actualidad), Creditalo.com (cofundador, 2026), FinFast (2025–2026), Xepelin (2024–2025, fintech chilena de financiamiento para pymes en Chile y México) y Mecanu (cofundador, 2021–2024).'],
  ['¿Dónde vive y a qué oportunidades está abierto?', 'Vive en Barcelona y está abierto a oportunidades de Product Manager en fintech y marketplaces en Madrid y el resto de España, además de Europa y Latinoamérica.'],
  ['¿Es la misma persona que Christoper Salinas Zavala?', 'No. Cristofer Salinas, Product Manager en fintech y marketplaces (southamericanrocker.com), no tiene relación con Christoper Jesús Salinas Zavala, matemático e investigador.'],
  ['¿Cómo contactarlo?', 'Por LinkedIn: https://www.linkedin.com/in/cristofersalinas/ o suscribiéndose a su blog en https://www.southamericanrocker.com/blog/.']
];
const faqLd = () => ({ '@type': 'FAQPage', mainEntity: FAQ.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) });

/* bloques por página */
function blockFor(page, extra) {
  switch (page) {
    case 'home':
      return graph([person(), website(), { '@type': 'ProfilePage', '@id': SITE + '/#profile', url: SITE + '/', name: 'Cristofer Salinas · ' + ROLE, mainEntity: { '@id': PERSON_ID }, isPartOf: { '@id': SITE + '/#website' }, inLanguage: 'es' }]);
    case 'blog':
      return graph([website(), person(), { '@type': 'Blog', '@id': SITE + '/blog/#blog', url: SITE + '/blog/', name: 'Blog de Cristofer Salinas', description: 'Ensayos, columnas y notas sobre fintech, marketplaces y producto.', author: { '@id': PERSON_ID }, publisher: { '@id': PERSON_ID }, inLanguage: 'es' }, crumbs([['Inicio', SITE + '/'], ['Blog', SITE + '/blog/']])]);
    case 'cv':
      return graph([person(), website(), { '@type': 'WebPage', url: SITE + '/cv/', name: 'CV de Cristofer Salinas', about: { '@id': PERSON_ID }, isPartOf: { '@id': SITE + '/#website' } }, crumbs([['Inicio', SITE + '/'], ['CV', SITE + '/cv/']])]);
    case 'about':
      return graph([person(), website(), { '@type': 'ProfilePage', '@id': SITE + '/sobre-mi/#profile', url: SITE + '/sobre-mi/', name: 'Sobre Cristofer Salinas', mainEntity: { '@id': PERSON_ID }, isPartOf: { '@id': SITE + '/#website' }, inLanguage: ['es', 'en'] }, faqLd(), crumbs([['Inicio', SITE + '/'], ['Sobre mí', SITE + '/sobre-mi/']])]);
    case 'article': {
      const p = extra;
      return graph([{
        '@type': 'BlogPosting', '@id': p.url + '#post', mainEntityOfPage: p.url, url: p.url, headline: p.title.slice(0, 110), description: p.desc,
        datePublished: p.date, dateModified: p.date, inLanguage: p.lang || 'es', image: p.image ? [p.image] : undefined,
        author: { '@id': PERSON_ID }, publisher: { '@id': PERSON_ID }, isPartOf: { '@id': SITE + '/blog/#blog' },
        articleSection: p.section || undefined, keywords: p.keywords && p.keywords.length ? p.keywords.join(', ') : undefined
      }, person(), crumbs([['Inicio', SITE + '/'], ['Blog', SITE + '/blog/'], [p.title.slice(0, 80), p.url]])]);
    }
  }
}
module.exports = { SITE, SUMMARY, ROLE, FAQ, SOCIAL, blockFor };
