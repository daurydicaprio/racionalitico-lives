# Biblioteca de gráficos

Catálogo de **arquetipos visuales** del sistema Racionalítico y regla de
decisión por lámina. No es un catálogo de estilos: cada arquetipo responde una
pregunta distinta. El renderer se elige por la pregunta, no por la forma.

- Tipos implementados: `deck-spec.md` §3.
- Tokens, tipografía y animación: `design-system.md`.
- Recetas copiables, paleta, márgenes, animaciones y assets: `visual-library.md`.
- Plantillas SVG de arranque: `assets/charts/`.
- Si el arquetipo no existe, se aproxima con uno implementado o se usa `raw`
  **solo** si el componente ya vive en el CSS canónico.

---

## 1. Regla de decisión

Una lámina = una pregunta. Elige la fila de la pregunta y usa el tipo indicado.

| La pregunta de la lámina | Arquetipo | `type` | Cuándo no usarlo |
|---|---|---|---|
| ¿Quién es mayor y en qué orden? | Barras horizontales / ranking | `hbars` | Series de tiempo. |
| ¿Cómo cambió cada categoría entre dos momentos? | Barras agrupadas | `bars` | Más de 3 series. |
| ¿Cuánto ocupa cada cosa en la misma escala física? | Siluetas a escala | `figures` | Valores que no se comparan por tamaño. |
| ¿Cuánto creció una cifra y cuánto pesa el salto? | Cono de crecimiento | `growth` | Cambios menores o áreas que no se leen. |
| ¿Qué pasos ordenan un proceso? | Escalera de proceso | `steps` | Cuando la altura debe significar magnitud. |
| ¿Cómo se llega a la meta por etapas y a qué costo? | Proyección por etapas | `plan` | Cuando la altura debe significar magnitud. |
| ¿Cuánto pesa cada parte de un total? | Barra de participación 100% | `sharebar` | Muchas categorías diminutas. |
| ¿Cómo se compone un total y cómo cambia? | Columnas apiladas | `stackbar` | Comparar partes entre columnas lejanas. |
| ¿Qué contribuyó al cambio? | Cascada | `waterfall` | Datos sin suma verificable. |
| ¿Cuántas unidades de algo hay? | Puntos / waffle | `dots` | Cifras mayores a ~200 unidades. |
| ¿De cada 100, cuántos caen en cada grupo? | Waffle de 100 con glifo | `dots` (`mode: "waffle"`, `glyph: "window"`) | Cuando la suma no es 100. |
| ¿Cuánto es esto al lado de aquello? | Círculos de área | `circles` | Diferencias menores al 30%. |
| ¿Cuál es la tendencia? | Línea | `line` | Menos de 4 puntos. |
| ¿Cómo evolucionan dos series de distinta unidad en el mismo tiempo? | Dos paneles sincronizados | `sync` | Si comparten unidad o no hay un mismo eje temporal. |
| ¿Cuándo cambió el régimen? | Escalera | `step` | Tendencias continuas. |
| ¿Cuándo ocurrió cada hito? | Timeline de puntos | `timeline` | Más de 6 hitos. |
| ¿Dónde cae una fecha entre dos extremos? | Timeline con eje proporcional | `timeline` (`mode: "axis"`) | Hitos que necesitan detalle largo. |
| ¿Dónde cae un valor dentro de una banda? | Rangos / lollipop | `ranges` | Una sola cifra sin banda. |
| ¿Dónde se concentra la intensidad? | Mapa de calor | `heatmap` | Menos de 3 columnas. |
| ¿Qué capas componen el fenómeno? | Pila de capas | `stack` | Datos que deben sumar visualmente. |
| ¿Qué parte de un todo es una cifra? | Dona | `donut` | Más de 3 donas. |
| ¿Cuál es la cifra que ordena la historia? | Tira de KPI | `metrics` | Más de 4 cifras. |
| ¿Dónde ocurre físicamente? | Mapa de puntos | `map` | Coropletas o flujos animados. |
| ¿Qué dice el dato, sin gráfico? | Declaración | `statement` | Cuando hace falta comparar. |
| ¿Cuál es la tesis de marca? | Tesis con isotipo | `thesis` | En medio de un acto de datos. |
| ¿Hay que ver el detalle exacto? | Tabla | `table` | Si la lectura es una sola cifra. |
| ¿Cómo evolucionó mes a mes el precio, el subsidio y el volumen? | Tabla mensual por bloques | `monthly` | Si solo hay 2–3 meses o una sola serie. |

### Regla de oro

1. Si la idea es **magnitud**, barras.
2. Si la idea es **tiempo**, línea o escalera.
3. Si la idea es **parte de un todo**, participación, pila o dona.
4. Si la idea es **cambio**, cascada.
5. Si la idea es **posición dentro de un rango**, rangos.
6. Si la idea es **conteo**, puntos.
7. Si la idea es **densidad**, mapa de calor.
8. Si la idea es **jerarquía conceptual**, pila de capas.
9. Si la idea es **tamaño comparable**, siluetas a escala (`figures`).
10. Si la idea es **un salto de magnitud**, cono de crecimiento (`growth`); el
    área se mantiene honesta.
11. Si la idea es **una secuencia de pasos o etapas**, escalera (`steps`) o
    proyección (`plan`), y se declara que la altura es ordinal.
12. Si la idea es **dos magnitudes de distinta unidad en el tiempo**, dos
    paneles alineados (`sync`) con escalas propias y un mismo eje de años;
    nunca un eje dual.
13. Si el gráfico no aclara, no va: usa `statement` o `metrics`.

---

## 2. Arquetipos implementados

### 2.1 Comparación y magnitud

| Arquetipo | Tipo | Campos clave | Receta |
|---|---|---|---|
| Ranking horizontal | `hbars` | `bars[].rank`, `display`, `delta`, `benchmark`, `loop`, `meta` | Ordena de mayor a menor; acento en el dato que se señala; `loop` opcional en una barra; `meta` añade una columna numérica (población, base, n). |
| Ranking con contexto | `hbars` | `metaLabel`, `header`, `compact` | 12–15 filas; encabezados y columna secundaria sin perder la lectura de la barra. |
| Ranking compacto con referencia | `hbars` | `compact`, `header`, `benchmark`, `benchmarkLabel`, `labelLabel`, `valueLabel` | 10–15 filas con línea de promedio mundial o meta; una sola barra en acento; el titular afirma solo lo que el orden sostiene. |
| Serie en términos reales | `hbars` | `bars[].sub`, `display`, `loop` | Filas cronológicas (mandatos, años) deflactadas a una fecha de referencia; el footnote declara IPC, fechas y tramo parcial. |
| Parte de un total fiscal | `hbars` | `max` porcentual, `bars[]` | Dos filas (partida y total) en % del PIB; el cociente va en `note` o bajada, no como barra adicional. |
| Barras con referencia | `hbars` | `benchmark`, `benchmarkLabel`, `benchmarkPosition` | Línea vertical en el promedio o la meta; `benchmarkPosition: "top"` la convierte en leyenda. |
| Barras agrupadas | `bars` | `items[].values`, `series`, `unit`, `zeroLabel`, `loop` | Máximo 3 series; base cero; negativos hacia abajo; `loop` opcional en el pico. |
| Columnas con signo | `bars` | `items[].value`, `min`, `max`, `unit`, `loop` | 4–6 columnas positivas y negativas; piso y techo simétricos si el signo importa; el pie declara si son proyecciones. |
| Participación 100% | `sharebar` | `segments[].value`, `tone`, `chartValue`, `barDisplay`, `loop` | 3–5 segmentos; el acento en la parte que importa; `barDisplay` separa el texto del segmento de la leyenda. |
| Columnas apiladas | `stackbar` | `columns[].segments`, `max`, `total` | Totales arriba; segmentos de abajo hacia arriba; leyenda automática desde los segmentos. |
| Cascada | `waterfall` | `items[].type` (`start`/`delta`/`total`), `items[].detail`, `loop` | Empieza y termina en totales; deltas en gris/acento; `detail` va bajo la etiqueta (`5,188 GWh · 12 meses`); `loop` opcional en el total. |
| Puntos / unidad | `dots` | `groups[].value`, `perUnit`, `loop` | Un punto = una unidad; no saturar más de ~120 puntos; `loop` opcional en un grupo. |
| Waffle | `dots` | `mode: "waffle"`, `segments` | Exactamente 100 celdas; “de cada 100”. |
| Círculos de área | `circles` | `items[].value`, `maxSize`, `loop` | Dos o tres círculos; siempre decir “área proporcional”; `loop` opcional en el dato señalado. |
| Obras vs. un monto | `circles` (`layout: "works"`) | `reference`, `hero`, `items[].cost`, `items[].times` | Referencia grande + lista de dos columnas; misma escala, piso de 20 px. |
| Siluetas a escala | `figures` | `items[].value`, `shape` (`tower`/`arch`/`block`), `year`, `facts`, `aside.rows` | Dos o tres siluetas con la misma escala; el valor manda la altura; `aside` prueba la tesis con 2–3 filas. |
| Cono de crecimiento | `growth` | `from`/`to` (`value`, `display`, `caption`), `periodLabel`, `scale` | Un solo salto; el lado crece con √(valor) para conservar el área; el pie declara la razón. |

### 2.2 Evolución y tiempo

| Arquetipo | Tipo | Campos clave | Receta |
|---|---|---|---|
| Línea simple | `line` | `series` objeto o array, `pulse` | 4+ puntos; resalta el último; `pulse` añade el anillo del corte. |
| Dos paneles sincronizados | `sync` | `labels`, `panels[2]` (`type`, `values`, `label`, `shortLabel`, `min`, `max`, `ticks`), `focus`, `stepMs` | Dos unidades distintas, mismo eje de años; barras arriba y línea abajo; recorrido único 2000→2025, `A` pausa; estado estático en `focus`. |
| Línea multi-serie | `line` | `series[]`, `tone`, `dashed`, `endLabels` | Máximo 3 series; etiquetas al final. |
| Línea multi-serie indexada | `raw` (SVG) | series[], base, partialLast, cursor | 4 series con unidades distintas en un solo eje (enero = 100); leyenda y extremos rotulados; diciembre parcial con círculo hueco y asterisco; cursor mensual SMIL opcional (único bucle; `A` pausa; oculto en movimiento reducido). |
| Línea con umbral | `line` | `threshold` | Línea punteada roja; rótulo a la derecha. |
| Línea con umbrales | `line` | `thresholds[].value`, `label` | Dos o tres umbrales; el rótulo va sobre el extremo izquierdo. |
| Línea con extremos rotulados | `line` | `edgeLabels`, `startCaption`, `endCaption` | Solo los extremos en tamaño titular; el resto de los puntos se calla. |
| Línea con bandas | `line` | `bands` | Bandas de acento al 8% para períodos. |
| Línea con eventos | `line` | `events[].index` | Línea vertical + rótulo bajo el eje. |
| Línea con anotaciones | `line` | `callouts` | Una o dos llamadas; no más. |
| Escalera | `step` | Igual que `line` | Cambios discretos de tarifa, régimen o meta. |
| Timeline | `timeline` | `events[].date`, `label`, `detail` | 3–6 hitos; último con anillo. |
| Timeline con eje | `timeline` (`mode: "axis"`) | `from`, `to`, `ticks`, `events[].at` | Eje continuo: la posición del hito es su fecha; 2–4 hitos; `at` es el año o valor numérico. |

### 2.3 Rango, distribución y densidad

| Arquetipo | Tipo | Campos clave | Receta |
|---|---|---|---|
| Rango min–max | `ranges` | `from`, `to`, `marker` | Banda gris/acento; marcador en el valor leído. |
| Lollipop | `ranges` | `mode: "lollipop"` | Línea fina y dos marcadores; menos tinta que barras. |
| Gantt | `ranges` | `from`/`to` en unidades de tiempo, `ticks` | Filas = proyectos; escala arriba o abajo. |
| Mapa de calor | `heatmap` | `columns`, `rows[].cells` | 3–6 columnas; `estimate` para proyecciones. |
| Mapa de cuellos | `map` | `points`, `countries`, `home`, `view` | Puntos numerados + países rotulados; un solo bucle (el punto propio). |

### 2.4 Composición y narrativa

| Arquetipo | Tipo | Campos clave | Receta |
|---|---|---|---|
| Dona | `donut` | `value`, `total`, `display`, `items` | Una o dos donas; el número central manda. |
| Pila de capas | `stack` | `layers[].label`, `note`, `tone` | De lo general a lo específico; base en acento. |
| Tira de KPI | `metrics` | `items[].value`, `unit`, `accent` | 2–4 cifras; una sola en acento. |
| Tabla | `table` | `columns`, `rows` | Solo cuando el detalle exacto es la idea. |
| Barril vs refinado | `table` | `columns` con `align`, `rows` anuales, `highlight` | 5 columnas × 10 años; año, choque, crudo, producto y prima; fila de corte en acento. El precio del barril es referencia: el producto refinado es el que se importa. |
| Tabla mensual de precio y subsidio | `monthly` | `groups[].columns`, `months[]`, `total`, `checks`, `validation` | 12 meses × 3 bloques (oficial, sin subsidio, subsidio) + cuenta fiscal. Una fila por mes; mes pico en acento; proyección en cursiva. Declara la aritmética en `checks` y exige variación en `validation.vary`. |
| Tabla mensual de precio con columna destacada | `monthly` | `groups[].columns[].hi`, `months[]` | 12 meses × 3 bloques (crudo, referencia internacional, precio local). Marca con `hi: true` la columna que debe leerse primero (precio del crudo); el resto queda neutro. Sirve de detalle exacto debajo de un gráfico indexado animado. |
| Resumen de cuatro indicadores | `table` | 4 filas, `rows[].highlight` | Precio de cierre, cambio del mes y cambio desde enero; una fila resaltada (crudo WTI). Emula una tira de KPI sin perder precisión ni unidad. |
| Escalera de proceso | `steps` | `steps[].num`, `label`, `value`, `detail`, `accent` | 4–6 pasos; la altura es ordinal (decláralo en el pie); `value` es la cifra grande; el último paso en acento. |
| Proyección por etapas | `plan` | `stages[].year`, `label`, `detail`, `allocation.segments` | 3–6 etapas; la altura es secuencia, no magnitud; la barra de asignación reparte el monto o el uso. |

---

## 3. Arquetipos de referencia aún no implementados

Estos arquetipos aparecen en las referencias visuales, pero el sistema no tiene
renderer propio. Usa la aproximación indicada; si el tema los necesita de forma
recurrente, se implementan en el canónico y se añaden aquí.

| Arquetipo | Estado | Aproximación recomendada |
|---|---|---|
| Slope chart (dos momentos, muchas categorías) | ◐ | `hbars` con `delta`, o `line` de dos puntos por serie. |
| Dumbbell (dos valores por fila) | ◐ | `ranges` con `mode: "lollipop"` y `markers`. |
| Bullet chart (valor vs. meta vs. banda) | ◐ | `hbars` con `benchmark`. |
| Gantt de proyectos | ✅ | `ranges` con `from`/`to` y `ticks`. |
| Box plot / bigotes | ◐ | `ranges` con `from`/`to` (rango) y `markers` (mediana). |
| Pirámide poblacional | ◐ | `bars` con valores negativos en un lado. |
| Funnel | ◐ | `stackbar` con columnas descendentes o `hbars` ordenadas. |
| Treemap | ◐ | `sharebar` o `stackbar`; no hay treemap real. |
| Área / streamgraph | ◐ | `line` con `bands`; el área rellena no está implementada. |
| Small multiples | ◐ | Varias láminas `line`/`bars`, o `raw` con SVG existente. |
| Dispersión (scatter) | ○ | `table` o `raw`; no usar si no hay dos variables claras. |
| Burbujas | ◐ | `circles` (solo una variable, área). |
| Radar | ○ | No recomendado en la marca; usa `table` o `hbars`. |
| Matriz 2×2 | ○ | `table` con celdas resaltadas o `raw`. |
| Sankey / chord | ○ | `waterfall` o `stackbar`; no hay flujo. |
| Pictograma | ◐ | `dots` con `perUnit`. |
| Mapa de puntos | ✅ | `map` con Natural Earth 110m; no hay coropletas. |
| Mapa coroplético | ◐ | `map` solo ubica puntos; para relleno por región usa `raw` con un SVG propio. |
| Heatmap de calendario | ◐ | `heatmap` (matriz), no calendario real. |

Leyenda: ✅ implementado · ◐ aproximable con un tipo existente · ○ sin
equivalente; justificar antes de usarlo.

---

## 4. Paleta y reglas de marca

- Series: `text` → `muted` → `accent` → `faint`. **Nunca** verdes, azules ni
  colores ajenos.
- El acento rojo marca **una** idea por lámina: el dato que se señala, no todo.
- El gris es contexto; el negro es dato; el rojo es la tesis.
- No hay líneas decorativas, tarjetas con sombra ni gradientes.
- Todo gráfico debe seguir siendo legible en captura estática (sin animación).
- Un solo bucle por lámina, sobre el dato que el presentador señala.

---

## 4.1 Integridad del dato y del gráfico

Un gráfico que miente es peor que no tener gráfico. Antes de elegir el
arquetipo, verifica estas reglas.

### Tiempo y escala

- **Timeline proporcional o corte explícito.** La distancia entre hitos debe
  representar el tiempo. Si dos intervalos desiguales se comprimen para que
  quepan, se marca `CORTE` y se rotula la duración real del tramo largo. Nunca
  se reparten los hitos a intervalos iguales cuando las fechas no lo son.
- **Eje x honesto.** Un punto por año, no un punto por categoría. Si el último
  dato es un rango (2022–26), se dibuja una banda; no se inventa un punto en
  2026 como si fuera una observación anual.
- **Cambio porcentual con base explícita.** `+22.7% desde 2019`, no `+22.7%`
  colgando de un gráfico que empieza en 2016. La base y el período van en la
  misma frase o en la etiqueta.
- **Dos unidades, dos paneles.** Si dos series tienen unidades o escalas
  distintas (crecimiento real % y deuda % del PIB), no comparten eje dual: usa
  `sync` con dos paneles apilados, escalas propias y el mismo eje de años. La
  banda vertical marca el mismo año en ambos sin sugerir causalidad. Si lo que se
  compara es la **evolución relativa** de tres o cuatro series, se indexan a una
  base común (p. ej. enero 2026 = 100) en un solo eje y se declara la base; el
  nivel absoluto va en tarjetas o etiquetas, no en un segundo eje.
- **Flujo anual vs. stock acumulado.** Un gasto de un año no se compara con el
  costo acumulado de una obra de varios años sin decirlo en la lámina y en el
  pie. Si se hace, se etiqueta el horizonte («un solo año»), se declara que la
  cifra acumulada es una estimación provisional y se evitan verbos de causalidad
  o de «lo que se pudo construir».

### Magnitud, área y conteo

- **Área proporcional.** En círculos, el diámetro se recalcula cuando cambia el
  valor: `d2 = d1 × √(v2/v1)`. Si el texto dice `~RD$170B`, el círculo no puede
  conservar el tamaño de `~RD$165B`.
- **Cono con área honesta.** En `growth`, el lado del cuadrado crece con
  `√(v2/v1)` para que el área represente el valor. Si el cuadrado final supera
  el alto disponible, se reduce el inicial y se conserva la razón; nunca se
  estira solo un lado.
- **Siluetas a la misma escala.** En `figures`, todas las siluetas comparten
  escala y línea de base. La altura es el dato; el ancho es la forma. No se
  dibuja una silueta grande porque “importa más”.
- **Altura ordinal declarada.** En `steps` y `plan` la altura ordena la
  secuencia, no mide magnitud. El pie lo dice: “alturas = secuencia, no
  magnitud”. Si la lámina necesita magnitud, usa `hbars` o `bars`.
- **Puntos uno a uno.** Cada punto = una unidad. Para `<20%` se pintan como
  máximo **19/100**; para `≤20%`, 20/100. El redondeo visual nunca contradice
  el signo de la desigualdad.
- **Barras desde cero.** Si se compara magnitud, el eje empieza en cero. Un eje
  truncado solo se admite para una serie de tiempo con nota visible, nunca para
  barras.
- **Composición no es tendencia.** Si la idea es “de dónde sale el galón”, usa
  una barra 79/21; no una línea de WTI que no responde la pregunta.

### Denominadores y totales

- **El título usa el mismo denominador que la tasa.** Si el 3% se calcula sobre
  clientes facturados (`3,033,945`), el título dice “3.03 millones de clientes
  facturados”, no “3.3 millones”.
- **Un total para todo el deck.** Si el subsidio combinado es
  `~RD$121.5B + ~RD$48.3B ≈ RD$169.8B`, se presenta como `~RD$170B` en todas
  las láminas y el footnote muestra la suma. No conviven `160–170B`, `165B` y
  `170B`. Si existe una proyección de cierre (`~RD$50B`), va como escenario
  separado en notas y pies, no como base silenciosa.
- **La suma se ve.** En un ledger o una comparación, las partes deben sumar el
  total declarado (o el footnote debe explicar el redondeo).

### Proyecciones y series

- **Sólido = observado; punteado = proyectado.** La leyenda va visible, no solo
  en un asterisco. El número proyectado se etiqueta como tal. En gráficos de
  varias series, un trazo discontinuo puede distinguir una cuarta serie si la
  leyenda lo declara explícitamente; el corte parcial o proyectado se marca
  entonces con **marcador hueco + asterisco** y se explica en el pie.
- **No mezclar ejecución parcial con cierre anual.** `RD$98,132.8 MM` al 23 de
  octubre no es el total del año; el cierre es `~RD$121B`.
- **Períodos comparables.** No se compara un año completo con ocho meses sin
  decirlo; se anualiza o se marca el corte. Un mes parcial (diciembre al 22) se
  rotula `DIC*` y se dibuja con marcador hueco; no se mezcla con meses completos
  sin aviso.

### Unidades

- Una sola unidad por bloque: `MM` en ledgers con decimales, `B` en titulares.
- La unidad va en el encabezado o en la cifra, no en un span diminuto.
- Si cambia una cifra, se actualizan todas sus apariciones: HTML, `guion.md`,
  `FUENTES.md`, `deck.json` y footnote.

---

## 5. Cómo elegir y cómo cambiarlo

### Al crear una lámina

1. Escribe primero la pregunta en `objective`.
2. Busca la pregunta en §1 y toma el `type`.
3. Copia la receta de §2 y de `deck-spec.md` §3.
4. Si el arquetipo está en §3 como ◐, usa la aproximación; si es ○, justifica
   el `raw` o cambia la pregunta.

### Cuando el usuario pide otro gráfico

1. Identifica la pregunta que el nuevo gráfico debe responder.
2. Comprueba que el arquetipo esté implementado en §2 o aproximable en §3.
3. Cambia **solo** el `type` y el `copy` de esa lámina en `deck.json`.
4. Reconstruye con `npm run deck:build -- <slug>`.
5. Pasa `check-deck.mjs` y `qa-deck.mjs`; revisa overflow y captura.

Nunca se copia HTML de una imagen de referencia. La imagen sugiere el
arquetipo; el renderer lo produce con los tokens de la marca.

---

## 6. QA de un gráfico nuevo

- [ ] La pregunta de la lámina se responde sin leer el footnote.
- [ ] El eje o la escala es explícito; no hay ejes truncados sin aviso.
- [ ] Las unidades y el período están visibles.
- [ ] La distancia o el área es proporcional al dato (timeline, círculos, puntos).
- [ ] En `growth`, el área es honesta y el pie declara la razón.
- [ ] En `figures`, todas las siluetas comparten escala y línea de base.
- [ ] En `sync`, cada panel tiene su propia escala visible, comparten el mismo
      eje de años y el texto del SVG se lee a ≥12 px efectivos.
- [ ] En `sync`, el estado estático (`focus`) se entiende sin animación y el
      recorrido anual no afirma causalidad.
- [ ] En `steps` y `plan`, el pie aclara que la altura es una secuencia, no una magnitud.
- [ ] El título usa el mismo denominador y la misma base que la tasa.
- [ ] Las partes suman el total declarado o el footnote explica el redondeo.
- [ ] Proyección con leyenda sólido/punteado, no solo asterisco.
- [ ] Series de distinta unidad indexadas a una base común (o en paneles separados), sin eje dual; la base está en el gráfico y en el pie.
- [ ] El mes parcial se marca con círculo hueco, asterisco y corte en el pie; no se presenta como mes completo.
- [ ] Flujo anual vs. costo acumulado: horizonte («un solo año») y carácter provisional declarados en la lámina.
- [ ] Una sola unidad por bloque (`MM` o `B`), sin mezclar.
- [ ] El acento señala una sola idea.
- [ ] Cabe a 1366×768 y 1920×1080, light y dark.
- [ ] El estado final (sin animación) sigue siendo legible.
- [ ] La cifra es rastreable a `FUENTES.md` o al footnote.
- [ ] No se introdujo un color fuera de la paleta.
