# Assets

Recursos compartidos por todos los decks.

## Estructura

- `brand/` — logos, isotipos, wordmarks y lockups de Racionalítico y Toy' Jalto.
- `shared/` — mapas, iconos y recursos reutilizables que no son marca.
- `charts/` — plantillas SVG de gráficos (barras, línea, dona, timeline,
  cascada, KPI) con tokens y clases de animación.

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
