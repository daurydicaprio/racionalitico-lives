# Miniaturas del índice

Miniaturas de la **primera lámina** de cada deck. Alimentan las tarjetas de
`site/index.html`.

| Archivo | Deck |
|---|---|
| `001-sector-electrico.webp` | Sector Eléctrico RD |
| `002-combustibles-en-rd.webp` | Combustibles RD |
| `003-costo-estudiante-rd.webp` | El costo real del estudiante público |
| `004-economia-y-deuda-rd.webp` | Economía y Deuda RD |
| `005-muertes-accion-policial-rd.webp` | Acción policial RD |
| `006-corrupcion-rd.webp` | Corrupción RD |
| `007-publicidad-y-metro-rd.webp` | El costo de la propaganda y el Metro |
| `008-sector-electrico-2020-2026.webp` | Sector eléctrico RD 2020 vs 2026 |

## Regenerar

```bash
npm run thumbs:build -- 001 --force
npm run thumbs:build -- --force
```

Requiere Chromium y ImageMagick (`magick` o `convert`). El script captura a
1600×900, recorta a 1200×675 y guarda WebP con calidad 82. Usa el tema del
`deck.json` de cada deck.

## Reglas

- La miniatura es la primera lámina, no una portada inventada.
- Si cambia la portada de un deck, regenera su miniatura y haz commit del WebP.
- No se generan en CI: el workflow de Pages no tiene Chromium. Se versionan.
- `npm run site:build` copia estos archivos a `site/assets/thumbs/`.
- Si falta una miniatura, el índice usa un fallback tipográfico con el número.
