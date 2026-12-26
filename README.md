# cristofer-web

Web personal de Cristofer Salinas. Sitio estático (HTML, CSS y JS) sin dependencias.

## Ver en local

    python3 -m http.server 4180   # y abrir http://localhost:4180

## Blog

- Las entradas viven en `blog/posts.js`.
- Cada entrada tiene su propia página en `blog/<slug>/index.html`. **Se generan** con:

      node scripts/build-posts.js

  Ejecútalo cada vez que cambies `blog/posts.js` y sube también las páginas generadas.
- Imágenes con pie dentro del texto: usa `body` en la entrada (ver los comentarios de `blog/posts.js`).

## Portafolio (home)

Cada proyecto es un `<article class="entry">` en `index.html`, con una sola visual:

- **Galería (carrusel):** FinFast, Creditalo y Mecanu. Cada `.g-slide` lleva `data-caption` (pie de foto) y su imagen en `img/<proyecto>/`. Se navega con flechas o teclado (`script.js`).
- **Vídeo en bucle:** Welpay (`img/welpay/benefits-launch.mp4`, 2560×1440, H.264, sin audio, 10 s, con póster). Solo se carga y reproduce mientras está en pantalla (`script.js`). Es el tramo de renders del vídeo de lanzamiento de Benefits (tarjetas, teléfono y compra).
- **Bloque de cifra (`.cover`):** Xepelin.
- Un proyecto = una visual. No mezclar bloque de cifra, vídeo y galería.

### Color de las visuales

Todos los proyectos comparten el mismo fondo (durazno `#fde6c8`, y `#2d2720` en modo oscuro). Se define una sola vez en `:root` de `styles.css` (`--c-light`, `--c-dark`). No se pone color por proyecto en el HTML; para cambiarlo, edita esas dos variables.

### Imágenes

- Slides de FinFast: PNG 1920×1080 exportados del SVG de Figma (vectorial, nítido).
- Slides de Creditalo: JPG 1920×1080 desde los PDF del deck (Stanford y MAD).
- Mecanu: capturas JPG de 800 px.

### Despliegue

Hacer push a `main` despliega la web (https://www.southamericanrocker.com). Tarda menos de un minuto; comprueba las imágenes y el HTML en el dominio tras subir.

### Pendientes

- `cv.pdf` aún devuelve 404.
- Confirmar que no hay acuerdo de confidencialidad que afecte a las slides de FinFast ni al material de Factorial/Welpay.

## Rutas (URLs)

- `/` portafolio · `/blog/` listado · `/blog/<slug>/` cada entrada · cualquier otra ruta muestra `404.html`.
- `vercel.json` con `trailingSlash: true`: `/blog` redirige a `/blog/`. Es necesario porque las páginas usan rutas relativas (`blog.css`, `lib.js`); sin la barra final se rompían los estilos.
- Páginas nuevas: crea la carpeta `nombre/index.html` y se sirve en `/nombre/`. Usa rutas absolutas (`/styles.css`) en las páginas nuevas.

### URLs cortas

Las redirecciones viven en `vercel.json` y **se generan** con:

    node scripts/build-routes.js

- **Categorías del blog:** `/fintech`, `/marketplace` (también `/marketplaces`), `/citas` → pestaña del blog.
- **Industrias:** `/startups`, `/ia`, `/empleo`, `/pymes`, `/logistica`, `/automotriz`, `/producto`, `/general` → filtro por industria.
- **Tipos de texto:** `/tipo/columna-de-opinion`, `/tipo/ensayo`, `/tipo/post-corto`, etc.
- **Secciones del portafolio:** `/welpay`, `/creditalo`, `/finfast`, `/xepelin`, `/mecanu`, `/trabajos` (también `/proyectos`, `/portafolio`) y `/contacto`. Cada proyecto tiene `id` en su `<article>`.
- Ejecuta el script cuando cambien las categorías o industrias de `blog/posts.js`, o los proyectos de `index.html`, y sube `vercel.json`.

## Idioma y modo oscuro

- `site.js` (se carga en el `<head>` de todas las páginas) gestiona **tema** (claro/oscuro) e **idioma** (es/en).
- Dos interruptores minimalistas (EN/ES y sol/luna) en la barra superior del blog y de cada entrada. La elección se guarda en `localStorage` (`theme`, `lang`) y el tema también se respeta en el portafolio.
- Sin elección guardada: el tema sigue al sistema y el idioma al del navegador (español si empieza por `es`, si no inglés).
- Los textos de la interfaz en inglés están en el diccionario `DICT` de `site.js`; los valores de tipo e industria (p. ej. «Columna de opinión» → «Opinion column») en `VALUES`. El valor original sigue siendo la clave de los filtros y de las URLs cortas.
- En HTML: `data-i18n="clave"` (texto), `data-i18n-attr="atributo:clave"` (atributos), `data-tr` (valores de tipo/industria) y `<time data-fmt="long|short">` (fechas).
- **El contenido de las entradas no se traduce**: cada texto queda en el idioma en que se escribió.
- Tras cambiar plantillas o textos, ejecuta `node scripts/build-posts.js` y sube las páginas generadas.
- El CSS del modo oscuro tiene dos variantes: automática (`@media prefers-color-scheme`, salvo que `data-theme="light"`) y manual (`:root[data-theme="dark"]`).

## Compartir, boletín y métricas

**Compartir** (`blog/engage.js`, en cada entrada): botón nativo del móvil, X, LinkedIn, WhatsApp, copiar enlace, *Imagen para X* (1600×900) e *Historia de Instagram* (1080×1920). Las imágenes se dibujan en el navegador. En móvil se abren con el menú de compartir; en escritorio se descargan. Instagram **no permite** que una historia creada desde una web lleve un enlace automático: la imagen dice dónde leerlo y el enlace se añade con el sticker «Enlace» de la app. Los enlaces compartidos llevan `utm_source` para ver de dónde llega la gente.

**Vista previa al pegar el enlace** (X, LinkedIn, WhatsApp, iMessage): cada entrada tiene `og:image` propia en `og/<slug>.png` (1200×630), generada con `node scripts/build-posts.js` (requiere `brew install librsvg`). También `/og/home.png` y `/og/blog.png`.

**SEO y suscripción por RSS:** `blog/feed.xml`, `sitemap.xml` y `robots.txt` se generan con el mismo script.

**Boletín:** el formulario llama a `api/subscribe.js` (función de Vercel) y guarda el correo en una audiencia de **Resend**. Configuración (una sola vez):
1. Crear cuenta en resend.com y verificar el dominio `southamericanrocker.com` (registros DNS en Namecheap).
2. Crear una API key (permiso completo).
3. En Vercel → Settings → Environment Variables: `RESEND_API_KEY` (obligatoria). Opcional: `RESEND_SEGMENT_ID` para añadir los suscriptores a un segmento concreto. Redesplegar.
4. Enviar una entrada: `RESEND_API_KEY=… RESEND_SEGMENT_ID=… NEWSLETTER_FROM="Cristofer <c@southamericanrocker.com>" node scripts/send-newsletter.js <slug>` crea el borrador; con `--send` lo envía. Incluye enlace de baja.
Sin esas variables el formulario muestra «La suscripción estará disponible muy pronto».

**Métricas** (sin cookies, no requieren aviso de cookies): `site.js` carga Vercel Web Analytics y Speed Insights (activar ambos en Vercel → proyecto → Analytics / Speed Insights) y, opcionalmente, GoatCounter (poner su código en `ANALYTICS.goatcounter` de `site.js`). Eventos propios: `share_x`, `share_linkedin`, `share_whatsapp`, `share_copy`, `share_native`, `share_story`, `share_image_x` y `newsletter_subscribe` (los eventos personalizados de Vercel requieren plan Pro; GoatCounter los cuenta gratis). Recomendado además: dar de alta el sitio en Google Search Console y enviar `sitemap.xml`.

## Tema Factorial (solo blog)

`factorial.css` aplica al blog (listado y entradas) la tipografía, escala, proporciones y UI del sistema de diseño de Factorial, en blanco y negro: DM Sans (300/400/500, tracking -3%), esquinas de 12 px en imágenes y cajas y de 6 px en etiquetas, botones y campos, sin sombras decorativas, hover oscureciendo y foco con anillo de 3 px. Incluye modo claro y oscuro (negro/blanco puros con grises neutros).
- Se carga después de `blog.css` en `blog/index.html` y de `article.css` en la plantilla de `scripts/build-posts.js`. El portafolio **no** lo usa.
- Para quitarlo: borrar esos dos `<link>` (y regenerar con `node scripts/build-posts.js`).
- Para llevarlo al portafolio: añadir el mismo `<link>` en `index.html` tras `styles.css`.

## Categorías y tipos del blog

- **Pestañas (categorías):** Todo · Fintech · Marketplace · Notas (antes «Citas»/«Pensamientos»: frases y reflexiones propias). `/notas` abre esa pestaña; `/pensamientos`, `/citas` y `/cita` siguen funcionando como alias.
- **Tipos de texto:** Post (incluye posts cortos, crónicas y reflexiones breves), Columna de opinión, Artículo y Ensayo. Se define en `type` de cada entrada de `blog/posts.js`; si no hay `type` pero la entrada viene de X o LinkedIn, es «Post».

## Tema Factorial en todo el sitio

`factorial.css` se carga ahora también en el portafolio (`index.html`) y en la página 404, además del blog. Las imágenes de vista previa para compartir (`og/`) y la imagen para X/Instagram también son blanco y negro con DM Sans. Para quitar el tema de todo el sitio, borra los `<link rel="stylesheet" href="…factorial.css">` de `index.html`, `404.html`, `blog/index.html` y de la plantilla de `scripts/build-posts.js`.

## CV

- `cv.pdf` es el PDF para descargar. `/cv/` (`cv/index.html`) es el visor: muestra las páginas como imágenes (`img/cv/cv-1.jpg`, `cv-2.jpg`) con botones para descargar o abrir el PDF. El enlace «CV» del portafolio lleva al visor.
- Para actualizarlo: sustituir `cv.pdf` y regenerar las imágenes de las páginas (se dibujan a 1700 px de ancho desde el PDF) en `img/cv/`. Si cambia el número de páginas, editar `cv/index.html`.

## Search Console y analíticas

- **Search Console:** propiedad de tipo *Dominio* `southamericanrocker.com`, verificada por DNS (registro TXT `google-site-verification=…` en la raíz, en Namecheap; **no borrarlo**). Cuenta: cristofer.salar@gmail.com. Sitemap enviado: `https://www.southamericanrocker.com/sitemap.xml` (se regenera con `node scripts/build-posts.js`).
- **Vercel Web Analytics y Speed Insights:** activados en el plan Hobby (gratis). Los carga `site.js`; no usan cookies.

**GoatCounter (eventos):** cuenta `cristofersalinas` → https://cristofersalinas.goatcounter.com. El código está en `ANALYTICS.goatcounter` de `site.js`. Registra visitas y los eventos `share_*` y `newsletter_subscribe` (aparecen en el panel como rutas `evento/<nombre>`). Gratis para uso personal; sin cookies.

## Visuales del portafolio (misma caja para todos)

Todas las visuales de los proyectos (carrusel, vídeo y cifra) usan el mismo componente `.gallery`: caja de proporción 5:3 (máximo 480 px de alto; 5:4 en móvil) con fotogramas 16:9 centrados. Así el encuadre no cambia de un proyecto a otro; solo cambia en móvil. Efectos (inspirados en la galería de renemorales.com): la diapositiva activa va a color y a escala completa, las demás en gris, atenuadas y con velo suave; degradados en los bordes que se apagan al llegar al extremo; el pie de foto entra deslizándose; las flechas y el teclado navegan. Si hay una sola diapositiva (vídeo de Welpay, cifra de Xepelin) se ocultan las flechas.

Pie de página: arriba van «Email», «CV» y «Blog»; LinkedIn, X, GitHub y Goodreads están abajo, como iconos.

## Iconos de marca y compartir

- **Logos oficiales** (X, LinkedIn, GitHub, WhatsApp, Instagram, Goodreads) de [Simple Icons](https://simpleicons.org) (licencia CC0). Los SVG originales están en `img/icons/`; en el HTML van en línea (`<svg class="brand">`) para tomar el color del texto. Los iconos de marca son de sus respectivos titulares; solo se usan para enlazar a esos servicios.
- **Compartir:** un botón con el icono de compartir. En móvil (iPhone, iPad, Android) abre el menú nativo del sistema; en escritorio abre una ventana con X, LinkedIn, WhatsApp, Instagram (imagen de historia), imagen para X, «Más opciones…» (si el navegador lo soporta) y copiar enlace. Lógica en `blog/engage.js`; el botón lo genera `scripts/build-posts.js`.

## Barra superior

La barra (marca a la izquierda; Portafolio · Blog; idioma; tema) es la misma en el portafolio, el blog, las entradas y el CV, y se queda **fija** al bajar (`.topbar` en `styles.css`, `position:sticky`). Tiene exactamente el mismo ancho y posición en todas las páginas (así no «salta» al cambiar de una a otra). En el portafolio (`<body class="home">`) no se muestra el cambio de idioma, porque ese contenido solo está en español (`data-lang="es"` en `<html>` fuerza el español). Arriba, bajo el saludo, solo quedan Email y CV. La columna lateral del blog queda pegada justo debajo de la barra.

## Cambio de página sin parpadeo

- **Transición entre páginas** (`@view-transition` en `styles.css`): el navegador mantiene la página anterior hasta que la nueva está lista, y la barra superior no se mueve (`view-transition-name:topbar`). Funciona en Chrome/Edge y Safari recientes; en otros navegadores, la navegación normal.
- **La barra se monta antes del primer pintado:** `<script>…Site.bar()…</script>` justo después de `</header>` crea los botones de idioma y tema y traduce la barra, para que no aparezcan ni cambien de tamaño un instante después.
- **Blog:** los scripts del listado llevan `blocking="render"`, así no se pinta la página vacía antes de que aparezcan las entradas.
- **Tipografía:** DM Sans con `font-display:block` (y precarga), para que no se vea un instante la fuente de reserva.
- Medido en local: 0 desplazamientos de diseño al cargar el portafolio y el blog.

## Portafolio en inglés

El portafolio también cambia de idioma (botón ES/EN de la barra). El HTML está en español y `home-i18n.js` guarda las traducciones al inglés por clave (el texto español exacto): contenido, pies de foto, textos alternativos, etiquetas de accesibilidad y fechas. Para cambiar un texto del portafolio hay que editar a la vez el HTML y su clave en `home-i18n.js`, o la traducción dejará de aplicarse. Los vídeos e imágenes de las slides no se traducen (el vídeo de Welpay y las slides de Creditalo y FinFast siguen en su idioma original). El idioma elegido se guarda y es el mismo para el blog y el portafolio.

## Blog: buscador y barra lateral

Hay dos buscadores sincronizados: uno en la cabecera de la lista (a la derecha del título «Blog») y otro en la barra lateral, justo encima del archivo. En móvil solo se muestra el primero. El formulario de suscripción de la barra lateral es una tarjeta; el enlace «Ver mi portafolio» se quitó porque Portafolio ya está en la barra superior.

## Xepelin: diapositiva de corporativos

La segunda diapositiva de Xepelin muestra, en un carrusel que se desplaza solo hacia la izquierda, los logos de IANSA, CCU, Derco, Autoplanet, Colbún y Wildfoods. Las tarjetas del centro recuperan el color original y las de los lados se atenúan según se alejan (lógica en `script.js`, estilos al final de `styles.css`). Solo se anima mientras la diapositiva está activa y visible; con «reducir movimiento» queda estática.

Archivos en `img/xepelin/`, de las webs oficiales de cada empresa salvo CCU (Wikimedia Commons): IANSA (SVG, azul y dorado), CCU (SVG, 2018), Derco (SVG; el texto, que en la web va en gris claro para fondos oscuros, se oscureció para el fondo claro), Autoplanet (JPG de 277 px: es el único tamaño público), Colbún (PNG de 1500 px, recortado sin el lema) y Wildfoods (PNG negro). Las marcas son de sus titulares y se muestran solo como referencia de trabajo.

## Creditalo: diapositiva de escenarios

La primera diapositiva de Creditalo usa el mismo carrusel de logos que Xepelin, con los escenarios donde se presentó el proyecto: Abastible, UC Berkeley, Stanford, Plug and Play y South Summit. Archivos `img/creditalo/org-*`: Abastible (SVG de Wikimedia Commons, dominio público), UC Berkeley (SVG oficial de berkeley.edu), Stanford (composición con el Block S y el logotipo «Stanford» en vectores de Wikimedia Commons y «University» del logotipo de Stanford), Plug and Play (SVG oficial de su web) y South Summit (PNG de 4000×1500 de Wikimedia Commons, reducido a 1600 px). Las marcas son de sus titulares y se muestran solo para indicar dónde se presentó el proyecto.

## Blog: índices y etiquetas simplificados

- **Industrias agrupadas:** «General», las entradas sin industria y las industrias con una sola entrada se muestran juntas como **Otros** (`Lib.assignIndustries` en `blog/lib.js`; se calcula solo, no hay que tocar nada). Las entradas sobre experiencia personal en startups van como **Startups** (campo `industry` de cada entrada en `blog/posts.js`). Los **tipos** no se agrupan: Artículo y Ensayo se quedan aunque tengan una sola entrada.
- **Archivo:** solo por años (ya no por meses).
- **Etiquetas de cada entrada:** industria (no se muestra «Otros»), tipo, respaldo de un medio si lo hay, y el **tiempo de lectura** con un icono de reloj («3 min de lectura»). Ya no se muestra la red social de origen (LinkedIn, X).
- **Vistas previas sin autor:** sin foto ni nombre en el listado; la autoría vive en la barra lateral y al final de cada entrada.
- **Buscador principal:** alineado a la izquierda, bajo el título.
- Rutas cortas: `/otros` y `/startups` abren esos filtros; `/general`, `/empleo`, `/pymes`, `/producto`, `/logistica` y `/automotriz` redirigen a `/otros`.

## Aviso de nuevos suscriptores

Cada suscripción nueva envía un correo a `c@southamericanrocker.com` (variable opcional `NOTIFY_TO`; remitente `blog@southamericanrocker.com`, o `NOTIFY_FROM`) con: correo, fecha y hora de Madrid, lugar (país, región y ciudad, que entrega Vercel por cabeceras), zona horaria, idioma de la web y del navegador, página desde la que se suscribió, dispositivo, y un resumen de la lista (activos, nuevos en 7 y 30 días, bajas y los últimos cinco). Si el suscriptor ya estaba, no se envía aviso. El aviso nunca impide la suscripción (`api/subscribe.js`).

## Blog móvil, portada y vista previa del blog
- **Perfil**: el bloque «Hola, soy Cristofer 👋» + bio larga (claves `hi` y `bio.long` en `site.js`) se usa igual en web (formato original: foto, título, texto gris) y móvil (foto y título en fila, texto debajo, arriba del todo).
- **Archivo móvil**: pestaña extra «Archivo» (solo ≤900px) que muestra el índice año → mes (`buildArchive()` en `blog/blog.js`, también usado por la barra lateral web). En móvil se ocultan Archivo/Tipo/Industria inferiores.
- **Portada**: redes sociales junto a Email y CV; sección «Del blog» con las 3 últimas entradas (inyectadas por `scripts/build-posts.js` entre `<!-- blog-preview:start/end -->`), enlace «Visitar el blog» y formulario de suscripción (`blog/engage.js`).
- Goodreads: glifo reducido a 15px en el pie para alinearlo con las demás redes.

## Aviso flotante de suscripción
`nl-popup.js` (cargado desde `site.js` en todas las páginas) muestra abajo una tarjeta «We are Southamerican Rockers 🤘 · Únete a este path. Un correo al mes.» con campo de correo. Web: abajo, centrado; móvil: ancho completo abajo. Aparece a los 9 s o tras hacer scroll ~60 %. La X (o Esc) lo oculta 1 hora; al suscribirse no vuelve (`localStorage` clave `nlp`). Textos en `site.js` (`nlp.*`), envía a `/api/subscribe/` con `source` terminado en `#popup`. No aparece en el portafolio (home `/`); sí en el blog, los artículos y el CV.

## Galerías: señales de que hay más slides
- **Puntos de paginación** bajo el pie de cada galería (`.g-dots`, generados en `script.js`): uno por slide, tocables; el activo se alarga.
- **Slide vecina más visible**: tarjeta central al 80 % del ancho (76 % en móvil), vecinas al 50 % de opacidad y degradado lateral más corto.
- **Pista de movimiento**: si una galería lleva 3,5 s a la vista (≥60 %) sin interacción y sigue en la primera slide, se desplaza unos píxeles y vuelve, una sola vez. No se ejecuta con `prefers-reduced-motion`.
- Flechas solo en web (≤640 px se ocultan).

- **Deslizar en toda la galería**: `.g-stage` ocupa toda la caja (el área de la slide se mantiene con `padding-block`), y pie/puntos no capturan toques, así que se desliza desde cualquier punto del recuadro. Con ratón se arrastra también (máx. una slide por gesto).

- **Aviso vs. formulario en página**: si algún `form[data-nl]` (p. ej. el de la portada o el de la barra del blog) está en pantalla, el aviso flotante se oculta (clase `.off`) para no repetirse; reaparece cuando el formulario sale de la vista, salvo que se haya cerrado con la X.

## Relevancia del blog (actualizado)
- **Suma** nombrar empresas o productos (lista `COMPANIES` en `blog/blog.js`: +15 la primera, +5 cada extra, máx. +25).
- **Suma** pertenecer a fintech o marketplace (+15 por categoría, más el tema marketplace/fintech por vocabulario).
- **Resta** (−140) a las crónicas o historias personales escritas: se marcan con `"personal": true` en `blog/posts.js` (hoy: «Me vieron la cara…», «Hace 17 años… logos 3D en Paint» y «Cuando lancé el MVP público de Mecanu…»). Un comentario sobre una crónica ajena (p. ej. «Qué linda es la crónica empresarial del DF») no se marca.
- «La última milla…» sigue al final por ajuste manual (`boost: -1000`).
- **Peso por industria** (`IND_RANK` / `IND_BONUS` en `blog/blog.js`): la lista de Industria se ordena Fintech, Marketplace, IA, Startups, Producto… Pymes, y «Otros» al final; en la relevancia, Fintech, Marketplace e IA suman +10 y Pymes resta −10.

- **Orden del portafolio**: cronológico, de lo más antiguo a lo más nuevo (Mecanu → Xepelin → FinFast → Creditalo → Welpay). Los comentarios `<!-- n. -->` de `index.html` siguen ese orden.
- **Relevancia**: «Columna de opinión» suma +5 (entre Marketplace +10 y Pymes −30).

- **Mecanu · prensa**: primera slide con la captura del artículo de Startups LATAM («Cinco startups que están transformando la industria automotriz», 11 oct 2022): `img/mecanu/startupslatam.jpg` (captura de 1280×808 ampliada a 16:9 replicando los bordes). Enlace de la nota: https://startupslatam.com/cinco-startups-que-estan-transformando-la-industria-automotriz-y-que-tienes-que-conocer/

## Métricas por entrada (visualizaciones y me gusta)
- Cada entrada muestra, unificado y sin distinguir fuente, un recuento de **visualizaciones** (ojo) y **me gusta** (corazón): en la lista del blog (junto a las etiquetas) y en la cabecera del artículo.
- **Datos de origen** (X y LinkedIn): `blog/metrics.js` → `METRICS`, indexado por el id numérico del `sourceUrl`; `l` = me gusta, `v` = visualizaciones (`null` si la fuente no las da; LinkedIn solo muestra impresiones de posts recientes). Leídos el 2026-12-20 con la sesión del navegador.
- **Visitas de esta web**: `api/views.js` (función serverless, caché 1 h) pregunta a GoatCounter por `/blog/<slug>/` y el cliente las **suma** a las visualizaciones. Requiere «Allow adding visitor counts» activado en GoatCounter (ya activo).
- **Registro histórico**: `node scripts/snapshot-metrics.js` añade una instantánea (me gusta, vistas de origen y vistas de la web por entrada) a `metrics-history.json`; ese archivo y `scripts/` no se publican (`.vercelignore`). Primera instantánea: 2026-12-20.
- **Actualizar**: pedir «actualiza las métricas del blog» → se releen X/LinkedIn en el navegador, se actualiza `METRICS` y se añade una instantánea.

- **Desde el 2026-12-21 la cuenta pasa a la web**: los números de X y LinkedIn (`METRICS`) quedan **congelados como base**; ya no se releen. A partir de ahí suman solo visitas a la entrada y **«me gusta» dados en esta web** (corazón pulsable en la lista y en el artículo, uno por navegador, sin deshacer; se guarda en `localStorage` `like-<slug>` y se cuenta como evento `evento/like-<slug>` en GoatCounter). `api/views` devuelve `{v:{slug:visitas}, l:{slug:me gusta}}` con caché de 1 h; el propio me gusta se ve al instante. `scripts/snapshot-metrics.js` registra también `likes_web`.

## SEO y GEO (posicionamiento en buscadores y en asistentes de IA)
- **Nombre del sitio**: el título de la home era solo «Cristofer Salinas», por eso Google mostraba «Cristofer Salinas southamericanrocker.com» (nombre + dominio). Ahora los títulos llevan rol y temas, y el nombre del sitio se declara en JSON-LD (`WebSite`: «Cristofer Salinas», alternativos «Southamerican Rocker» y «southamericanrocker.com»).
- **Títulos y descripciones con resultados** en home, blog, CV y Sobre mí (`og:*`, `twitter:*`, `og:site_name`, `og:locale`, `robots max-image-preview:large`).
- **Datos estructurados** (`scripts/seo.js`, se inyectan en cada build entre `<!-- seo:start/end -->`): `Person` (con `sameAs`, `knowsAbout`, `worksFor`), `WebSite`, `ProfilePage`, `Blog`, `BlogPosting` por entrada (autor, fechas, imagen), `BreadcrumbList` y `FAQPage`.
- **`/sobre-mi/`**: página con resumen, resultados medibles por empresa, especialidades y preguntas frecuentes, en ES y EN (texto claro y citable por IA); enlazada desde el pie.
- **`llms.txt`** (formato llmstxt.org): resumen, resultados y lista de entradas para modelos de lenguaje. **`robots.txt`** permite expresamente GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, etc. **`sitemap.xml`** con `lastmod` y prioridades.
- Para actualizar hechos y cifras: editar `scripts/seo.js` (`SUMMARY`, `FAQ`) y `sobre-mi/index.html`, y correr `node scripts/build-posts.js`.
- **Ubicación y oportunidades**: vive en Barcelona (`homeLocation` en el JSON-LD) y se declara abierto a oportunidades en Madrid y el resto de España/Europa/LatAm (descripción de `Person`, `/sobre-mi/`, FAQ y `llms.txt`). No se afirma residir en Madrid.
- **Identidad y fuentes externas**: `/sobre-mi/` y `llms.txt` publican los cargos exactos del CV, reconocimientos, educación y apariciones externas (Startups LATAM, podcast Transformación Clave en Spotify, #CaféVirtual de Warketing en YouTube); `Person` lleva `hasOccupation`, `alumniOf`, `award` y `subjectOf`. La ortografía («Cristofer», con f) se usa como desambiguador; no se menciona a homónimos.

- **Portafolio · «En los medios»** (`#prensa` en `index.html`, justo bajo la presentación y antes de los proyectos; tarjetas visuales con miniatura, estilos `.press` en `styles.css`; miniaturas de YouTube y Spotify enlazadas, la de Startups LATAM es `img/mecanu/startupslatam.jpg`): entrevistas, podcast, prensa y televisión con enlace externo (Transformación Clave en Spotify, Warketing en YouTube, Startups LATAM, 24 Horas de TVN Chile). Para añadir una aparición, copiar un `<li>` de `.press-list` y, si hay texto en español nuevo, su traducción en `home-i18n.js`. También figuran en `subjectOf` de `scripts/seo.js`, en `/sobre-mi/` y en `llms.txt`.
- Mecanu y Creditalo indican «Cofundador» (etiqueta y primera frase). La primera slide de Mecanu es la web de Mecanu; la nota de Startups LATAM es la segunda.
- **«En los medios» (v2)**: 7 apariciones (Radio La Clave/Transformación Clave, EtMday Santiago 2023 y 2022 de Emprende tu Mente, Warketing, Startups LATAM, AMDD Magazine y TVN). La radio usa una portada propia (`img/prensa/radio-la-clave.svg`); las demás, miniaturas enlazadas de YouTube o imágenes del sitio. Pendiente: entrevista de Duoc UC (falta enlace). Etiquetas: Radio, Evento, Entrevista, Prensa, Televisión.
- `alternateName` de `Person` incluye variantes asociadas a Mecanu («Christopher/Cristopher Salinas Mecanu») para que los buscadores unan fuentes que escriben mal el nombre.
- Añadida la entrevista de Atynea (YouTube, ene 2024). Duoc UC sigue pendiente: el vídeo recibido es de Atynea y no menciona a Duoc UC.
- **«En los medios» · destacadas y «Ver más»**: se ven primero 4 (Radio La Clave, Emprende tu Mente, 24 Horas/TVN y Startups LATAM); el resto (Atynea, Warketing, EtMday 2022, AMDD) queda debajo, desvanecido, hasta pulsar «Ver más» (lógica al final de `script.js`, estilos `.press-wrap/.press-fade/.press-more`). Sin JavaScript se muestran todas. Para cambiar las destacadas, reordenar los `<li>`: las 4 primeras son las visibles.
- Añadida la mención de Diario Financiero (DF MAS, dic 2025, MAS Pitch 2025, Creditalo). Es una mención en una crónica, no una entrevista; por eso el título lo dice así. Está entre las 4 destacadas (Radio La Clave, Emprende tu Mente, DF y 24 Horas); Startups LATAM pasó a «Ver más» porque su imagen ya aparece en la primera slide de Mecanu. La miniatura lleva el logotipo de Diario Financiero (`img/prensa/diario-financiero.svg`, copiado de df.cl para identificar el medio; marca de su propietario) sobre la foto de la nota (`.press-brand`).
- Añadida la entrevista de Radio La Clave del 23 feb 2023 (con Nicholas Parkes, Auto.cl). Las «Ver más» quedaron en orden cronológico inverso.
- **WelPay: cargo «Product Specialist»** (cambio del 21/12/2026, igual que en LinkedIn). Web, datos estructurados y `llms.txt` lo reflejan; el CV (`cv.pdf` e imágenes) se actualizó el 21/12/2026 con la versión «PM_lead_v2» (Product Specialist en WelPay, cargos Product Manager, Bamboo incluido).

- **Cargos alineados con el CV (21/12/2026):** Creditalo, Mecanu y Bamboo figuran como «Product Manager» (ya no «Co-Founder & Product»); la etiqueta de las tarjetas del portafolio dice «Product Manager». Fechas: WelPay desde sept 2026, Creditalo hasta ago 2026. Cifra de Mecanu: «400+ clientes» en todo el sitio. Los textos narrativos («Cofundé Mecanu…») se mantienen. Se regeneró con `node scripts/build-posts.js`.

## Prensa y carruseles (21/12/2026)
- **«En los medios» → «Prensa»**, ahora al final de la portada (orden: proyectos → Del blog → Prensa → suscripción). Sustituye al bloque con «Ver más/Ver menos» desplegable.
- **Carrusel** (`[data-car]`, JS al final de `script.js`): 3 tarjetas a la vista y flecha para desplazar; en móvil se desliza con el dedo (sin flechas). Blog: 9 últimas entradas (las regenera `build-posts.js`); Prensa: todas. Al final de cada uno, botón «Visitar el blog →» / «Ver más →» (lleva a `/prensa/`).
- **Página `/prensa/`** (`prensa/index.html`): rejilla de 3 columnas con todas las tarjetas. Menú superior: Portafolio · Blog · Prensa (también en cada artículo; plantilla en `build-posts.js`).
- **Fuente única de tarjetas:** `scripts/press-cards.html`. Para añadir/reordenar una aparición, edita ese archivo y ejecuta `node scripts/build-posts.js`: se inyecta entre `<!-- press:start -->` y `<!-- press:end -->` en la portada y en `/prensa/`.
- **Orden actual:** Startups LATAM, 24 Horas (TVN), Diario Financiero, Carlos Ingham (etiqueta «Entrevista»), Carbono Neutralidad (Radio La Clave, feb 2023), Nicole Forttes, Radio La Clave (oct 2023), Atynea, Warketing, AMDD.
- **Suscripción:** el aviso flotante ahora también sale en la portada (antes se excluía) y en `/prensa/`; ambas páginas llevan el formulario fijo al final.
- Las entradas sin enlace pendientes (Duoc UC, Startups Latam Fest 2022, salto en paracaídas) quedan descartadas por ahora.
- **Ajuste carrusel (21/12/2026):** «Visitar el blog →» y «Ver más →» vuelven arriba a la derecha de cada sección; la siguiente tarjeta asoma (3,2 tarjetas a la vista) con un difuminado suave a la derecha que desaparece al llegar al final; la flecha va centrada en vertical.
- **Títulos y extractos en inglés (21/12/2026):** con el sitio en EN, los títulos y los extractos de las tarjetas de blog (portada, `/blog/`, relacionados) y los títulos de prensa se muestran traducidos. Diccionario en `titles-en.js` (clave = texto en español exacto); lo carga `site.js`. Para una entrada nueva hay que añadir su par; si no está, se queda en español. El cuerpo de los artículos y el título grande dentro de cada artículo siguen en español.
- **Blog, barra lateral (21/12/2026):** ya no tiene scroll propio ni es «sticky»; se desplaza con la página (`.side-inner` en `blog/blog.css`).
- **Portada (22/12/2026):** el orden ahora es proyectos → Prensa → Del blog → suscripción. En los accesos del perfil (CV, LinkedIn, X, GitHub, Goodreads) se quitó «Blog»; sigue en el menú superior.
- **SEO de nombre (22/12/2026):** los artículos del blog titulan «Título · Southamerican Rocker» (antes «· Cristofer Salinas») para que el blog no copie todos los resultados de tu nombre; la portada tiene un acceso «Prensa» junto a CV/LinkedIn para dar peso a `/prensa/`.

## Seguridad (24/12/2026)
- **`api/subscribe.js`**: solo acepta POST con `Origin` de tu web (o `*.vercel.app` / localhost); máx. 5 intentos por IP y hora por instancia (429); honeypot `website`; campo `el` (ms desde que cargó la página, lo envían `engage.js` y `nl-popup.js`): si es < 1,5 s se ignora en silencio; correos desechables (mailinator, yopmail…) se ignoran; máx. 10 avisos por hora a tu correo para no agotar la cuota de envío de Resend; respuestas de error genéricas (ya no devuelve el mensaje del proveedor). `Cache-Control: no-store`.
- **`api/views.js`**: máx. 30 slugs por llamada (antes 60); caché de 1 h en el borde.
- **Cabeceras** (`vercel.json`): `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `Strict-Transport-Security` y un CSP mínimo (`frame-ancestors`, `base-uri`, `form-action`, `object-src`). Aún sin CSP de scripts: la web usa scripts en línea.
- **Pendiente manual en Vercel (límite real compartido entre instancias):** Project → Firewall → Add Rule → «Rate limit»: ruta `/api/subscribe`, 5 peticiones por minuto por IP, acción *Deny*. Opcional: otra para `/api/views` (60 por minuto).
- **Ideas futuras:** doble confirmación por correo (double opt-in), Cloudflare Turnstile, límite de gasto en Resend/Vercel, 2FA en Vercel, GitHub, Resend, GoatCounter y el dominio.

## Entrada «Regalo de Navidad» y novedades del generador (dic 2026)
- **Nueva entrada** `regalo-de-navidad` (fintech, dos listas de YouTube con capturas enlazadas, ponentes con su LinkedIn). Imagen de la entrada en `img/blog/regalo-navidad/`; foto del correo en `img/newsletter/navidad-2026.jpg`.
- **Enlaces dentro del texto:** en `body`, `text` y pies de imagen se puede escribir `[texto](https://…)`. Los bloques de imagen admiten `href` para que la imagen sea un enlace. Las vistas previas (tarjetas, RSS, `llms.txt`) quitan el enlace y muestran solo el texto.
- **Gancho (`summary`):** campo opcional de cada entrada en `blog/posts.js`, una línea corta para tarjetas, descripción meta y vista previa al compartir. Sustituye al inicio del texto para que la vista previa no repita el primer párrafo. Se añadió a 22 entradas y se tradujo en `titles-en.js`.
- **Seguimiento del correo:** el botón del broadcast lleva `?utm_source=newsletter&utm_medium=email&utm_campaign=regalo-navidad`; el comentario de LinkedIn usa `utm_source=linkedin&utm_medium=social` con la misma campaña.
