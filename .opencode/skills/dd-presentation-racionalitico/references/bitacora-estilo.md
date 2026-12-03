# Bitácora de estilo

Registro de las decisiones visuales que cambian el sistema. No es un changelog
de contenido: es la memoria de **por qué** una regla existe, para que la próxima
edición no vuelva a introducir el problema.

Formato de cada entrada:

```
## AAAA-MM-DD — Título corto
- Decks: 001, 002…
- Cambio: qué se hizo.
- Motivo: qué problema resolvía.
- Regla: qué documento se actualizó (SKILL, design-system, legibilidad…).
```

---

## 2026-12-03 — Piso de legibilidad de 12 px

- **Decks:** 001–005.
- **Cambio:** se creó `legibility-audit.mjs` y el comando
  `npm run legibility:audit`. Se subieron a 12 px todas las etiquetas
  funcionales que estaban entre 9 y 11.8 px: encabezados y celdas de tabla,
  leyendas, etiquetas de KPI, anotaciones de gráfico, números dentro de barras
  y columnas, notas de método.
- **Motivo:** en proyección, la letra de 9–11 px no se lee. Era el «AI slop»
  que el autor detectó en las primeras láminas: micro-etiquetas, cajas
  «NO CONFUNDIR» y subetiquetas de tabla que no aportaban nada.
- **Regla:** `references/legibilidad.md`; `SKILL.md` §3 regla 24;
  `design-system.md` §3; `AGENTS.md` regla 11.

### Casos concretos

- **002 · lámina 07:** se eliminó la caja «NO CONFUNDIR» (9.6 px + 11.5 px)
  porque repetía el pie y competía con el dato.
- **002 · lámina 14:** las tres anotaciones del gráfico pasaron de `.62rem`
  (9.9 px) a `.75rem` (12 px).
- **002 · lámina 20:** la tabla mensual dejó de usar `<span>` de 6.5 px. Las
  unidades y subetiquetas ahora van inline en el encabezado, a 12 px; se
  acortaron las últimas columnas para que el encabezado respire a 1366 y 1920.
- **002 · lámina 29:** `.opp-cost` y `.opp-foot` subieron a 12 px.
- **005 · lámina 16:** los números de `.rc-column-seg` pasaron de 9.9 px a
  12.5 px.
- **001 · láminas 07, 09, 10, 20, 34, 43:** se agrandaron etiquetas SVG,
  porcentajes, encabezados de tabla y rótulos de ledger; las cuatro
  micro-etiquetas `.ed-kicker` se convirtieron en encabezados `h3` de 1rem.
- **003 · fuentes:** la lista compacta subió a 12 px y sigue cabiendo en cuatro
  columnas.
- **004 y 005:** leyendas, `.hbar-meta`, sharebars y deltas a 12 px.

### Resultado

`legibility:audit` en 0 para 001–005 a 1366×768, excluyendo fuentes al pie y
SVG. `deck:qa --no-shots` sin overflow en los cinco decks, 1366×768 y
1920×1080, light y dark.

---

## 2026-12-03 — Portadas sin footnote

- **Decks:** 003, 004, 005.
- **Cambio:** se eliminaron las notas de portada («Cifras oficiales con corte
  por lámina…», «Todas las fuentes en la descripción.», el dato duplicado de
  005).
- **Motivo:** la portada es tema + período. Una nota meta o un dato repetido
  compite con el titular y envejece mal.
- **Regla:** `deck-spec.md` §2.1; `check-deck.mjs` advierte si una portada lleva
  `.footnote`.

---

## 2026-12-03 — Kickers fuera

- **Decks:** 001 y todos los generados.
- **Cambio:** `titleBlock()` ya no emite kicker ni eyebrow. Se renombraron
  `.unit-kicker` → `.unit-label` y `.choice-kicker` → `.choice-label` porque
  eran etiquetas funcionales, no adornos. Se convirtieron los `.ed-kicker` del
  canónico en `h3` de 1rem.
- **Motivo:** la micro-etiqueta mono sobre el titular es el patrón más repetido
  de AI slop y no aporta información.
- **Regla:** `SKILL.md` §3 regla 19; `design-system.md` §3.1;
  `check-deck.mjs` advierte por cualquier clase `*kicker*`.
- **Nota:** al renombrar la clase, el `deck.json` de 005 seguía usando
  `choice-kicker` y quedó sin estilo. Se migró a `choice-label` y se
  reconstruyó. Por eso, al cambiar una clase del shell, hay que buscar el nombre
  viejo en todos los `deck.json` y en `references/`.

---

## 2026-12-03 — Apertura limpia y cierre sin cita

- **Decks:** 003, 004; checker de todos.
- **Cambio:** se quitaron los `footnote` de las láminas 02 y 03 de 003 y 004
  («Racionalítico · Análisis basado en cifras oficiales», «Cada cifra…»,
  «Comparación justa…»). `check-deck.mjs` ya no exige fuente en las láminas de
  tipo `closing`, `sources` ni `cover`: el cierre remata y la lámina de fuentes
  es la fuente.
- **Motivo:** la apertura 02–06 es fija y va sin microcopy; una nota al pie ahí
  rompe la regla y añade texto que nadie lee. El cierre no aporta datos nuevos.
- **Regla:** `deck-spec.md` §2.1; `check-deck.mjs`; esta bitácora.

---

## 2026-12-03 — 001 sigue canónico

- **Decks:** 001.
- **Decisión:** no se convierte `001` a `deck.json` completo por ahora. El
  canónico es la fuente del shell (CSS, JS, teclado, temas, animaciones) y sus
  47 láminas tienen composiciones a mano que el renderer todavía no cubre:
  unidades con grifo/balde, mapa de La Española, matriz de puntos, cascada de
  pérdidas y factura de 355 kWh.
- **Criterio para revisar:** convertir cuando existan renderers estables para
  esas cinco composiciones y `deck:build` pueda reproducir el HTML sin pérdida
  visual. Mientras tanto, toda mejora genérica se hace en 001 y se hereda a
  002–005 por el shell.
- **Regla:** `plan.md` Fase 8.

---

## 2026-12-03 — 002: datos, gráficos y sobrantes

- **Decks:** 002.
- **Cambio:** fuera la columna «Choque» de la tabla 2017–2026 (los hitos ya
  viven en la línea de tiempo); fuera las micro-etiquetas «01 · ESCALA /
  02 · CRUDO / 03 · COSTO»; la lámina 21 dice «costo importado, 109%» y la
  columna pasa a «Costo imp. ÷ regular»; la 7 declara `140.32/bbl ÷ 42 gal`;
  se eliminó la lámina 29, que repetía 565 / 28.6 / 0.66 de la 28.
- **Motivo:** una idea por lámina y una cifra por lámina. Repetir el mismo
  número con otro diseño no refuerza el argumento; la columna «Choque» duplicaba
  la lámina 23; y «producto refinado» no era la magnitud del 109% (ese es el
  costo importado en RD$/galón).
- **Regla:** `SKILL.md` §3 reglas 26–27; `design-system.md` §3.8; esta bitácora.

---

## 2026-12-03 — 003: citas tapadas y rótulos finales

- **Decks:** 003.
- **Cambio:** se eliminaron las conclusiones que ocupaban `copy.footnote` en
  paneles y statements (10, 22, 29, 33, 34, 28, 36, 37), y volvió a verse la
  cita de `slide.footnote`; se fusionaron 20 remates `note`/`insight` con la
  bajada; se quitaron 6 kickers invisibles; la columna 18 pasó a «PISA vs RD»;
  la lámina 31 se fusionó; la 32 cambió a «El paro golpea a 1.4 millones»
  porque no había métrica de pobreza; y se corrigió la viñeta vacía de la 4
  (`.noir-lines > span`, no `.noir-lines span`).
- **Rótulos finales:** en 11 y 19 los bloques de nombre + valor se pisaban.
  `normalizeSeries()` descartaba `endLabelDy`, así que el ajuste nunca llegaba
  al SVG. Se preservó el campo y, además, `line` ahora separa solo los bloques
  cuando dos series terminan a menos de 28 px de centro. El ajuste manual
  dejó de ser necesario.
- **Motivo:** una conclusión en `copy.footnote` no es una fuente: tapa la cita.
  Un rótulo encima de otro se lee como error. La separación automática evita
  que cada deck dependa de píxeles adivinados.
- **Regla:** `SKILL.md` §3 regla 28; `deck-spec.md` §3.4; esta bitácora.

---

## 2026-12-03 — 004: rangos vacíos, comparación por año y pies de conclusión

- **Decks:** 004.
- **Gráfico vacío:** la lámina 22 usaba `items` y el renderer de `ranges` solo
  leía `rows`; quedaban los ticks y la nota, sin barras. Ahora `rows` sigue
  siendo canónico, `items` se acepta como alias y `spec.mjs` falla si no hay
  ninguno. Un gráfico sin filas es un error, no una advertencia.
- **Comparación por año:** la lámina 14 sumaba puntos por gestión, pero Medina
  tuvo 8 años y Mejía 4. Se pasó a puntos por año (Mejía +5.5, Medina +3.0,
  Abinader −0.5, Fernández −1.3) y el título quedó «Por año, Mejía subió más».
  El total sigue en la tabla 13; el gráfico ya no castiga la duración.
- **Títulos:** la 13 pasó a «Cuatro gobiernos, cuatro resultados» porque la
  tabla no mostraba ninguna regla; la 19 a «De 30.6% a 49.7% en ocho años»
  para no enfocar una sola gestión cuando el gráfico muestra cuatro; y los
  títulos de navegación de 17, 20 y 23 se alinearon con el h2 visible.
- **Pies:** se quitaron los pies que eran deducción o contexto (6, 12, 18, 21)
  y se fusionaron los remates `note`/`insight` de 9, 10, 11, 13 y 14 con la
  bajada. En 18 y 21 se puso una fuente real para que la cifra no quedara sin
  respaldo.
- **Timeline:** los detalles de la 18 se tocaban entre columnas; se acortaron a
  ≤18 caracteres. El renderer no envuelve: si no cabe, se acorta.
- **Audit de títulos:** `visibleTitle()` unía las líneas de `statement`/`toy` y
  medía la suma como un titular de 70 caracteres. Cada línea se renderiza
  aparte; ahora se mide la más larga. Eso eliminó 7 falsos positivos en 002–005.
- **Motivo:** un gráfico vacío y un pie que tapa la fuente son errores de
  lectura, no de estilo. Comparar totales de gestiones desiguales sesga el
  resultado. El audit debe medir lo que se ve, no una concatenación interna.
- **Regla:** `SKILL.md` §3 reglas 29–30; `deck-spec.md` §3.21; esta bitácora.
