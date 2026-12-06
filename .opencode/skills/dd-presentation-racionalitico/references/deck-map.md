# Mapa del deck — Sector Eléctrico RD (2019–2026)

Referencia canónica: `../../../decks/001-sector-electrico/racionalitico-sector-electrico.html`
(**55 láminas**). 6 actos, teclado + dark/light + SVG inline.
Guion narrativo: `guion.md` (qué comunica cada lámina).

> Esta tabla es la fuente de verdad para orden, teclas y `data-title`. Si el
> HTML y este documento difieren, manda el HTML y hay que actualizar el mapa.

> **Apertura fija (todos los decks):** las láminas **01–07** son la
> introducción del autor y se repiten en el mismo orden: Portada (`1`), Tesis
> (`2`), Método (`~`), ¿Qué es la verdad? (`¿`), Toy' Jalto (`¬`), Mentira
> colectiva (`§`) y Posverdad (`j`). Solo la portada cambia de tema. La 02 y la
> 03 no llevan footline ni microcopy; 05–07 no llevan rojo, kicker ni footline;
> la 04 es un panel de acento a sangre completa con la cita a Nietzsche al pie.

> **Nota de vigencia (dic 2026):** el deck quedó en **55 láminas**. La primera
> reducción (69 → 47) fusionó láminas repetidas; la segunda (47 → 45) retiró la
> crisis de combustibles de septiembre (cifras no verificadas) y fusionó los dos
> contrafactuales de precio en una cascada. Luego se documentó el barrio (**22**)
> y se añadió la posverdad (**07**), para 47. En diciembre se sumaron **cuatro**
> láminas: **31 `5` La luz en la región**, **33 `6` Pérdidas y apagones**,
> **34 `_` Contrafactual de cobranza** y **38 `*` Refinar todo el combustible**,
> hasta 51. En una segunda pasada se añadió la lámina metodológica **32 `v`**
> Lo que la tabla no muestra, para un total de **52**. En la última pasada se
> corrigió la serie de pérdidas contra el MEM de agosto de 2026 y se insertaron
> **tres** láminas después de la matriz: **24 `q` Gracias Danilo por Punta
> Catalina**, **25 `r` Lo que Danilo dejó en agosto de 2020** y **26 `k` Más
> capacidad, más renovables y más subsidio**, para un total de **55**. La pasada
> final insertó la lámina constante **04 `¿` ¿Qué es la verdad?** entre Método y
> Toy' Jalto. Se conservaron las piezas fundamentales: **44 `s` Amortiguar**,
> **46 `,` Equivalencia Obras**, **47 `@` Reclamos** y **48 `&` Analogía
> Restaurante**. El segmento **Toy' Jalto + posverdad** va en **05 `¬`**,
> **06 `§`** y **07 `j`**; usa `.slide--noir` y **se invierte con el tema**:
> negro/blanco en oscuro, blanco/negro en claro.

## 1. Vista general

| # | Tecla | `data-title` | Componentes |
|---|-------|--------------|-------------|
| 01 | `1` | Portada | stage + hero |
| 02 | `2` | Tesis | stage--ed + thesis-grid (texto izq., logo der.) |
| 03 | `~` | Método | slide--stmt |
| 04 | `¿` | ¿Qué es la verdad? | slide--truth + truth-mark + línea grande + cita al pie |
| 05 | `¬` | Toy' Jalto | slide--noir + noir-main--close + lockup vertical |
| 06 | `§` | La mentira colectiva | slide--noir + noir-main--stack + pie Racionalítico × Toy' Jalto |
| 07 | `j` | La posverdad no miente, te enseña lo que ya crees verdad | slide--noir + noir-main--stack + 3 cifras + pie Racionalítico × Toy' Jalto |
| 08 | `z` | Unidades | unit-split centrado + 2 unit-panel + SVG grifo/balde animado + contador `TOTAL ACUMULADO` |
| 09 | `ñ` | Ejemplo kW y kWh | cols-3 + big-num + statement |
| 10 | `+` | Siglas y Métricas | grid-2x2 + mini barras de progreso |
| 11 | `3` | Serie Anual MEM | data-table + título y bajada centrados + footnote |
| 12 | `4` | El vaso del abastecimiento | cols-3 + 3 SVG vasos + statement + footnote |
| 13 | `7` | Línea Tiempo 2020 | chart-wrap · SVG timeline de puntos |
| 14 | `8` | Dilema 2020 | choice-grid + statement + footnote |
| 15 | `9` | 2019 vs 2020 | chart-wrap · SVG hbars + leyenda + footnote |
| 16 | `w` | Crecimiento y compras | stage--ed + growth-compare + delta-rows + ed-insight |
| 17 | `e` | Isla y Choques | split · SVG mapa 640×360 |
| 18 | `%` | Lo complejo lleva tiempo | cols-3 + statement |
| 19 | `>` | Punta Catalina: 752 MW y costo | timeline con corte sin solape + cols-3 + big-num + footnote |
| 20 | `?` | La emergencia duró 3 años y 3 meses | slide--stmt + slide--panel + stmt-metrics + panel inverso claro/oscuro |
| 21 | `y` | 2019, 2020 y 2026 | stage--ed + data-table + ed-insight |
| 22 | `u` | El barrio no explica todo el déficit | stage--ed + split (comparación 16% vs 84%) |
| 23 | `o` | Matriz 2019 vs 2026 | stage--ed + kpi-strip + SVG barras verticales agrupadas |
| 24 | `q` | Gracias Danilo por Punta Catalina | stage--center + pc-cards (3 tarjetas) + statement + footnote |
| 25 | `r` | Lo que Danilo dejó en agosto de 2020 | stage--data + kpi-strip--plain + statement + footnote |
| 26 | `k` | Más capacidad, más renovables y más subsidio | stage--data + rejilla MEJORÓ / NO MEJORÓ + statement + footnote |
| 26 | `` ` `` | Odebrecht | título y bajada en una línea + split + cronología 2016/2021/2024 + footnote |
| 28 | `d` | 4 Épocas | cols-4 + epoch-box + SVG línea 4 puntos |
| 29 | `g` | Origen del Precio kWh | título y bajada en una línea + cols-4 + epoch-box + formula-strip |
| 30 | `:` | Tu Factura 355 kWh | stage--ed + invoice + barra 52.9/47.1 + total animado + encabezado centrado |
| 31 | `5` | La luz en la región | stage--ed + data-table--compare + ed-insight |
| 32 | `v` | Lo que la tabla no muestra: contexto clave | stage--ed + context-grid (3 tarjetas) + context-label + context-figure + ed-foot |
| 33 | `6` | Pérdidas y apagones | stage--ed + hbars CSS de pérdidas + 3 tarjetas |
| 34 | `_` | ¿Y si la cobranza hubiera mejorado antes de 2020? | stage--ed + blame-grid (barras de pérdida + abastecimiento + choques) + ed-insight |
| 35 | `"` | Consumo y pago mes a mes | chart-wrap · SVG barras + línea + statement |
| 36 | `{` | Curva Dólar | chart-wrap · SVG línea indexada (2019=100) + statement |
| 37 | `}` | Petróleo y Refinación | chart-wrap · SVG barra 79/21 + cols-3 + big-num |
| 38 | `*` | Refinar todo el combustible | stage--ed + barra 79/21 + 3 tarjetas + ed-insight |
| 39 | `[` | Pérdidas 2026 vs 2020 | stage--data + chart-wrap · SVG cascada 860×330 + statement + footnote |
| 40 | `l` | Petróleo vs Gasolina | data-table + statement + SVG 300×210 |
| 41 | `$` | Gasolina ene–dic 2026 | stage--ed + chart-wrap · SVG 900×300 |
| 42 | `n` | Tres presiones | stage + tres círculos SVG + statement + footnote |
| 43 | `\|` | Subsidio diario | stage--ed + ledger + barra 1.9% PIB + ed-insight |
| 44 | `s` | Amortiguar Precios | big-num + split (menos obras / factura popular) + footnote |
| 45 | `)` | Subsidios vs PIB | stage--ed + hbars CSS + ed-insight |
| 46 | `,` | Equivalencia Obras | chart-wrap · SVG hbars proporcionales + footnote |
| 47 | `@` | Reclamos de Usuarios | cols-3 + 3 SVG donuts 150×150 + insight |
| 48 | `&` | Analogía Restaurante | split + rejilla de 100 iconos + lectura 100/3/1 |
| 49 | `(` | Reflexión Subsidios | cols-3 + epoch-box + statement |
| 50 | `/` | Metro vs 1 Año | stage + 2 círculos a escala (área) + footnote |
| 51 | `.` | Focalizar Subsidios | stage--ed + tres propuestas a la izquierda + rejilla de 100 puntos a la derecha + remate de una línea |
| 52 | `'` | Las 3 EDE | stage--ed + kpi-strip + ed-table + ed-grid-2 |
| 53 | `<` | Piensa, verifica, decide | slide--stmt |
| 54 | `-` | Racionalítico | stage + brand closing (wordmark completo) |
| 55 | `=` | Fuentes | split + split-line--plain |

> **Alineación:** las láminas de datos 11, 15, 19, 21, 24, 25, 26, 27, 29, 39,
> 40 y 55 usan `.stage--data` o `.stage--center` con eje izquierdo o centrado
> según el caso. Las tablas y los datos densos van a la izquierda; los gráficos
> protagonistas centran título, bajada y leyenda.

Teclas reservadas: `T` tema, `A` pausa de animación, `B` blackout,
`F` fullscreen, `M` ayuda, `Esc`, flechas, espacio, PageUp/PageDown, Backspace.

Rangos del modal (deben coincidir con el DOM):

| Rango | Teclas |
|---|---|
| 01–10 | `1 2 ~ ¿ ¬ § j z ñ +` |
| 11–19 | `3 4 7 8 9 w e % >` |
| 20–28 | <code>? y u o q r k &#96; d</code> |
| 29–37 | <code>g : 5 v 6 _ &quot; { }</code> |
| 38–46 | <code>* [ l $ n &#124; s ) ,</code> |
| 47–55 | <code>@ &amp; ( / . &#x27; &lt; - =</code> |

---

## 2. Constantes de apertura

El deck abre siempre en este orden, aunque la forma visual varíe:

1. **Tema** — 01 Portada: `SECTOR ELÉCTRICO RD`, `2019 — 2026`.
2. **Slogan del proyecto** — 02 Tesis: `EL DATO VENCE AL RELATO.`
3. **Frase del método** — 03 Método: `Un relato se repite. Un dato se verifica.
   El dato vence al relato.`

Reglas:

- La 02 mantiene el layout aprobado: **texto a la izquierda, logo a la derecha**
  (`.thesis-grid` con `.thesis-copy` + `.thesis-mark-wrap`). No invertir.
- La 03 usa el mismo tratamiento de declaración (`.slide--stmt`), no una
  composición nueva. Las tres piezas son constantes de marca.
- No reordenar, no sustituir el slogan por una variante y no meter una lámina
  entre 02 y 03.

---

## 3. Estilos aprobados (usar como referencia)

### 3.1 Panel de acento a sangre (20)
- `<section class="slide slide--stmt slide--panel">` + `.stmt stmt--panel`.
- Primera línea `.paper` (blanco), segunda `.ink` (negro en oscuro, rojo en claro);
  tres `.stmt-metric` debajo cuando la lámina lo pide.
- En oscuro: fondo rojo y tinta `#111`. En claro: fondo `#111` y tinta
  `#F9F9F9`; `body.on-accent` invierte el chrome a `#111` o `#F9F9F9` según el
  tema.
- Uso actual: 20 (`La emergencia duró / 3 años y 3 meses.` + 3 métricas).
- No usar dos paneles de acento seguidos.

### 3.2 Timeline de puntos (13, 19)
- Track `--border` 3 px; nodos 7–8 px; último en `--accent` radio 10.
- Fecha mono 13/800 arriba; hecho 14/700; detalle 12 `--muted`.
- 12: OCT 2019 → MAR 2020 → JUL 2020 → 16 AGO 2020.
- 18: DIC 2013 → 6 JUL 2019 → 11 OCT 2019 → 29 JUL 2020.

### 3.3 Tarjetas de decisión (14)
- Dos `.choice` en `.choice-grid`; fondo `--surface`, radio grande, sin líneas.
- `Racionar 12.8%` (demanda no cubierta / menos horas de luz) vs `Cubrir todo
  96.5%` (abastecimiento 2020, pero más pérdidas y deuda).
- Cierre: `El Estado eligió cubrir todo. / Y eso sigue hoy.` + footnote: ventana
  de 4 meses (16 ago → 31 dic 2020).

### 3.4 Barras comparativas con porcentajes (15)
- Barras horizontales pareadas por variable (2019 arriba en `--muted`, 2020
  abajo en `--text` o `--accent`).
- Etiqueta de valor a la derecha: `2019: 87.2%` / `2020: 96.5% (+9.3 pp)`.
- Tres variables: abastecimiento, pérdidas MEM, pérdida total.
- Leyenda de 3 columnas debajo; una línea por leyenda.
- Footnote: 12.8% de demanda sin cubrir e importación US$3,558M en 2019.

### 3.5 Mapa de La Española (17)
- SVG en `assets/map-la-espanola.svg`; 640×360; stage a 1400 px.
- Haití `--map-neutral`; RD `--accent`; etiqueta `REPÚBLICA DOMINICANA` en dos
  líneas dentro del país.
- Cuatro choques: `PANDEMIA` (arriba, apunta a RD), `PETRÓLEO · GUERRAS`
  (noreste), `GUERRA DE ARANCELES` (abajo centro), `INFLACIÓN GLOBAL` (abajo
  derecha).
- Sin costas dibujadas: el color separa los países.

### 3.6 “Las cosas complejas llevan tiempo” (18)
- Tres ejemplos: bajar 100 libras, una inversión, 30 años de una democracia.
- Remate sobre otros gobiernos; sin líneas ni tarjetas.

### 3.7 Matriz 2019 vs 2026 (23)
- `stage--ed` con KPI strip: líquidos −34.1 pp; renovable no hidro +11.9 pp;
  térmica 2026 75.7%.
- **Gráfico de barras verticales agrupadas** (no hbars): cinco fuentes, dos
  barras por fuente (2019 en `--muted` al 55 %, 2026 en `--text`; la renovable
  no hidro en `--accent`). `viewBox 800×205`, baseline y=168, barras de 30 px.
- Etiquetas de valor encima de cada barra; nombres de fuente debajo.
- Leyenda de 3 claves: 2019, 2026, renovable no hidro.
- Insight: tres de cada cuatro kWh siguen saliendo de gas, carbón o fuel oil.

### 3.8 Las 3 EDE (52)
- KPI strip: EdeEste 56.7% energía; promedio 39.2% energía; promedio 44.0% caja.
- `.ed-table` energía vs caja por EDE (Edenorte, Edesur, EdeEste, promedio).
- Insight: EdeEste pierde 2.1 veces más que Edenorte; el promedio mezcla
  territorios muy distintos.
- Es la última lámina de diagnóstico antes del cierre del acto VI; la antigua
  lámina de Ley Fiscal se retiró y su idea quedó en el footnote de esta sección
  y en `guion.md` §6.

### 3.9 Cascada de pérdidas (39)
- `<svg viewBox="0 0 860 330">`; cuatro barras verticales: 2020 real RD$32.1B
  (`--muted`), +RD$2.4B volumen (`--text-sec`), +RD$18.7B precio (`--accent`),
  2026 hoy RD$53.2B (`--text`).
- Eje superior 60, medio 30, base 0; líneas de conexión discontinuas entre el
  cierre de una barra y el inicio de la siguiente.
- Etiquetas de valor encima; debajo de cada barra, concepto y detalle
  (`5,188 GWh · 12 meses`, `+400 GWh`, `15.82¢ · 60.15`, `5,590 GWh · 8 meses`).
- Uso `.svg-bar` (scaleY) con `--d` .05/.18/.31/.44 s.
- Remate: `El precio explica RD$18.7B de los RD$21.1B adicionales; el volumen,
  RD$2.4B.` Footnote con la fórmula completa y el contrafactual 2019.
- Sustituye las antiguas 28 (contrafactual de compras) y 29 (barras de
  pérdidas): una sola lámina descompone volumen vs precio.

### 3.10 Consumo y tramos (receta retirada)
- La lámina independiente se fusionó en **30 Tu Factura**. Los tramos siguen
  visibles en las filas de la factura (`0–200`, `201–300`, `301–355`), sin los
  ejemplos 300/700/710, que se retiraron por sobrecarga.
- Se conserva la receta para otros decks: tres `.tier-col` con `0–200 kWh` →
  `RD$6.17`; `201–300 kWh` → `RD$8.71`; `301+ kWh` → `RD$13.04`; franja
  `.tier-strip` con ejemplos. No reintroducir una lámina separada sin quitar
  otra.

### 3.11 Factura personal (30)
- Tarjeta `.invoice` + lectura grande a la derecha + barra 52.9/47.1.
- El total de la factura va en rojo y sube con `count-up` al entrar; el “costo
  sin subsidio” queda en gris para no competir con el total.
- Factura vigente: 355 kWh, total RD$2,950.03; sin subsidio RD$5,572.77;
  subsidio RD$2,622.74 (47.1%); promedio RD$8.31/kWh.
- Nota única: el tramo alto solo aplica a los 55 kWh que exceden 300; 10 kWh
  extra suman RD$130.40; la tarifa sigue congelada desde julio 2022.
- Sin `.tier-cols`: los tres ejemplos de tramo se retiraron porque repetían la
  factura y rompían la lectura de una sola idea.

### 3.12 Consumo y pago mes a mes (35)
- 11 barras (ene–nov 2026), 38 px, baseline y=205, `viewBox` 800×250.
- Barras = kWh; línea roja = RD$ pagados, eje derecho 0–5,000.
- Número dentro de cada barra, un poco sobre la base, mono 10.5/800 en
  `--text-sec`; debajo, `kWh` en 7.5/700 `--muted`. El pico de sep va en
  `--text` y 11 px.
- RD$ encima de cada punto de la línea, mono 10.5/800 con halo `--bg`.
- Barras jun–sep en `--accent` al 52 % de opacidad; resto en `--elevated`.
- Corchete minimalista sobre jun–sep: línea de 1.5 px en `--accent` con dos
  ticks de 6 px; etiqueta `EL NIÑO · VERANO 2026` encima, mono 10/800.
- Remate: `Sep: 479 kWh y RD$4,566.99. El pago sigue al consumo.`
- Footnote: facturas propias; junio con solape; NOAA CPC 12 nov 2026.

### 3.13 Reclamos (47)
- Tres cifras: 90,589 reclamos 2025; 67,778 ene–sep 2026; ~90,000 proyección.
- Tres donuts SVG 150×150: clientes con/sin reclamo y decisiones a favor.
- Remate dividido: `En 100 clientes: 3 se quejan. 1 tiene razón.`

### 3.14 Ejemplo cotidiano kW vs kWh (09)
- Tres columnas `.cols-3` con un electrodoméstico cada una; sin tarjetas ni
  bordes: solo etiqueta mono, cifra `.big-num`, tiempo y resultado.
- Bombillo LED `10 W × 100 h = 1 kWh` (consumo real, no el equivalente
  incandescente); plancha de vapor `1,500 W × ~0.67 h (40 min) ≈ 1 kWh`; aire
  `750 W de referencia × 8 h/día × 30 días ≈ 150 kWh/mes` a 24 °C (12,000 BTU
  inverter, 16 SEER; 144–150 kWh/mes en condiciones favorables, hasta ~180 con
  mayor carga térmica). El resultado va en acento.
- Remate en dos líneas: `El kWh es lo que pagas.` / `El kW solo dice a qué
  velocidad lo gastas.`
- Va inmediatamente después de Unidades (08) y antes de Siglas (10); no mover.

### 3.15 Vaso del abastecimiento (12)
- Tres `.glass` en `.cols-3`; cada una: etiqueta de época, SVG, cifra grande y
  demanda sin cubrir.
- SVG `viewBox 0 0 120 180`; vaso de 80 unidades arriba y 64 abajo, con fondo
  redondeado. El agua (`--accent` al 88 %) se recorta con un `clipPath` y su
  altura es proporcional al abastecimiento; el espacio vacío queda en
  `--elevated`.
- Niveles: 2019 87.2 % (agua hasta y=33.71), 2020 96.5 % (y=19.39), 2026
  97.8 % (y=17.39). La línea de superficie va en `--accent` al 55 %.
- Etiquetas: `2019 · Año de paz`, `2020 · Año de pandemia`, `2026 · Hoy`.
- Cifras: 87.2 %, 96.5 %, 97.8 %; debajo, `12.8% sin cubrir` (acento),
  `3.5% sin cubrir`, `2.2% sin cubrir`.
- Remate: `En el año de paz llegaba menos luz que en el año de la pandemia.`
- Footnote: MEM; 2019–2020 año completo, 2026 ene–ago; el vaso se llena en
  proporción al abastecimiento.
- Animación: `<g class="glass-water">` sube el agua 176 u en 1.25 s; la línea
  `.glass-surface` respira ±1.4 u en 4.8 s. Escalonar los vasos .15/.35/.55 s.
  No añadir un cuarto vaso ni ejes.

### 3.16 Segmento de apertura — verdad, Toy' Jalto y posverdad (04–07)
- La verdad (04) es un panel de acento a sangre completa; las tres láminas
  `.slide--noir` (05–07) van después, entre Método y Unidades. Sin kicker ni
  numeritos. Las noir **se invierten con el tema**: negro/blanco en oscuro,
  blanco/negro en claro. No son un fondo negro fijo.
- **04 · ¿Qué es la verdad? (`¿`)**: `.slide--truth`; comilla tipográfica como
  marca de agua, titular en versalitas, línea grande `No hay hechos sin mirada.`,
  explicación `Lo que diría Nietzsche: para él, el “dato” no habla por sí solo.
  Alguien decidió qué medir, cómo medirlo, qué dejar fuera y cómo presentarlo.
  Por eso, incluso un dato estadístico ya lleva dentro una interpretación
  previa. No hay hechos, solo interpretaciones; no es que todo valga igual: es
  que toda cifra tiene un marco.`, remate `Verifica, compara y decide.` y pie
  `Friedrich Nietzsche, fragmentos póstumos (1886–1888).`
- **05 · Toy' Jalto (`¬`)**: hero `Yo toy' / jalto.` + cuatro líneas
  (manipulación, datos sesgados, mentiras viles, ignorancia colectiva). Lockup
  vertical a la derecha: badge de puños cruzados + wordmark Toy' Jalto.
- **06 · La mentira colectiva (`§`)**: titular `La mentira colectiva se vuelve
  ignorancia común.`; bajada sobre la indignación buscada (fines partidarios,
  argumentos incompletos); tres pasos sin números (educación mediática,
  verificación, decisión); cierre `No repitamos lo que escuchamos. Molestarse
  no resuelve nada, y menos con datos incompletos y algún interés detrás.`
- **07 · La posverdad no miente (`j`)**: titular en **dos líneas** —
  `La posverdad no miente,` + remate atenuado `te enseña lo que ya crees
  verdad.`; bajada breve que nombra el **sesgo de confirmación** (no hace falta
  inventarlo todo: basta con darte la razón y descartar lo que te contradice);
  tres cifras en columna (6× más rápida la noticia falsa, 70% más probable que
  se comparta, 85% preocupado por la desinformación) con su fuente; cierre
  `Una mentira se desmiente con un dato. Tu sesgo de confirmación la hace
  verdad.` Sin pie salvo el lockup Racionalítico × Toy' Jalto.
- **Pie (06 y 07)**: Racionalítico (isotipo + texto `RACIONALÍTICO`) · X grande
  · Toy' Jalto (badge + wordmark). El pie se compone con isotipo + texto; no
  uses un PNG de wordmark ahí.
- **Variables:** `--noir-bg`, `--noir-ink`, `--noir-hero-dim`, `--noir-body`,
  `--noir-title-dim`, `--noir-sub`, `--noir-step`, `--noir-rule`. Los SVG usan
  `currentColor` y `var(--noir-bg)`; el chrome invierte con `body.on-noir` +
  `html[data-theme="light"]`.
- **Assets:** `assets/toy-jalto-icon-{white,black}.svg`,
  `toy-jalto-wordmark-{white,black}.svg`, `toy-jalto-logo-{white,black}.svg`,
  `toy-jalto-lockup-vertical-{white,black}.svg`.

### 3.17 Unidades con grifo y balde (08)
- `.unit-split` en dos `.unit-panel`: **POTENCIA · kW** (grifo/caudal) y
  **ENERGÍA · kWh** (balde).
- SVG del grifo: tubería horizontal, chorro discontinuo en `--accent`, gotas;
  el texto `por segundo` ancla la idea de velocidad.
- SVG del balde: recipiente con agua en `--accent` y etiqueta `kWh`; el agua
  acumulada es la energía total.
- Contador `.unit-total` en la esquina del balde: rótulo `TOTAL ACUMULADO` y
  cifra `1.00 kWh` con `.count-up` (`data-to="1"`, `data-decimals="2"`,
  `data-suffix=" kWh"`, `data-final="1.00 kWh"`, `data-dur="1100"`). El HTML
  arranca en `1.00 kWh` para que capturas y reduced-motion muestren el estado
  final; el JS lo reinicia a 0.00 al activar la lámina y lo sube a 1.00.
- Remate: `Tu factura cobra kWh, no kW.`
- Sin tarjetas ni ejes; el contraste es velocidad vs cantidad.

### 3.18 Amortiguar Precios (44)
- Cifra grande `~RD$160–170B` + `~1.9% del PIB en subsidios de energía.`
- Dos columnas: **Menos obras y más deuda** (para mantener gasolina y
  alimentos más baratos) vs **Factura popular** (se sacrifica inversión visible
  y aun así crece el descontento).
- Footnote: incluye eléctrico (~RD$118–121B anualizado) + combustibles
  (~RD$40–50B); PIB nominal 2026 RD$8,723,358.7M; el detalle eléctrico está en
  la lámina 43.
- Restaurada: no eliminar mientras exista 42 (es su lectura cualitativa).

### 3.19 Equivalencia Obras (46)
- Tres barras horizontales proporcionales: Túnel Plaza Banderas RD$3.42B →
  ~50 veces; Av. República Colombia RD$10.35B → ~16 veces; Metro L2C RD$35.54B
  → ~4.8 veces, todos ajustados a RD$ de octubre 2026.
- La longitud codifica **cuántas veces cabe un año de subsidio en la obra**,
  no el costo de la obra. El título y el footnote lo dicen.
- Barras en `--accent`, `--text` y `--stack-hydro` para distinguir escalas.
- Restaurada: es la equivalencia física que el autor quiere conservar.

### 3.20 Analogía Restaurante (48)
- Rejilla de 100 iconos de persona (10×10); 97 en `--muted` al 40 %, 3 en
  `--accent`, 1 de los 3 en `--accent` sólido.
- Lectura a la derecha: `100 clientes al día`, `3 ponen una queja`,
  `1 tiene razón`; notas `3% · como los reclamos del sistema` y
  `38% de las decisiones lo favorece`.
- Remate: `Los 97 que salieron contentos no escriben reseñas. Los 3 que se
  quejan, sí.`
- Footnote con datos 2025: 3,033,945 clientes, 90,589 reclamos (3.0 %) y 63,140
  decisiones (38 % a favor).
- La figura final (1 tiene razón) entra con opacidad y un desplazamiento corto,
  **sin escalar**: escalar el icono separa la cabeza del cuerpo y se lee como
  error de dibujo.

### 3.21 Focalizar con rejilla de 100 puntos (51)
- Dos columnas de igual ancho y centradas en vertical: a la izquierda, tres
  propuestas numeradas (focalizar por ingreso, ajustar la tarifa gradualmente,
  reducir pérdidas); a la derecha, la rejilla de 100 puntos (10×10) con 20 en
  `--accent` y el resto en `--border`.
- La cifra grande es `20%`, sin `<`. La precisión de la fuente («menos de 20%»)
  y qué mide el porcentaje viven en el footnote, no en un caption bajo el
  número.
- Sin rótulos «Qué dice el FMI» ni «Qué proponen»: el titular y la bajada ya
  nombran al FMI y su propuesta, y las tarjetas se explican solas.
- Remate en una sola línea: «Ocho de cada diez pesos no llegan a los más
  pobres», con acento solo en la primera frase. Sin KPI strip ni párrafo
  secundario.
- Sin barras horizontales: la rejilla hace visible la proporción.

### 3.22 Ley Fiscal 2026 (retirada)
- La lámina se retiró del deck en la revisión de diciembre de 2026. La idea
  (el subsidio no cabe en el espacio fiscal que la regla intentaba proteger)
  vive ahora en el footnote de Las 3 EDE (52) y en `guion.md` §6.
- No reintroducirla sin quitar otra lámina y sin actualizar contador, modal y
  rangos de teclas.

### 3.23 Origen del precio con fórmula (29)
- Cuatro pasos numerados: compra 15.82¢; pérdidas 39.2 %; costo real 26.0¢;
  tarifa 17.7¢.
- Franja de fórmula en mono: `15.82¢ ÷ (1 − 39.2%) = 26.0¢ − 17.7¢ = 8.3¢`.
- Remate: `El kWh vendido cuesta 26.0¢ en energía. La tarifa cobra 17.7¢. La
  diferencia la paga el Estado.`
- Sin líneas decorativas; la fórmula es el puente entre los cuatro pasos.

### 3.24 Cuatro épocas con línea (28)
- Cuatro cajas de época: 2016 ~12.0¢; 2019 12.89¢; 2020 10.94¢; 2022–2026
  15.8–17.4¢.
- Gráfico de línea de 4 puntos (12.0 → 12.89 → 10.94 → 15.82) con el último
  punto en `--accent` y etiqueta `+22.7 %`.
- Footnote: 2019 último año en paz; 2020 lo heredado; la diferencia es de
  precio, no de volumen.

### 3.25 Curva del dólar indexada (36)
- Gráfico de línea con dos series indexadas a 2019 = 100: dólar (117) y kWh
  comprado (123).
- Eje 80–140; etiquetas finales `Dólar 117` y `kWh 123`; leyenda de 2 claves.
- Lectura: `El kWh comprado pasó de RD$6.61 a RD$9.52 (+44%): RD$1.15 vienen
  del dólar y RD$1.76 del precio internacional.`
- El índice permite comparar dos escalas distintas sin ejes duales.

### 3.26 Tres presiones (42)
- Titular: «El subsidio tiene tres causas, no una».
- `stage` con un SVG de tres círculos: **01 Pérdidas** (39.2 % MEM · 42.0 %
  caja), **02 Tarifa** (4 años congelada desde jul 2022) y **03 Externo** (gas,
  carbón y fuel oil; WTI +40–53 % vs 2019; dólar 60.15).
- Remate: `Ninguna se resuelve sola: las pérdidas toman años, descongelar la
  tarifa cuesta votos y el precio externo no se controla.`
- Footnote: MEM ago 2026; SIE Resolución 068-2022-TF; EIA/BCRD.
- La proyección no va aquí: vive en 42 Subsidio diario. No reintroducir el grid
  2×2 con una cuarta caja.

### 3.27 Subsidio diario con barra de 1.9 % (43)
- Ledger de tres celdas: acumulado RD$98,132.8M; proyección RD$118–121B;
  promedio RD$331.5M/día.
- Insight: no es un gasto puntual; con combustibles ronda RD$160–170B = 1.9 %
  del PIB.
- Barra fina de 1.9 % del PIB al pie, con etiqueta; escala fija al PIB nominal.
- Footnote: DIGEPRES vía Diario Libre; promedio = 98,132.8 ÷ 296 días.

### 3.28 Comparación regional, contexto y pérdidas (31–33)
- **31 La luz en la región:** `stage--ed` + `.data-table--compare` de ocho
  columnas: país, tarifa efectiva US$/kWh, energía de 355 kWh (RD$ primero, US$
  después), vs. RD contra la factura total, salario medio, PIB pc 2026, PIB país
  2026 y peso en el salario. Quince países; extremos: Guatemala
  0.301/6,427/106.85/2.18×/US$501/6,980/132.3B/21.3%;
  Paraguay 0.056/1,196/19.88/0.41×/US$429/9,907/64.0B/4.6%;
  RD 0.138/2,950/49.04/1.00×/US$485/13,245/145.4B/10.1%.
  RD va en `.row-hi`. Remate: Guatemala 2.18× y 21.3% del salario; RD 10.1% con
  subsidio. Venezuela excluida por falta de salario comparable.
- **32 Lo que la tabla no muestra:** `stage--ed` + `.context-grid` de tres
  tarjetas sin borde, etiqueta mono en acento, cifra grande y **una sola línea**
  por tarjeta. Bloque 1 `355 kWh` (perfil de consumo); bloque 2 `700 kWh` en
  acento (umbral de subsidio en RD); bloque 3 `Tarifa ≠ Servicio` (estructura
  del recibo y calidad). El detalle metodológico pasa al footnote.
- **33 Pérdidas y apagones:** `stage--ed` + dos columnas: `.hbars--compact` de
  pérdidas (RD 37.6%, LAC 13.6%, México 10.7%, El Salvador 9.3%, Costa Rica
  9.1%, Uruguay 8.5%, Colombia 7.8%) y tres tarjetas (`800,000` usuarios
  ilegales; `175–245 h` sin luz; `10.6 h` Uruguay). Footnote con SAIDI.
- La 31 usa tabla porque compara una factura concreta; la 32 explica el método;
  la 33 usa barras porque compara una sola variable entre países.
- Fuente: `FUENTES.md` §18.

### 3.29 Contrafactual de cobranza (34)
- `stage--ed` + `.blame-grid`: a la izquierda, tres barras de pérdida total
  (`29.6%`, `36.8%`, `42.0%`) con el gobierno de cada año (`PLD`, `PLD
  saliente`, `PRM`); a la derecha, el abastecimiento (`87.2% → 96.5% →
  97.8%`) y la lista de cuatro choques externos.
- Las barras usan escala 0–50% y `transform: scaleX(0→1)`; el copy de apoyo
  aclara que en 2019 ya se perdía casi un tercio de la energía.
- Remate en `ed-insight`: culpa compartida (herencia de ambos gobiernos +
  cuatro choques). No se usa “Toy' Jalto con PLD y Fuerza del Pueblo” porque
  se lee como apoyo partidario, no como hartazgo.
- No usar “~10 puntos” de pérdida: la serie del deck da +7.2 pp entre 2019 y
  2020. Fuente: `FUENTES.md` §20.

### 3.30 Refinería e inversión (38)
- `stage--ed` + barra 79/21 (importado / Refidomsa) + tres tarjetas:
  `US$3.6–6.0B` de capex, `+2.1%/año` de demanda y `US$54–87M/año` de inversión
  de seguimiento.
- Remate: `US$6,000M` equivale a 7.8 años del subsidio a combustibles de 2026;
  la decisión viene de hace 20 años.
- Unificar cifras con la lámina 37: consumo 145–150k bpd, importado 115–120k,
  capex US$3.6–6.0B, 5–7 años. Fuente: `FUENTES.md` §19.

---

## 4. Datos clave y referencias cruzadas

| Dato | Valor | Láminas | Fuente |
|---|---|---|---|
| Abastecimiento 2019 → 2026 | 87.2% → 97.8% | 09, 10, 11, 13, 14, 20 | MEM |
| Pérdidas MEM 2019 → 2026 | 27.0% → 39.2% | 09, 10, 14, 20, 32, 41 | MEM |
| Pérdida total 2020 → 2026 | 36.8% → 42.0% | 09, 14, 20, 24, 25, 33 | MEM |
| Demanda no cubierta 2019 | 12.8% | 11, 13, 14 | MEM |
| Compra 2019 → 2026 | 12.89¢ → 15.82¢ | 20, 27, 28, 35 | MEM |
| Pérdidas 2020 vs 2026 | RD$32.1B → RD$53.2B | 38 | MEM/BCRD |
| Dólar 2019 → 2026 | 51.25 → 60.15 | 20, 29, 35 | BCRD |
| Tarifa congelada | desde jul 2022 | 29, 34, 41 | SIE 068-2022-TF |
| Punta Catalina | 752 MW · US$3,276M desembolsado | 18, 23 | MEM/CDEEE/Cámara de Cuentas |
| Punta Catalina, tiempo | 6a 7m 14d | 18 | El Dinero |
| COVID | 3a 3m 5d (30 ene 2020 → 5 may 2023) | 19 | OMS |
| Matriz térmica 2026 | 75.7% | 22 | CNE/OC |
| Factura 355 kWh | RD$2,950.03 | 29 | SIE/EDES |
| Serie mensual 2026 | 304–479 kWh | 34 | facturas propias |
| Subsidio eléctrico 2026 | ~RD$121,000M | 41, 42, 43, 48, 50 | DIGEPRES |
| Subsidio total con combustibles | ~RD$160–170B · 1.9% PIB | 42, 43, 44 | DIGEPRES/MICM |
| Metro L2C | RD$32.3B | 18, 45 | OPRET/prensa |
| Metro L1+L2A | ~RD$126B hoy | 49 | OPRET/prensa |
| Reclamos 2025 | 90,589 · 38% a favor | 46, 47 | SIE/PROTECOM |

Para el detalle de cada cifra, ver `decks/001-sector-electrico/FUENTES.md` §3, §9, §10,
§13 y §14.

---

## 5. Inventario SVG

| Lámina | SVG | Notas |
|---|---|---|
| 07 | grifo + balde | `viewBox` propio; agua y chorro animados; contador `TOTAL ACUMULADO` |
| 11 | 3 vasos | `viewBox 120×180`; agua proporcional al abastecimiento |
| 12 | timeline | SVG de puntos; último nodo en acento |
| 14 | hbars | `viewBox 800×225`; tres variables pareadas 2019/2020 |
| 16 | mapa | `viewBox 640×360`; La Española |
| 18 | timeline | SVG de puntos; hitos de Punta Catalina |
| 22 | barras verticales | `viewBox 800×205`; cinco fuentes, dos barras por fuente |
| 27 | línea | 4 puntos de precio; último en acento |
| 28 | fórmula | pasos + franja mono; sin SVG de gráfico |
| 29 | factura | tarjeta HTML + barra 52.9/47.1; sin dona |
| 30 | tabla | `.data-table--compare` de 8 columnas; sin SVG |
| 32 | hbars | barras CSS de pérdidas; sin SVG de gráfico |
| 34 | barras + línea | `viewBox 800×250`; kWh y RD$ |
| 35 | línea indexada | dos series, 2019=100 |
| 36 | barra 79/21 | composición importado/Refidomsa |
| 38 | cascada | `viewBox 860×330`; cuatro barras |
| 39 | tabla + mini gráfico | factura petrolera; SVG 300×210 |
| 40 | línea | `viewBox 900×300`; gasolina local vs EE.UU. |
| 41 | columnas | tres presiones; sin SVG de gráfico |
| 42 | barra 1.9% | barra fina sobre PIB; ledger HTML |
| 44 | hbars | barras CSS comparadas con salud, obras, educación y deuda |
| 45 | hbars | `viewBox 900×230`; tres obras proporcionales |
| 46 | donuts | 3 SVG 150×150 |
| 47 | rejilla | 100 iconos HTML/CSS; sin SVG |
| 48 | cajas | tres `epoch-box`; sin SVG |
| 49 | círculos | 2 círculos a escala de área; sin SVG |
| 50 | rejilla | 100 puntos HTML/CSS; sin SVG |
| 51 | barras | hbars CSS por EDE + tabla |

Regla de escala: un solo `viewBox` de 800 para gráficos de ancho completo;
texto 11–14 px; no mezclar 640 con 800 salvo el mapa. Los vasos de 11 usan
120×180 a 160 px (1.33×) y no llevan texto interno. La cascada de 38 usa 860
para dar aire a cuatro barras y sus etiquetas. Los gráficos 300 y 900 son
excepciones justificadas (39 y 40). Las rejillas de puntos (46 y 50) usan
HTML/CSS, no SVG.

Fuera del canónico: `map` usa `viewBox 1000×420` para el mundo (Natural Earth
110m) y `circles` con `layout: "works"` es HTML/CSS, sin SVG.

---

## 6. Contrato de animación

- **Entrada:** `.anim` + `.d1`/`.d2` para texto; `.svg-bar`, `.svg-hbar`,
  `.svg-line`, `.hbar-fill`, `.anim-pop`, `.donut-seg`, `.glass-water`,
  `.unit-water`, `.unit-drop` y `.count-up` al activar la lámina.
- **Stagger:** `--d` en la marca (no en la lámina). 80–120 ms entre marcas;
  máximo ~600 ms acumulados. El orden sigue la lectura del dato.
- **Bucle:** como máximo uno por lámina, solo bajo `.slide.active`. Usa
  `.pulse-ring`, `.glass-surface`, `.loop-dash` o `.loop-glow`, con `--delay`
  ≥ 1.3 s para no pisar la entrada.
- **Pausa:** `A` alterna `body.motion-paused`; congela solo los bucles. El
  selector de pausa debe incluir `.slide.active` para ganar especificidad.
- **Movimiento reducido:** `@media (prefers-reduced-motion: reduce)` deja todo
  en estado final, sin desplazamiento, y elimina los bucles.
- **Estado final = dato:** el QA se hace con la lámina activa y tras 2–3 s,
  nunca con el HTML en reposo.
- **Vaso 11:** el agua sube (1.25 s) y la superficie respira (4.8 s). No es
  decoración: muestra el nivel de abastecimiento.
- **Rejillas de puntos (47, 51):** entrada escalonada con `.anim-pop` o `--d`
  incremental; sin bucle. El último punto no late: la lectura es el conjunto.
- **Círculos (50):** entran con `.anim-pop`; el área es el dato, no un adorno.
- **Unidades (08):** paneles `d1`/`d2`, agua 1 s, chorro y gotas en bucle,
  contador `0.00 → 1.00 kWh` en 1.1 s. El HTML arranca en `1.00 kWh`; el JS
  reinicia y anima al activar. Si la captura corre sin JS, el número final ya
  está visible.
- **Máximo 3 capas animadas** por lámina. Si una lámina nueva no está en el
  mapa de `design-system.md` §7.6, no lleva bucle.
- **No animar** más de una familia por lámina (texto **o** gráfico
  protagonista); el resto entra con el fade estándar.

---

## 7. Notas de mantenimiento

- El deck abre en `goTo(0)`. No dejar `goTo(N)` de QA.
- Contador y modal están hardcodeados: al añadir/quitar láminas, actualizar
  `#slideCounter`, el `<h3>` del modal y los rangos de teclas.
- Las teclas `>`, `"`, `ñ`, `¿` y `|` son válidas: `e.key` las entrega como
  carácter único; el handler las recibe en minúscula.
- La tecla `4` abre el vaso del abastecimiento (12). No reutilizarla.
- Los dots se generan desde el DOM; no se mantienen a mano.
- Todas las `.ed-context`, `.ed-foot` y `.ed-insight` usan la variante
  `--plain`. No reintroducir la regla roja lateral al añadir láminas.
- El cierre de marca (54) usa el wordmark completo `logo-white` / `logo-black`
  (RACIONALÍTICO con la corbata en la O), sin isotipo ni texto duplicado. El pie
  de la 06 sigue usando isotipo + texto.
- Las láminas noir se invierten con el tema: no fijar `background: #0A0A0A` ni
  colores literales en los SVG; usar `--noir-*`, `currentColor` y
  `var(--noir-bg)`.
- Si una lámina cambia de mensaje, actualiza también `guion.md`.
