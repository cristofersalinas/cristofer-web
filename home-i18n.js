/* Traducción al inglés del portafolio. El HTML está en español; aquí van los textos en inglés, por clave (el texto español exacto).
   Se aplica a atributos (alt, aria-label, title, data-caption) y al contenido de los elementos. Para cambiar un texto: edita la clave en español
   y su traducción a la vez. */
(function () {
  var EN = {
    /* Presentación */
    'Hola, soy <strong>Cristofer</strong> <span class="emoji" aria-hidden="true">👋</span>': 'Hi, I’m <strong>Cristofer</strong> <span class="emoji" aria-hidden="true">👋</span>',
    'Intraemprendedor. Construí el área de Revenue de una financiera con +10k pymes. Cofundé Mecanu, de 0 a +400 clientes, y Creditalo.com, plataforma de riesgo crediticio con IA donde levanté 500k US$ en deuda. Reporté directo al Chief Risk Officer de Xepelin, fintech Serie B, en Chile y México, y participé del plan de stock options.':
      'Intrapreneur. I built the Revenue area at a financial company with 10k+ SMEs. I co-founded Mecanu, from 0 to 400+ customers, and Creditalo.com, an AI credit-risk platform where I raised US$500K in debt. I reported directly to the Chief Risk Officer at Xepelin, a Series B fintech, in Chile and Mexico, and took part in the stock option plan.',
    'Retrato de Cristofer Salinas': 'Portrait of Cristofer Salinas',
    /* Fechas */
    'Ago 2026 – Presente': 'Aug 2026 – Present', 'Mar 2025 – Abr 2026': 'Mar 2025 – Apr 2026', 'Ene 2021 – Feb 2024': 'Jan 2021 – Feb 2024',
    /* Textos emergentes */
    'Fintech española, antes llamada Roiward, que desarrolla infraestructura de pagos para gestionar y distribuir beneficios laborales, y software de beneficios para empleados de pymes.':
      'Spanish fintech, formerly called Roiward, building payments infrastructure to manage and distribute employee benefits, and benefits software for SMEs.',
    'Fuente: El Referente': 'Source: El Referente', 'Fuente: finfast.com': 'Source: finfast.com', 'Fuente: xepelin.com': 'Source: xepelin.com',
    'Infraestructura de suscripción de crédito para proveedores globales, con servicios financieros y de seguros para contratos a plazo.':
      'Credit underwriting infrastructure for global suppliers, with financial and insurance services for forward contracts.',
    'Plataforma chilena en línea de garantías para licitaciones, factoring, créditos y seguros para pymes, todo sin papeleo.':
      'Chilean online platform for tender guarantees, factoring, loans and insurance for SMEs, all paperless.',
    'Fintech chilena fundada en 2019 que ofrece financiamiento y factoraje para pymes en Chile y México.':
      'Chilean fintech founded in 2019 offering financing and factoring for SMEs in Chile and Mexico.',
    'Startup chilena de logística de marca blanca para talleres mecánicos y servicios de movilidad, con un marketplace de servicios a domicilio.':
      'Chilean white-label logistics startup for auto repair shops and mobility services, with an at-home services marketplace.',
    /* Descripciones de los proyectos */
    '<p>Construí herramientas de IA que formaron a 70 ejecutivos de cuentas y sustituyeron a un proveedor de 1.000 € al mes sin coste, un ahorro de 12.000 € al año.</p>':
      '<p>I built AI tools that trained 70 account executives and replaced a €1,000/month vendor at no cost, saving €12,000 a year.</p>',
    '<p>Cofundé Creditalo, construí el producto de cero a uno y conseguí un <strong>fondo de deuda de 500.000 USD</strong> (US$500K) para financiar la cartera de préstamos.</p>':
      '<p>I co-founded Creditalo, built the product from zero to one and secured a <strong>US$500K debt fund</strong> to finance the loan portfolio.</p>',
    '<p>Desarrollé «FAST», un modelo de lead scoring sobre datos de licitaciones públicas para priorizar la prospección comercial, que dio un <strong>25% de ROI en 8 meses</strong>. Después monté el modelo operativo de una nueva función de Revenue.</p>':
      '<p>I developed “FAST”, a lead-scoring model on public tender data to prioritize commercial prospecting, which delivered a <strong>25% ROI in 8 months</strong>. Then I set up the operating model for a new Revenue function.</p>',
    '<p>Estructuré un pipeline de 366.000 USD, cuatro veces el anterior, al migrar el CRM a HubSpot en Chile y México. Respondía directamente al Chief Risk Officer para la línea de SaaS de riesgo crediticio.</p>':
      '<p>I structured a US$366K pipeline, four times the previous one, by migrating the CRM to HubSpot in Chile and Mexico. I reported directly to the Chief Risk Officer for the credit-risk SaaS line.</p>',
    '<p>Cofundé Mecanu y llevé el marketplace de servicios a domicilio de cero a uno y <strong>multipliqué las ventas por ocho</strong> (+800%, con +400 clientes) sin inversión externa. Subí el take rate un 12% con pruebas A/B y alcanzamos el punto de equilibrio en 6 meses. Startupslatam.com nos reconoció entre las cinco startups que transforman la industria automotriz en Latinoamérica.</p>':
      '<p>I co-founded Mecanu and took the at-home services marketplace from zero to one and <strong>multiplied sales by eight</strong> (+800%, with 400+ customers) with no outside funding. I raised the take rate by 12% through A/B tests and we reached break-even in 6 months. Startupslatam.com recognized us among the five startups transforming the automotive industry in Latin America.</p>',
    'de pipeline, 4 veces el valor de referencia anterior': 'in pipeline, 4x the previous baseline',
    /* Etiquetas */
    'Beneficios laborales': 'Employee benefits', 'IA generativa': 'Generative AI', 'Producto': 'Product', 'Cofundador': 'Co-founder', 'Crédito B2B': 'B2B credit',
    'Seguros': 'Insurance', 'Automotriz': 'Automotive', 'Pruebas A/B': 'A/B testing',
    /* Pies de foto */
    'Tarjeta de beneficios para empleados de Factorial (renders)': 'Benefits card for Factorial employees (renders)',
    'Arquitectura: credencial tributaria y compliance alimentan un árbol de decisión por vertical que aprueba, financia o detecta churn': 'Architecture: tax credentials and compliance feed a per-vertical decision tree that approves, finances or flags churn',
    'Define tus reglas, análisis con IA y financiamiento 100% digital: un checkout B2B en menos de 30 segundos': 'Set your rules, AI analysis and 100% digital financing: a B2B checkout in under 30 seconds',
    'Si el crédito de la empresa se rechaza, el financiamiento de Creditalo permite que el proveedor no pare de vender': 'If the company’s credit is rejected, Creditalo financing lets the supplier keep selling',
    'Efecto de red distribuido entre proveedores y clientes, impulsado por el crédito': 'A network effect distributed across suppliers and customers, driven by credit',
    'Los burós gestionan datos; nosotros gestionamos riesgo de crédito (diferenciación)': 'Bureaus manage data; we manage credit risk (differentiation)',
    'El equipo: experiencia en pymes, crédito e IA': 'The team: experience in SMEs, credit and AI',
    'FAST, el modelo de lead scoring: del ticket ideal a la ponderación final': 'FAST, the lead-scoring model: from ideal ticket to final weighting',
    'Predecibilidad: especializar canales y distribuir ingresos crea un forecast predecible (ejemplo)': 'Predictability: specializing channels and spreading revenue creates a predictable forecast (example)',
    'Eficiencia: el resultado de crecer más y mejor, trimestre a trimestre (ejemplo)': 'Efficiency: the result of growing more and better, quarter by quarter (example)',
    'Matriz RACI: quién es responsable, aprueba, es consultado o informado en cada actividad': 'RACI matrix: who is responsible, approves, is consulted or informed on each activity',
    'Segmentación por ciclo de vida: hasta qué etapa ha llegado cada cliente': 'Lifecycle segmentation: how far each customer has progressed',
    'Mecanu hoy: logística para talleres. Mueve coches con tus conductores o con los de Mecanu': 'Mecanu today: logistics for repair shops. Move cars with your drivers or Mecanu’s',
    'Cómo funciona: del aviso a la entrega firmada, con la ubicación en vivo': 'How it works: from the request to the signed delivery, with live location',
    /* Texto alternativo y etiquetas de accesibilidad */
    'Diagrama de la arquitectura de Creditalo: credencial tributaria y compliance, árbol de decisión vertical, aprobación, préstamo, seguro o garantía': 'Creditalo architecture diagram: tax credentials and compliance, vertical decision tree, approval, loan, insurance or guarantee',
    'Diapositiva de Creditalo con tres pantallas: reglas de riesgo, análisis con IA y financiamiento digital': 'Creditalo slide with three screens: risk rules, AI analysis and digital financing',
    'Diagrama del flujo de financiamiento de Creditalo cuando el crédito comercial es rechazado': 'Creditalo financing flow diagram when commercial credit is rejected',
    'Diagrama del efecto de red de Creditalo entre proveedores y clientes': 'Creditalo network effect diagram between suppliers and customers',
    'Slide de diferenciación de Creditalo frente a burós de crédito y herramientas de compliance': 'Creditalo differentiation slide versus credit bureaus and compliance tools',
    'Slide del equipo fundador de Creditalo': 'Creditalo founding team slide',
    'Slide de FinFast con el modelo FAST de lead scoring: aproximación del ticket ideal, promedio, normalización, ranking y ponderación': 'FinFast slide with the FAST lead-scoring model: ideal ticket approximation, average, normalization, ranking and weighting',
    'Slide de FinFast sobre predecibilidad, con el reparto de ingresos por canal de adquisición antes y después, y su velocity': 'FinFast slide on predictability, with revenue split by acquisition channel before and after, and velocity',
    'Slide de FinFast sobre eficiencia, con ingresos, costos y ratio de eficiencia por trimestre': 'FinFast slide on efficiency, with revenue, costs and efficiency ratio by quarter',
    'Slide de FinFast con la matriz RACI de responsabilidades por actividad': 'FinFast slide with the RACI responsibility matrix by activity',
    'Slide de FinFast con la segmentación de clientes por ciclo de vida, de registrado a fidelizado': 'FinFast slide with customer lifecycle segmentation, from registered to loyal',
    'Startups LATAM (oct 2022): Mecanu, entre las 5 startups que transforman la industria automotriz': 'Startups LATAM (Oct 2022): Mecanu, among the five startups transforming the automotive industry',
    'Artículo de Startups LATAM «Cinco startups que están transformando la industria automotriz», con Mecanu': 'Startups LATAM article “Five startups transforming the automotive industry”, featuring Mecanu',
    'Sobre mí': 'About me',
    'Ver más →': 'Show more →', 'Anterior': 'Previous', 'Siguiente': 'Next',
    'Ver más': 'Show more', 'Ver menos': 'Show less',
    'Radio': 'Radio', 'Evento': 'Event', 'Entrevista': 'Interview', 'También en Spotify →': 'Also on Spotify →',
    'Abr 2023': 'Apr 2023',
    'Ene 2024': 'Jan 2024', 'Dic 2025': 'Dec 2025', 'Ene 2023': 'Jan 2023',
    'Entrevistas, podcasts, prensa y televisión.': 'Interviews, podcasts, press and TV.',
    'Podcast': 'Podcast', 'Vídeo': 'Video', 'Prensa': 'Press', 'Televisión': 'TV',
    'Conversación sobre Mecanu con Carlos Ingham, de Linzor Capital Partners.': 'A conversation about Mecanu with Carlos Ingham of Linzor Capital Partners.',
    'Invitado por Mecanu, junto a Nicholas Parkes, de auto.cl.': 'Guest for Mecanu, alongside Nicholas Parkes of auto.cl.',
    'Mecanu, entre las cinco startups que transforman la industria automotriz en Latinoamérica.': 'Mecanu, among the five startups transforming the automotive industry in Latin America.',
    'Reportaje sobre Bamboo Foods, el emprendimiento de comida saludable que cofundó.': 'Feature on Bamboo Foods, the healthy-food startup he co-founded.',
    'Página de inicio de mecanu.com con un coche blanco visto desde arriba': 'mecanu.com home page with a white car seen from above',
    'Sección «Cómo funciona» de mecanu.com con los tres pasos de la entrega': '“How it works” section of mecanu.com with the three delivery steps',
    'Anterior': 'Previous', 'Siguiente': 'Next', 'Capturas de Mecanu': 'Mecanu screenshots', 'Material de Creditalo': 'Creditalo material',
    'Resultado y clientes en Xepelin': 'Result and customers at Xepelin', 'Escenarios y organizaciones donde presentamos Creditalo': 'Stages and organizations where we presented Creditalo', 'Corporativos chilenos con los que trabajé en Xepelin': 'Chilean corporates I worked with at Xepelin', 'Slides de FinFast': 'FinFast slides', 'Vídeo de Welpay': 'Welpay video',
    'Vídeo de lanzamiento de la tarjeta de beneficios para empleados de Factorial': 'Launch video of the benefits card for Factorial employees',
    'Etiquetas': 'Tags', 'Contacto': 'Contact', 'Principal': 'Main', 'Redes': 'Social links'
  };
  var ATTRS = ['alt', 'aria-label', 'title', 'data-caption'];
  var orig = new WeakMap();
  function put(el, key, val) { var o = orig.get(el) || {}; if (!(key in o)) o[key] = val; orig.set(el, o); }
  function run() {
    var en = window.Site && window.Site.lang === 'en';
    var all = document.body.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      ATTRS.forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var o = orig.get(el), cur = el.getAttribute(a), src = (o && ('a:' + a) in o) ? o['a:' + a] : cur;
        if (en && EN[src]) { put(el, 'a:' + a, src); el.setAttribute(a, EN[src]); }
        else if (!en && o && ('a:' + a) in o) { el.setAttribute(a, o['a:' + a]); }
      });
      if (el.children.length < 4 && el.tagName !== 'svg') {
        var o2 = orig.get(el), html = el.innerHTML.trim(), src2 = (o2 && 'html' in o2) ? o2.html : html;
        if (en && EN[src2]) { put(el, 'html', src2); el.innerHTML = EN[src2]; }
        else if (!en && o2 && 'html' in o2) { el.innerHTML = o2.html; }
      }
    }
    window.dispatchEvent(new Event('sitelang'));
  }
  if (window.Site) window.Site.onLang(run);
  run();
})();
