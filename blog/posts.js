/*
  Entradas del blog. Para añadir una, copia un bloque y rellénalo.
  - category: "fintech" | "marketplace" | "citas"  (define en qué filtro aparece)
  - industry: etiqueta de industria
  - type: "Ensayo" | "Columna de opinión" | "Post corto" | "Carta al director" | "Reseña" | "Cita" | "Crónica"
  - imagePos: opcional, recorte de la miniatura (por ejemplo "center top").
  - image: opcional. Ruta de una imagen (por ejemplo "../img/mi-foto.jpg"). Si no hay, no se muestra.
  - url: opcional. Enlace a la entrada completa.
  - source: "x" | "linkedin"  (opcional, para posts importados), sourceUrl: enlace al post original, text: texto del post.
    Sin title, el texto se muestra como cuerpo principal (ideal para posts de X).
*/
window.POSTS = [
  {"text": "Algunos principios que intento aplicar:\n- Separar hechos y opiniones.\n- No generalizar.\n- Felicitar en público, corregir en privado.\n- La falta del más, no quita la del menos.\n- Saber, hacer, hacer bien y ser bueno en algo, son cosas distintas.\n- Lo que no suma, resta.", "date": "2023-01-22", "category": "citas", "industry": "General", "type": "Post corto", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/1617306052688547840"},
  {"text": "- Preguntar antes de opinar.\n- No generalizar.\n- Separar hechos de opiniones.\n- No suponer.\n- Pensar lo mejor.\n\nSon cosas que deberíamos considerar en nuestras relaciones sociales.", "date": "2023-03-20", "category": "citas", "industry": "General", "type": "Post corto", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/1637636089660751872"},
  {"text": "Cuando lancé el MVP público de Mecanu, renuncié a todo para dedicarme fulltime, a pulso, no podía llevar universidad, trabajo, startup y ser solofounder al mismo tiempo. Los cambios que hice me dieron 4 meses de oxígeno y en 3 meses tuvimos el primer growth.", "date": "2023-06-30", "category": "marketplace", "industry": "Startups", "type": "Post corto", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/1674652245864988673", "image": "../img/blog/x-mecanu-mvp.jpg", "imagePos": "center"},
  {"text": "No necesitas funding.\n\nPrimero necesitas:\n- Red de apoyo.\n- Red de difusión.\n- Mentores.\n- Pasión.\n- Mínima red de contactos\n- Personas que te despejen, escuchen, aterricen, lleven la contra, sean directas, te inspiren.", "date": "2023-07-19", "category": "otros", "industry": "Startups", "type": "Post corto", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/1681542436659535872"},
  {"text": "Me acabo de enterar del cierre de Favo. Qué valentía, respect!\n\nAhora, necesito entender qué le vieron Tiger y Monashees a marketplaces food delivery -de nicho- como Favo o Muni.\n\nB2C, alto OPEX, bajo ticket, bajo margen.\n\nAnicharse en comercio local es hacerlo 5x más complejo.", "date": "2024-02-24", "category": "marketplace", "industry": "Marketplace", "type": "Columna de opinión", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/1761487730490646592"},
  {"text": "Nunca he tomado una decisión difícil.\n\nCon riesgo, incertidumbre o costos, las que quieras.\n\nEso es fácil. Una decisión difícil se siente como un conflicto de valores más que como un problema lógico.\n\nNunca he tomado una. Aunque bueno, supongo que algunas están esperando.", "date": "2025-10-24", "category": "citas", "industry": "General", "type": "Cita", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/1981693544726397372"},
  {"text": "La convicción no se mide en frases duras o de autoconvencimiento.\n\nSino en cuánto pusiste de tu bolsillo, cuánto tiempo te mantuviste y qué oportunidades rechazaste.", "date": "2025-11-02", "category": "citas", "industry": "General", "type": "Cita", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/1985044400498430404"},
  {"text": "La documentación no técnica es el activo más subestimado de las empresas. Acelera el arranque en frío de nuevos empleados, lanzamientos y resolución de incidentes.\n\nTodos deberían tener acceso a GTM, A/B tests, post-mortem y presentaciones.\n\nEl contexto da velocidad.", "date": "2025-11-12", "category": "otros", "industry": "Producto", "type": "Post corto", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/1988408632107794521"},
  {"text": "Qué linda es la crónica empresarial del DF, el día anterior Vambe anunciaba su levantamiento de capital por USD$14M", "date": "2026-01-11", "category": "otros", "industry": "Startups", "type": "Post corto", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/2010344858167509006", "image": "../img/blog/x-vambe-df.jpg", "imagePos": "center 35%"},
  {"text": "Una solución para mercados fragmentados no es buena por defecto.\n\nEvalúa concentración, confianza, capacidades de los no-incumbentes y consistencia de experiencia del usuario.\n\nEso define si el mercado necesita un aggregator, capa de infraestructura , vertical u horizontal.", "date": "2026-03-17", "category": "marketplace", "industry": "Marketplace", "type": "Columna de opinión", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/2033971037667270841"},
  {"text": "Cómo el underwriting va a ser un commodity, si en un banco soy Gold (entry), en otro Signature (mid) y en otro Infinite (top).\n\nEl banco tiene la mejor concentración y poder de mercado para liderar ese avance. Y aún así, no hay un estándar.\n\nPara empresas es peor.", "date": "2026-03-17", "category": "fintech", "industry": "Fintech", "type": "Columna de opinión", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/2033975071560155633"},
  {"text": "Fui Product Manager (3 devs + 1 UX). Llevo 1 semana con Claude y Cursor, y el volumen es irreal:\n\n- En 4h y $0 reemplacé un proveedor que costó 5 semanas cotización/integración y $100/mes.\n\n- En 2 días diseñé lo que tomaba 3 meses.\n\n- En 5 días construí el roadmap de 6 meses.", "date": "2026-08-23", "category": "otros", "industry": "IA", "type": "Post corto", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/2091671787276755109"},
  {"text": "Bypass HR and get a job:\n1. Join Apollo.io\n2. Find CEO/CTO emails\n3. Send 20 cold emails:\n- I am + Highly successful hook.\n- I want.\n- My strengths.\n- CTA: If you’re interested, send me your availability to schedule a call.\n4. Attach CV\n5. Follow-up until a \"no\"", "date": "2026-09-01", "category": "otros", "industry": "Empleo", "type": "Post corto", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/2094870540502577656"},
  {"text": "Designed in LatAm, Made in USA.\n\n¿Qué hace que Miami, California y Nueva York sean el denominador común para las figuras latinoamericanas más exitosas?\n\nDesde artistas como J-Lo, hasta atletas y emprendedores.\n\n¿Mentalidad, privilegios, exposición? ¿Por qué no pasa con Europa?", "date": "2026-09-21", "category": "otros", "industry": "Startups", "type": "Columna de opinión", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/2102109960410693913"},
  {"text": "Me da lo mismo tu edad.\n\nEn 2025 me preguntaron +40 veces esto.\n\nSiempre me ha parecido una mala pregunta para socializar.\n\nNo me dice nada sobre tu:\n– actitud\n- plasticidad\n– inventiva\n– criterio\n\nLo único que debería importar en el mercado es lo que has hecho.", "date": "2026-09-22", "category": "otros", "industry": "General", "type": "Columna de opinión", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/2102296332757062018"},
  {"text": "Joyas que abundan en pymes:\n\n• 4x operadores donde bastan 3x\n• Poca negociación y crédito con proveedores\n• Software heredado\n• Góndolas, catálogo y pricing estático\n• Sin plan para rotar stock\n• Sin licitar a Mercado Público\n\nLas compraría todas, priorizando volumen.", "date": "2026-10-03", "category": "otros", "industry": "Pymes", "type": "Post corto", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/2106387992084406722"},
  {"text": "La \"suerte de principiante\" es real.\n\nPodrías ganarle a Cristiano Ronaldo a \"achuntarle al palo\", pero difícilmente en una final de Champions.\n\nLa experiencia no evita que pierdas en cosas triviales, solo eleva tu probabilidad de éxito cuando de verdad importa.", "date": "2026-10-04", "category": "citas", "industry": "General", "type": "Cita", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/2106834567671767481"},
  {"text": "Por lo general, uno debería tropezarse con las excepciones, no buscarlas.", "date": "2026-10-10", "category": "citas", "industry": "General", "type": "Cita", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/2109038016966869492"},
  {"text": "Vendan a Mercado Público! 🗣️🗣️\n\n1. Registro como proveedor del estado\n2. AI para licitaciones\n3. Presupuestar: costo + % margen + (días * 0.064%)\n4. Póliza de garantía\n5. Factorizar\n6. Despachar\n7. Relacionarse con encargados de compra\n\nOportunidades de US$3-80k, automatizadas.", "date": "2026-10-16", "category": "fintech", "industry": "Fintech", "type": "Post corto", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/2111229215186272466"},
  {"text": "Hace 17 años atrás, para intentar hacer logos 3D en Paint, pintaba píxel por píxel, uno a uno.\n\nSe sentía una etapa muy original, no tenia referencias.\n\nHoy estoy lleno de referencias, y es como estar copiando todo el tiempo.", "date": "2026-10-28", "category": "otros", "industry": "General", "type": "Post corto", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/2115545742366621936"},
  {"text": "Últimamente pienso mucho en hacer trámites.\n\nEs aburrido, parecen pérdida de tiempo.\n\nPero a veces un email, un reclamo o una beca, buscar oportunidades y tocar puertas en general, son las cosas que realmente mueven la aguja.\n\nY aquí es donde los agentes de AI son muy buenos.", "date": "2026-11-09", "category": "otros", "industry": "IA", "type": "Post corto", "source": "x", "sourceUrl": "https://x.com/crissttofers/status/2119897461242417317"},
  {
    title: "Vender a empresas y no analizar pago a 30 días es como ser retail y no aceptar tarjeta",
    subtitle: "En 2023 salí a negociar con proveedores líneas de pago a crédito para el flujo de caja de mi empresa. Seis proveedores, seis barreras distintas: de cinco días de onboarding a un «no damos crédito».",
    date: "2024-08-21",
    category: "fintech",
    industry: "Fintech",
    type: "Ensayo",
    source: "linkedin",
    sourceUrl: "https://www.linkedin.com/posts/cristofersalinas_tecnologaeda-share-7231853175287222274-Xkqv",
    image: "../img/blog/credito-b2b-30-dias.jpg"
  },
  {
    title: "Me declaro fan de Uber y DoorDash",
    subtitle: "Son marketplaces con alto capex, alto opex y bajos márgenes, sustentados en la hiperfrecuencia. Ni fáciles de empezar ni de mantener, pero cuando funcionan mueven la industria entera. Por eso decidí emprender en marketplace.",
    date: "2023-12-12",
    category: "marketplace",
    industry: "Marketplace",
    type: "Columna de opinión",
    source: "linkedin",
    sourceUrl: "https://www.linkedin.com/posts/cristofersalinas_me-declaro-fan-de-uber-y-doordash-son-marketplaces-share-7140175231897235458-RTRR"
  },
  {
    title: "Extracto de AMDD Magazine: la última milla y la propuesta de valor",
    subtitle: "Me invitaron a la sección «Visiones» de la revista de la Asociación de Marketing Directo y Digital de Chile. Respondí dos preguntas: la importancia de la última milla en un e-commerce y su relación con la estrategia de marketing.",
    date: "2022-04-04",
    category: "marketplace",
    industry: "Logística",
    type: "Columna de opinión",
    source: "linkedin",
    sourceUrl: "https://www.linkedin.com/posts/cristofersalinas_extracto-amdd-magazine-activity-6916861647361888256-1TE3",
    image: "../img/blog/amdd-portada.jpg"
  },
  {
    title: "Me vieron la cara, ¡y no tengo nada de gringo!",
    subtitle: "Fui a Av. Brasil, en Santiago, a buscar los mejores precios de repuestos para nuestros clientes en Mecanu. Encontré el mismo aceite que habíamos comprado a 42 mil pesos por 29 mil: le ahorramos el 40% al cliente.",
    date: "2021-12-28",
    category: "marketplace",
    industry: "Automotriz",
    type: "Crónica",
    source: "linkedin",
    sourceUrl: "https://www.linkedin.com/posts/cristofersalinas_me-vieron-la-cara-y-no-tengo-nada-de-gringo-share-6881401142681600000-qohq",
    image: "../img/blog/repuestos-av-brasil.jpg"
  }
];
