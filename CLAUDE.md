# TABU DENIM — instrucciones para Claude

Tienda estática (HTML/CSS/JS sin build). Web principal en Vercel (https://tabudenim-pi.vercel.app/, se publica sola con cada push a `main`); respaldo en GitHub Pages.

- **Diseño/UI:** usa siempre la skill `ui-ux-pro-max` instalada en `.claude/skills/ui-ux-pro-max`. Antes de cambiar estilos lee `design-system/tabu-denim/MASTER.md` y respeta sus tokens (no colores sueltos en componentes).
- **Productos, precios, tallas y colores:** `assets/js/catalog.js`. Las fotos van en `assets/img/p/<archivo>.webp` y su versión `<archivo>-sm.webp` (560px de ancho).
- **Pedidos:** se envían por WhatsApp al +593 98 307 7517; no hay pagos en línea. Formas de pago: contraentrega (se abona el envío) o anticipado con 5% de descuento.
- **Al cambiar CSS/JS:** sube el parámetro `?v=` de los `<link>`/`<script>` en `index.html` para evitar caché.
- **Antes de entregar:** probar en 320, 390, 768 y 1440px, en modo claro y oscuro, sin scroll horizontal y sin errores de consola.
- No inventar datos (precios, reseñas, cifras): usar solo los que entregue la dueña/dueño de la tienda o los de su cuenta de Meta, con fecha.
