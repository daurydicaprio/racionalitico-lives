# AGENTS.md — Reglas del repositorio

Este repositorio produce presentaciones "live" de Racionalítico. Cada deck es un
solo archivo HTML autocontenido, offline, en español es-DO. La fuente de verdad
de un deck generado es `deck.json`; el HTML, `guion.md` y `FUENTES.md` se
regeneran.

## Estructura

```
decks/000-sistema/             # deck de sistema y design system (público)
decks/001-sector-electrico/    # deck canónico (HTML hecho a mano)
decks/002-combustibles-en-rd/
decks/003-costo-estudiante-rd/
decks/004-economia-y-deuda-rd/
decks/005-muertes-accion-policial-rd/
decks/006-corrupcion-rd/
decks/007-publicidad-y-metro-rd/
decks/008-sector-electrico-2020-2026/  # maqueta, aún sin construir
assets/brand/                  # logos, isotipos, wordmarks
assets/charts/                 # plantillas SVG de gráficos
assets/icons/                  # 30 iconos SVG 24×24 (comida, energía, economía)
assets/shared/                 # mapas y recursos reutilizables
assets/thumbs/                 # miniaturas WebP del índice (versionadas)
assets/lives/                  # portadas WebP de lives publicados (versionadas)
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
   Si cambia una cifra, actualiza todas sus apariciones, su fecha de corte y su
   fecha de acceso. Si una URL muere, se sustituye por la fuente primaria y se
   anota la diferencia; nunca se deja un enlace muerto.
   `npm run sources:audit` vigila estructura, frescura y URL.
4. **Títulos llanos.** Consulta `docs/titulos.md`. Sin dos puntos, sin doble
   pregunta, sin jerga y sin adjetivos vacíos. Ejecuta `npm run title:audit`.
5. **Sin líneas decorativas.** La jerarquía se construye con tamaño, peso,
   color y espacio. Las tablas de datos sí pueden conservar reglas horizontales.
6. **Fondos a sangre completa.** Si una lámina cambia el fondo, llega a los
   cuatro bordes del viewport.
7. **Animación que explica.** Máximo un bucle por lámina. `A` pausa;
   `prefers-reduced-motion` deja todo quieto.
8. **QA visual obligatorio.** 1366×768 y 1920×1080, light y dark, sin overflow.
9. **No versiones PDFs, `.qa/`, `public/` ni `node_modules/`.** Los originales
   pesados viven en `data/raw/` (ignorado); su procedencia y SHA-256 van en
   `data/README.md`.
10. **No renombres `data-key` ni reordenes láminas sin actualizar contador,
    modal y rangos de teclas.**
11. **Piso de legibilidad: 12 px a 1366×768.** Ningún texto funcional por
    debajo: títulos, bajadas, etiquetas, tablas, leyendas y números dentro de
    gráficos. Fuentes al pie y chrome son la única excepción. Si no cabe, se
    acorta o se elimina; no se reduce la letra. El margen vertical es simétrico
    (`clamp(64px, 8vh, 96px)`): el contenido no invade el topbar ni los dots.
    Ejecuta `npm run legibility:audit -- <deck>`.
12. **La skill evoluciona con cada corrección.** Si un ajuste enseña una regla
    nueva, actualiza `SKILL.md`, `design-system.md` o `legibilidad.md` y
    registra la decisión en `references/bitacora-estilo.md`.
13. **La miniatura del índice es la primera lámina.** Si cambia una portada,
    ejecuta `npm run thumbs:build -- <deck> --force` y versiona el WebP en
    `assets/thumbs/`. No se generan en CI; `site:build` solo las copia.
14. **La apertura es fija y la verdad es constante.** Todos los decks abren con
    01 Portada, 02 Tesis, 03 Método, 04 ¿Qué es la verdad?, 05 Toy' Jalto,
    06 Mentira colectiva y 07 Posverdad. Solo la 01 cambia de tema y período.
    La 04 usa el tipo `truth`, su copy canónico y la cita a Nietzsche; no se
    reescribe ni se adapta al tema. `npm run deck:check` la exige.
15. **El índice se reconstruye en cada edición.** Después de reconstruir
    cualquier deck —nuevo o existente— ejecuta `npm run site:build` y verifica
    su tarjeta en `public/index.html` (fecha, número de fuentes y enlace), salvo
    que el usuario pida explícitamente lo contrario. No se edita
    `public/index.html` a mano. Si cambió la portada o el deck es nuevo,
    regenera antes la miniatura con `npm run thumbs:build -- <deck> --force` y
    versiona el WebP.

## Ciclo de vida

Al crear un deck, pregunta: número, slug, título, período, fecha de emisión
planeada, canal y estado.

Al cerrar cualquier edición, pregunta:

1. ¿Cambió una cifra o una fuente? → actualiza `FUENTES.md`, `deck.json → sources`,
   las fechas de corte/acceso y `data/`; ejecuta
   `npm run sources:audit -- <deck>` (y `--urls` antes de emitir).
2. ¿Cambió el orden, una tecla o un título? → reconstruye y valida.
3. ¿Cambió una regla de estilo o apareció texto pequeño? → actualiza
   `legibilidad.md` / `design-system.md` y ejecuta
   `npm run legibility:audit -- <deck>`.
4. ¿Es una corrección de una emisión ya publicada? → ejecuta
   `npm run deck:revise -- <deck> --note "..." --slides 14,22`.
5. ¿Se va a emitir ahora? → ejecuta `npm run deck:issue -- <deck> --date ...`.
6. ¿Reconstruiste o cambió un deck? → ejecuta `npm run site:build` y verifica su
   tarjeta en `public/index.html` (fecha, fuentes y enlace), salvo que el usuario
   pida no actualizar el índice. Si cambió la portada o el deck es nuevo, ejecuta
   antes `npm run thumbs:build -- <deck> --force` y versiona el WebP.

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
npm run sources:audit -- 002
npm run sources:audit -- 002 --urls
npm run deck:context -- 001 --slides 14,31
npm run deck:find -- 001 "subsidio"
npm run icons:build
npm run deck:all
npm run repo:check
npm run thumbs:build -- --force
npm run site:build
```

## Documentación

- `docs/estructura.md` — árbol y convenciones.
- `docs/ciclo-de-vida.md` — emisión, versión y correcciones.
- `docs/titulos.md` — voz y títulos llanos.
- `docs/publicacion.md` — Cloudflare Pages y releases.
- `docs/replicar-indice.md` — cómo replicar la base completa: índice, decks, fuentes opcionales y lectura móvil.
- `.opencode/skills/dd-presentation-racionalitico/SKILL.md` — sistema visual.
- `.opencode/skills/dd-presentation-racionalitico/references/legibilidad.md` — piso de 12 px.
- `.opencode/skills/dd-presentation-racionalitico/references/visual-library.md` — catálogo de estilos, gráficos, animaciones y assets.
- `assets/charts/` — plantillas SVG reutilizables.
- `assets/thumbs/` — miniaturas WebP del índice y su README.
- `assets/lives/` — portadas WebP de emisiones y su README; el nombre es el ID
  del video de YouTube.
- `.opencode/skills/dd-presentation-racionalitico/references/bitacora-estilo.md` — decisiones de estilo.
- `.opencode/skills/investigacion-fuentes/SKILL.md` — fuentes y verificación.
