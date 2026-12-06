# Assets

Recursos compartidos por todos los decks.

## Estructura

- `brand/` — logos, isotipos, wordmarks y lockups de Racionalítico y Toy' Jalto.
- `shared/` — mapas y recursos reutilizables que no son marca.
- `icons/` — biblioteca de 30 iconos SVG 24×24 (comida, energía y economía),
  con manifiesto, sprite y preview.
- `charts/` — plantillas SVG de gráficos (barras, línea, dona, timeline,
  cascada, KPI) con tokens y clases de animación.
- `thumbs/` — miniaturas WebP de la primera lámina de cada deck para el índice.
  Se generan con `npm run thumbs:build` y se versionan.

Los assets específicos de un deck viven en `decks/00X-<slug>/assets/` y no se
cargan aquí. El build embebe los assets de marca como data-URI para que cada
HTML siga siendo un solo archivo offline.

## Reglas

- Preferir SVG. Si es PNG, mínimo 1024 px de ancho y fondo transparente.
- El símbolo debe leerse a 20×20 px (topbar).
- Área de respeto: ≥ 25% del ancho del símbolo.
- No incluir sombras ni degradados que dependan del fondo.
- Si el rojo de marca no contrasta en light, incluir variante monocroma.
- No duplicar rutas SVG a mano en las láminas; usa los assets del deck.

## Uso en el deck

- Topbar: isotipo monocromo según tema.
- Cierre: wordmark completo `RACIONALÍTICO`.
- Pie noir: isotipo + texto y lockup Toy' Jalto.
- Favicon: isotipo a color.

## Iconos

`icons/` es una biblioteca de línea 24×24, trazo 1.75 y `currentColor`:
comida, energía y economía. Se usa con el sprite (`npm run icons:build --
--inline`) y `<use href="#i-nombre">`; el icono hereda el color del texto y se
lee a 20 px. El catálogo navegable está en `icons/preview.html` y las reglas en
`icons/README.md`.
