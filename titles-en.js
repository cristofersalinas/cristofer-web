/* Títulos de tarjetas (blog y prensa) en inglés cuando el idioma del sitio es EN.
   Clave = título en español tal como se muestra. Para una entrada nueva, añade su par aquí. */
(function () {
  var T = {
    'Últimamente pienso mucho en hacer trámites.': 'Lately I think a lot about doing paperwork.',
    'Hace 17 años atrás, para intentar hacer logos 3D en Paint, pintaba píxel por píxel, uno a uno.': '17 years ago, to try to make 3D logos in Paint, I painted pixel by pixel, one by one.',
    'Vendan a Mercado Público! 🗣️🗣️': 'Sell to Mercado Público (Chile’s public market)! 🗣️🗣️',
    'Por lo general, uno debería tropezarse con las excepciones, no buscarlas.': 'Generally, you should stumble upon the exceptions, not go looking for them.',
    'La "suerte de principiante" es real.': '“Beginner’s luck” is real.',
    'Joyas que abundan en pymes:': 'Gems that abound in SMEs:',
    'Me da lo mismo tu edad.': 'I don’t care how old you are.',
    'Fui Product Manager (3 devs + 1 UX). Llevo 1 semana con Claude y Cursor, y el volumen es irreal:': 'I was a Product Manager (3 devs + 1 UX). One week in with Claude and Cursor, and the volume is unreal:',
    'Cómo el underwriting va a ser un commodity, si en un banco soy Gold (entry), en otro Signature (mid) y en otro Infinite (top).': 'How underwriting will become a commodity, if at one bank I’m Gold (entry), at another Signature (mid) and at another Infinite (top).',
    'Una solución para mercados fragmentados no es buena por defecto.': 'A solution for fragmented markets isn’t good by default.',
    'Qué linda es la crónica empresarial del DF, el día anterior Vambe anunciaba su levantamiento de capital por USD$14M': 'How great the business chronicle of DF is: the day before, Vambe announced its US$14M capital raise',
    'La documentación no técnica es el activo más subestimado de las empresas.': 'Non-technical documentation is the most underrated asset of companies.',
    'La convicción no se mide en frases duras o de autoconvencimiento.': 'Conviction isn’t measured in tough phrases or self-persuasion.',
    'Nunca he tomado una decisión difícil.': 'I’ve never made a hard decision.',
    'Vender a empresas y no analizar pago a 30 días es como ser retail y no aceptar tarjeta': 'Selling to companies without analyzing 30-day payment terms is like being a retailer and not accepting cards',
    'Me acabo de enterar del cierre de Favo. Qué valentía, respect!': 'I just heard about Favo’s shutdown. What courage, respect!',
    'Me declaro fan de Uber y DoorDash': 'I declare myself a fan of Uber and DoorDash',
    'No necesitas funding.': 'You don’t need funding.',
    'Cuando lancé el MVP público de Mecanu, renuncié a todo para dedicarme fulltime, a pulso, no podía llevar universidad, trabajo, startup y ser solofounder al mismo tiempo.': 'When I launched Mecanu’s public MVP, I quit everything to go full-time, on sheer grit; I couldn’t juggle university, a job, a startup and being a solo founder at the same time.',
    'Preguntar antes de opinar.': 'Ask before you opine.',
    'Algunos principios que intento aplicar:': 'Some principles I try to apply:',
    'La última milla y la propuesta de valor': 'The last mile and the value proposition',
    'Me vieron la cara, ¡y no tengo nada de gringo!': 'They took me for a fool, and I’m not a gringo at all!',
    /* Prensa */
    'Cinco startups que están transformando la industria automotriz y que tienes que conocer': 'Five startups transforming the automotive industry that you need to know',
    'Aquí Vamos: De hacer un cambio en su alimentación a lanzar un emprendimiento': 'Aquí Vamos: From changing their eating habits to launching a business',
    'Las otras historias del MAS Pitch 2025: Cristofer Salinas, de Creditalo, entre los emprendedores asistentes': 'The other stories of MAS Pitch 2025: Cristofer Salinas, of Creditalo, among the attending entrepreneurs',
    'EtMtalks, capítulo 32: Carlos Ingham, fundador de Red de Alimentos, y Cristofer Salinas, CEO de Mecanu': 'EtMtalks, chapter 32: Carlos Ingham, founder of Red de Alimentos, and Cristofer Salinas, CEO of Mecanu',
    'Carbono Neutralidad de la Bolsa de Santiago, y Auto.cl y Mecanu.com: entrevista a Nicholas Parkes y Cristofer Salinas': 'Carbon neutrality at the Santiago Stock Exchange, and Auto.cl and Mecanu.com: interview with Nicholas Parkes and Cristofer Salinas',
    'Nicole Forttes, de Mujeres Empresarias, y Cristofer Salinas, fundador de Mecanu: conexión entre pares improbables': 'Nicole Forttes, of Mujeres Empresarias, and Cristofer Salinas, founder of Mecanu: a connection between unlikely peers',
    'Bloque EtM: Linzor Capital Partners y Mecanu.com, y campaña «Agrandemos la Mesa» con Red de Alimentos': 'EtM segment: Linzor Capital Partners and Mecanu.com, and the “Agrandemos la Mesa” (Let’s Make the Table Bigger) campaign with Red de Alimentos',
    'EP 1: Cristopher Salinas, CEO en Mecanu: revolucionar una industria con tecnología': 'EP 1: Cristopher Salinas, CEO at Mecanu: revolutionizing an industry with technology',
    '#CaféVirtual Nº64: servicio al cliente en el mercado automotriz': '#CaféVirtual No. 64: customer service in the automotive market',
    'La última milla y la propuesta de valor: columna en «Visiones», la sección de expertos de la revista': 'The last mile and the value proposition: column in “Visiones”, the magazine’s experts section'
  };
  var SEL = '.rel-title,.post-title,.press-title', busy = false;
  function leaf(el) { while (el.children.length === 1 && !el.firstChild.nodeValue) el = el.firstElementChild; return el; }
  function run() {
    busy = true;
    var en = window.Site && window.Site.lang === 'en';
    var nodes = document.querySelectorAll(SEL);
    for (var i = 0; i < nodes.length; i++) {
      var el = leaf(nodes[i]), es = el.getAttribute('data-es'), cur = el.textContent.trim();
      if (en) {
        var src = es || cur;
        if (T[src] && el.textContent !== T[src]) { if (!es) el.setAttribute('data-es', src); el.textContent = T[src]; }
      } else if (es && el.textContent !== es) { el.textContent = es; el.removeAttribute('data-es'); }
    }
    busy = false;
  }
  var pend = 0;
  function soon() { if (pend) return; pend = requestAnimationFrame(function () { pend = 0; run(); }); }
  function init() {
    run();
    if (window.Site && window.Site.onLang) window.Site.onLang(soon);
    window.addEventListener('sitelang', soon);
    new MutationObserver(function () { if (!busy) soon(); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
