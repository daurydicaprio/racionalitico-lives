# Plantillas de gráfico

SVG de arranque para figuras `raw` que no justifican un renderer nuevo. Cada
archivo trae datos de ejemplo, tokens con fallback y las clases de animación del
sistema.

| Archivo | Figura | Tipo del spec |
|---|---|---|
| `bar-horizontal.svg` | Ranking de 3 barras | `hbars` (preferido) |
| `bar-vertical.svg` | 2 series × 3 grupos | `bars` (preferido) |
| `line.svg` | Línea con umbral y punto final | `line` (preferido) |
| `donut.svg` | Dona 97/3 | `donut` (preferido) |
| `timeline.svg` | 4 hitos | `timeline` (preferido) |
| `waterfall.svg` | Base + 2 deltas + total | `waterfall` (preferido) |
| `figures.svg` | Dos siluetas a escala | `figures` (preferido) |
| `growth.svg` | Cono con áreas honestas | `growth` (preferido) |
| `kpi-strip.svg` | 3 cifras | `metrics` (preferido) |

## Reglas

- **Primero el renderer.** Si el gráfico se puede declarar con `type`, usa el
  renderer: ya resuelve escala, animación, legibilidad y QA. La plantilla es
  para una composición que no encaja.
- Copia el bloque SVG en `slide.html` (tipo `raw`); no enlaces el archivo.
- Conserva los tokens `var(--…)` con fallback. No pongas colores literales.
- Reemplaza etiquetas y valores; verifica la aritmética y la escala.
- Mide el texto renderizado: `npm run legibility:audit -- <deck> --include-svg`.
  El piso es 12 px a 1366×768.
- Deja como máximo un bucle (`.pulse-ring`, `.loop-glow` o `.loop-dash`).
- Si el patrón se repite en dos decks, conviértelo en renderer y actualiza
  `references/chart-library.md` y `references/visual-library.md`.

## Animación

Las clases `.svg-hbar`, `.svg-bar`, `.svg-line`, `.anim-pop`, `.donut-seg`,
`.pulse-ring` y `.loop-glow` ya existen en el CSS del deck. La plantilla solo
declara `--d` (entrada) y `--delay` (bucle); no inventes animaciones nuevas.
