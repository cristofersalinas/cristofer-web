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
