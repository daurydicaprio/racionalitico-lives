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
