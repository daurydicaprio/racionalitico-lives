# AGENTS.md — Reglas del repositorio

Este repositorio produce presentaciones "live" de Racionalítico. Cada deck es un
solo archivo HTML autocontenido, offline, en español es-DO. La fuente de verdad
de un deck generado es `deck.json`; el HTML, `guion.md` y `FUENTES.md` se
regeneran.

## Estructura

```
decks/001-sector-electrico/    # deck canónico (HTML hecho a mano)
decks/002-combustibles-en-rd/
decks/003-costo-estudiante-rd/
decks/004-economia-y-deuda-rd/
decks/005-muertes-accion-policial-rd/
assets/brand/                  # logos, isotipos, wordmarks
assets/shared/                 # mapas e iconos reutilizables
docs/                          # reglas de repo, ciclo de vida y títulos
.opencode/skills/              # skills del proyecto
```

## Reglas no negociables

1. **No edites el HTML generado.** Edita `deck.json` y ejecuta
   `npm run deck:build -- <número|slug>`. La única excepción es
   `decks/001-sector-electrico`, que es canónico y tiene `canonical: true`.
2. **Una idea por lámina.** Titular, una bajada, 1–3 datos y fuente. Sin
   kickers, eyebrows ni micro-etiquetas decorativas.
3. **Cada cifra es rastreable.** Debe existir en `FUENTES.md` o en un footnote.
   Si cambia una cifra, actualiza todas sus apariciones.
4. **Títulos llanos.** Consulta `docs/titulos.md`. Sin dos puntos, sin doble
   pregunta, sin jerga y sin adjetivos vacíos. Ejecuta `npm run title:audit`.
5. **Sin líneas decorativas.** La jerarquía se construye con tamaño, peso,
   color y espacio. Las tablas de datos sí pueden conservar reglas horizontales.
6. **Fondos a sangre completa.** Si una lámina cambia el fondo, llega a los
   cuatro bordes del viewport.
7. **Animación que explica.** Máximo un bucle por lámina. `A` pausa;
   `prefers-reduced-motion` deja todo quieto.
8. **QA visual obligatorio.** 1366×768 y 1920×1080, light y dark, sin overflow.
9. **No versiones PDFs, `.qa/`, `site/` ni `node_modules/`.** Los originales
   pesados viven en `data/raw/` (ignorado); su procedencia y SHA-256 van en
   `data/README.md`.
10. **No renombres `data-key` ni reordenes láminas sin actualizar contador,
    modal y rangos de teclas.**
11. **Piso de legibilidad: 12 px a 1366×768.** Ningún texto funcional por
    debajo: títulos, bajadas, etiquetas, tablas, leyendas y números dentro de
    gráficos. Fuentes al pie y chrome son la única excepción. Si no cabe, se
    acorta o se elimina; no se reduce la letra. Ejecuta
    `npm run legibility:audit -- <deck>`.
12. **La skill evoluciona con cada corrección.** Si un ajuste enseña una regla
    nueva, actualiza `SKILL.md`, `design-system.md` o `legibilidad.md` y
    registra la decisión en `references/bitacora-estilo.md`.

## Ciclo de vida

Al crear un deck, pregunta: número, slug, título, período, fecha de emisión
planeada, canal y estado.

Al cerrar cualquier edición, pregunta:

1. ¿Cambió una cifra o una fuente? → actualiza `FUENTES.md` y `data/`.
2. ¿Cambió el orden, una tecla o un título? → reconstruye y valida.
3. ¿Cambió una regla de estilo o apareció texto pequeño? → actualiza
   `legibilidad.md` / `design-system.md` y ejecuta
   `npm run legibility:audit -- <deck>`.
4. ¿Es una corrección de una emisión ya publicada? → ejecuta
   `npm run deck:revise -- <deck> --note "..." --slides 14,22`.
5. ¿Se va a emitir ahora? → ejecuta `npm run deck:issue -- <deck> --date ...`.

Estados: `draft → review → ready → published → archived`.

## Comandos

```bash
npm run decks                 # estado de todos los decks
npm run decks:due             # decks que tocan revisión
npm run deck:new -- 006-slug "Título" --period "2026–2027"
npm run deck:build -- 002
npm run deck:check -- 002
npm run deck:qa -- 002 --shots 1,4
npm run legibility:audit -- 002
npm run deck:all
npm run repo:check
npm run site:build
```

## Documentación

- `docs/estructura.md` — árbol y convenciones.
- `docs/ciclo-de-vida.md` — emisión, versión y correcciones.
- `docs/titulos.md` — voz y títulos llanos.
- `docs/publicacion.md` — GitHub Pages y releases.
- `.opencode/skills/dd-presentation-racionalitico/SKILL.md` — sistema visual.
- `.opencode/skills/dd-presentation-racionalitico/references/legibilidad.md` — piso de 12 px.
- `.opencode/skills/dd-presentation-racionalitico/references/visual-library.md` — catálogo de estilos, gráficos, animaciones y assets.
- `assets/charts/` — plantillas SVG reutilizables.
- `.opencode/skills/dd-presentation-racionalitico/references/bitacora-estilo.md` — decisiones de estilo.
- `.opencode/skills/investigacion-fuentes/SKILL.md` — fuentes y verificación.
