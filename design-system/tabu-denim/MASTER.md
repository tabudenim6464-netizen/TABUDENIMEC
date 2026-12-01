# TABU DENIM — Design System (Master)

Fuente de verdad del diseño de la tienda. Documenta lo que está implementado en `assets/css/styles.css` (tokens) y `assets/css/shop.css` (tienda). Generado y auditado con la skill **UI UX Pro Max** (`.claude/skills/ui-ux-pro-max`).

## Dirección
- **Estilo:** editorial de lujo silencioso ("Old Money"), centrado en producto.
- **Patrón de página:** Trust & Authority + Conversion → intro corta, catálogo inmediato, cómo comprar, confianza/local, preguntas.
- **Evitar:** colores vibrantes en bloque, emojis como íconos, animaciones decorativas que retrasen el acceso a productos.

## Color (tokens en `:root`, modo oscuro en `:root[data-theme="dark"]`)
| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--ivory` | #f5f1e8 | #0e1210 | Fondo de página |
| `--paper` | #fbf9f4 | #141a17 | Tarjetas, paneles |
| `--ink` | #15130f | #eee8dc | Texto principal, botón primario |
| `--muted` | #5c5e55 | #a9a596 | Texto secundario (≥4.5:1) |
| `--line` | #ddd5c6 | #28312c | Bordes |
| `--brass` | #c9a96e | #c9a96e | Decorativo / sobre fondos oscuros |
| `--brass-ink` | #7a5c2e | #d4b67e | Texto dorado sobre fondo claro |
| `--forest` | #16201a | #0a0e0c | Bandas oscuras, local |
| `--wa` | #1f7a4d | #1f7a4d | WhatsApp, pago, confirmaciones |
| `--plate` | #efebe3 | #e4ded2 | Fondo de fotos de producto |

## Tipografía
- **Títulos:** Cormorant (400/500, itálica para énfasis en `em`).
- **Texto e interfaz:** Montserrat (400/500/600). Cuerpo 16px; campos de formulario 16px en móvil (evita zoom en iOS).
- Etiquetas/kickers: 11–12px, mayúsculas, tracking .2–.3em.

## Componentes clave
- **Tarjeta de producto (`.pcard`)**: foto 3:4, muestras de color (40×40 táctil) que cambian la foto, nombre, color + nº de colores + tallas, precio, botón "Elegir talla".
- **Ficha (`.qv2`)**: galería con miniaturas/flechas/deslizar, color y talla obligatoria, "Agregar a la bolsa" y "Comprar ahora".
- **Pedido (`#bag`)**: pago contraentrega o anticipado (5%), datos de envío validados, mensaje a WhatsApp.

## Reglas verificadas (auditoría UI UX Pro Max + axe-core)
- Contraste ≥4.5:1 en claro y oscuro; 0 violaciones axe (WCAG 2.2 AA + best practices) en página, ficha y pedido.
- Objetivos táctiles ≥40–44px; `touch-action: manipulation`.
- CLS ≈ 0 (espacio reservado del catálogo), imágenes WebP con `srcset` y `loading="lazy"`.
- Sin scroll horizontal de 320px a 1920px; `prefers-reduced-motion` respetado.

## Overrides por página
Crear `design-system/tabu-denim/pages/<pagina>.md` solo si una página necesita reglas distintas.
