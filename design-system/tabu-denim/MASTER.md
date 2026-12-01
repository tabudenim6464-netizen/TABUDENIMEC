# TABU DENIM — Design System (Master)

Fuente de verdad del diseño de la tienda. Documenta lo que está implementado en `assets/css/styles.css` (tokens) y `assets/css/shop.css` (tienda). Generado y auditado con la skill **UI UX Pro Max** (`.claude/skills/ui-ux-pro-max`).

## Dirección
- **Estilo:** Minimalism & Swiss Style (UI UX Pro Max) — limpio, monocromo, centrado en producto. Tokens finales en `assets/css/clean.css` (se carga al final y redefine los de `styles.css`).
- **Estructura:** aviso corto → cabecera → una línea de intro → productos → "Cómo comprar" (4 pasos + pagos + local) → pie mínimo.
- **Evitar:** texto largo, secciones decorativas, colores de acento fuera del verde de WhatsApp/pago, emojis como íconos.

## Color
| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--ivory` / `--paper` | #ffffff | #09090b / #18181b | Fondo, tarjetas |
| `--ink` | #18181b | #fafafa | Texto principal, botón primario |
| `--ink-2` | #3f3f46 | #e4e4e7 | Texto secundario sobre gris |
| `--muted` | #71717a | #a1a1aa | Texto terciario sobre blanco |
| `--line` | #e4e4e7 | #27272a | Bordes |
| `--sand` / `--plate` | #f4f4f5 | #27272a / #e4e4e7 | Bloques suaves, fondo de fotos |
| `--wa` | #15803d | #15803d | WhatsApp, pago, confirmaciones (único acento) |

## Tipografía
- **Títulos:** Outfit 500–700. **Texto:** Work Sans 400–600. Cuerpo 16px; campos 16px en móvil.
- Sin mayúsculas sostenidas ni tracking amplio en botones; botones con radio 10px.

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
