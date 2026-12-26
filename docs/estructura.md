# Estructura del repositorio

## Árbol

```text
racionalitico-lives/
├── README.md
├── AGENTS.md
├── plan.md
├── package.json
├── public/                 # sitio generado (ignorado por git)
├── docs/
├── assets/
│   ├── brand/
│   ├── charts/
│   ├── icons/
│   ├── shared/
│   ├── thumbs/
│   └── lives/
├── decks/
│   ├── 000-sistema/
│   ├── 001-sector-electrico/
│   ├── 002-combustibles-en-rd/
│   ├── 003-costo-estudiante-rd/
│   ├── 004-economia-y-deuda-rd/
│   ├── 005-muertes-accion-policial-rd/
│   ├── 006-corrupcion-rd/
│   ├── 007-publicidad-y-metro-rd/
│   └── 008-sector-electrico-2020-2026/
└── .opencode/skills/
```

## Reglas de nombres

- Carpeta: `decks/<NNN>-<slug>/`.
- `NNN`: tres dígitos, secuencial, sin huecos (`001`, `002`, …). El `000` se
  reserva para el deck de sistema; la serie temática empieza en `001`.
- `slug`: minúsculas, sin acentos, con guiones (`sector-electrico`).
- HTML: `racionalitico-<slug>.html`.
- El número no se repite en el nombre del HTML; vive en la carpeta y en
  `meta.number`.

## Archivos de un deck

| Archivo | Fuente | ¿Se edita a mano? |
|---|---|---|
| `deck.json` | Fuente de verdad | Sí, salvo 001 (solo metadata) |
| `racionalitico-<slug>.html` | Generado | No (001 es la excepción) |
| `guion.md` | Generado | No |
| `FUENTES.md` | Generado | No |
| `README.md` | Generado | No |
| `HISTORIAL.md` | Generado | No |
| `NOTAS.md` | Manual | Sí, opcional |
| `AUDITORIA.md` | Manual | Sí, opcional |
| `data/README.md` | Manual | Sí |
| `data/raw/` | Originales | No se versiona |
| `data/processed/` | Derivados | Sí |
| `data/notes/` | Notas de cálculo | Sí |

## Deck canónico

`decks/001-sector-electrico` es el deck canónico. Su HTML se edita a mano y su
`deck.json` solo lleva metadata (`canonical: true`). El pipeline extrae de ese
HTML el CSS, el JS, el teclado, los temas y las animaciones para construir los
demás decks. No se reconstruye desde `slides`.

## Assets

- `assets/brand/`: logos, isotipos, wordmarks y Toy' Jalto. Se embeben como
  data-URI.
- `assets/shared/`: mapas y recursos reutilizables. El mapa de La Española vive
  como base limpia (`map-la-espanola.svg`) y capa opcional de choques
  (`map-la-espanola-choques.svg`).
- `assets/charts/`: plantillas SVG de gráficos con tokens y clases de
  animación; se copian dentro de una lámina `raw`.
- `assets/icons/`: 30 iconos de línea 24×24 (comida, energía y economía) con
  manifiesto, sprite y catálogo. Se usan con `<use href="#i-nombre">`; reglas en
  `assets/icons/README.md`.
- `assets/thumbs/`: miniaturas WebP de la primera lámina de cada deck. Se
  generan con `npm run thumbs:build`, se versionan y alimentan el índice.
- `assets/lives/`: portadas WebP de las emisiones publicadas, nombradas con el
  ID del video de YouTube (`<videoId>.webp`). Se versionan; su procedencia está
  en `assets/lives/README.md`. El índice usa la portada local y, si falta, la
  miniatura remota de YouTube.
- `decks/00X/assets/`: recursos de un solo deck.

## Datos

- `data/raw/`: PDFs, XLSX y capturas. Ignorado por git.
- `data/processed/`: CSV y derivados. Versionado.
- `data/notes/`: fórmulas y metodología.
- `data/README.md`: procedencia, corte, acceso, confianza y SHA-256.

## Comandos

```bash
npm run decks
npm run deck:build -- 002
npm run deck:check -- 002
npm run deck:qa -- 002 --shots 1,4
npm run deck:context -- 001 --slides 14,31
npm run deck:find -- 001 "subsidio"
npm run icons:build
npm run deck:all
npm run repo:check
npm run thumbs:build -- --force
npm run site:build
```
