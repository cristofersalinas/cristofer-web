/*
  Entradas del blog. Para añadir una, copia un bloque y rellénalo.
  - category: "fintech" | "marketplace" | "citas"  (define en qué filtro aparece)
  - industry: etiqueta de industria
  - type: "Ensayo" | "Columna de opinión" | "Post corto" | "Carta al director" | "Reseña" | "Cita" | "Crónica"
  - image: opcional. Ruta de una imagen (por ejemplo "../img/mi-foto.jpg"). Si no hay, no se muestra.
  - url: opcional. Enlace a la entrada completa.
  - source: "x" | "linkedin"  (opcional, para posts importados), sourceUrl: enlace al post original, text: texto del post.
    Sin title, el texto se muestra como cuerpo principal (ideal para posts de X).
*/
window.POSTS = [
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
