# TABU DENIM — Old Money Collection

Landing y catálogo de moda masculina con pedidos por WhatsApp. Sitio estático (HTML + CSS + JS, sin dependencias ni build), listo para GitHub Pages.

## Funciones
- **Tienda centrada en producto**: presentación corta y el catálogo de inmediato, con barra de categorías fija (Todo, Más vendidos, Pantalones, Conjuntos, Jeans, Camisas, Bermudas) y orden por precio o colores.
- **31 modelos con fotos reales por color**: en cada tarjeta los círculos de color cambian la foto; la ficha abre una galería con todos los colores y vistas.
- **Enlace directo por producto**: al abrir un producto la dirección cambia a `#producto=<id>&color=<color>`; el botón "Compartir este producto" copia o comparte ese enlace y, al abrirlo, el cliente ve la ficha con ese color.
- **Bolsa de pedido** con color, talla y cantidad; se envía completa en un solo mensaje de WhatsApp (nombre, ciudad, forma de pago).
- Cómo comprar, compra con confianza (local en Guayaquil), preguntas frecuentes, modo claro/oscuro.

## Estructura
```
index.html              Página
assets/css/styles.css   Estilos base y tokens de diseño
assets/css/shop.css     Estilos de la tienda (grid, tarjetas, ficha)
assets/js/catalog.js    CATÁLOGO: productos, precios, tallas y colores
assets/js/app.js        Lógica: filtros, ficha, bolsa, WhatsApp, tema
assets/img/p/           Fotos de producto (versión normal y -sm para el grid)
```

## Editar productos y precios
Todo está en `assets/js/catalog.js`. Cada producto tiene `name`, `price` (`null` = "Precio por consulta"), `sizes` y `variants`: una lista de `[color, archivo, vista]`. El archivo es el nombre de la foto en `assets/img/p/` sin `.webp` (debe existir también su versión `-sm`). Para marcar un producto como más vendido usa `badge` y `best`.

## Diseño
Sistema generado con UI UX Pro Max: estilo editorial de lujo; paleta marfil, tinta, verde bosque y latón; tipografías Cormorant (títulos) y Montserrat (texto).

## Publicación
- **Web principal (clientes): https://tabudenim-pi.vercel.app/** — proyecto "tabudenim" en Vercel, conectado a este repositorio: cada push a `main` se publica solo.
- Copia de respaldo en GitHub Pages: https://tabudenim6464-netizen.github.io/TABUDENIMEC/
- Netlify ya no se usa.

## Antes de lanzar anuncios
Las imágenes editoriales son inspiracionales: verifica que cada foto represente el producto disponible y confirma precios, tallas y stock. Configura Meta Pixel y política de privacidad cuando corresponda.

**Nota:** los botones de compra abren WhatsApp. La página no procesa pagos en línea.
