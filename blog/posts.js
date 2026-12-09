/*
  Entradas del blog. Para añadir una, copia un bloque y rellénalo.
  - category: "fintech" | "marketplace" | "citas"  (define en qué filtro aparece)
  - industry: etiqueta de industria
  - type: "Ensayo" | "Columna de opinión" | "Post corto" | "Carta al director" | "Reseña" | "Cita"
  - image: opcional. Ruta de una imagen (por ejemplo "../img/mi-foto.jpg"). Si no hay, no se muestra.
  - url: opcional. Enlace a la entrada completa.
  - source: "x" | "linkedin"  (opcional, para posts importados), sourceUrl: enlace al post original, text: texto del post.
    Sin title, el texto se muestra como cuerpo principal (ideal para posts de X).
  - example: true en las entradas de muestra; bórralo cuando pongas las tuyas.
*/
window.POSTS = [
  {
    title: "El factoring digital cambió el capital de trabajo de las pymes",
    subtitle: "Cobrar una factura en horas en lugar de en 60 días no es un detalle: cambia qué empresas sobreviven.",
    date: "2026-11-18",
    category: "fintech",
    industry: "Fintech",
    type: "Ensayo",
    example: true
  },
  {
    title: "El take rate es el número que decide si tu marketplace sobrevive",
    subtitle: "Subirlo un 12% sin perder oferta fue lo más difícil que probé en Mecanu.",
    date: "2026-10-30",
    category: "marketplace",
    industry: "Marketplace",
    type: "Columna de opinión",
    example: true
  },
  {
    title: "Sesenta llamadas en frío al día enseñan más que un máster",
    subtitle: "Tres cosas que aprendí del outbound en una fintech de 180 ejecutivos.",
    date: "2026-10-12",
    category: "fintech",
    industry: "Fintech",
    type: "Post corto",
    example: true
  },
  {
    title: "«Lo que no se mide, no se mejora; lo que se mide mal, empeora.»",
    subtitle: "Una cita que repito cada vez que alguien me pide un dashboard.",
    date: "2026-09-25",
    category: "citas",
    industry: "General",
    type: "Cita",
    example: true
  },
  {
    title: "Sobre la regulación del factoring en Chile",
    subtitle: "Una carta al director tras los últimos casos que golpearon al sector.",
    date: "2026-08-14",
    category: "fintech",
    industry: "Fintech",
    type: "Carta al director",
    example: true
  },
  {
    title: "Reseña: «Platform Revolution»",
    subtitle: "Un libro para entender por qué las plataformas ganan y cuándo dejan de hacerlo.",
    date: "2026-07-03",
    category: "marketplace",
    industry: "Marketplace",
    type: "Reseña",
    example: true
  }
];
