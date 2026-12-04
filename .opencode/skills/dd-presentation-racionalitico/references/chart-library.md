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
| ¿Cuánto pesa cada parte de un total? | Barra de participación 100% | `sharebar` | Muchas categorías diminutas. |
| ¿Cómo se compone un total y cómo cambia? | Columnas apiladas | `stackbar` | Comparar partes entre columnas lejanas. |
| ¿Qué contribuyó al cambio? | Cascada | `waterfall` | Datos sin suma verificable. |
| ¿Cuántas unidades de algo hay? | Puntos / waffle | `dots` | Cifras mayores a ~200 unidades. |
| ¿Cuánto es esto al lado de aquello? | Círculos de área | `circles` | Diferencias menores al 30%. |
| ¿Cuál es la tendencia? | Línea | `line` | Menos de 4 puntos. |
| ¿Cuándo cambió el régimen? | Escalera | `step` | Tendencias continuas. |
| ¿Cuándo ocurrió cada hito? | Timeline de puntos | `timeline` | Más de 6 hitos. |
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
9. Si el gráfico no aclara, no va: usa `statement` o `metrics`.

---

## 2. Arquetipos implementados

### 2.1 Comparación y magnitud

| Arquetipo | Tipo | Campos clave | Receta |
|---|---|---|---|
| Ranking horizontal | `hbars` | `bars[].rank`, `display`, `delta`, `benchmark`, `loop`, `meta` | Ordena de mayor a menor; acento en el dato que se señala; `loop` opcional en una barra; `meta` añade una columna numérica (población, base, n). |
| Ranking con contexto | `hbars` | `metaLabel`, `header`, `compact` | 12–15 filas; encabezados y columna secundaria sin perder la lectura de la barra. |
| Barras con referencia | `hbars` | `benchmark`, `benchmarkLabel`, `benchmarkPosition` | Línea vertical en el promedio o la meta; `benchmarkPosition: "top"` la convierte en leyenda. |
| Barras agrupadas | `bars` | `items[].values`, `series`, `unit`, `zeroLabel`, `loop` | Máximo 3 series; base cero; negativos hacia abajo; `loop` opcional en el pico. |
| Participación 100% | `sharebar` | `segments[].value`, `tone`, `chartValue`, `barDisplay`, `loop` | 3–5 segmentos; el acento en la parte que importa; `barDisplay` separa el texto del segmento de la leyenda. |
| Columnas apiladas | `stackbar` | `columns[].segments`, `max`, `total` | Totales arriba; segmentos de abajo hacia arriba; leyenda automática desde los segmentos. |
| Cascada | `waterfall` | `items[].type` (`start`/`delta`/`total`), `items[].detail`, `loop` | Empieza y termina en totales; deltas en gris/acento; `detail` va bajo la etiqueta (`5,188 GWh · 12 meses`); `loop` opcional en el total. |
| Puntos / unidad | `dots` | `groups[].value`, `perUnit`, `loop` | Un punto = una unidad; no saturar más de ~120 puntos; `loop` opcional en un grupo. |
| Waffle | `dots` | `mode: "waffle"`, `segments` | Exactamente 100 celdas; “de cada 100”. |
| Círculos de área | `circles` | `items[].value`, `maxSize`, `loop` | Dos o tres círculos; siempre decir “área proporcional”; `loop` opcional en el dato señalado. |
| Obras vs. un monto | `circles` (`layout: "works"`) | `reference`, `hero`, `items[].cost`, `items[].times` | Referencia grande + lista de dos columnas; misma escala, piso de 20 px. |

### 2.2 Evolución y tiempo

| Arquetipo | Tipo | Campos clave | Receta |
|---|---|---|---|
| Línea simple | `line` | `series` objeto o array, `pulse` | 4+ puntos; resalta el último; `pulse` añade el anillo del corte. |
| Línea multi-serie | `line` | `series[]`, `tone`, `dashed`, `endLabels` | Máximo 3 series; etiquetas al final. |
| Línea con umbral | `line` | `threshold` | Línea punteada roja; rótulo a la derecha. |
| Línea con bandas | `line` | `bands` | Bandas de acento al 8% para períodos. |
| Línea con eventos | `line` | `events[].index` | Línea vertical + rótulo bajo el eje. |
| Línea con anotaciones | `line` | `callouts` | Una o dos llamadas; no más. |
| Escalera | `step` | Igual que `line` | Cambios discretos de tarifa, régimen o meta. |
| Timeline | `timeline` | `events[].date`, `label`, `detail` | 3–6 hitos; último con anillo. |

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
- [ ] El acento señala una sola idea.
- [ ] Cabe a 1366×768 y 1920×1080, light y dark.
- [ ] El estado final (sin animación) sigue siendo legible.
- [ ] La cifra es rastreable a `FUENTES.md` o al footnote.
- [ ] No se introdujo un color fuera de la paleta.
