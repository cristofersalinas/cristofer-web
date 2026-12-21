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

const YT = { '@type': 'VideoObject', name: '#CaféVirtual Nº64: Cristofer Salinas (Mecanu) y Nicholas Parkes (auto.cl), servicio al cliente en el mercado automotriz', url: 'https://www.youtube.com/watch?v=hchGdvWbOF4', uploadDate: '2023-04-12', publisher: { '@type': 'Organization', name: 'Warketing' }, inLanguage: 'es' };
const SPOTIFY = { '@type': 'RadioEpisode', name: 'Bloque EtM: Linzor Capital Partners y Mecanu.com, y campaña «Agrandemos la Mesa» con Red de Alimentos', url: 'https://open.spotify.com/episode/7Bhvh66wuGZ16TypH3yySO', datePublished: '2023-10-12', partOfSeries: { '@type': 'RadioSeries', name: 'Transformación Clave (Transformación Digital y Sostenible), Radio La Clave 92.9 FM' }, inLanguage: 'es' };
const ETM_RADIO = { '@type': 'RadioEpisode', name: 'EtMday Santiago 2023: Carlos Ingham, fundador de Red de Alimentos, y Cristofer Salinas, cofundador y CEO de Mecanu', url: 'https://open.spotify.com/episode/5Q0wzy98umuAEOIflBbVsR', datePublished: '2023-10-12', partOfSeries: { '@type': 'PodcastSeries', name: 'EtMtalks: Conectando pares improbables' }, inLanguage: 'es' };
const ETM_VIDEO = { '@type': 'VideoObject', name: 'EtMtalks, capítulo 32: Carlos Ingham, fundador de Red de Alimentos, y Cristofer Salinas, CEO de Mecanu', url: 'https://www.youtube.com/watch?v=QTpfeRG1M-c', uploadDate: '2023-10-12', publisher: { '@type': 'Organization', name: 'Emprende tu Mente' }, inLanguage: 'es' };
const ETM_EVENT = { '@type': 'VideoObject', name: 'Nicole Forttes, de Mujeres Empresarias, y Cristofer Salinas, fundador de Mecanu, en el EtMday Santiago 2022', url: 'https://www.youtube.com/watch?v=G-0mLBOl0iE', uploadDate: '2023-01-10', publisher: { '@type': 'Organization', name: 'Emprende tu Mente' }, inLanguage: 'es' };
const DF = { '@type': 'Article', name: 'Las otras historias del MAS Pitch 2025', url: 'https://www.df.cl/df-mas/por-dentro/las-otras-historias-del-mas-pitch-2025', datePublished: '2025-12-06', publisher: { '@type': 'Organization', name: 'Diario Financiero (DF MAS)' }, mentions: { '@id': PERSON_ID }, inLanguage: 'es' };
const ATYNEA = { '@type': 'VideoObject', name: 'EP 1: Cristopher Salinas, CEO en Mecanu: revolucionar una industria con tecnología', url: 'https://www.youtube.com/watch?v=lADtQB6CuFc', uploadDate: '2024-01-04', publisher: { '@type': 'Organization', name: 'Atynea' }, inLanguage: 'es' };
const TC_PARKES = { '@type': 'RadioEpisode', name: 'Carbono Neutralidad de la Bolsa de Santiago, y Auto.cl y Mecanu.com con Alex Tudor', url: 'https://open.spotify.com/episode/2GGSsxYM93ARyjbXYC8ghs', datePublished: '2023-02-23', partOfSeries: { '@type': 'RadioSeries', name: 'Transformación Clave (Transformación Digital y Sostenible), Radio La Clave 92.9 FM' }, inLanguage: 'es' };
const AMDD = { '@type': 'Article', name: 'La última milla y la propuesta de valor', url: 'https://www.southamericanrocker.com/blog/la-ultima-milla-y-la-propuesta-de-valor/', datePublished: '2022-04-04', author: { '@id': PERSON_ID }, publisher: { '@type': 'Organization', name: 'AMDD Magazine (Asociación de Marketing Directo y Digital de Chile)' }, inLanguage: 'es' };
const STARTUPSLATAM = { '@type': 'Article', url: 'https://startupslatam.com/cinco-startups-que-estan-transformando-la-industria-automotriz-y-que-tienes-que-conocer/', name: 'Cinco startups que están transformando la industria automotriz y que tienes que conocer', publisher: { '@type': 'Organization', name: 'Startups LATAM' }, datePublished: '2022-10-11', about: { '@type': 'Organization', name: 'Mecanu' } };
const TVN = { '@type': 'VideoObject', name: 'Aquí Vamos: De hacer un cambio en su alimentación a lanzar un emprendimiento', url: 'https://www.youtube.com/watch?v=ciOPexOgmVE', uploadDate: '2020-11-27', publisher: { '@type': 'Organization', name: '24 Horas, TVN Chile' }, about: { '@type': 'Organization', name: 'Bamboo Foods' }, inLanguage: 'es' };
const ROLES = [
  ['Product Specialist', 'WelPay', 'España y Portugal', 'ago 2026 – actualidad'],
  ['Co-Founder & Product', 'Creditalo.com', 'Chile', 'mar 2026 – jul 2026'],
  ['Product Owner', 'FinFast', 'Chile', 'mar 2025 – abr 2026'],
  ['Interim Business Manager', 'Xepelin', 'Chile y México', 'may 2024 – mar 2025'],
  ['Business Development Representative', 'Xepelin', 'Chile', 'mar 2024 – abr 2024'],
  ['Co-Founder & Product', 'Mecanu.com', 'Chile', 'ene 2021 – abr 2024'],
  ['Co-Founder & Product', 'Bamboo Foods', 'Chile', 'abr 2020 – dic 2020']
];
const HONORS = ['Finalista en la licitación corporativa de Abastible (2026), Creditalo', 'Seleccionado para presentar en Stanford y Berkeley (2026), Creditalo', 'Becario de Makers Fellowship (2023)', 'Prensa: Startups LATAM (2022), Mecanu.com', '1.er puesto en UDP Pitch (2021), Givo.cl, plataforma de mecánicos a domicilio', 'Prensa: TVN Chile (2020), Bamboo Foods'];
const person = () => ({
  '@type': 'Person', '@id': PERSON_ID, name: 'Cristofer Salinas', url: SITE + '/', image: { '@type': 'ImageObject', url: SITE + '/img/cristofer-salinas-product-manager.jpg', contentUrl: SITE + '/img/cristofer-salinas-product-manager.jpg', width: 480, height: 480, name: 'Cristofer Salinas', caption: 'Retrato de Cristofer Salinas, Product Manager en fintech y marketplaces' },
  alternateName: ['Cristofer Salinas A.', 'Cristofer Salinas Product Manager', 'Cristofer Salinas Mecanu', 'Christopher Salinas Mecanu', 'Cristopher Salinas Mecanu'],
  disambiguatingDescription: 'Cristofer (con f) Salinas: Product Manager en fintech y marketplaces con base en Barcelona; cofundador de Mecanu.com y Creditalo.com.',
  subjectOf: [DF, ATYNEA, SPOTIFY, TC_PARKES, ETM_RADIO, ETM_VIDEO, ETM_EVENT, YT, STARTUPSLATAM, AMDD, TVN],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Diego Portales' },
  award: HONORS,
  hasOccupation: ROLES.map(r => ({ '@type': 'Occupation', name: r[0], description: `${r[1]} (${r[2]}, ${r[3]})` })),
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
  ['¿Dónde ha trabajado?', 'WelPay, Creditalo.com (cofundador), FinFast, Xepelin (fintech chilena de financiamiento para pymes en Chile y México), Mecanu (cofundador) y Bamboo Foods (cofundador).'],
  ['¿Dónde vive y a qué oportunidades está abierto?', 'Vive en Barcelona y está abierto a oportunidades de Product Manager en fintech y marketplaces en Madrid y el resto de España, además de Europa y Latinoamérica.'],
  ['¿Cuáles son sus cargos?', 'WelPay: Product Specialist (ago 2026 – actualidad). Creditalo.com: Co-Founder & Product (mar–jul 2026). FinFast: Product Owner (mar 2025 – abr 2026). Xepelin: Interim Business Manager (may 2024 – mar 2025) y Business Development Representative (mar–abr 2024). Mecanu.com: Co-Founder & Product (ene 2021 – abr 2024). Bamboo Foods: Co-Founder & Product (2020).'],
  ['¿Dónde ha aparecido en prensa o entrevistas?', 'Startups LATAM (2022) incluyó a Mecanu entre las cinco startups que transforman la industria automotriz en Latinoamérica; fue entrevistado en Radio La Clave (programa Transformación Clave) y en el EtMday Santiago 2023 de Emprende tu Mente, y fue invitado a #CaféVirtual Nº64 de Warketing (YouTube, 2023).'],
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
module.exports = { ROLES, HONORS, SITE, SUMMARY, ROLE, FAQ, SOCIAL, blockFor };
