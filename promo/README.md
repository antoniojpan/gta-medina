# Web de promoción · Medina Sidonia

Carpeta de la web pública de promoción del proyecto, servida por GitHub Pages en:

https://antoniojpan.github.io/gta-medina/promo/

De momento **no enlaza al juego** (`../index.html`): es una web independiente que presenta el reto de **Descubre Medina** («¿Podrás descubrir todos sus secretos?»), sus secretos futuros, su tráiler, sus rincones y sus novedades. Cuando se convierta en la web del producto, se podrá mover al raíz del repositorio y el juego a una ruta propia (por ejemplo `/jugar/`), conservando el mismo origen de GitHub Pages para no perder el almacenamiento local.

## Archivos

- `index.html`: estructura y contenido de la landing.
- `styles.css`: estilos responsive, sin fuentes ni scripts externos.
- `app.js`: render de novedades, menú móvil, visor de galería y animaciones de entrada.
- `novedades.js`: lista `window.MEDINA_NEWS` con las novedades. Para añadir una entrada, copia un objeto al principio.
- `favicon.svg`: sello de la marca.

Las imágenes y el vídeo se reutilizan de `../Promocion/` y `../desarrollo/referencias/` para no duplicar archivos.

## Reglas de estilo

- Castellano, tono divulgativo y cuidado; nada de enlaces al juego mientras no se pida expresamente.
- Sin peticiones externas: todo el CSS, JS e imágenes viven en el repositorio.
- Mantener accesibilidad: contraste, foco visible, textos alternativos, navegación por teclado, `prefers-reduced-motion`.
