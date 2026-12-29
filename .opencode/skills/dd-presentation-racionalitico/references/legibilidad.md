# Legibilidad en proyección

Una lámina se mira de pie, a varios metros y con un proyector que no siempre
está calibrado. Si el texto no se lee sin acercarse, no es texto: es ruido.

## Regla dura

- **12 px mínimo renderizado a 1366×768** para todo texto funcional: títulos,
  bajadas, etiquetas de datos, tablas, leyendas, notas de método y números
  dentro de gráficos.
- **14 px o más** es el objetivo para el cuerpo y las etiquetas que el
  presentador señala. 12 px se reserva para etiquetas de dato y tablas densas.
- La regla se mide a **1366×768**, el viewport más pequeño del QA. Si cumple
  ahí, cumple en 1920×1080.
- No se arregla bajando el `letter-spacing`, la opacidad o el contraste: se
  agranda, se acorta o se elimina.

## Área segura vertical

- El padding vertical de `.slide` es simétrico: `clamp(64px, 8vh, 96px)`.
  A 1366×768 son 64 px arriba y 64 px abajo.
- El topbar y los dots viven dentro de ese margen. El contenido no debe
  invadirlo: si una lámina densa no cabe, se compacta la tabla, el interlineado
  o el copy; nunca el margen ni la letra.
- El margen se mantiene igual en todas las láminas para que el recorte de
  transmisión (arriba y abajo) no se coma contenido.

## Excepciones permitidas

- **Fuentes al pie**: `.footnote`, `.ed-foot`, `.stmt-foot`, `.truth-foot`,
  `.opp-foot`. Son citas de método, no contenido narrativo. Aun así, por debajo
  de 11 px se leen mal; si caben, 11–12 px.
- **Chrome de navegación**: `.hud`, `.kbd`, dots, contador y botones. No es
  contenido de la lámina.
- **Texto decorativo dentro de SVG** que no transmite un dato (por ejemplo, una
  marca de agua). Si la etiqueta SVG lleva una cifra, un período o una unidad,
  no es decorativa: debe medir ≥12 px a escala final.
- **Lámina de fuentes**: la lista completa puede usar 12 px compactos
  (`compact` + `tight`, columnas balanceadas por altura) para meter hasta ~50
  fuentes en 1366×768. Nunca se baja de 12 px; si no cabe, se acorta el título
  o se retira una fuente redundante, no la letra.

## Prohibiciones

- Kickers, eyebrows y micro-etiquetas antes del titular. La lámina empieza en
  el titular.
- Cajas tipo «NO CONFUNDIR» o notas que repiten el pie con letra diminuta.
- Subetiquetas de tabla en `<span>` a `0.6–0.72em`. La unidad va en la misma
  línea del encabezado: `Precio oficial · RD$/gal`.
- Filas de comparación, leyendas y anotaciones a 10–11 px.
- Números dentro de segmentos de barra por debajo de 12 px. Si el segmento es
  muy angosto, el número va fuera del segmento.
- Texto pequeño para explicar un gráfico: se explica en la bajada o se quita.
- Rótulos y captions que repiten el titular, la bajada, el remate o la fuente.
  Si la etiqueta no aporta unidad, escala, corte o lectura nueva, se elimina; la
  precisión que haga falta pasa al footnote.

## Tablas

- Encabezados, celdas, primera columna y fila de total: ≥12 px.
- Unidades inline en el encabezado, no en un span diminuto debajo.
- Si no cabe, se acorta la etiqueta, se elimina una columna o se cambia el
  gráfico. **Nunca se reduce la letra para que quepa.**
- Las reglas horizontales de una tabla son lectura, no decoración: se permiten.

## Gráficos

- Etiquetas de series, leyendas y anotaciones ≥12 px.
- Números dentro de barras y columnas ≥12 px.
- Un gráfico no lleva caption si la bajada, el remate o el footnote ya explican
  la cifra. La cifra grande se sostiene con el contexto visible; la precisión y
  la fuente van al pie.
- El texto del SVG escala con el `viewBox`; mide el tamaño **efectivo** en la
  lámina, no el atributo `font-size`. El audit multiplica el `font-size` por la
  escala del `getScreenCTM()`: un `10.5` dentro de un `viewBox` de 800 que se
  dibuja a 1120 px mide 14.7 px reales, no 10.5.
- La auditoría excluye SVG por defecto para no mezclar chrome con datos. Para
  revisar etiquetas, leyendas y números dentro de gráficos:
  `npm run legibility:audit -- 002 --include-svg`. `--strict` hace lo mismo y
  además falla el comando si hay cualquier hallazgo: úsalo en CI.

## Lectura móvil

El deck conserva la composición de escritorio y, por debajo de `860px`, pasa a
lectura vertical. El piso de 12 px no se relaja en móvil: si el ancho obliga a
elegir entre encoger la letra o desplazar el contenido, se desplaza.

- Una lámina por pantalla como mínimo; el documento hace scroll vertical.
- Tablas anchas: `.table-scroll` con `overflow-x: auto` y `touch-action: auto`.
  La tabla conserva su ancho de lectura y se recorre; el body no crece.
- Gráficos anchos: `.chart-wrap` hace scroll horizontal y el SVG directo mide
  980 px de ancho efectivo. No se deja que el `viewBox` encoja las etiquetas
  hasta 6–8 px.
- El swipe de lámina se desactiva cuando el gesto empieza en una tabla o un
  gráfico: ese gesto pertenece al contenedor.
- Pies absolutos (`.stmt-foot`, `.truth-foot`, `.stage--data .footnote`) pasan
  al flujo para no superponerse al remate.
- Validación mínima: 500×844 en Chromium headless (no baja de 500 px), sin
  `scrollWidth` mayor que el viewport; 390×844 y 360×800 por emulación o
  dispositivo real. Revisar portada, tesis, método, verdad, noir, tabla,
  gráfico, regional y cierre en claro y oscuro.



- Cuando dos láminas se fusionan, el dato secundario pasa al footnote, a una
  tarjeta o a una línea de contexto; **no** se resuelve con una etiqueta más
  pequeña ni con un segundo gráfico diminuto.
- El footnote fusionado puede crecer: se permite partirlo en dos líneas o
  mover el detalle a `FUENTES.md`. Nunca se baja de 11 px.
- Si la lámina absorbida tenía un gráfico propio, se conserva solo si aporta una
  lectura nueva; si repite la cifra, se elimina. La regla es una idea por
  lámina, no un gráfico por dato.
- Revisa la lámina fusionada a 1366×768: el título, la bajada, las tarjetas y el
  pie deben seguir sin overflow. Si no cabe, se acorta el copy, no la letra.
- Caso 001 (55 → 46): 18 absorbe el sobrecosto de Punta Catalina; 32 absorbe la
  dona 79/21; 39 absorbe la rejilla de reclamos; 27 absorbe el contexto
  metodológico; 31 absorbe la comparación 2020–2026. Los pies crecieron y se
  validaron a 12 px.

## Cómo medir

```bash
# Un deck
npm run legibility:audit -- 002

# Todos
npm run legibility:audit -- --all

# Otro umbral
npm run legibility:audit -- 002 --threshold 14

# Salida JSON o fallo en CI (incluye SVG y exige 0)
npm run legibility:audit -- 002 --json
npm run legibility:audit -- 002 --strict
```

La salida marca con `!` lo que está por debajo de 10 px (crítico). El script
mide a 1366×768 con Chromium headless, inyecta el estado final de las
animaciones y excluye las fuentes al pie y el chrome.

## Baseline actual

A 12 de diciembre de 2026, los ocho decks tienen **0 textos funcionales por
debajo de 12 px** a 1366×768, excluyendo fuentes al pie y SVG:

| Deck | Hallazgos <12 px |
|---|---|
| 000-sistema | 0 |
| 001-sector-electrico | 0 |
| 002-combustibles-en-rd | 0 |
| 003-costo-estudiante-rd | 0 |
| 004-economia-y-deuda-rd | 0 |
| 005-muertes-accion-policial-rd | 0 |
| 006-corrupcion-rd | 0 |
| 007-publicidad-y-metro-rd | 0 |

Con `--include-svg` la medición es efectiva: multiplica el `font-size` del
`viewBox` por la escala con que se dibuja. A 12 de diciembre de 2026 los decks
están en 0 también dentro de los gráficos:

| Deck | Hallazgos SVG <12 px |
|---|---:|
| 000-sistema | 0 |
| 001-sector-electrico | 0 |
| 002-combustibles-en-rd | 0 |
| 003-costo-estudiante-rd | 0 |
| 004-economia-y-deuda-rd | 0 |
| 005-muertes-accion-policial-rd | 0 |
| 006-corrupcion-rd | 0 |
| 007-publicidad-y-metro-rd | 0 |

Cuando aparezca un hallazgo nuevo, se corrige en el deck y se actualiza esta
tabla. No se acepta un deck con texto funcional por debajo del piso. En las
láminas `raw` el texto vive en `slide.html`: se sube el atributo `font-size`
del SVG, no se toca el HTML generado. En el mapa, las etiquetas se dimensionan
por CSS en el shell canónico; su escala efectiva es menor que la del `viewBox`.

Los decks abren en **tema oscuro por defecto**. El audit se ejecuta en
ambos temas porque el piso no depende del tema: una etiqueta de 11 px no se
vuelve legible por cambiar el fondo. La única excepción siguen siendo las
fuentes al pie y el chrome.

## Checklist antes de emitir

- [ ] `npm run legibility:audit -- <deck> --include-svg` en 0 (o excepciones
      documentadas).
- [ ] `npm run deck:qa -- <deck> --no-shots` sin overflow en 1366×768 y
      1920×1080, light y dark.
- [ ] Capturas de las láminas de tabla, gráfico y cierre revisadas a 1366×768.
- [ ] Si cambió una regla, actualiza `design-system.md`, `SKILL.md` y
      `bitacora-estilo.md`.
- [ ] Si fusionaste láminas, revisa el footnote ampliado a 12 px y confirma que
      no repite la bajada ni el remate.
