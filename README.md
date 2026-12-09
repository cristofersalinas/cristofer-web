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
