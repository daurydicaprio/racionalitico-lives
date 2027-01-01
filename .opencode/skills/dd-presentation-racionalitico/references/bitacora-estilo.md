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

## 2026-12-30 — Deck 002: bloques de lectura para el live (0.18.2)

- Para rankings cortos, `hbars` admite `copy.large: true`, que aplica la
  variante de barra gruesa y etiquetas grandes ya usada en el canónico.
- En el bloque fiscal, cada formato responde a una pregunta distinta:
  línea para la evolución anual, franja para la composición de un total,
  anillo para una proporción y dos cifras grandes para comparar costos.

## 2026-12-30 — Deck 002: edición para transmisión (0.18.0)

- Se conservan la animación de precios y la tabla mensual como pareja:
  la primera muestra el recorrido; la segunda permite leer precios y variaciones.
- Las láminas de explicación conservan un mecanismo o una comparación. El
  detalle semanal, los cálculos y las variantes de una misma comparación pasan
  al guion o a los datos de respaldo.
- Se reducen las tablas históricas y los rankings a los casos que sostienen
  el titular. Se retiran bucles de las barras que solo comparan magnitudes.

## 2026-12-30 — Deck 002: comparación visual y una serie protagonista (0.17.2)

- La 12 usa dos círculos centrados con área proporcional al precio por
  barril y las cifras dentro. El año más reciente lleva el acento.
- La 15 deja una sola serie mensual y dos rótulos directos. La referencia
  histórica va en la bajada para que su etiqueta no se cruce con la línea.
- En la 16 se centran el titular y la bajada; la tabla mantiene su alineación.

## 2026-12-30 — Deck 002: porcentajes por mes y dos barras en pesos (0.17.1)

- La 09 muestra precios y variación frente a enero para cada mes, en dos
  grupos de columnas. Diciembre se destaca en la misma tabla.
- En la 12, la comparación principal usa dos barras con la misma unidad
  (RD$ por barril). La bajada explica qué cambió en el WTI y en el dólar;
  el guion conserva la multiplicación.

## 2026-12-30 — Deck 002: precios visibles y citas breves (0.17.0)

- La 09 conserva los niveles de las cuatro series y reserva los porcentajes
  para la última fila. Se centra el bloque completo, al igual que la línea
  de tiempo de la 18. Las tablas anchas y las barras conservan el eje izquierdo.
- La bajada puede ocupar el ancho útil y la cita breve se separa con espacio
  superior. Ver `design-system.md` §5.46b.

## 2026-12-30 — Deck 002: ritmo y claridad desde la lámina 08 (0.16.0)

- **Deck:** 002 Combustibles RD.
- **Cambio:** la lámina 08 se conserva intacta. La 09 pasa a `monthly` de
  variación acumulada desde enero (12 meses × 4 series: WTI con `hi: true`,
  gasolina EE.UU., RD regular y RD Premium) con `roomy: true`; se elimina la
  lámina 10 (resumen de cuatro filas) porque el presentador ya lo explica. La
  antigua 11 pasa a `raw` con dos paneles separados (costo que sube / costo que
  baja), vasos grandes y tira de tres cifras centrada; la cascada de 12 se
  centra con `center: true`; la 13 pasa a ecuación de factores grande y
  centrada (crudo en dólares +49% × dólar +17% = crudo en pesos +75%, con
  2019→2026); la dona de 14 se centra en variante hero sin líneas laterales; la
  cadena de 15 usa todo el ancho sin paneles laterales. Se corrigen además los
  cuatro hallazgos previos de `title:audit` (19, 20, 22 y 33).
- **Motivo:** los gráficos de las láminas 09–15 tenían columnas, leyendas y
  elementos laterales que competían con la idea; el párrafo y el centrado no
  acompañaban la lectura en vivo. La 09 debía ser una tabla clara mes a mes de
  variación acumulada, no una tabla densa con bloques redundantes; los vasos
  necesitaban separar los dos escenarios y mostrar el subsidio subiendo y
  bajando; la ecuación cambiaria requería cifras legibles; dona y cadena
  desperdiciaban aire o cargaban datos accesorios.
- **Regla:** `design-system.md` §5.5b (`roomy`), §5.44 (`scenario-*`,
  `stat-row`, `fx-equation`, `import-donut--hero`, cadena a ancho completo),
  §5.46b (tabla acumulada); `deck-spec.md` §3.6b y §3.19; `renderers.mjs`
  (`roomy`, `center`); CSS canónico del 001.
- **Consecuencia:** el deck queda en 38 láminas y 68 fuentes, versión 0.16.0,
  emisión prevista 30 dic 2026; sin cambio de portada (miniatura intacta). QA
  1366×768 y 1920×1080, claro y oscuro, sin overflow; `legibility:audit --include-svg`
  sin textos <12 px; `title:audit`, `sources:audit`, `deck:check` y
  `repo:check` sin errores; índice reconstruido.
- **Archivos:** `decks/002-combustibles-en-rd/`;
  `decks/001-sector-electrico/racionalitico-sector-electrico.html`;
  `renderers.mjs`; `design-system.md`; `deck-spec.md`; esta bitácora.

## 2026-12-29 — Fuentes principales en el cierre

- **Deck:** 002.
- **Cambio:** el cierre muestra una selección y mantiene el enlace al listado completo.
- **Motivo:** las 68 fichas juntas excedían el área útil en 1366×768.
- **Regla:** `references/deck-spec.md` §3.14 permite seleccionar los IDs en `slide.source` sin bajar de 12 px.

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

---

## 2026-12-03 — 005: el 45% incluye noviembre y el SVG se mide efectivo

- **Decks:** 005.
- **Dato corregido:** la lámina 9 decía que septiembre y octubre concentraban
  el 45%. La suma es 55+41+31 = 127 sobre 284 = 44.7%: incluye septiembre,
  octubre y noviembre. Se corrigió la bajada y se actualizó el guion.
- **Títulos:** la 11 pasó de «El delito era propiedad, no homicidio» a «El
  robo pesa más que el homicidio»: 17 de 26 casos eran robo, pero 6 sí eran
  homicidio y el título anterior los negaba. La 18 pasó de pregunta a «6,340
  muertes en 27 años»; la bajada ya no repite el total.
- **Sobrantes:** se quitó la columna de población de la 15 (la tasa se lee sin
  ella), los deltas de la 22 (las barras ya comparan 347, 163 y 162), el
  «6,074 del brief» de la 23 y el `note` de la 27. Los pies de 17 y 21 quedaron
  como fuente; el de 21 ya no repite la suma de las barras.
- **Amnistía:** la fuente es de 2011, pero documenta el cambio de categoría
  desde 2009. La cita visible dice «Amnistía 2011, desde 2009» para no atribuir
  a 2011 un cambio que ocurrió antes.
- **Medición SVG:** el audit leía el `font-size` del atributo, no el tamaño
  renderizado. Ahora multiplica por la escala del `getScreenCTM()`; un `10.5`
  en un `viewBox` de 800 dibujado a 1120 px mide 14.7 px. Con la medición
  correcta, 003, 004 y 005 quedaron en 0 y aparecieron 38 hallazgos en 001 y
  92 en 002: eran deuda real, no falsos positivos.
- **Renderer:** los ticks de `line`, `bars`, `waterfall`, `timeline` y los
  valores de serie subieron a 10.5 unidades. Los detalles del waterfall que
  repetían el valor de la barra se eliminaron: el valor ya está arriba.
- **Motivo:** un porcentaje que no cuadra con su suma y un título que niega
  parte de los casos son errores de dato. Un audit que mide el atributo y no
  lo que se ve deja pasar texto ilegible. Los pies son citas, no conclusiones.
- **Regla:** `SKILL.md` §3 reglas 26–30; `legibilidad.md` (medición efectiva y
  baseline SVG); esta bitácora.

---

## 2026-12-03 — 001 y 002: el SVG se corrige a escala final

- **Decks:** 001 (canónico) y 002.
- **Hallazgos:** con la medición efectiva, 002 tenía 92 y 001 tenía 38. No eran
  falsos positivos: el texto de los gráficos se dibujaba a 9.4–11.9 px.
- **002, láminas `raw`:** los 92 hallazgos estaban en 7, 11, 14, 17, 18, 19 y
  el mapa 22. Se subió el `font-size` en `deck.json` según la escala de cada
  `viewBox`: 12.5 en las láminas 7, 11, 14 y 19; 12 en la 17; 10 en la 18,
  donde el SVG ya se dibuja a 1.26×. La 19 necesitó separar «PROY. DIC» del
  valor proyectado.
- **001, láminas canónicas:** la 24 pasó sus fechas de 10.5 a 11.5; la 27 subió
  el eje de 9.5 a 10 y la unidad «kWh» dentro de las barras de 7.5 a 10; la 30
  sus detalles de 8.5 a 9; la 31 el 4,737 de 10 a 10.5; la 32 se alineó con la
  19 de 002.
- **Mapa:** las etiquetas de países, los números y «RD» se dimensionan por CSS
  en el shell canónico. A 13.5 px el audit las mide 12.1 px efectivos. No se
  tocó el renderer porque el mapa solo existe en 002.
- **Resultado:** los cinco decks quedaron en 0 con `--include-svg`, sin overflow
  a 1366×768 ni a 1920×1080, en light y dark.
- **Motivo:** el piso de 12 px no admite excepciones para gráficos. Un texto de
  9 px en el `viewBox` puede parecer correcto en el JSON y verse ilegible en la
  lámina. La única medida válida es la renderizada.
- **Regla:** `SKILL.md` §3 reglas 31–32; `legibilidad.md` (baseline SVG en 0);
  esta bitácora.

---

## 2026-12-03 — Coherencia de sistema: apertura, cierre, tema y mapa

- **Decks:** los cinco (001 canónico y 002–005 generados).
- **Tema:** todos abren en oscuro. `theme: "dark"` en `deck.json`, default en
  `spec.mjs` y `new-deck.mjs`, y `<html data-theme="dark">` en 001. El light
  sigue disponible con `T` y con paridad real; no se persiste.
- **Método (03):** se copió el tratamiento del canónico a 002–005. Primera
  línea `tone: "dim"`, segunda en tinta, última en rojo. Antes, 002 usaba tres
  preguntas y 004/005 tenían variantes; ahora es el mismo texto y el mismo
  peso en todos.
- **Toy' Jalto (04):** cuatro líneas exactas en todos: manipulación, datos
  sesgados, mentiras viles, ignorancia colectiva. 005 tenía una variante
  («sin expediente…») y se alineó al canónico.
- **Posverdad (06):** sin footnote visible en todos. Las fuentes MIT 2018 y
  UNESCO 2023 se declaran en `sources` y se citan dentro de la lámina. 005 no
  las tenía y se añadieron.
- **Cierre:** se insertó/actualizó «Piensa. Verifica. Decide.» antes del logo y
  de las fuentes en 002–005, con el pie
  `Racionalítico · <shortTitle> <período>. Cada cifra de este deck se puede
  rastrear en FUENTES.md.` El orden queda fijo: prescripción → logo → fuentes.
- **Mapa:** se separó en `assets/shared/map-la-espanola.svg` (base limpia) y
  `map-la-espanola-choques.svg` (capa de flechas). 004 usa solo la base con su
  propia explicación; 001 conserva las flechas porque explican el choque y la
  factura. La geometría sigue pendiente de regeneración.
- **Biblioteca:** se creó `references/visual-library.md` (paleta, márgenes,
  tipografía, recetas de gráficos, animaciones y assets) y plantillas SVG en
  `assets/charts/`. El objetivo es que un deck futuro no invente estilos: los
  copie del catálogo.
- **Índice:** regla explícita en `SKILL.md`: todo deck nuevo debe aparecer en
  `site/index.html` tras `npm run site:build`. El índice se genera desde
  `decks/`, no se edita a mano. El rediseño y el subdominio quedan en
  `plan.md`, Fase 9.
- **Motivo:** el autor construyó cada deck por separado y el sistema se estaba
  bifurcando. La apertura, el cierre y el tema son la identidad del proyecto;
  el mapa y los gráficos son piezas reutilizables, no copias.
- **Regla:** `SKILL.md` §3 reglas 9 y 33–35, §3.1, §4, §8; `design-system.md`
  §5.11, §5.24 y §5.24b; `visual-library.md`; esta bitácora.

---

## 2026-12-04 — Integridad de cifras, títulos y gráficos (001)

- **Deck:** 001 Sector Eléctrico, 47 láminas.
- **Títulos:** el auditor leía `data-title` con un regex que cortaba la etiqueta
  en `data-key=">"` y no veía el `<h2>` renderizado. Se cambió a un parser de
  `<section>` que respeta comillas y audita el texto visible. Aparecieron 9
  títulos con dos puntos (13, 14, 18, 23, 24, 31, 37, 42, 44); se reescribieron
  en voz llana. El auditor queda como puerta: 0 hallazgos.
- **Subsidio:** convivían `RD$98.1B`, `RD$118–121B`, `RD$160–170B` y
  `RD$165B`. Se fijó el total combinado en `~RD$170B` (eléctrico ~RD$121B +
  combustibles ~RD$50B ≈ 171B) y se actualizaron 34, 35, 36, 41, 44, `guion.md`
  y `FUENTES.md`. El promedio diario se corrigió a `RD$331.5 MM`
  (98,132.8 ÷ 296) y se documentó la discrepancia con el titular de prensa.
- **Denominadores:** 38 usaba `3.3M` clientes en el título pero `3,033,945`
  facturados en el cálculo del 3%. El título pasó a `3.03 millones de clientes
  facturados`. 42 pintaba 20/100 puntos para `<20%`; ahora pinta 19/100.
- **Timelines:** 12 y 18 espaciaban hitos por igual. Se reconstruyeron con
  distancia temporal proporcional; la 18 añade un `CORTE` visible y rotula
  `5 años y 7 meses` para el tramo 2013–2019.
- **Gráficos que no respondían la pregunta:** 29 usaba una línea de WTI para
  hablar de refinación; se sustituyó por una barra de composición 79/21
  (importado refinado vs Refidomsa). 31 añadió leyenda sólido/punteado para la
  proyección oct–dic. 24 cambió el último punto por una banda 15.8–17.4¢ para
  2022–26 y rotuló `desde 2019: +22.7%`.
- **Aritmética:** 08 mostraba `750 W × 8 h × 30 días ≈ 150 kWh`, que da 180.
  Se corrigió a `625 W` promedio y se explicó el caso de 750 W nominales.
- **Líneas decorativas:** se eliminó `.red-rule` de 01 y 40, y el kicker
  `REFLEXIÓN` de 40. La jerarquía queda en tamaño, peso, color y espacio.
- **Tipografía:** se quitaron `Inter` y `JetBrains Mono` no cargados. El stack
  del sistema es explícito y el checker ya no advierte. El deck sigue offline.
- **Auditoría:** `title:audit` 0; `legibility:audit --include-svg` 0;
  `check-deck` sin errores (queda el aviso estático de escalas SVG, mitigado
  porque la medición efectiva está en 0).
- **Motivo:** un deck puede verse bien y aun así contradecirse. La regla no es
  “que pase el checker”, sino que cada cifra tenga un denominador, una base y
  un total consistentes en todas sus apariciones.
- **Regla:** `chart-library.md` §4.1; `design-system.md` §3 y §5.4;
  `legibilidad.md`; `audit.md`; esta bitácora.

---

## 2026-12-04 — El total sube, la comparación baja y la culpa se reparte (001)

- **Deck:** 001 Sector Eléctrico, 50 láminas.
- **Factura 26:** el total pasó a rojo y sube con `count-up`
  (`data-to="2950.03"`, `data-dur="1700"`); el “costo sin subsidio” quedó en
  gris y la barra 52.9/47.1 sin párrafo explicativo. **Motivo:** el ojo debía
  aterrizar en lo que paga el usuario y no en una explicación redundante.
  **Regla:** un solo dato protagonista por tarjeta; el secundario se atenúa, no
  se elimina.
- **Comparación regional 27–28:** se usó el mismo patrón `.hbars` para tarifa y
  pérdidas, con RD en acento. **Motivo:** comparar sin que el lector reaprenda
  el gráfico; el acento marca la posición propia, no decora.
  **Regla:** en comparaciones internacionales, el país propio va en acento y el
  resto en `--muted`/`--text`; el % del ingreso vive en la leyenda de la fila.
- **Contrafactual 29:** tres preguntas en columnas, no una línea de tiempo.
  **Motivo:** repartir la culpa sin convertirla en un solo causal;
  “Toy' Jalto” cierra con PLD y Fuerza del Pueblo. **Regla:** un contrafactual
  se presenta como pregunta, no como afirmación; la serie del deck manda sobre
  la cifra de conversación (30.6% → 36.5%, no “~10 puntos”).
- **Refinería 33:** barra 79/21 + tres tarjetas (capex, demanda, inversión de
  seguimiento). **Motivo:** traducir una decisión de hace 20 años a una cifra
  comparable con el subsidio (7.8 años). **Regla:** cuando una lámina cuantifica
  una inversión, debe incluir el costo de no hacerla y una equivalencia con el
  gasto corriente.
- **Consistencia 32/33:** se unificaron consumo (145–150k bpd), importado
  (115–120k), capex (US$3.6–6.0B) y tiempo (5–7 años). **Motivo:** dos láminas
  contiguas no pueden dar cifras distintas de la misma refinería.
  **Regla:** toda cifra que aparezca en dos láminas se define una vez en
  `FUENTES.md` y se copia; no se recalcula con otro supuesto.
- **Legibilidad:** 0.72 → 0.75 rem en 8 etiquetas; SVG 10.5 → 12 px en 41.
  **Motivo:** el piso de 12 px también aplica a etiquetas dentro de SVG.
  **Regla:** `legibilidad.md`; `legibility:audit --strict` como puerta.
- **Auditoría:** `title:audit` 0; `legibility:audit --strict` 0; `check-deck`
  50 láminas sin errores; QA visual de 26, 27, 28, 29 y 33 a 1366×768 y
  1920×1080, light y dark, sin overflow.
- **Regla:** `deck-map.md` §1 y §5; `design-system.md` §7; `legibilidad.md`;
  `chart-library.md`; `audit.md`; esta bitácora.

---

## 2026-12-04 — El panel también cambia de tema y la factura se vuelve tabla (001)

- **Panel 19:** el fondo de acento ahora se invierte con el tema: rojo con tinta
  `#111` en oscuro, negro con tinta `#F9F9F9` y remate en `--accent` en claro.
  Las tres métricas usan un solo fondo translúcido (`--panel-card`), sin bordes
  ni recuadros de colores distintos. **Motivo:** el panel era la única lámina
  que no respondía al cambio de tema y los recuadros mezclaban tres
  transparencias. **Regla:** `design-system.md` §5.20; toda lámina con fondo
  propio debe tener versión clara y oscura.
- **Título y subtítulo 19:** se corrigió la cronología. La emergencia global
  duró 3a 3m 5d (30 ene 2020 → 5 may 2023); las restricciones en RD, 1a 10m 28d
  (19 mar 2020 → 16 feb 2022); el estado de emergencia, 1a 2m 21d. **Motivo:** el
  subtítulo anterior decía que las restricciones llegaban a mayo 2023, cuando
  terminaron en febrero 2022. **Regla:** una fecha de cierre no se estira para
  que combine con el titular; se corrige el titular.
- **Odebrecht 23:** se añadió una cronología tipográfica 2016 → 2021 → 2024.
  **Motivo:** la lámina tenía cifras y comparación internacional, pero ninguna
  forma que mostrara el arco judicial. **Regla:** cuando una lámina denuncia una
  impunidad, debe mostrar el recorrido, no solo el resultado.
- **Título 25:** se puso el acento en “precio del kWh”.
  **Motivo:** el patrón del deck es que el concepto central del titular lleve
  acento; 25 era el único título grande sin él.
- **Factura 26:** título y bajada centrados; la tarjeta y la barra siguen
  alineadas a la izquierda. **Motivo:** el encabezado centrado separa la
  presentación personal del detalle numérico sin desalinear la tabla.
  **Regla:** centrar un subtítulo con `max-width` exige `margin-inline: auto`;
  `text-align: center` solo centra el texto dentro de una caja que sigue
  pegada a la izquierda.
- **Región 27:** la comparación pasó de barras de tarifa a una tabla de cinco
  columnas: país, tarifa, energía de 355 kWh, vs. RD y peso en el ingreso.
  **Motivo:** el usuario pedía el costo de su factura en cada país y la energía
  activa relativa, no solo la tarifa. **Regla:** una comparación internacional
  que involucre una factura concreta se resuelve con tabla, no con barras.
  La fila de RD usa la energía real de la factura (13.2¢/kWh) y la razón 1.00×;
  el peso usa la factura total (5.4%).
- **Auditoría:** `title:audit` 0; `legibility:audit --strict` 0; `check-deck`
  50 láminas sin errores; QA 19, 23, 25, 26 y 27 a 1366×768 y 1920×1080, light
  y dark, sin overflow.
- **Regla:** `deck-map.md` §1 y §5; `design-system.md` §5.20; `audit.md`;
  `guion.md`; esta bitácora.

---

## 2026-12-05 — Centrado selectivo, una línea y aire entre datos

- **Decks:** 001.
- **Cambio:** se pulieron las láminas 07, 18, 19, 20, 24, 25, 30 y 33–37,
  39–44, 47–48. Se añadieron `.stage--center`, `.title--wide`,
  `.statement--one-line`, `.scenario-*`, `.import-donut`, `.fmi-*`,
  `.pc-cards`, `.diner` y `.anim-bar`; `.stage--data .title` pasó de 34ch a
  48ch.
- **Motivo:** varias láminas con el gráfico como protagonista tenían el título
  a la izquierda y flotaban sobre un gráfico centrado; otras partían el
  titular en dos líneas por un ancho máximo heredado. Al mismo tiempo, la
  bajada repetía cifras del titular y del remate, y el detalle metodológico
  competía con el dato.
- **Regla:** `SKILL.md` reglas 15, 20, 36–38; `design-system.md` §4 y §5.44;
  `legibilidad.md` (piso sin cambios). El centrado es una decisión de
  composición, no un default: tabla y muchas series se quedan a la izquierda.

### Casos concretos

- **07 · unidades:** se quitaron «por segundo», «energía acumulada» y las
  equivalencias; los rayos, el rayo de la batería y la carcasa ahora animan.
- **18 · Punta Catalina:** «U1/U2» → «Unidad 1/2»; tarjetas `.pc-cards`;
  remate centrado; «O A» → «O AL SUBSIDIO».
- **20 · 2019/2020/2026:** la columna 2026 se resalta con `.col-hi`.
- **25 · origen del kWh:** el gráfico de costo real va primero y centrado; los
  cuatro pasos quedan debajo con copy corto.
- **30 · contrafactual:** tarjetas de escenario con barras y puntos animados;
  se eliminó el kicker y el texto pasó a `.scenario-title`.
- **33 · refinación:** una sola barra continua con `clipPath` (sin costura),
  centrada, con tres datos y menos copy.
- **34 · refinar todo:** dona 79/21 animada; se eliminó el recuadro que
  repetía los galones del subtítulo.
- **36 · petróleo vs gasolina:** una sola leyenda bajo el gráfico
  («ENE–SEP real · US$4,737M» / «OCT–DIC proyectado · US$1,580M»); la nota de
  la tabla pasó al footnote. La proyección superior son bloques animados.
- **37 · gasolina:** titular en una línea («La gasolina premium subió 24.8% en
  lo que va de 2026»); la bajada ya no repite las dos cifras.
- **39 · subsidio diario:** se quitó la barra de composición repetida; el
  acumulado sube con count-up; una sola proyección (~RD$121,000M); remate de
  una línea y barra del 1.9% animada.
- **40 · amortiguar:** la pregunta retórica va en blanco, no en rojo, para
  bajar la saturación.
- **42 · equivalencia:** título, bajada, gráfico y leyenda centrados; la
  bajada resume los tres equivalentes.
- **43 · reclamos:** titular en una línea y márgenes reducidos; la nota
  metodológica pasó al footnote.
- **44 · restaurante:** las 100 cabecitas entran en cascada, luego las 3 que
  reclaman y al final la que tiene razón; más aire entre columnas.
- **47 · focalizar:** rejilla FMI con puntos animados y propuestas en tarjetas;
  «8 de cada 10» va debajo, centrado y con ancho máximo.
- **48 · las 3 EDE:** se eliminó la tabla y los KPI repetidos; la caja pasó a
  la leyenda de cada barra y el remate corrigió «2.1 veces más» por «2.1
  veces».

---

## 2026-12-05 — Serie de pérdidas MEM y tres láminas de balance

- **Decks:** 001.
- **Cambio:** se corrigió la serie de pérdidas contra el MEM de agosto de 2026:
  2019 29.6%, 2020 36.8%, 2025 41.0%, 2026 39.2% de energía y 42.0% de caja.
  Se recalcularon el costo real (26.0¢), la cascada de pérdidas (RD$53.2B;
  +RD$2.4B volumen y +RD$18.7B precio) y todas las láminas afectadas. Se
  insertaron tres láminas tras la matriz: **23 `q` Gracias Danilo por Punta
  Catalina**, **24 `r` Lo que Danilo dejó en agosto de 2020** y **25 `k` Más
  capacidad, más renovables y más subsidio**. El deck pasó de 51 a 54 láminas.
- **Motivo:** la tabla anterior usaba una pérdida total derivada de un CRI
  acumulado (30.6% / 36.5% / 43.9%) que no coincidía con el CRI oficial del
  MEM. La serie correcta es año móvil a agosto y debe citarse así. Además, el
  contraste de gestión necesitaba separar tres ideas que estaban mezcladas en
  la matriz y en Odebrecht: lo que se heredó, lo que se construyó y lo que
  cambió en seis años.
- **Regla:** `FUENTES.md` §3 y §20; `guion.md` §2 y §3; `deck-map.md` §1, §3.9 y
  §4; `design-system.md` §5.44 y §6.5; `audit.md`; `deck.json` 0.9.8. La serie
  de pérdidas y el CRI se citan **año móvil a agosto**; compra y abastecimiento
  siguen **ene–ago**. No volver a derivar la pérdida total de un CRI acumulado
  distinto del oficial.

### Casos concretos

- **09 · siglas:** pérdidas MEM 39.2% y pérdida total 42.0%; las mini barras
  conservan la marca de 2019.
- **10 · serie anual:** 2019 29.6%, 2020 36.8%, 2025 41.0%, 2026 39.2%/42.0%;
  footnote aclara el corte año móvil.
- **20 · tabla trianual:** pérdidas MEM +12.2 pp y pérdida total +12.4 pp;
  ya no se usa +13.2/+13.3.
- **28 · origen del kWh:** costo real 26.0¢ y Estado cubre 8.3¢.
- **38 · cascada:** 2026 RD$53.2B; el precio explica RD$18.7B y el volumen
  RD$2.4B.
- **23 · Punta Catalina:** tres tarjetas (752 MW, US$1,945M de contrato,
  US$3,276M desembolsado) y remate +68.4%; no repite la timeline de la 18.
- **24 · herencia 2020:** KPI strip sin bordes con 33.1%, 36.8% y US$578.6M;
  el footnote añade PIB, pobreza, deuda con generadores y capacidad de 2018.
- **25 · balance:** dos columnas MEJORÓ / NO MEJORÓ; el remate evita celebrar
  solo la capacidad o condenar solo el subsidio.

---

## 2026-12-06 — Pulido de 14, 31, 37, 41, 47 y 50

- **Decks:** 001.
- **Cambio:** la 14 centró el titular; la 37 quitó la rotación CSS del SVG para
  que el «79%» quede horizontal; la 41 completó el titular como «El subsidio
  tiene tres causas, no una»; la 47 cambió la entrada de la figura final; la 50
  redujo el remate a una línea y dejó el acento solo en la primera frase.
- **Motivo:** los títulos partidos, los números girados y los remates en dos
  líneas rompen la lectura en vivo. En la 48, escalar el icono completo separa
  la cabeza del cuerpo y parece un error de dibujo.
- **Regla:** los iconos compuestos (persona, vaso, edificio) no se escalan para
  animarse: se animan con opacidad y desplazamiento, o se escala un contenedor
  que no deforme las partes. Los donuts no llevan `transform: rotate()` en el
  SVG si los segmentos ya traen su propia rotación. `FUENTES.md` §21; `guion.md`
  §2–§3; `deck-map.md` §3.20, §3.21 y §3.26; `audit.md`.

### Casos concretos

- **15 · 2019 vs 2020:** titular centrado y ancho completo; el gráfico no se
  movió.
- **32 · contexto metodológico:** se rehízo el esquema: tres tarjetas sin borde,
  cifra grande y una sola línea; el detalle pasó al footnote. Se conserva el
  colon por copy explícito del autor; sigue siendo el único hallazgo de
  `title:audit`.
- **38 · refinar todo:** el «79%» del donut queda horizontal y centrado.
- **42 · tres presiones:** titular completo; tres círculos en vez de columnas
  de texto.
- **48 · restaurante:** la figura final entra sin `scale()`; se conserva el
  contraste sólido/hueco.
- **51 · focalizar:** una sola línea de remate, acento solo en «Ocho de cada
  diez pesos»; sin KPI strip ni párrafo secundario.

---

## 2026-12-06 — Índice editorial con la primera lámina

- **Decks:** todos.
- **Cambio:** `site/index.html` pasó de una rejilla de tarjetas con mucho texto
  a un índice editorial: miniatura 16:9 de la primera lámina, número, título
  corto, período, láminas y estado. Oscuro por defecto con toggle claro. Sin
  descripciones largas, sin tags y sin decoración.
- **Motivo:** la portada de cada deck ya es la mejor vista previa; el índice
  debe mostrar la obra, no repetir el guion. Menos texto, más jerarquía y una
  tarjeta destacada para el deck 000.
- **Regla:** la miniatura es la primera lámina, se genera con
  `npm run thumbs:build`, se versiona en `assets/thumbs/` y `site:build` solo la
  copia. Si cambia una portada, se regenera. No se generan en CI porque Pages
  no tiene Chromium.

---

## 2026-12-06 — Biblioteca de iconos de línea

- **Decks:** todos.
- **Cambio:** nace `assets/icons/` con 30 iconos SVG de línea en comida,
  energía y economía. Grid 24×24, trazo 1.75, remates redondos y
  `currentColor`. Manifiesto `icons.json`, sprite `sprite.svg`, catálogo
  navegable `preview.html` y comando `npm run icons:build`.
- **Motivo:** las láminas necesitan pictogramas pequeños y consistentes, no
  emoji ni ilustraciones improvisadas. Un icono de línea hereda el color del
  texto, se lee a 20 px y no obliga a mantener una variante por tema.
- **Regla:** el icono acompaña una etiqueta o un dato; no la sustituye. Se
  inyecta una vez como `<symbol>` y se usa con `<use href="#i-nombre">`. El
  color se hereda del contenedor; dentro del SVG no hay hex, `rgb()` ni
  `var(--…)`. Se revisa a 20 px en dark y light. Un icono por idea; una fila
  de pictogramas no es una lámina.
- **Criterio:** comida con formas cerradas y reconocibles; energía con objetos
  del sistema eléctrico; economía con dinero, precio y decisión. Nada de
  rellenos, sombras, degradados ni texto dentro del SVG.
- **Archivos:** `assets/icons/README.md`, `icons.json`, `sprite.svg`,
  `preview.html`, `assets/icons/{comida,energia,economia}/`,
  `scripts/build-icons.mjs`, `design-system.md` §5.11b y
  `visual-library.md` §6.3.

---

## 2026-12-06 — Lámina constante «¿Qué es la verdad?»

- **Decks:** todos.
- **Cambio:** se añade la lámina **04 `¿` ¿Qué es la verdad?** a la apertura
  fija, entre Método (03) y Toy' Jalto (05). Es un panel de acento a sangre
  completa con comilla tipográfica de marca de agua, línea grande, explicación,
  remate y cita a Nietzsche al pie. Se implementa como tipo propio `truth` en
  `deck.json` para que `deck:check` la exija y valide su copy.
- **Motivo:** el deck no vende certezas. Toda cifra tiene un marco y el
  objetivo es investigar, comparar y decidir, no ganar la discusión. La lámina
  baja la guardia antes del manifiesto y evita que el dato se lea como dogma.
- **Copy canónico:** `No hay hechos sin mirada.` · `Lo que diría Nietzsche: para
  él, el “dato” no habla por sí solo. Alguien decidió qué medir, cómo medirlo,
  qué dejar fuera y cómo presentarlo. Por eso, incluso un dato estadístico ya
  lleva dentro una interpretación previa. No hay hechos, solo interpretaciones;
  no es que todo valga igual: es que toda cifra tiene un marco.` · `Verifica,
  compara y decide.` · pie `Friedrich Nietzsche, fragmentos póstumos
  (1886–1888).` No se adapta al tema ni se acorta.
- **Regla:** en oscuro, rojo con tinta negra; en claro, negro con tinta blanca.
  `goTo()` activa `body.on-accent` también para `.slide--truth`, así el chrome
  y el logo cambian a la tinta correcta. La comilla es marca de agua, no
  decoración: no compite con la línea grande.
- **Consecuencia:** la apertura pasa de 01–06 a **01–07** y todo lo que venía
  después se renumera +1. El 001 queda en **55 láminas**, versión `0.9.10`;
  los decks 002–007 reciben la misma lámina en la posición 04.
- **Archivos:** `decks/001-sector-electrico/racionalitico-sector-electrico.html`,
  `deck.json`, `guion.md`; `scripts/lib/renderers.mjs`,
  `scripts/check-deck.mjs`, `references/deck.schema.json`;
  `SKILL.md`, `design-system.md` §5.20b, `deck-spec.md` §3.4b,
  `slide-snippets.md` §3a, `deck-map.md` §3.16, `narrative.md` §0 y
  `AGENTS.md`.

---

## 2026-12-06 — Verdad ampliada y área segura vertical

- **Decks:** todos.
- **Cambio:** la explicación de la lámina **04** se amplía para decir que el
  dato no habla solo: alguien decide qué medir, cómo medirlo, qué dejar fuera y
  cómo presentarlo. Se conserva el cierre de Nietzsche y la idea de que toda
  cifra tiene un marco. El copy sigue siendo canónico y `deck:check` lo exige.
- **Cambio visual:** `.slide` pasa a un padding vertical simétrico
  `clamp(64px, 8vh, 96px)`. El topbar y los dots viven dentro de ese margen; el
  contenido se centra y deja el mismo aire arriba y abajo. En la 04 se elimina
  el `padding-bottom` asimétrico de `.truth` y la comilla arranca debajo del
  topbar para no chocar con el logo.
- **Motivo:** el autor recorta la parte superior e inferior en sus transmisiones.
  Si el contenido invade esos márgenes, el recorte se lo come. Las láminas
  densas deben compactar la tabla o el interlineado, no reducir la letra ni
  pegarse al chrome.
- **Caso 31 · La luz en la región:** se conserva la tabla y su jerarquía; solo
  se compacta el alto de fila en pantallas bajas (`4px` vertical) y se ajusta el
  margen superior de la tabla para que el titular no toque el topbar.
- **Archivos:** `decks/001-sector-electrico/racionalitico-sector-electrico.html`;
  `deck.json` de 000–007; `scripts/check-deck.mjs`;
  `scripts/lib/spec.mjs`; `references/design-system.md` §5.12 y §5.20b;
  `references/slide-snippets.md` §3a; `references/deck-spec.md`;
  `references/deck-map.md`; `references/narrative.md`; `SKILL.md`.

---

## 2026-12-06 — Timeline 19 sin solape y contrafactual 34 reorganizado

- **Deck:** 001 · Sector Eléctrico RD.
- **19 · Punta Catalina:** el tramo final del timeline juntaba «Unidad 2 en
  línea» con «Inauguración» y la palabra «CORTE» tocaba el primer hito. Se
  acortaron los hechos a «Unidad 1» y «Unidad 2», se eliminó «CORTE» (las dos
  diagonales ya marcan el corte) y se conservó el detalle en las fechas y el
  `aria-label`. Ninguna etiqueta baja de 12 px.
- **34 · ¿Y si la cobranza…?:** las tres tarjetas de hipótesis mezclaban
  unidades y no se leían como un argumento. Se sustituyeron por `.blame-grid`:
  barras de pérdida total 2019 `29.6%`, 2020 `36.8%`, 2026 `42.0%` con el
  gobierno de cada año; a la derecha, abastecimiento `87.2% → 96.5% → 97.8%` y
  los cuatro choques externos. El remate reparte la culpa sin la frase “Toy'
  Jalto con PLD y Fuerza del Pueblo”, que se leía como apoyo partidario.
- **Regla nueva:** en un timeline, si dos hitos caen cerca se acorta el hecho o
  se usa una segunda fila; no se reduce la letra. En una comparación, cada
  barra declara su escala y no mezcla métricas.
- **Archivos:** `decks/001-sector-electrico/racionalitico-sector-electrico.html`;
  `decks/001-sector-electrico/guion.md`; `references/deck-map.md` §3.29;
  `references/design-system.md` §5.10 y catálogo; `references/slide-snippets.md`
  §7 y §7b.

## 2026-12-06 — Lámina 51 simétrica y sin letra pequeña que repita

- **Deck:** 001 · Sector Eléctrico RD.
- **51 · Focalizar Subsidios:** el gráfico pasó a la derecha y las tres
  propuestas a la izquierda, en dos columnas iguales y centradas en vertical.
  Se eliminó el `<` de la cifra grande (`20%`), se quitó el caption «del gasto
  en subsidios…» porque repetía la lectura y se movió al footnote, y se
  eliminaron los rótulos «Qué dice el FMI» y «Qué proponen» porque el titular y
  la bajada ya los dicen.
- **Motivo:** la lámina tenía tres capas de texto para el mismo dato y el
  caption diminuto no aportaba nada junto al número grande. El autor lo
  detectó como patrón recurrente: letra pequeña que repite el párrafo, la
  fuente o la leyenda.
- **Regla nueva:** `SKILL.md` regla 40; `references/legibilidad.md`
  prohibiciones y §Gráficos; `design-system.md` catálogo `.fmi-grid`.
- **Archivos:** `decks/001-sector-electrico/racionalitico-sector-electrico.html`;
  `decks/001-sector-electrico/guion.md`; `references/deck-map.md` §3.21.

## 2026-12-06 — Reducción 55 → 46 y láminas absorbidas

- **Deck:** 001 · Sector Eléctrico RD.
- **Cambio:** se retiraron nueve láminas que repetían un dato o una idea y se
  conservaron las de gráfico más fuerte. Quedaron 46: 18 Punta Catalina absorbe
  el sobrecosto auditado en una tarjeta y el detalle en el pie; 32 Refinar
  absorbe la dona 79/21 y el plazo de 5–7 años; 39 Analogía absorbe la rejilla
  de reclamos; 27 La luz en la región absorbe el perfil de 355 kWh, el umbral de
  700 kWh y «tarifa ≠ servicio»; 31 Curva Dólar absorbe la comparación 2020–2026;
  29 comprime los cuatro choques a una línea; 22 Balance conserva la herencia de
  2020. Se retiraron las láminas de lo complejo (18), la tabla de tres cortes
  (21), la segunda de Punta Catalina (24), la herencia como lámina suelta (25),
  el contexto metodológico (32), la refinación duplicada (37), amortiguar (44),
  equivalencia de obras (46) y donas de reclamos (47).
- **Motivo:** el autor detectó el mismo dato dos veces —refinación, Punta
  Catalina, reclamos y subsidio— y pidió priorizar los gráficos bonitos sin
  sobrecargar las supervivientes. La reducción también baja el riesgo de
  contradicción entre láminas y acorta la emisión.
- **Regla nueva:** `SKILL.md` regla 10 («cada dato vive en una sola lámina»);
  `references/legibilidad.md` §Fusiones; `references/deck-map.md` con 46 filas y
  rangos 1–10, 11–19, 20–28, 29–37, 38–46; `guion.md` §4 con la trazabilidad de
  los nueve recortes.
- **Archivos:** `decks/001-sector-electrico/racionalitico-sector-electrico.html`;
  `decks/001-sector-electrico/guion.md`; `deck.json` (0.9.14);
  `FUENTES.md`; `references/deck-map.md`; `references/design-system.md`;
  `references/legibilidad.md`; `SKILL.md`.

## 2026-12-07 — Cloudflare Pages reemplaza a GitHub Pages

- **Decks:** todos.
- **Cambio:** el sitio generado pasa de `site/` a `public/`. Cloudflare Pages
  construye con `npm run site:build` y publica `public/` en
  `https://racionalitico.daurydicaprio.com/`. Se retira
  `.github/workflows/pages.yml`; GitHub queda solo para CI y releases.
- **Motivo:** un único destino de publicación, con dominio propio y build
  configurado en el panel. GitHub Pages seguía publicando una copia paralela y
  las URLs canónicas apuntaban al destino viejo.
- **Regla:** `public/` se ignora en git y `repo:check` lo vigila. El índice
  conserva su estructura interna; por eso «← INICIO» sigue siendo `../../`.
  El build se configura en el panel de Cloudflare Pages (`npm run site:build`,
  salida `public/`); no se usa Wrangler ni un archivo de configuración en el
  repo.
- **Consecuencia:** `build-site.mjs` escribe en `public/`; `.gitignore`,
  `repo-check.mjs`, `package.json`, README, plan, docs y releases apuntan al
  dominio nuevo.
- **Archivos:** `scripts/build-site.mjs`, `scripts/repo-check.mjs`;
  `.gitignore`, `package.json`, `README.md`, `AGENTS.md`, `plan.md`,
  `docs/estructura.md`, `docs/publicacion.md`,
  `.github/workflows/release.yml`.

## 2026-12-07 — El índice abre en pestaña nueva y el deck vuelve a casa

- **Decks:** todos (001 canónico y 000, 002–007 generados).
- **Cambio:** las tarjetas del índice abren el deck en pestaña nueva
  (`target="_blank" rel="noopener"`) con aviso para lectores de pantalla. El
  chrome del deck gana «← INICIO» como primer elemento de `.slide-meta`, con
  `href="../../"` y `aria-label`, para volver al índice desde cualquier lámina.
- **Motivo:** abrir un deck reemplazaba el índice y no había regreso sin usar el
  historial del navegador. La pestaña nueva conserva el índice y el enlace
  devuelve a la home desde la presentación.
- **Regla:** el enlace vive en el shell canónico (001); los decks generados lo
  heredan al reconstruirse. Es un `.ui-btn` con `text-decoration: none`, así que
  respeta el chrome invertido de las láminas de acento. El tema del índice no
  se propaga: el deck abre en oscuro por la regla 33.
- **Consecuencia:** `build-site.mjs` emite el `target` y el `.sr-only`; el
  canónico añade el ancla y el ajuste de `.ui-btn` para enlaces.
- **Archivos:** `scripts/build-site.mjs`;
  `decks/001-sector-electrico/racionalitico-sector-electrico.html`; `SKILL.md`;
  `references/design-system.md`; `docs/publicacion.md`.

## 2026-12-07 — La verdad gana jerarquía y acento propio

- **Decks:** todos (001 canónico y 000, 002–007 generados).
- **Cambio:** la lámina 04 se reordena a **titular → explicación → línea de
  cierre → remate**. El titular pasa de versalitas pequeñas a gran tamaño
  (`¿Qué es la verdad?`). La frase `Ningún dato habla solo.` baja al final como
  conclusión y usa un acento propio. El cuerpo se acorta y sale Nietzsche del
  cuerpo; el pie conserva la cita. La comilla baja a
  `top: clamp(24px, 5vh, 52px)` y comparte el color de acento.
- **Motivo:** con el titular pequeño y todo en rojo y negro, la frase media se
  perdía y la lámina no tenía una conclusión clara. Separar el remate y dar a la
  frase un color de acento la vuelve legible sin romper el panel a sangre.
- **Copy canónico:** `¿Qué es la verdad?` · `Una cifra cambia de sentido según
  qué se mide, con qué se compara y qué se deja fuera. El contexto importa.` ·
  `Ningún dato habla solo.` · `Verifica, compara y decide.` · pie `Friedrich
  Nietzsche, fragmentos póstumos (1886–1888).`
- **Regla:** en oscuro, rojo `#E52421` con tinta negra y acento crema `#FFF6EE`
  para `Ningún dato habla solo.` y la comilla; en claro, negro `#111111` con
  tinta blanca y acento coral `#F04A47`. El cuerpo va a tinta plena, sin
  opacidad. La jerarquía la hacen tamaño y color, no transparencia.
- **Consecuencia:** `renderers.mjs` emite el orden nuevo; `check-deck.mjs` exige
  el copy nuevo en `quote`, `body` y `close`; los `deck.json` 000 y 002–007 se
  actualizan. El 001 se edita a mano y su `guion.md` se ajusta.
- **Archivos:** `decks/001-sector-electrico/racionalitico-sector-electrico.html`,
  `guion.md`; `scripts/lib/renderers.mjs`, `scripts/check-deck.mjs`;
  `deck.json` (000, 002–007); `SKILL.md`; `references/deck-map.md`,
  `narrative.md`, `slide-snippets.md`, `design-system.md`, `guion.md`,
  `deck-spec.md`.

## 2026-12-07 — El índice se vuelve sobrio y muestra fechas

- **Decks:** todos (índice generado en `public/index.html`).
- **Cambio:** la rejilla pasa de dos a cuatro columnas (tres por debajo de
  1180 px, dos por debajo de 900 px y una en móvil). La tarjeta del 000 sigue
  a ancho completo como feature. El hero queda centrado con el titular
  `El dato vence al relato.` y una bajada más larga. La cabecera conserva solo
  «Decks»; GitHub y el conmutador de tema bajan al pie. El logo sube de 26 a
  38 px. Cada tarjeta añade una línea de fecha derivada de `meta.emission`:
  `Emitido`, `Emisión prevista` o `Emisión por confirmar`.
- **Motivo:** las tarjetas de dos en dos dejaban demasiado aire y el índice se
  leía como un blog, no como un catálogo. El rojo de marca y los estados en
  amarillo, verde y azul competían con las miniaturas. La fecha de emisión es
  el dato que el lector necesita para saber qué puede ver hoy.
- **Regla:** el acento del índice es un rojo apagado (`#B7564E` en oscuro,
  `#9E3F37` en claro) y los estados se distinguen por un punto y el peso del
  texto, no por colores semáforo. La fecha no sale de `meta.updated`: sale de
  `meta.emission` (`published` → emitido, `planned` → previsto, ausente → por
  confirmar). El 001 se marca `ready` con emisión prevista para 2026-12-07.
- **Consecuencia:** `build-site.mjs` gana `formatDate()` y `emissionLabel()`;
  `decks/001-sector-electrico/deck.json` actualiza estado, fecha y una entrada
  de historial. `deck:build -- 001` regenera README e HISTORIAL.
- **Archivos:** `scripts/build-site.mjs`;
  `decks/001-sector-electrico/deck.json`, `README.md`, `HISTORIAL.md`;
  `decks/000-sistema/deck.json` (plataforma a Cloudflare Pages).

## 2026-12-07 — El índice se vuelve catálogo horizontal

- **Decks:** 001–007. El 000 queda fuera del sitio.
- **Cambio:** la rejilla baja a dos columnas y cada tarjeta pasa a horizontal,
  con la miniatura a la izquierda y el cuerpo a la derecha. El 001 ocupa el
  ancho completo como destacado. La tarjeta solo conserva número, estado,
  título y fecha de emisión; se retiran período, cantidad de láminas y la
  flecha «↗». El hero usa un enunciado sobre Racionalítico, no sobre
  «presentaciones live». La cabecera se vuelve una barra fija con borde y un
  enlace «Decks» en píldora; el pie se reordena con una frase de cierre,
  GitHub y el conmutador de tema. El 000 deja de copiarse a `public/` y de
  aparecer en el índice.
- **Motivo:** cuatro columnas apretaban el título y el cuerpo; el exceso de
  metadatos competía con lo único que el lector necesita para decidir si
  entra. El 000 es material interno para crear decks, no una presentación
  pública. La flecha y el texto de «presentaciones live» sobraban.
- **Regla:** el índice es un catálogo de dos columnas; el 001 es el destacado
  y el 000 no se publica. Se elimina `.nojekyll` del build: era un residuo de
  GitHub Pages. La URL canónica y el `homepage` del repositorio apuntan a
  `https://racionalitico.daurydicaprio.com/`; el sitio de GitHub Pages se
  desactivó.
- **Consecuencia:** `build-site.mjs` filtra el 000, ya no emite `.nojekyll` ni
  la flecha, y calcula la fecha desde `meta.emission`. El README se actualiza
  con estados y láminas reales. El repositorio cambia descripción y homepage.
- **Archivos:** `scripts/build-site.mjs`; `SKILL.md`; `docs/publicacion.md`;
  `README.md`; `decks/001-sector-electrico/deck.json`, `README.md`,
  `HISTORIAL.md`.

## 2026-12-07 — Catálogo de tres columnas con sección de método

- **Decks:** 001–007. El 000 sigue fuera del sitio.
- **Cambio:** el índice pasa a tres columnas más anchas. El 001 es la tarjeta
  destacada a ancho completo y los seis decks en revisión van debajo, en una
  rejilla de 3×2. Desaparece el título visible de cada tarjeta: la portada ya
  dice de qué trata. Sobre la miniatura quedan solo el número y el estado.
  La tarjeta pierde borde y flecha; usa un fondo distinto al body con 8 px de
  margen interior para que el color se vea incluso en oscuro. Antes de los
  decks se añade la sección «Del relato al dato.»: explicación del proyecto y
  la posverdad, un SVG de documento/lupa y el método Se mide / Se compara / Se
  verifica. La cabecera queda fija, sin línea inferior y con un gris más oscuro
  que el body; el ancla «Decks ↓» usa `scroll-padding-top: 84px`.
- **Motivo:** el catálogo anterior de dos columnas horizontales obligaba a leer
  títulos y metadatos que la miniatura ya comunica. Tres columnas dan más aire
  y permiten separar «listo» de «en revisión» sin ruido. El lector que llega
  sin contexto necesita una explicación breve antes de elegir un deck.
- **Regla:** el índice no muestra títulos visibles, pero conserva el título
  oculto, el `alt` y el JSON-LD para SEO y accesibilidad. Nada de bordes ni
  flechas en las tarjetas: la jerarquía se hace con color y espacio. La fecha
  solo aparece si hay emisión publicada o prevista.
- **Consecuencia:** `build-site.mjs` calcula los grupos por estado
  (`published`/`ready` arriba), añade la sección explicativa, elimina el
  borde y la flecha, y suma el ancla con margen para el header fijo.
- **Archivos:** `scripts/build-site.mjs`; `SKILL.md`; esta bitácora.

## 2026-12-07 — Ritmo del índice y sistema de diseño del sitio

- **Cambio:** el hero se ajusta a una escala vertical única: 82 px de la barra
  al titular, 24 px del titular a la bajada, 102 px del hero a la sección y
  120 px del método a los decks (medidos a 1366 px). El método pasa a círculos
  centrados. El hero usa el rojo de marca `#E52421` solo en «dato». La barra
  se vuelve flotante (1080 px, radio 12, sin línea) y transparente con blur al
  bajar; «Decks» pierde flecha y subrayado. Se elimina el contador «1 listo ·
  6 en revisión». El «← INICIO» de los decks apunta a `../../index.html` para
  funcionar en local.
- **Motivo:** los huecos entre el hero, el about y el método eran
  desproporcionados (120/146/154/150 px) y hacían que cada bloque pareciera
  una página distinta. El contador resumía lo que ya dicen los grupos. El
  enlace a `../../` abría el directorio en local.
- **Regla:** el sitio tiene su propia escala de aire documentada en
  `references/design-system.md` §14; no se añaden márgenes sueltos. El rojo de
  marca se usa como énfasis, no como fondo. La barra es flotante y translúcida
  al hacer scroll.
- **Consecuencia:** `build-site.mjs` gana `.is-scrolled`, la escala nueva y el
  hero con `<span class="accent">dato</span>`; el shell canónico cambia el
  enlace de inicio y los decks se reconstruyen con `npm run deck:all`.
- **Archivos:** `scripts/build-site.mjs`; `references/design-system.md`;
  `SKILL.md`; `docs/publicacion.md`; decks 000–007.

## 2026-12-07 — Hero con banda propia y barra integrada

- **Cambio:** el hero deja de ser texto suelto y pasa a ser una banda a sangre
  completa con fondo `--hero`, resplandor radial `--hero-glow` y esquinas
  inferiores redondeadas. La barra se integra dentro de la banda: el hero la
  cubre con un margen negativo de `--header-h` (62 px escritorio, 52 px móvil)
  y en el tope el `.header-inner` es transparente. Al bajar vuelve la píldora
  translúcida que ya gustaba: fondo al 72 %, blur de 12 px, sombra,
  `scale(.985)` y logo a `.94`. Los círculos del método crecen a `scale(1.1)`,
  invierten a `--accent` con icono blanco y sombra roja al pasar el mouse o
  enfocar. La navegación usa `line-height: 1` para que el alto real coincida
  con el token.
- **Motivo:** con el fondo nuevo, el hero seguía viéndose como una sección
  pegada debajo de la barra. Integrar la barra en la banda lo convierte en la
  portada del sitio y deja el catálogo como una página aparte. El hover del
  método explica el gesto de medir/comparar/verificar con una respuesta táctil
  sin añadir texto.
- **Regla:** la banda del hero empieza en `y=0`; su padding superior es
  `calc(var(--header-h) + aire)`, no un número fijo. `--header-h` debe medir
  el alto real de la barra. El movimiento del método es decorativo y respeta
  `prefers-reduced-motion`; no se usa para navegar.
- **Consecuencia:** `build-site.mjs` gana `--hero`, `--hero-glow`,
  `--header-h`, `.is-scrolled`, `riseIn` y el hover del método. Los decks no
  cambian; solo se regenera `public/index.html`.
- **Archivos:** `scripts/build-site.mjs`; `references/design-system.md` §14;
  esta bitácora.

## 2026-12-07 — Hero a pantalla completa

- **Cambio:** la banda del hero pasa de `clamp` fijo a `min-height: 100vh`
  (con `100svh` para móvil) y centra su contenido con `display: grid;
  align-content: center`. Al entrar, la pantalla la ocupa solo el hero; el
  «about» y el catálogo quedan debajo del pliegue. El padding superior sigue
  siendo `calc(--header-h + 32px)` y el inferior 48 px.
- **Motivo:** con la banda integrada, el hero terminaba demasiado pronto
  (~440 px) y la sección siguiente asomaba en la primera pantalla. El usuario
  quería que el hero respirara y funcionara como portada real del sitio.
- **Regla:** el alto del hero es el viewport, no un número de píxeles. Para
  móvil se usa `100svh` (viewport pequeño) antes que `100dvh` para evitar
  saltos cuando aparece la barra del navegador. El contenido se centra; no se
  usan `margin-top` sueltos para empujarlo.
- **Consecuencia:** cambia solo el CSS de `.intro` en `build-site.mjs` y se
  regenera `public/index.html`. Los decks no se reconstruyen.
- **Archivos:** `scripts/build-site.mjs`; `references/design-system.md` §14.2
  y §14.4; esta bitácora.

## 2026-12-07 — Barra roja translúcida, método en el hero y conceptos

- **Cambio:** la barra con scroll deja de ser gris y pasa a `--nav-red`
  (`#A81612`) al 75 %, con blur de 16 px y **sin sombra**; se reduce a 80 % del
  ancho (tope 850 px, 84 % a ≤360 px y 94 % a ≤340 px). En el tope sube a 74 px de alto real
  (64 px en móvil) y el enlace pasa a llamarse «Ver datos», con padding
  `10px 18px` (`9px 14px` en móvil). El hover sin scroll es rojo
  (`--accent-text` + fondo al 12 %). El método sale del «about» y entra al
  hero: círculos de 72 px (60 px móvil) sin borde, fondo
  `color-mix(text 6%)`, copia «Medir / Comparar / Verificar», hover que solo
  invierte el círculo a rojo —el título no cambia—. Después de «Del relato al
  dato» se añade la sección «Pensamiento crítico»: cuatro conceptos en 2×2,
  bloque de síntesis y seis conceptos relacionados en tres columnas. Se
  eliminan los encabezados de grupo («Listo para emitir», «En revisión») y el
  título del catálogo pasa a «Ver presentaciones». Las miniaturas se cargan sin
  `loading="lazy"`.
- **Motivo:** el rojo sólido de la barra resultaba demasiado protagonista; el
  usuario pidió translucidez y quitar el resplandor para que el color fuera
  discreto. El método pertenece al hero porque explica la promesa del titular
  justo donde se lee. Los conceptos dan profundidad editorial al catálogo sin
  convertirlo en un blog: definiciones, no ejemplos.
- **Regla:** el rojo de marca no se usa como superficie opaca en el índice. La
  única superficie roja es la barra con scroll, siempre translúcida y sin
  sombra. Los círculos del método no llevan borde: se funden con la banda del
  hero. El hover del método no colorea el título. Los conceptos no llevan
  ejemplos ni tarjetas individuales; el número ordena y el bloque de síntesis
  es la única frase grande.
- **Consecuencia:** `build-site.mjs` gana `--nav-red`, el ancho animado de la
  barra, «Ver datos», el método dentro de `.intro` y `.concepts`; `--header-h`
  cambia a 74/64 px. Se regenera `public/index.html`; los decks no cambian.
- **Archivos:** `scripts/build-site.mjs`; `references/design-system.md` §14;
  `SKILL.md` regla 34; `docs/replicar-indice.md`; esta bitácora.

## 2026-12-07 — CTA, wordmark y contraste del hero

- **Cambio:** «Ver datos» deja de ser texto plano y pasa a botón con borde
  `--line-strong`, radio 8 px, padding `9px 16px` y flecha descendente de
  14 px. Hover rojo (`--accent-text`, borde rojizo y fondo al 12 %) y foco de
  teclado visible; con scroll, borde y texto blancos. Se corrige el wordmark
  canónico: se inserta la «I» que faltaba antes de «CO» en `logo-white.png`,
  `logo-black.png` y `logo.png`. `--muted` sube de `#8C8C95` a `#9A9AA4`
  (contraste 6.8:1 sobre `#101012`).
- **Motivo:** el enlace se leía como texto de navegación, no como acción; el
  wordmark decía «RACIONALITCO» y la «I» no existía en el PNG. Los textos
  secundarios del hero quedaban justos de contraste en oscuro.
- **Regla:** el CTA es un botón con borde y flecha, no un enlace de texto. El
  wordmark se corrige en el asset, no con CSS. `--muted` debe quedar por
  encima de 6:1 sobre `--bg` y `--hero` en oscuro. En móvil el botón no parte
  el texto: `white-space: nowrap`, `flex-shrink: 0` y, a ≤400 px, `gap: 8px` y
  padding `8px 10px`.
- **Consecuencia:** `build-site.mjs` cambia `.nav a`, el HTML del nav y el
  token `--muted`; los PNG de marca se reescriben. El alto de la barra sigue
  en 74 px escritorio y 64 px móvil porque el padding se ajustó al borde.
- **Archivos:** `scripts/build-site.mjs`; `assets/brand/logo-white.png`,
  `logo-black.png`, `logo.png`; `references/design-system.md` §14.1 y §14.3;
  esta bitácora.

## 2026-12-07 — Iconos en Pensamiento crítico y CTA sin borde

- **Cambio:** el botón «Ver datos» pierde la flecha y el borde; pasa a fondo
  translúcido `color-mix(text 8%)`, padding `10px 18px` y hover con relleno
  `--accent` y texto blanco. La sección «Pensamiento crítico» gana un icono
  lineal por concepto: 24 px en un círculo de 48 px para los cuatro
  principales y 15 px en un círculo de 28 px para los seis relacionados. Los
  iconos salen de Lucide/Tabler vía Iconify, con trazo 1.6 y `currentColor`.
  Hover: el círculo se llena de rojo y el icono pasa a blanco; el título no
  cambia.
- **Motivo:** el CTA con borde y flecha se sentía más “formulario” que acción
  del hero. La sección de conceptos era correcta pero plana: los iconos le dan
  un punto de entrada visual sin añadir texto ni tarjetas.
- **Regla:** el CTA del hero es un botón de fondo, no de borde, y no lleva
  icono. Los iconos de concepto son decorativos (`aria-hidden`) y no sustituyen
  el título. El hover solo mueve/colorea el icono. Los iconos mantienen el
  mismo trazo y tamaño óptico que el método.
- **Consecuencia:** `build-site.mjs` gana `CONCEPT_ICONS`, `conceptIcon()` y
  los estilos `.concept-icon` / `.related-icon`; el nav vuelve a 10×18 px sin
  borde, así que la barra conserva sus 74/64 px.
- **Archivos:** `scripts/build-site.mjs`; `references/design-system.md` §14.3
  y §14.6; `SKILL.md` regla 34; `docs/replicar-indice.md`; esta bitácora.

## 2026-12-07 — Pensamiento crítico en tarjetas y glosario

- **Cambio:** la sección deja la rejilla 2×2 con iconos, la frase de síntesis
  y la lista de seis definiciones. Pasa a cuatro tarjetas en una fila (2×2 a
  ≤1000 px, fila horizontal a ≤760 px) con número grande en mono, título,
  definición de una o dos líneas y su papel al pie: «Fija las reglas», «Son la
  falla», «Es el entorno», «Es la defensa». Debajo, un panel «Glosario» con
  seis términos en tres columnas. Se eliminan los iconos y la frase de
  síntesis; el papel de cada tarjeta cuenta la cadena.
- **Motivo:** la versión anterior era texto plano con iconos pequeños: no
  tenía estructura visual ni jerarquía, y el copy largo la volvía lenta. Las
  tarjetas dan ritmo, el número ancla la lectura y el papel convierte la
  síntesis en contenido escaneable.
- **Regla:** el número ordena; el papel explica la función. No se añaden
  iconos a esta sección: si hace falta un símbolo, se resuelve con tipografía.
  El copy de cada concepto no pasa de dos líneas a 1366 px. El glosario es
  secundario: panel propio, encabezado en `--muted` y definiciones de una
  línea.
- **Consecuencia:** la sección baja de 1218 px a 716 px a 1366×900 y de 1798 px
  a 1144 px a 390×844. Se retiran `CONCEPT_ICONS`, `conceptIcon()`,
  `.concept-top`, `.concept-icon`, `.related-icon` y `.concept-chain`.
- **Archivos:** `scripts/build-site.mjs`; `references/design-system.md` §14.6;
  `SKILL.md` regla 34; `docs/replicar-indice.md`; esta bitácora.

## 2026-12-08 — Índice sobrio: barra translúcida y conceptos sin ruido

- **Cambio:** la sección «Pensamiento crítico» pierde la bajada «Cuatro piezas
  explican cómo procesamos la información y cómo nos defendemos» y el
  encabezado «Glosario» del panel inferior; el título pasa a estar centrado.
  La barra con scroll deja el rojo y usa
  `color-mix(in srgb, var(--bg) 58%, transparent)` con
  `blur(18px) saturate(140%)`; logo y navegación conservan los colores del
  tema. Se regeneran las miniaturas 002–007: las antiguas mostraban una línea
  roja y una barra de progreso que la portada actual ya no dibuja.
- **Motivo:** la bajada repetía lo que las tarjetas ya dicen y el rótulo
  «Glosario» ponía una etiqueta donde basta el contenido. El rojo de la barra
  quemaba al hacer scroll y competía con el acento. La miniatura del 007
  arrastraba chrome viejo y no coincidía con su portada.
- **Regla:** el índice no explica lo obvio: si un texto solo anuncia lo que
  viene, se elimina. La barra con scroll es translúcida, no roja; el rojo
  queda para el acento y el hover. Las miniaturas se regeneran cuando cambia
  la portada o el chrome de la primera lámina, porque capturan el HTML real.
- **Consecuencia:** la sección mide 669 px a 1366×900 y 1044 px a 390×844.
  `--nav-red` queda solo para el pie de tarjeta en hover claro.
- **Archivos:** `scripts/build-site.mjs`; `assets/thumbs/002…007.webp`;
  `references/design-system.md` §14.1, §14.3 y §14.6; `SKILL.md` regla 34;
  `docs/replicar-indice.md`; esta bitácora.

## 2026-12-08 — Siete patrones nuevos en la bóveda de gráficos

- **Cambio:** se formalizan siete patrones que se validaron en preview:
  siluetas a escala (`figures`), escalera de proceso (`steps`), cono de
  crecimiento (`growth`), proyección por etapas (`plan`), waffle con glifo de
  ventana (`dots` + `glyph: "window"`), línea con varios umbrales y extremos
  rotulados (`line` + `thresholds`/`edgeLabels`) y timeline con eje
  proporcional (`timeline` + `mode: "axis"`). Todos viven en renderers reales,
  no en `raw`.
- **Motivo:** eran composiciones que se repetían y se resolvían copiando SVG.
  Al convertirlas en tipos, el build resuelve escala, animación, legibilidad y
  QA, y el deck.json vuelve a ser la fuente de verdad.
- **Regla:** `growth` mantiene el área honesta: el lado crece con √(valor) y,
  si el cuadrado final excede el alto, se reduce el inicial para conservar la
  razón. `figures` comparte escala y línea de base; la ficha lateral queda a
  20–32 px del bloque gráfico. `steps` y `plan` usan altura ordinal y el pie lo
  declara. El waffle con glifo crece a 18–26 px. Un solo acento rojo; sin
  degradados, sombras ni kickers.
- **Consecuencia:** el CSS nuevo vive en el deck canónico 001 (el shell de los
  decks generados); los decks publicados no cambian hasta reconstruirse. La
  animación de las siluetas es una subida (`scaleY`) desde la base: el trazo
  con `stroke-dasharray` se rompía bajo escala no uniforme con
  `non-scaling-stroke`.
- **Archivos:** `scripts/lib/renderers.mjs`; `scripts/lib/spec.mjs`;
  `decks/001-sector-electrico/racionalitico-sector-electrico.html`;
  `references/chart-library.md`; `references/visual-library.md`;
  `references/deck-spec.md`; `assets/charts/figures.svg`;
  `assets/charts/growth.svg`; `assets/charts/README.md`; esta bitácora.

## 2026-12-08 — Las primeras dos adopciones en el deck 001

- **Cambio:** «Origen del Precio kWh» (`g`) pasa de cuatro tarjetas iguales a
  una escalera de proceso; «Focalizar Subsidios» (`.`) pasa de una rejilla
  manual de 100 puntos a un waffle de 100 con glifo de ventana. El renderer
  `steps` acepta `value` para la cifra grande dentro del paso.
- **Motivo:** la cadena compra → pérdidas → costo real → tarifa se leía como
  cuatro categorías paralelas; la escalera muestra el orden. En el FMI, el
  waffle hace explícito el «de cada 100 pesos» y coloca el 20% que llega al
  quintil más pobre en las dos filas inferiores, no en las superiores.
- **Regla:** en `steps` el pie declara «alturas = secuencia, no magnitud». En
  el waffle, el orden de llenado puede ser semántico (abajo = quintil pobre) y
  la leyenda repite el dato. No se toca el copy, las fuentes ni las teclas.
- **Consecuencia:** el deck conserva 46 láminas y sus rangos de teclas; solo
  cambia el bloque visual. Se retira el CSS muerto de `.fmi-dots` y se añade
  la animación de entrada del waffle.
- **Archivos:** `decks/001-sector-electrico/racionalitico-sector-electrico.html`;
  `scripts/lib/renderers.mjs`; `references/chart-library.md`;
  `references/visual-library.md`; `references/deck-spec.md`; esta bitácora.

## 2026-12-11 — Swipe táctil heredado del shell

- **Decks:** 001-sector-electrico y todos los generados desde su shell.
- **Cambio:** el shell canónico incorpora `touchstart` en `revealUI()` y un
  swipe horizontal que llama a `goTo()`. Un dedo, ≤ 900 ms, ≥ 48 px
  horizontales y dominancia 1.4 sobre el vertical; se ignora con el modal
  abierto. Un toque corto revela el chrome; un swipe no.
- **Motivo:** en tablet y móvil no hay `mousemove` fiable y el chrome oculto
  dejaba la navegación solo en el teclado. El gesto resuelve el live desde un
  iPad sin añadir botones visibles ni ensuciar la lámina.
- **Regla:** el gesto vive en el shell, no en las láminas; un deck nuevo lo
  hereda al reconstruirse. Documentado en `SKILL.md` §9–§10,
  `references/design-system.md` §9 y `references/audit.md` P0-3.
- **Consecuencia:** los decks generados antes de este cambio deben
  reconstruirse para recibir el gesto. El canónico ya lo tiene.

## 2026-12-11 — Punta Cana entra a la factura y a la tabla regional

- **Decks:** 001-sector-electrico (lámina 27 nueva; tabla regional en la 28).
- **Cambio:** se añade «¿Y si yo viviera en Punta Cana?» con la factura CEPM
  (355 kWh × RD$22.90 = RD$8,129.50 / US$135.15) y tres tarjetas: 3.23% de
  pérdidas, 6 h de SAIDI al año y RD$0 de respaldo. La tabla regional abre con
  «RD - Punta Cana (mi factura)» y el resumen compara el 2.76× y el 27.9% del
  salario.
- **Motivo:** el deck explicaba el costo estatal pero no el contraste con la
  concesión privada; sin esa fila el lector no puede separar tarifa de
  servicio ni entender qué compra quien paga la tarifa completa.
- **Regla:** toda cifra privada se contrasta con la estatal en la misma
  lámina. La fila de Punta Cana lleva `row-hi--lead`; el resto de la tabla no
  se reordena. US$135.14 se corrige a **US$135.15** porque 8,129.50 ÷ 60.15 =
  135.1538; la nota al pie declara el redondeo. En pantallas de hasta 920 px de
  alto (1366×768, 1440×900, 1536×864) la tabla se compacta con `.slide--region`
  (12.8 px, padding de 3 px), nunca por debajo de 12 px; a 1920×1080 conserva
  0.9rem y padding de 6 px. El footnote se acorta y la metodología queda en
  `FUENTES.md` §18 y §22.
- **Consecuencia:** el deck pasa a 47 láminas; la 27 usa la tecla `;` y la
  tabla regional se mueve a la 28 con la tecla `5`. Se actualizan contador,
  modal, rangos, guion, mapa y fuentes. La 27 conserva el patrón `.pcy-grid`:
  factura a la izquierda y tres razones a la derecha; sin bucle.
- **Archivos:** `decks/001-sector-electrico/racionalitico-sector-electrico.html`;
  `decks/001-sector-electrico/FUENTES.md`; `guion.md`; `deck.json`;
  `references/deck-map.md`; `references/design-system.md` §5.45; esta bitácora.

## 2026-12-11 — La 27 parte de mi factura, no de la tarifa

- **Decks:** 001-sector-electrico (lámina 27).
- **Cambio:** el título pasa a «¿Y si yo viviera en Punta Cana, R.D.?» y la
  tarjeta izquierda abre con «Mi factura de 355 kWh» (la de la lámina 26,
  RD$2,950.03) antes del total de CEPM (RD$8,129.50). La tarjeta de pérdidas
  explica la causa: todo el mundo paga la luz y no hay subsidio, por eso solo
  se pierde 3.23%. El remate repite la cadena.
- **Motivo:** la lámina comparaba dos tarifas, pero no partía de la factura
  que el público ya vio en la 26; sin ese anclaje el 2.76× se lee como un dato
  abstracto y el 3.23% como una virtud sin causa.
- **Regla:** una lámina contrafactual abre con el dato real que el público ya
  tiene (misma cifra y mismo nombre) y luego muestra el escenario. Si el
  contraste explica una diferencia operativa, la causa va en la misma tarjeta
  que la cifra, no en el footnote.
- **Consecuencia:** sin cifras nuevas; `.pcy-row` admite una fila más sin
  cambiar la receta. Se actualizan título interno, guion, mapa y versión
  (0.9.18).
- **Archivos:** `decks/001-sector-electrico/racionalitico-sector-electrico.html`;
  `guion.md`; `deck.json`; `references/deck-map.md`; `references/design-system.md`
  §5.45; esta bitácora.

## 2026-12-12 — El archivo de fuentes sale del deck

- **Decks:** todos los que declaren `sources[]` o tengan `FUENTES.md`.
- **Cambio:** `site:build` genera `/fuentes/`, `/fuentes/<carpeta>/` y un JSON
  por deck. El 001 se renderiza desde `FUENTES.md`; 002–007 desde
  `deck.json → sources[]`. El índice, la tarjeta del deck y la lámina de
  cierre enlazan al archivo; las footnotes dejan de decir «descripción» o
  `FUENTES.md`.
- **Motivo:** una cifra debe poder verificarse desde la web sin abrir el deck
  ni depender de la descripción del video. El archivo también es la base para
  enlazar una fuente con una lámina (`#slide-N`).
- **Regla:** las fuentes son un módulo opcional. Si el proyecto no trae
  `sources[]` ni `FUENTES.md`, no se genera `/fuentes/` y ningún cierre muestra
  enlace. El archivo no inventa campos: muestra solo lo declarado.
- **Consecuencia:** cada lámina lleva `id="slide-N"`; el deck lee el hash al
  abrir y lo actualiza al navegar. Los enlaces `<https://…>` de `FUENTES.md`
  se convierten en enlaces reales.
- **Archivos:** `scripts/lib/sources.mjs`; `scripts/build-site.mjs`;
  `scripts/lib/renderers.mjs`; `decks/001-sector-electrico/FUENTES.md`;
  `decks/*/deck.json`; `docs/replicar-indice.md`; `docs/publicacion.md`; esta
  bitácora.

## 2026-12-12 — Lectura móvil sin encoger la letra

- **Decks:** todos los generados desde el shell del 001.
- **Cambio:** por debajo de `860px` el deck pasa a scroll vertical: cada lámina
  mide al menos `100svh`, el topbar queda fijo, dots y atajos se ocultan y el
  swipe avanza entre láminas. Tablas y gráficos anchos se recorren en
  horizontal dentro de su contenedor; los pies absolutos pasan al flujo.
- **Motivo:** el deck se comparte por enlace y se abre en teléfono. Encoger la
  composición de escritorio dejaba etiquetas de 6–8 px y textos superpuestos.
- **Regla:** el piso de 12 px no se relaja en móvil. Si el ancho obliga a
  elegir entre encoger la letra o desplazar el contenido, se desplaza. La
  composición de escritorio no cambia.
- **Consecuencia:** los gráficos conservan 980 px de ancho efectivo en móvil;
  las tablas se envuelven en `.table-scroll`; el swipe ignora los gestos que
  empiezan en una tabla o un gráfico. Validado a 500×844 (Chromium headless no
  baja de 500 px); 390×844 y 360×800 quedan para emulación o dispositivo.
- **Archivos:** `decks/001-sector-electrico/racionalitico-sector-electrico.html`;
  `references/legibilidad.md`; `references/design-system.md` §15;
  `docs/replicar-indice.md`; esta bitácora.

## 2026-12-12 — El archivo de fuentes se lee como documento

- **Decks:** todos los que declaren `sources[]` o tengan `FUENTES.md`.
- **Cambio:** el archivo público pasa a una composición documental de 1320 px:
  cabecera compacta, contenido principal e índice lateral sticky que resalta la
  sección activa. Los chips «Lámina N» se conservan bajo una etiqueta «En el
  deck»; las tablas se envuelven en un contenedor con scroll; las fuentes de
  `deck.json` se leen como bibliografía anotada. En móvil el índice se colapsa
  en un `<details>`.
- **Motivo:** el archivo era funcional pero ilegible: columna estrecha, títulos
  partidos, texto pegado y un hero que parecía una landing. El lector llega a
  verificar una cifra, no a recorrer una campaña.
- **Regla:** el índice de fuentes no es una tarjeta: es una página de
  referencia. Se ordena con tipografía, espacio y jerarquía, no con adornos.
  Ningún enlace interno a una página termina en un directorio; todos terminan
  en `index.html` para que `file://` funcione.
- **Consecuencia:** el home pierde el botón global «Fuentes»; cada tarjeta
  conserva «Fuentes · N» y una fecha (`Emitido`, `Emisión prevista` o
  `Actualizado`). El deck gana «VER FUENTES» junto a «ATAJOS». El pie de la
  tarjeta ya no se recorta porque dejó de usar `height: 100%` con `overflow:
  hidden`.
- **Archivos:** `scripts/lib/sources.mjs`; `scripts/build-site.mjs`;
  `scripts/lib/shell.mjs`; `scripts/lib/renderers.mjs`;
  `decks/001-sector-electrico/racionalitico-sector-electrico.html`;
  `docs/replicar-indice.md`; `docs/publicacion.md`; esta bitácora.

## 2026-12-12 — La fuente también se mantiene al día

- **Decks:** todos los que declaren `sources[]` o tengan `FUENTES.md`.
- **Cambio:** nace `npm run sources:audit [deck] [--urls] [--strict]`.
  Sin red revisa estructura, láminas fuera de rango, campos faltantes, fechas de
  acceso viejas, fuentes sin uso y `nextReview` vencido. Con `--urls` comprueba
  cada URL única y separa enlace muerto (error) de portal que bloquea clientes
  automáticos, tiempo de espera o redirección (aviso). Los chips de lámina se
  derivan de `slide.source`; `slides[]` solo fuerza o añade láminas. Una fuente
  impresa sin URL declara `format: "print"`. `deck:issue` fija `nextReview` a 90
  días.
- **Motivo:** el archivo no se mantiene solo con láminas correctas. Un enlace
  muerto o una fecha de acceso de hace un año rompe la credibilidad igual que
  una cifra sin corte. El mantenimiento tenía que ser un comando, no una
  intención.
- **Regla:** ninguna edición de fuentes termina sin `sources:audit`; antes de
  emitir se ejecuta con `--urls`. Una URL muerta se sustituye por la fuente
  primaria, se anota la diferencia si la cifra cambió y se actualiza `accessed`.
  Se enlaza la ficha estable del documento, no un catálogo heredado.
- **Consecuencia:** el archivo público muestra «Formato: Impreso» cuando
  corresponde y cada chip refleja la lámina real; el JSON regenerado ya no
  puede quedar desfasado de `slide.source`. La revisión trimestral queda
  agendada por `nextReview` y `decks:due`.
- **Archivos:** `scripts/sources-audit.mjs`; `scripts/deck-issue.mjs`;
  `scripts/lib/sources.mjs`; `references/deck.schema.json`;
  `references/fuentes-template.md`; `SKILL.md`;
  `investigacion-fuentes/SKILL.md`; `AGENTS.md`;
  `docs/ciclo-de-vida.md`; `docs/replicar-indice.md`;
  `docs/publicacion.md`; esta bitácora.

## 2026-12-26 — El índice muestra títulos, el live y el archivo comparten chrome

- **Decks:** todos los del índice; 001 se marca publicado v1.0.0 (emitido el
  2026-12-23 en YouTube).
- **Cambio:** el home gana la sección «Último live» alimentada por
  `meta.emission.published` + `meta.emission.url`; portada local en
  `assets/lives/<videoId>.webp`, botón de play que inyecta el iframe de
  `youtube-nocookie.com` solo al clic y `VideoObject` en el JSON-LD. Las
  tarjetas de deck dejan de esconder el título en `sr-only`: muestran número,
  estado, período, láminas, título, resumen, fecha localizada y enlaces «Ver
  live» / «Fuentes · N». La cabecera y el pie pasan a un módulo compartido
  (`lib/site-ui.mjs`) con navegación Presentaciones / Lives / Fuentes y botón
  de tema. El archivo de fuentes usa el mismo chrome, añade filtro por
  organismo, distingue «N secciones · M enlaces» del 001 y ajusta sus tablas al
  ancho móvil. Entran micro-animaciones con `prefers-reduced-motion`: glow
  lento del hero, `riseIn`, reveal por `IntersectionObserver`, zoom de portada
  y pulso del punto de estado.
- **Motivo:** el índice ocultaba lo más importante (qué es cada deck y cuál
  está emitido), el live no tenía espacio propio y el archivo de fuentes se
  sentía como otro producto. La fecha en ISO y la falta de enlace a fuentes en
  el home rompían la lectura rápida en móvil.
- **Regla:** el título del deck es visible; el copy no se esconde con
  `sr-only`. Cada emisión publicada con URL aparece en «Último live» y su fecha
  se formatea en es-DO corto (`23 dic 2026`). La fecha del pie sale de la
  emisión publicada más reciente o del `updated` más nuevo. Las miniaturas se
  cargan sin `loading="lazy"` (92 KB en total). Un `details` de índice colapsado
  en móvil no puede ser la única forma de navegar: el contenido principal
  conserva encabezados visibles. Las animaciones son ambientales y una sola por
  elemento; con movimiento reducido todo queda quieto y visible.
- **Consecuencia:** `build-site.mjs` y `lib/sources.mjs` importan tokens,
  cabecera, pie y scripts de `lib/site-ui.mjs`; si cambia la marca o la
  navegación se edita ese módulo y se reconstruye el sitio. Los decks sin HTML
  (borradores como 008) no aparecen en el índice. El deploy de Cloudflare Pages
  copia `assets/lives/` versionado, no lo genera en CI.
- **Archivos:** `scripts/lib/site-ui.mjs`; `scripts/build-site.mjs`;
  `scripts/lib/sources.mjs`; `scripts/repo-check.mjs`;
  `assets/lives/H_WTftbIVsA.webp`; `assets/lives/README.md`;
  `decks/001-sector-electrico/deck.json`; `decks/001-sector-electrico/README.md`;
  `decks/001-sector-electrico/HISTORIAL.md`;
  `decks/007-publicidad-y-metro-rd/deck.json`;
  `references/design-system.md` §14; `docs/replicar-indice.md`;
  `docs/estructura.md`; `AGENTS.md`; `README.md`; esta bitácora.

## 2026-12-26 — Barra mínima, live sobrio y fuentes legibles

- **Decks:** índice y archivo de fuentes; 002 recibe el cierre oficial de
  diciembre; 002 y 008 archivan las series 2000–2026 aportadas.
- **Cambio:** la barra compartida queda solo con **Lives** y el botón de tema;
  «Presentaciones» y «Fuentes» siguen en las tarjetas y el pie. El hero suma
  debajo del método el botón centrado «Aprender con datos» hacia `#decks`. La
  sección «Último live» se poda: sin insignia de plataforma, sin pulso y sin
  botones tipo píldora; solo portada, botón de play, fecha, deck, título,
  resumen de tres líneas y dos enlaces con subrayado fino. Debajo aparece
  «Más lives» en orden descendente, con tres marcadores «Próximamente» mientras
  haya un solo live publicado. Las tarjetas de deck y la pieza del live dejan
  de usar `[data-reveal]`: se pintan siempre visibles. El archivo de fuentes
  declara `--sidebar: 264px` dentro de `.doc-grid` (causa del detalle roto),
  recupera su columna lateral y muestra arriba una línea discreta «Último
  live» con fecha y título. La lámina 20 de 002 pasa de proyección (~RD$370) a
  precio oficial de diciembre (Premium RD$362.10; regular RD$317.50) congelado
  hasta el 7 de enero de 2027; la lámina 21 separa precios finales de galones y
  subsidio proyectados. Las series 2000–2026 que aportó el usuario quedan en
  `002/data` y `008/data` con procedencia y SHA-256, marcadas como material sin
  verificar y fuera de láminas publicadas.
- **Motivo:** el exceso de adornos en el live y la barra recargada competían
  con lo único que importa: el video, el dato y la fuente. Las miniaturas
  dependían de `IntersectionObserver` y un salto de scroll podía dejarlas en
  opacidad 0 (caso 007). El detalle de fuentes perdía la columna lateral porque
  `--sidebar` no estaba definido en su propia hoja. Diciembre ya tiene precio
  oficial y congelado; seguir mostrándolo como proyección era un dato falso.
- **Regla:** la barra no recupera enlaces de sección ni de archivo. El live se
  lee como una ficha sobria; los marcadores de «Más lives» no llevan enlace ni
  icono. Ninguna tarjeta crítica para el catálogo puede depender de reveal.
  Toda variable CSS usada en un grid compartido se declara en el mismo archivo.
  Un precio anunciado y vigente se registra como oficial aunque el mes no haya
  cerrado; solo volumen y subsidio estimados llevan `*`. Los datos aportados
  sin fuente primaria enlazada viven en `data/` con confianza D y no se citan
  en un deck hasta verificar y registrar la fuente.
- **Consecuencia:** `build-site.mjs` y `lib/sources.mjs` quedan alineados con
  `lib/site-ui.mjs`; las páginas de fuentes recuperan la lectura en dos
  columnas. El 002 queda en v0.9.4 con diciembre final; las series 2000–2026
  quedan listas para revisión, no para emisión.
- **Archivos:** `scripts/build-site.mjs`; `scripts/lib/site-ui.mjs`;
  `scripts/lib/sources.mjs`; `decks/002-combustibles-en-rd/deck.json`,
  `data/README.md`, `data/processed/`, `data/notes/`;
  `decks/008-sector-electrico-2020-2026/data/README.md`, `data/processed/`,
  `data/notes/`; `references/design-system.md` §14; `SKILL.md`;
  `docs/replicar-indice.md`; esta bitácora.

## 2026-12-26 — Índice paginado, tarjetas podadas y archivo único de fuentes

- **Decks:** índice, archivo de fuentes y decks 002, 007 y 008.
- **Cambio:** el catálogo muestra 008 como comparación «Sector eléctrico RD
  2020 vs 2026»; 007 pasa a «El costo de la propaganda y el Metro»; 002 anuncia
  su próximo live para el lunes 28 de diciembre. La rejilla de tarjetas
  pequeñas pagina de seis en seis con `.deck-pagination` y queda reducida a
  número, título, fecha y «Fuentes»; solo la destacada conserva resumen. Se
  quitan las insignias de estado y los metadatos de período y láminas, el botón
  «Archivo de fuentes» del encabezado de presentaciones y todos los glifos de
  flecha de la interfaz. El CTA del hero pasa a rectángulo de 6 px, sin flecha,
  y baja respecto al método. El botón compartido `.btn` también adopta radio
  de 6 px. `/fuentes/` se convierte en un archivo único: fichas deduplicadas
  por institución, título y URL, orden alfabético, buscador y filtro por deck
  (`?deck=<carpeta>`), sin chips de lámina ni agrupación por presentación; los
  antiguos detalles por deck son redirecciones y 001 conserva su documento
  temático en `/fuentes/001-sector-electrico/index.html`.
- **Motivo:** las tarjetas repetían estado, período y láminas que no ayudan a
  elegir qué ver; el archivo de fuentes mezclaba decks, se duplicaba y obligaba
  a saltar entre páginas por lámina. El titular 008 debía leerse como
  comparación y no como logros de gobierno, y el nombre anterior de 007 no
  describía el tema.
- **Regla:** `design-system.md` §14.7–14.11; `SKILL.md` regla 34;
  `docs/replicar-indice.md`; `references/legibilidad.md`; esta bitácora.
  Ninguna tarjeta lleva insignias de estado; las flechas decorativas no vuelven
  a la interfaz del sitio. Las fuentes se consultan por institución, no por
  deck ni por lámina.
- **Archivos:** `scripts/build-site.mjs`; `scripts/lib/sources.mjs`;
  `scripts/lib/site-ui.mjs`; `scripts/lib/shell.mjs`;
  `scripts/lib/renderers.mjs`; `decks/002-combustibles-en-rd/deck.json`;
  `decks/007-publicidad-y-metro-rd/deck.json`;
  `decks/008-sector-electrico-2020-2026/`; `assets/thumbs/`;
  `references/design-system.md` §14; `docs/replicar-indice.md`; `SKILL.md`;
  esta bitácora.

## 2026-12-27 — El índice se refresca en cada edición de un deck

- **Decks:** todos; corrección de flujo tras reconstruir el 004.
- **Cambio:** al cerrar cualquier edición de un deck —nuevo o existente— se
  ejecuta `npm run site:build` y se verifica que su tarjeta en
  `public/index.html` muestre la fecha, el número de fuentes y el enlace
  actualizados. Si cambió la portada o el deck es nuevo, primero se regenera la
  miniatura con `npm run thumbs:build -- <deck> --force`. Solo se omite si el
  autor pide explícitamente no actualizar el índice.
- **Motivo:** el índice local quedó desactualizado tras la reconstrucción del
  deck 004 (seguía mostrando 9 fuentes y la fecha anterior), aunque el deck ya
  estaba construido. El flujo anterior solo exigía `site:build` al crear un
  deck o cambiar la portada, no al editar un deck existente.
- **Regla:** `SKILL.md` regla 34 y pipeline 4d; `AGENTS.md` regla 15 y cierre 6;
  `docs/ciclo-de-vida.md`; `docs/publicacion.md`;
  `references/design-system.md` §14.7. `public/index.html` nunca se edita a
  mano.
- **Consecuencia:** `npm run repo:check` y el pipeline de cierre deben recordar
  que el índice forma parte del entregable de cada edición. El sitio local se
  reconstruye aunque `public/` no se versione; Cloudflare Pages lo reconstruye
  desde `decks/` en cada push.
- **Archivos:** `SKILL.md`; `references/design-system.md`;
  `references/bitacora-estilo.md`; `AGENTS.md`; `docs/ciclo-de-vida.md`;
  `docs/publicacion.md`; `public/index.html` (generado, ignorado por git).

## 2026-12-27 — Fuentes con layout de documentación y archivo paginado

- **Decks:** todos los que declaran `sources[]` o `FUENTES.md`.
- **Cambio:** el archivo público `/fuentes/` pasa a un layout de tres columnas
  tipo documentación: barra lateral izquierda con «Todas las fuentes» y las
  presentaciones con fuentes, cuerpo central y TOC derecho «En esta página» con
  ancla activa. Cada deck tiene su propia página
  `/fuentes/<carpeta>/index.html` (ya no es redirección); 001 conserva ahí su
  documento temático. El archivo global deduplica y pagina las tarjetas de 12
  en 12 con buscador, `?q=`/`?page=` y enlaces a `#src-<id>`. Las tarjetas,
  el topbar y el cierre del deck enlazan directamente a la página del deck;
  `?deck=<carpeta>` queda como redirección de compatibilidad.
- **Motivo:** el archivo único con 145 fichas expandidas era largo y difícil de
  recorrer; el dueño pidió una vista por tema parecida a la documentación de
  CloudPanel y un archivo general rediseñado con paginación.
- **Regla:** `design-system.md` §14.11; `docs/replicar-indice.md`; `SKILL.md`
  regla 34. La paginación usa el patrón del índice (`.page-step`, `.page-num`,
  elipsis) y conserva fallback sin JavaScript. En móvil la barra lateral se
  vuelve fila horizontal desplazable y el TOC derecho se oculta.
- **Consecuencia:** `buildSources()` devuelve `fuentes/<carpeta>/index.html`
  para todos los decks; `shell.mjs` y `renderers.mjs` generan ese enlace. Los
  decks existentes conservan enlaces viejos hasta reconstruirse, pero la
  redirección `?deck=` los cubre.
- **Archivos:** `scripts/lib/sources.mjs`; `scripts/lib/shell.mjs`;
  `scripts/lib/renderers.mjs`; `references/design-system.md`;
  `docs/replicar-indice.md`; `SKILL.md`; esta bitácora.

## 2026-12-27 — Deck 002: separar observado, anunciado y proyectado

- **Decks:** 002 Combustibles RD.
- **Cambio:** reestructuración a 28 láminas. El acto «El precio» condensa 8–15
  (se retiran la factura petrolera, la tabla anual de prima, Refidomsa
  ¿por qué?/¿cuánto costaría?, la línea de gasolina, las equivalencias con
  obras y las métricas presupuestarias viejas). «El subsidio» queda en 20–25:
  statement del precio congelado frente a la cuenta combinada, métricas de
  combustibles, barras de la cuenta 2026 (RD$171,501.5M), costo de oportunidad
  contra presupuestos aprobados 2026 (52% de Educación), comparación con Chile
  y panel de balance «¿Bueno o malo? Depende del plazo.». Se actualizan fuentes,
  CSV, notas y `data/README.md`; se elimina `obras-equivalentes.csv`.
- **Motivo:** el deck mezclaba ejecución, proyección y acumulados de cortes
  distintos sin etiqueta visible; además comparaba el subsidio con cifras
  viejas de presupuestos y mantenía láminas laterales que repetían el mismo
  argumento. La comparación con Chile se corrige: Chile también intervino, vía
  MEPCO y la Ley 21.857, no solo con subsidio directo.
- **Regla:** `SKILL.md` regla 41; `references/legibilidad.md` piso de 12 px;
  esta bitácora. Las sumas de partidas con distinto corte se rotulan como
  «cierre estimado» + «proyección de cierre» y no como ejecución contable. El
  panel de balance usa `panel` con tres métricas y `copy.footnote`; el
  renderer `panel` ya soporta `metrics`. Las teclas reservadas incluyen `A`
  además de `T/B/F/M` (por eso la suma usa `n`, no `a`).
- **Consecuencia:** el índice se reconstruye con `npm run site:build`; la
  portada no cambió, así que la miniatura se conserva. `data/` documenta hashes
  nuevos y distingue observado+anunciado (~RD$48,323M) de la proyección de
  prensa (~RD$50,000M).
- **Archivos:** `decks/002-combustibles-en-rd/deck.json`; `decks/002-combustibles-en-rd/data/`;
  `SKILL.md`; esta bitácora.

## 2026-12-27 — Deck 004: crecimiento real y deuda en dos paneles sincronizados

- **Deck:** 004 Economía y Deuda RD (lámina 16; sustituye la curva de deuda
  2000–2026 para no repetir la misma serie en dos láminas seguidas).
- **Cambio:** se registra la serie oficial de crecimiento real del PIB base
  2018 del BCRD (`pib_dolares_2018.xls`, índice de volumen encadenado;
  `processed/pib-real-1996-2025.csv`) y la lámina 16 pasa a «Crecimiento y
  deuda, año por año» con el nuevo renderer `sync`: barras de crecimiento real
  arriba, línea de deuda consolidada como % del PIB abajo, escalas propias,
  mismo eje de años 2000–2025. El recorrido anual es una sola pasada
  (600 ms/año) con banda y puntos sincronizados; `A` pausa y reanuda; reduced
  motion y QA dejan foco estático en 2025. El pie aclara base, años
  provisionales 2023–2025 y los parciales 2026 (PIB +4.6% ene–sep; deuda T3
  56.61%). La lámina conserva la tecla `r`.
- **Motivo:** el usuario aportó una tabla de crecimiento y deuda para contrastar
  ambas series; la serie oficial del BCRD difiere de las cifras redondeadas de
  prensa en 2020 (−7.64% vs −7.9%) y 2021 (13.66% vs 14.0%). Superponer dos
  unidades en un eje dual induce a error; dos paneles alineados permiten leer
  el mismo año sin mezclar escalas ni afirmar causalidad.
- **Regla:** `SKILL.md` reglas 13/42 y §6.1; `design-system.md` §5.8c, §6.7,
  §7.7; `deck-spec.md` §3.28; `chart-library.md` §1, §2.2, §4.1, §6. La
  animación `sync` es de una sola pasada, no un bucle; no compite con
  `trace`/`tour`. Los SVG deben medir ≥12 px efectivos a 1366×768. Se
  documentan las discrepancias de cifras y las fuentes primarias en
  `data/notes/metodologia-deuda.md` y `data/README.md`.
- **Consecuencia:** se reconstruye el índice con `npm run site:build`; la
  portada no cambia y la miniatura se conserva. Los parciales 2026 no se
  mezclan en la serie anual de la lámina.
- **Archivos:** `decks/004-economia-y-deuda-rd/deck.json`;
  `decks/004-economia-y-deuda-rd/data/README.md`;
  `decks/004-economia-y-deuda-rd/data/processed/pib-real-1996-2025.csv`;
  `decks/004-economia-y-deuda-rd/data/notes/metodologia-deuda.md`;
  `scripts/lib/renderers.mjs`; `scripts/lib/spec.mjs`;
  `references/deck.schema.json`; `references/deck-spec.md`;
  `references/design-system.md`; `references/chart-library.md`; `SKILL.md`;
  `decks/001-sector-electrico/racionalitico-sector-electrico.html`; esta
  bitácora.

## 2026-12-28 — Deuda 2020 y PIB real base 2018 (001, 003, 004)

- **Decks:** 001 Sector Eléctrico (1.0.1), 003 Costo del estudiante (0.9.4),
  004 Economía y Deuda RD (0.11.1).
- **Cambio:** se verificó contra el libro anual del BCRD
  (`Deuda_Consolidada_Por_Sector.xls`) que la deuda consolidada de 2020 fue
  69.4040% del PIB (US$54,469.25M / US$78,481.4M; perímetro SPNF + BCRD bruto
  − intragubernamental), con SPNF 56.86% y 69.22% si se usa el PIB base 2018
  (US$78,686.5M). La lámina 17 de 004 conserva 69.40% pero cualifica perímetro,
  denominador y cifra alternativa, y su footnote queda en una línea. La
  corrección del PIB real 2020 a −7.64% (base 2018) se aplica en 001 (lámina
  22) y 003; 001 documenta la discrepancia con la cifra redondeada anterior.
- **Motivo:** la prensa citaba 69.2%/69.3% sin declarar perímetro ni PIB, y
  algunas series mezclaban SPNF con consolidada. La serie oficial base 2018
  también corrige el crecimiento 2020 de −6.7% a −7.64%.
- **Regla:** `investigacion-fuentes` §4 (perímetro y denominador, año base);
  `SKILL.md` regla 43. Los ratios se copian como los publica la fuente; si se
  recalcula con otro PIB, se dice y se conservan ambas cifras. El perímetro
  consolidado no se usa en el balance de gestión de 001 para no mezclar deuda
  con gasto corriente.
- **Consecuencia:** `FUENTES.md`, `data/notes/metodologia-deuda.md` y
  `comparativo-gestion-electrica-2019-2026.md` registran las cifras y
  discrepancias. Sin cambio de portada; miniatura intacta.
- **Archivos:** `decks/001-sector-electrico/`; `decks/003-costo-estudiante-rd/`;
  `decks/004-economia-y-deuda-rd/`; `SKILL.md`; `investigacion-fuentes/SKILL.md`;
  esta bitácora.

## 2026-12-28 — Deck 002: ponderación de la prima y base de febrero (0.10.1)

- **Deck:** 002 Combustibles RD.
- **Cambio:** la prima de refinación de 2026 se estandariza en 46.8% usando
  promedios simples mensuales ene–oct en ambos lados (WTI US$86.69/bbl;
  refinada US$127.30/bbl; costo RD$182.50/gal; diferencia US$40.61/bbl; 2017–2025
  se mantiene con promedios anuales EIA y se declara). El alza de RD se fecha
  contra la semana 21–27 feb 2026 (Premium RD$290.10; regular RD$272.50):
  +24.8% y +16.5% al 26 dic, con nueva fuente `MICM-PRECIOS-FEB-2026`. Se
  aclara que EE.UU. usa AAA (US$2.94) antes de la guerra y EIA (US$4.33) al 12
  oct, que los países del mapa son «del conflicto y del Golfo», y que el
  margen de RD$51.34 incluye transporte.
- **Motivo:** la lámina 19 sumaba +16.7%/+24.9% contra el 27 de enero y atribuía
  la diferencia a una base que no la justificaba; la 12 mezclaba WTI diario
  (87.02) con Gulf mensual (3.031), produciendo 46.3% frente a 46.8%.
- **Regla:** `SKILL.md` regla 43; `investigacion-fuentes` §4 (promedios y
  ponderación). Las series en curso se comparan con la misma convención en
  ambos lados; la ficha de fuente conserva el valor alternativo y su método.
- **Consecuencia:** 37 fuentes (se añade `MICM-PRECIOS-FEB-2026`); sin cambio
  de portada; índice reconstruido.
- **Archivos:** `decks/002-combustibles-en-rd/deck.json`; `FUENTES.md`;
  `guion.md`; HTML generado; esta bitácora.

## 2026-12-28 — Decks 003 y 005: causas, subconjuntos y años parciales

- **Decks:** 003 Costo del estudiante (0.9.4); 005 Muertes por acción policial
  (0.9.3).
- **Cambio:** en 003, las 61 jornadas, 1,384 horas y RD$4,471M de EDUCA se
  atribuyen a todas las causas de suspensión (clima 24.5%, protestas 25%,
  asambleas 8%, entre otras), no solo a paros; las protestas y asambleas suman
  33%; «once años» pasa a «diez años»; «cero reposiciones» se sustituye por
  «sin calendario público de reposición documentado» y se recalifican las
  láminas 23–35. En 005, el +52% de 2026 se marca como parcial (284 al 20 nov)
  frente al cierre de 187 en 2025; «la propiedad fue la única causa en 14»
  se limita a 14 de los 17 casos de robo/atraco; se verifica la serie 2022
  (1,389 intencionales; tasa 12.4).
- **Motivo:** un total de causas no puede presentarse como efecto exclusivo de
  los paros; comparar un parcial con un año completo infla la variación; y un
  subconjunto de 14 de 17 no autoriza un «en 14».
- **Regla:** `SKILL.md` regla 43; `investigacion-fuentes` §4 (totales y
  subconjuntos, período). «Sin evidencia documentada» no se convierte en
  «cero»; los parciales se comparan con el mismo corte o se cualifican.
- **Consecuencia:** 003 mantiene 26 fuentes; 005 mantiene 17. Sin cambio de
  portada; miniatura intacta.
- **Archivos:** `decks/003-costo-estudiante-rd/`; `decks/005-muertes-accion-policial-rd/`;
  esta bitácora.

## 2026-12-28 — Decks 006 y 009: fuentes primarias y lo reportado (v0.9.3 / v0.2.1)

- **Decks:** 006 Corrupción RD (0.9.3); 009 Educación antes que Metro
  (0.2.1, draft).
- **Cambio:** 006 añade la nota oficial de la PGR sobre Operación 13
  (13 feb 2023, >RD$500M) y la apelación de Antipulpo (audiencia 12 ene 2027),
  ajusta fechas procesales (dispositivo 15 jun, fallo 16 jun, lectura íntegra
  14 ago 2026; auto de apertura 5 jun y primera audiencia 11 ago para el caso
  de Coral), precisa que los RD$3M de Operación 13 son indemnización al Estado
  por daño a su imagen (con otras indemnizaciones a víctimas privadas), y
  distingue acuerdos de Medusa al 3 abr 2024 y devoluciones al 4 sep 2025.
  Pasa de 22 a 24 fuentes. 009 califica la Línea 2C como «costo reportado» de
  RD$29,850M, no liquidación auditada, y añade los registros de Hacienda
  (38,111.5M y 43,403.6M) como fuentes `HACIENDA-2025` y
  `LISTIN-HACIENDA-2026` (29 → 31 fuentes).
- **Motivo:** las láminas daban por cerrados casos con apelación pendiente,
  confundían indemnización pública con privada y presentaban una cifra de
  ejecutor como costo final auditado.
- **Regla:** `SKILL.md` regla 43; `investigacion-fuentes` §4 (estados de una
  cifra, fechas procesales, reportado vs. liquidación). Se distingue
  imputado/decomisado/inmovilizado/confirmado y se declara el perímetro
  (SENASA PGR vs. CCRD; 2C reportado vs. registros de Hacienda).
- **Consecuencia:** se actualizan `data/README.md`, CSV y notas de conciliación
  de 006 con hashes nuevos; sin cambio de portada; índice reconstruido.
- **Archivos:** `decks/006-corrupcion-rd/`; `decks/009-educacion-antes-que-metro/`;
  `SKILL.md`; `investigacion-fuentes/SKILL.md`; esta bitácora.

## 2026-12-29 — Deck 002: gráfico indexado, Metro provisional y fuentes densas (0.11.0)

- **Deck:** 002 Combustibles RD.
- **Cambio:** nueva lámina 08 con cuatro líneas (WTI, gasolina EE.UU., regular
  y Premium RD) en un solo eje indexado enero 2026 = 100, diciembre parcial con
  marcador hueco y asterisco, tarjetas de nivel y cursor SMIL de un solo bucle
  que se pausa con `A` y se oculta con `prefers-reduced-motion`. Se añade
  lámina 20 de cinco combustibles congelados y lámina 22 que compara el
  subsidio combinado de un solo año con el costo estimado del Metro en pesos de
  2026. La base combinada pasa a observado+anunciado (RD$169,824.5M ≈
  RD$170,000M); la proyección de cierre (~RD$171.5B) queda como escenario en
  notas. Chile pasa a ~US$803M observado+anunciado. Se agrega `tight` al
  renderer de fuentes (12 px, interlineado 1.1, columnas CSS balanceadas).
- **Motivo:** la apertura anterior no mostraba la divergencia entre el choque
  internacional y el precio local congelado; comparar 51.7%/94.9%/232.1% usaba
  la proyección como si fuera observada; la comparación con el Metro necesitaba
  horizonte y carácter provisional explícitos; la lámina de 41 fuentes no cabía
  a 1366×768 y no se podía reducir la letra.
- **Regla:** `SKILL.md` reglas 42–43 (indexar evolución relativa y declarar
  horizontes flujo vs. acumulado); `design-system.md` §5.46–5.48 y §6;
  `chart-library.md` §4–5 (eje único indexado, mes parcial, flujo vs.
  acumulado); `deck-spec.md` §3.14 (`compact`/`tight`/`cols`);
  `legibilidad.md` (excepción de fuentes).
- **Consecuencia:** 28 láminas, 41 fuentes; sin cambio de portada; índice
  reconstruido. Documentación de datos y hashes actualizados; se retiran
  `obras-equivalentes.csv` y fuentes redundantes.
- **Archivos:** `decks/002-combustibles-en-rd/`; `SKILL.md`;
  `design-system.md`; `chart-library.md`; `deck-spec.md`; `legibilidad.md`;
  esta bitácora.

## 2026-12-29 — Deck 002: precio internacional, crudo real y subsidio/PIB (0.12.0)

- **Deck:** 002 Combustibles RD.
- **Cambio:** pasa de 28 a 33 láminas y de 41 a 47 fuentes. Nuevas láminas:
  18 crudo WTI real por mandato en dólares de 2026 (EIA/FRED + BLS/FRED IPC);
  20 gasolina por litro en 12 países con línea de promedio mundial (GPP, 21 dic
  2026); 22 subsidio eléctrico ejecutado 2020–2025 y cierre estimado 2026
  (Digepres vía El Nacional y Diario Libre); 25 subsidio combinado como % del
  PIB (1.95%) frente al déficit financiero (4.2% del PIB, 46.4% del déficit);
  29 crecimiento 2026 RD (+4.7%, BCRD) frente a Chile (−0.5%; minería −7.5%,
  no minería +0.5%, BCCh). La cronología (17) suma la guerra arancelaria
  (feb 2025) y EE.UU.–Irán/Hormuz (feb 2026). Se actualizan las referencias
  internas de lámina (21 → 24) y las actas: Apertura 1–7, El precio 8–14, El
  mundo 15–20, El subsidio 21–30, Cierre 31–33.
- **Motivo:** la tesis del malestar inducido necesita evidencia visible de que
  RD no tiene gasolina barata en la región, de que el crudo real de hoy no es
  excepcional frente a mandatos anteriores, de que el subsidio eléctrico se
  triplicó y de que el subsidio combinado equivale a casi la mitad del déficit.
  La serie eléctrica empieza en 2020 (año de transición), así que no se usa para
  comparar gobiernos completos; para el pasado se usa el crudo real por mandato.
- **Regla:** `SKILL.md` regla 44 (año de transición y comparaciones macro sin
  causalidad); `design-system.md` §5.49–5.50 y §5.47 renumerada; `chart-library.md`
  §2.1 (ranking compacto con referencia, serie real, parte de un total fiscal y
  columnas con signo); `legibilidad.md` (fuentes densas hasta ~50 entradas).
- **Consecuencia:** 33 láminas, 47 fuentes, versión 0.12.0; se añaden cinco CSV
  procesados y series crudas de FRED/BCRD/El Nacional/Swissinfo/GPP; sin cambio
  de portada (miniatura intacta). QA 1366×768 y 1920×1080, claro y oscuro, sin
  overflow; título, legibilidad y fuentes sin hallazgos. Índice reconstruido.
- **Archivos:** `decks/002-combustibles-en-rd/`; `SKILL.md`;
  `design-system.md`; `chart-library.md`; `legibilidad.md`; esta bitácora.

## 2026-12-29 — Deck 002: recorrido mensual legible y dos tablas de detalle (0.13.0)

- **Deck:** 002 Combustibles RD.
- **Cambio:** la lámina 08 deja el cursor SMIL de 16 s (que solo movía un punto
  y dejaba las tarjetas fijas en diciembre) y pasa a un recorrido JS de 3.5 s
  por mes (42.5 s por ciclo con 4 s en diciembre) que mueve el cursor y los
  cuatro puntos y actualiza las cuatro tarjetas con nivel, variación del mes y
  acumulada (`mes` y `año`). `A` pausa y reanuda en el mismo mes;
  `prefers-reduced-motion` y QA dejan diciembre. Se añaden la lámina 09
  (`monthly` de 12 meses con la columna de precio del WTI destacada mediante
  `hi: true` → `.col-hi`) y la lámina 10 (`table` de cuatro filas con la fila
  del WTI resaltada). El deck pasa de 33 a 35 láminas y de 0.12.0 a 0.13.0;
  se renumeran las referencias internas de lámina y las actas (Apertura 1–7,
  El precio 8–16, El mundo 17–22, El subsidio 23–32, Cierre 33–35).
- **Motivo:** una animación que solo desplaza un cursor sin mostrar la cifra ni
  el porcentaje de cada mes no comunica; el usuario necesita leer el dato
  mientras avanza y comparar el crudo con el surtidor congelado. La tabla
  mensual y el resumen breve dan el detalle exacto sin saturar el gráfico.
- **Regla:** `SKILL.md` regla 45 y checklist; `design-system.md` §5.46 y
  §5.46b; `chart-library.md` §2.4; `deck-spec.md` §3.6b (`hi`/`highlight`);
  `renderers.mjs` (`monthly` emite `.col-hi`); CSS canónico `.fuel-table`
  `.col-hi` y `.idx-chart .idx-month`.
- **Consecuencia:** 35 láminas, 47 fuentes; sin cambio de portada (miniatura
  intacta). QA 1366×768 y 1920×1080, claro y oscuro, sin overflow; título,
  legibilidad y fuentes sin hallazgos; animación verificada en navegador real
  (ene→feb→mar, pausa/reanudación y reinicio al volver). Índice reconstruido.
- **Archivos:** `decks/002-combustibles-en-rd/`; canónico CSS/JS;
  `renderers.mjs`; `SKILL.md`; `design-system.md`; `chart-library.md`;
  `deck-spec.md`; esta bitácora.

## 2026-12-29 — Deck 002: feedback visual mensual, reorden y recarga en portada (0.14.0)

- **Deck:** 002 Combustibles RD.
- **Cambio:** la lámina 08 pinta cada cifra según la dirección del mes
  (`is-up` rojo `--tour-up`, `is-down` verde `--tour-down`, `is-flat` ámbar
  `--tour-flat`, `is-base` tinta base) y dispara un pulso breve `monthTick` /
  `monthSubTick` (1.15 s) en cada cambio, para que el presentador señale el
  dato mientras la animación avanza. Se mueve la lámina «¿Por qué la gasolina
  no baja en República Dominicana?» (clave `v`) de la posición 16 a la 11,
  justo después de la tabla breve (10); las antiguas 11–15 pasan a 12–16. Al
  recargar, el deck siempre abre la lámina 01: se eliminó la lectura y
  escritura del hash `#slide-N`. Se corrigió la referencia interna del pie de
  la lámina movida (lámina 24 → 26).
- **Motivo:** los números que cambian sin transición ni color pasan
  desapercibidos en vivo; la comparación visual entre EE.UU. y RD se refuerza
  con rojo/verde/ámbar. La explicación de por qué no baja la gasolina va antes
  de la composición del precio y después de ver la divergencia mensual. La
  recarga debe reiniciar la presentación desde la portada.
- **Regla:** `SKILL.md` regla 45; `design-system.md` §5.46 y validación móvil;
  `docs/replicar-indice.md`; `data/README.md` y notas renumeradas.
- **Consecuencia:** 35 láminas, 47 fuentes, versión 0.14.0; sin cambio de
  portada. Sin pruebas ni capturas en esta iteración: el autor valida en vivo.
- **Archivos:** `decks/002-combustibles-en-rd/`; canónico CSS/JS;
  `SKILL.md`; `design-system.md`; `docs/replicar-indice.md`; esta bitácora.
