# Mapa del deck — Sector Eléctrico RD (2019–2026)

Referencia canónica: `../../../decks/001-sector-electrico/racionalitico-sector-electrico.html`
(**50 láminas**). 6 actos, teclado + dark/light + SVG inline.
Guion narrativo: `guion.md` (qué comunica cada lámina).

> Esta tabla es la fuente de verdad para orden, teclas y `data-title`. Si el
> HTML y este documento difieren, manda el HTML y hay que actualizar el mapa.

> **Apertura fija (todos los decks):** las láminas **01–06** son la
> introducción del autor y se repiten en el mismo orden: Portada (`1`), Tesis
> (`2`), Método (`~`), Toy' Jalto (`¬`), Mentira colectiva (`§`) y Posverdad
> (`j`). Solo la portada cambia de tema. La 02 y la 03 no llevan footline ni
> microcopy; 04–06 no llevan rojo, kicker ni footline.

> **Nota de vigencia (dic 2026):** el deck quedó en **50 láminas**. La primera
> reducción (69 → 47) fusionó láminas repetidas; la segunda (47 → 45) retiró la
> crisis de combustibles de septiembre (cifras no verificadas) y fusionó los dos
> contrafactuales de precio en una cascada. Luego se documentó el barrio (**21**)
> y se añadió la posverdad (**06**), para 46. En diciembre se sumaron **cuatro**
> láminas: **27 `5` La luz en la región**, **28 `6` Pérdidas y apagones**,
> **29 `_` Contrafactual de cobranza** y **33 `*` Refinar todo el combustible**,
> hasta 50. Se conservaron las piezas fundamentales: **39 `s` Amortiguar**,
> **41 `,` Equivalencia Obras**, **42 `@` Reclamos** y **43 `&` Analogía
> Restaurante**. El segmento **Toy' Jalto + posverdad** va en **04 `¬`**,
> **05 `§`** y **06 `j`**; usa `.slide--noir` y **se invierte con el tema**:
> negro/blanco en oscuro, blanco/negro en claro.

## 1. Vista general

| # | Tecla | `data-title` | Componentes |
|---|-------|--------------|-------------|
| 01 | `1` | Portada | stage + hero |
| 02 | `2` | Tesis | stage--ed + thesis-grid (texto izq., logo der.) |
| 03 | `~` | Método | slide--stmt |
| 04 | `¬` | Toy' Jalto | slide--noir + noir-main--close + lockup vertical |
| 05 | `§` | La mentira colectiva | slide--noir + noir-main--stack + pie Racionalítico × Toy' Jalto |
| 06 | `j` | La posverdad no miente, te enseña lo que ya crees verdad | slide--noir + noir-main--stack + 3 cifras + pie Racionalítico × Toy' Jalto |
| 07 | `z` | Unidades | unit-split centrado + 2 unit-panel + SVG grifo/balde animado + contador `TOTAL ACUMULADO` |
| 08 | `ñ` | Ejemplo kW y kWh | cols-3 + big-num + statement |
| 09 | `+` | Siglas y Métricas | grid-2x2 + mini barras de progreso |
| 10 | `3` | Serie Anual MEM | data-table + título y bajada centrados + footnote |
| 11 | `4` | El vaso del abastecimiento | cols-3 + 3 SVG vasos + statement + footnote |
| 12 | `7` | Línea Tiempo 2020 | chart-wrap · SVG timeline de puntos |
| 13 | `8` | Dilema 2020 | choice-grid + statement + footnote |
| 14 | `9` | 2019 vs 2020 | chart-wrap · SVG hbars + leyenda + footnote |
| 15 | `w` | Crecimiento y compras | stage--ed + growth-compare + delta-rows + ed-insight |
| 16 | `e` | Isla y Choques | split · SVG mapa 640×360 |
| 17 | `%` | Lo complejo lleva tiempo | cols-3 + statement |
| 18 | `>` | Punta Catalina: 752 MW y costo | timeline con corte sin solape + cols-3 + big-num + footnote |
| 19 | `?` | La emergencia duró 3 años y 3 meses | slide--stmt + slide--panel + stmt-metrics + panel inverso claro/oscuro |
| 20 | `y` | 2019, 2020 y 2026 | stage--ed + data-table + ed-insight |
| 21 | `u` | El barrio no explica todo el déficit | stage--ed + split (comparación 16% vs 84%) |
| 22 | `o` | Matriz 2019 vs 2026 | stage--ed + kpi-strip + SVG barras verticales agrupadas |
| 23 | `` ` `` | Odebrecht | título y bajada en una línea + split + cronología 2016/2021/2024 + footnote |
| 24 | `d` | 4 Épocas | cols-4 + epoch-box + SVG línea 4 puntos |
| 25 | `g` | Origen del Precio kWh | título y bajada en una línea + cols-4 + epoch-box + formula-strip |
| 26 | `:` | Tu Factura 355 kWh | stage--ed + invoice + barra 52.9/47.1 + total animado + encabezado centrado |
| 27 | `5` | La luz en la región | stage--ed + data-table--compare + ed-insight |
| 28 | `6` | Pérdidas y apagones | stage--ed + hbars CSS de pérdidas + 3 tarjetas |
| 29 | `_` | ¿Y si la cobranza hubiera mejorado antes de 2020? | stage--ed + cols-3 de contrafactuales + ed-insight |
| 30 | `"` | Consumo y pago mes a mes | chart-wrap · SVG barras + línea + statement |
| 31 | `{` | Curva Dólar | chart-wrap · SVG línea indexada (2019=100) + statement |
| 32 | `}` | Petróleo y Refinación | chart-wrap · SVG barra 79/21 + cols-3 + big-num |
| 33 | `*` | Refinar todo el combustible | stage--ed + barra 79/21 + 3 tarjetas + ed-insight |
| 34 | `[` | Pérdidas 2026 vs 2020 | stage--data + chart-wrap · SVG cascada 860×330 + statement + footnote |
| 35 | `l` | Petróleo vs Gasolina | data-table + statement + SVG 300×210 |
| 36 | `$` | Gasolina ene–dic 2026 | stage--ed + chart-wrap · SVG 900×300 |
| 37 | `n` | Tres presiones | stage--data + cols-3 + statement + footnote |
| 38 | `\|` | Subsidio diario | stage--ed + ledger + barra 1.9% PIB + ed-insight |
| 39 | `s` | Amortiguar Precios | big-num + split (menos obras / factura popular) + footnote |
| 40 | `)` | Subsidios vs PIB | stage--ed + hbars CSS + ed-insight |
| 41 | `,` | Equivalencia Obras | chart-wrap · SVG hbars proporcionales + footnote |
| 42 | `@` | Reclamos de Usuarios | cols-3 + 3 SVG donuts 150×150 + insight |
| 43 | `&` | Analogía Restaurante | split + rejilla de 100 iconos + lectura 100/3/1 |
| 44 | `(` | Reflexión Subsidios | cols-3 + epoch-box + statement |
| 45 | `/` | Metro vs 1 Año | stage + 2 círculos a escala (área) + footnote |
| 46 | `.` | Focalizar Subsidios | stage--ed + kpi-strip + rejilla de 100 puntos + ed-grid-2 |
| 47 | `'` | Las 3 EDE | stage--ed + kpi-strip + ed-table + ed-grid-2 |
| 48 | `<` | Piensa, verifica, decide | slide--stmt |
| 49 | `-` | Racionalítico | stage + brand closing (wordmark completo) |
| 50 | `=` | Fuentes | split + split-line--plain |

> **Alineación:** las láminas de datos 10, 14, 18, 23, 25, 34, 35 y 50 usan
> `.stage--data`: título y contenido comparten el eje izquierdo. Las demás
> láminas narrativas siguen centradas.

Teclas reservadas: `T` tema, `A` pausa de animación, `B` blackout,
`F` fullscreen, `M` ayuda, `Esc`, flechas, espacio, PageUp/PageDown, Backspace.

Rangos del modal (deben coincidir con el DOM):

| Rango | Teclas |
|---|---|
| 01–09 | `1 2 ~ ¬ § j z ñ +` |
| 10–18 | `3 4 7 8 9 w e % >` |
| 19–27 | <code>? y u o &#96; d g : 5</code> |
| 28–36 | <code>6 _ &quot; { } * [ l $</code> |
| 37–45 | <code>n &#124; s ) , @ &amp; ( /</code> |
| 46–50 | <code>. &#x27; &lt; - =</code> |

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

### 3.1 Panel de acento a sangre (19)
- `<section class="slide slide--stmt slide--panel">` + `.stmt stmt--panel`.
- Primera línea `.paper` (blanco), segunda `.ink` (negro en oscuro, rojo en claro);
  tres `.stmt-metric` debajo cuando la lámina lo pide.
- En oscuro: fondo rojo y tinta `#111`. En claro: fondo `#111` y tinta
  `#F9F9F9`; `body.on-accent` invierte el chrome a `#111` o `#F9F9F9` según el
  tema.
- Uso actual: 19 (`La emergencia duró / 3 años y 3 meses.` + 3 métricas).
- No usar dos paneles de acento seguidos.

### 3.2 Timeline de puntos (11, 17)
- Track `--border` 3 px; nodos 7–8 px; último en `--accent` radio 10.
- Fecha mono 13/800 arriba; hecho 14/700; detalle 12 `--muted`.
- 11: OCT 2019 → MAR 2020 → JUL 2020 → 16 AGO 2020.
- 17: DIC 2013 → 6 JUL 2019 → 11 OCT 2019 → 29 JUL 2020.

### 3.3 Tarjetas de decisión (12)
- Dos `.choice` en `.choice-grid`; fondo `--surface`, radio grande, sin líneas.
- `Racionar 12.8%` (demanda no cubierta / menos horas de luz) vs `Cubrir todo
  96.5%` (abastecimiento 2020, pero más pérdidas y deuda).
- Cierre: `El Estado eligió cubrir todo. / Y eso sigue hoy.` + footnote: ventana
  de 4 meses (16 ago → 31 dic 2020).

### 3.4 Barras comparativas con porcentajes (13)
- Barras horizontales pareadas por variable (2019 arriba en `--muted`, 2020
  abajo en `--text` o `--accent`).
- Etiqueta de valor a la derecha: `2019: 87.2%` / `2020: 96.5% (+9.3 pp)`.
- Tres variables: abastecimiento, pérdidas MEM, pérdida total.
- Leyenda de 3 columnas debajo; una línea por leyenda.
- Footnote: 12.8% de demanda sin cubrir e importación US$3,558M en 2019.

### 3.5 Mapa de La Española (15)
- SVG en `assets/map-la-espanola.svg`; 640×360; stage a 1400 px.
- Haití `--map-neutral`; RD `--accent`; etiqueta `REPÚBLICA DOMINICANA` en dos
  líneas dentro del país.
- Cuatro choques: `PANDEMIA` (arriba, apunta a RD), `PETRÓLEO · GUERRAS`
  (noreste), `GUERRA DE ARANCELES` (abajo centro), `INFLACIÓN GLOBAL` (abajo
  derecha).
- Sin costas dibujadas: el color separa los países.

### 3.6 “Las cosas complejas llevan tiempo” (16)
- Tres ejemplos: bajar 100 libras, una inversión, 30 años de una democracia.
- Remate sobre otros gobiernos; sin líneas ni tarjetas.

### 3.7 Matriz 2019 vs 2026 (20)
- `stage--ed` con KPI strip: líquidos −34.1 pp; renovable no hidro +11.9 pp;
  térmica 2026 75.7%.
- **Gráfico de barras verticales agrupadas** (no hbars): cinco fuentes, dos
  barras por fuente (2019 en `--muted` al 55 %, 2026 en `--text`; la renovable
  no hidro en `--accent`). `viewBox 800×205`, baseline y=168, barras de 30 px.
- Etiquetas de valor encima de cada barra; nombres de fuente debajo.
- Leyenda de 3 claves: 2019, 2026, renovable no hidro.
- Insight: tres de cada cuatro kWh siguen saliendo de gas, carbón o fuel oil.

### 3.8 Las 3 EDE (47)
- KPI strip: EdeEste 56.7% energía; promedio 39.2% energía; promedio 44.0% caja.
- `.ed-table` energía vs caja por EDE (Edenorte, Edesur, EdeEste, promedio).
- Insight: EdeEste pierde 2.1 veces más que Edenorte; el promedio mezcla
  territorios muy distintos.
- Es la última lámina de diagnóstico antes del cierre del acto VI; la antigua
  lámina de Ley Fiscal se retiró y su idea quedó en el footnote de esta sección
  y en `guion.md` §6.

### 3.9 Cascada de pérdidas (34)
- `<svg viewBox="0 0 860 330">`; cuatro barras verticales: 2020 real RD$32.1B
  (`--muted`), +RD$3.3B volumen (`--text-sec`), +RD$19.1B precio (`--accent`),
  2026 hoy RD$54.5B (`--text`).
- Eje superior 60, medio 30, base 0; líneas de conexión discontinuas entre el
  cierre de una barra y el inicio de la siguiente.
- Etiquetas de valor encima; debajo de cada barra, concepto y detalle
  (`5,188 GWh · 12 meses`, `+540 GWh`, `15.82¢ · 60.15`, `5,728 GWh · 8 meses`).
- Uso `.svg-bar` (scaleY) con `--d` .05/.18/.31/.44 s.
- Remate: `El precio explica RD$19.1B de los RD$22.4B adicionales; el volumen,
  RD$3.3B.` Footnote con la fórmula completa y el contrafactual 2019.
- Sustituye las antiguas 28 (contrafactual de compras) y 29 (barras de
  pérdidas): una sola lámina descompone volumen vs precio.

### 3.10 Consumo y tramos (receta retirada)
- La lámina independiente se fusionó en **24 Tu Factura**. Los tramos siguen
  visibles en las filas de la factura (`0–200`, `201–300`, `301–355`), sin los
  ejemplos 300/700/710, que se retiraron por sobrecarga.
- Se conserva la receta para otros decks: tres `.tier-col` con `0–200 kWh` →
  `RD$6.17`; `201–300 kWh` → `RD$8.71`; `301+ kWh` → `RD$13.04`; franja
  `.tier-strip` con ejemplos. No reintroducir una lámina separada sin quitar
  otra.

### 3.11 Factura personal (26)
- Tarjeta `.invoice` + lectura grande a la derecha + barra 52.9/47.1.
- El total de la factura va en rojo y sube con `count-up` al entrar; el “costo
  sin subsidio” queda en gris para no competir con el total.
- Factura vigente: 355 kWh, total RD$2,950.03; sin subsidio RD$5,572.77;
  subsidio RD$2,622.74 (47.1%); promedio RD$8.31/kWh.
- Nota única: el tramo alto solo aplica a los 55 kWh que exceden 300; 10 kWh
  extra suman RD$130.40; la tarifa sigue congelada desde julio 2022.
- Sin `.tier-cols`: los tres ejemplos de tramo se retiraron porque repetían la
  factura y rompían la lectura de una sola idea.

### 3.12 Consumo y pago mes a mes (30)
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

### 3.13 Reclamos (42)
- Tres cifras: 90,589 reclamos 2025; 67,778 ene–sep 2026; ~90,000 proyección.
- Tres donuts SVG 150×150: clientes con/sin reclamo y decisiones a favor.
- Remate dividido: `En 100 clientes: 3 se quejan. 1 tiene razón.`

### 3.14 Ejemplo cotidiano kW vs kWh (07)
- Tres columnas `.cols-3` con un electrodoméstico cada una; sin tarjetas ni
  bordes: solo etiqueta mono, cifra `.big-num`, tiempo y resultado.
- Bombillo LED `10 W × 100 h = 1 kWh` (consumo real, no el equivalente
  incandescente); plancha de vapor `1,500 W × ~0.67 h (40 min) ≈ 1 kWh`; aire
  `750 W de referencia × 8 h/día × 30 días ≈ 150 kWh/mes` a 24 °C (12,000 BTU
  inverter, 16 SEER; 144–150 kWh/mes en condiciones favorables, hasta ~180 con
  mayor carga térmica). El resultado va en acento.
- Remate en dos líneas: `El kWh es lo que pagas.` / `El kW solo dice a qué
  velocidad lo gastas.`
- Va inmediatamente después de Unidades (06) y antes de Siglas (08); no mover.

### 3.15 Vaso del abastecimiento (10)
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

### 3.16 Segmento Toy' Jalto + posverdad (04–06)
- Tres láminas `.slide--noir` entre Método y Unidades. Sin rojo, sin kicker, sin
  numeritos. Se **invierten con el tema**: negro/blanco en oscuro,
  blanco/negro en claro. No son un fondo negro fijo.
- **04 · Toy' Jalto (`¬`)**: hero `Yo toy' / jalto.` + cuatro líneas
  (manipulación, datos sesgados, mentiras viles, ignorancia colectiva). Lockup
  vertical a la derecha: badge de puños cruzados + wordmark Toy' Jalto.
- **05 · La mentira colectiva (`§`)**: titular `La mentira colectiva se vuelve
  ignorancia común.`; bajada sobre la indignación buscada (fines partidarios,
  argumentos incompletos); tres pasos sin números (educación mediática,
  verificación, decisión); cierre `No repitamos lo que escuchamos. Molestarse
  no resuelve nada, y menos con datos incompletos y algún interés detrás.`
- **06 · La posverdad no miente (`j`)**: titular en **dos líneas** —
  `La posverdad no miente,` + remate atenuado `te enseña lo que ya crees
  verdad.`; bajada breve que nombra el **sesgo de confirmación** (no hace falta
  inventarlo todo: basta con darte la razón y descartar lo que te contradice);
  tres cifras en columna (6× más rápida la noticia falsa, 70% más probable que
  se comparta, 85% preocupado por la desinformación) con su fuente; cierre
  `Una mentira se desmiente con un dato. Tu sesgo de confirmación la hace
  verdad.` Sin pie salvo el lockup Racionalítico × Toy' Jalto.
- **Pie (05 y 06)**: Racionalítico (isotipo + texto `RACIONALÍTICO`) · X grande
  · Toy' Jalto (badge + wordmark). El pie se compone con isotipo + texto; no
  uses un PNG de wordmark ahí.
- **Variables:** `--noir-bg`, `--noir-ink`, `--noir-hero-dim`, `--noir-body`,
  `--noir-title-dim`, `--noir-sub`, `--noir-step`, `--noir-rule`. Los SVG usan
  `currentColor` y `var(--noir-bg)`; el chrome invierte con `body.on-noir` +
  `html[data-theme="light"]`.
- **Assets:** `assets/toy-jalto-icon-{white,black}.svg`,
  `toy-jalto-wordmark-{white,black}.svg`, `toy-jalto-logo-{white,black}.svg`,
  `toy-jalto-lockup-vertical-{white,black}.svg`.

### 3.17 Unidades con grifo y balde (06)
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

### 3.18 Amortiguar Precios (39)
- Cifra grande `~RD$160–170B` + `~1.9% del PIB en subsidios de energía.`
- Dos columnas: **Menos obras y más deuda** (para mantener gasolina y
  alimentos más baratos) vs **Factura popular** (se sacrifica inversión visible
  y aun así crece el descontento).
- Footnote: incluye eléctrico (~RD$118–121B anualizado) + combustibles
  (~RD$40–50B); PIB nominal 2026 RD$8,723,358.7M; el detalle eléctrico está en
  la lámina 38.
- Restaurada: no eliminar mientras exista 38 (es su lectura cualitativa).

### 3.19 Equivalencia Obras (41)
- Tres barras horizontales proporcionales: Túnel Plaza Banderas RD$3.42B →
  ~50 veces; Av. República Colombia RD$10.35B → ~16 veces; Metro L2C RD$35.54B
  → ~4.8 veces, todos ajustados a RD$ de octubre 2026.
- La longitud codifica **cuántas veces cabe un año de subsidio en la obra**,
  no el costo de la obra. El título y el footnote lo dicen.
- Barras en `--accent`, `--text` y `--stack-hydro` para distinguir escalas.
- Restaurada: es la equivalencia física que el autor quiere conservar.

### 3.20 Analogía Restaurante (43)
- Rejilla de 100 iconos de persona (10×10); 97 en `--muted` al 40 %, 3 en
  `--accent`, 1 de los 3 en `--accent` sólido.
- Lectura a la derecha: `100 clientes al día`, `3 ponen una queja`,
  `1 tiene razón`; notas `3% · como los reclamos del sistema` y
  `38% de las decisiones lo favorece`.
- Remate: `Los 97 que salieron contentos no escriben reseñas. Los 3 que se
  quejan, sí.`
- Footnote con datos 2025: 3,033,945 clientes, 90,589 reclamos (3.0 %) y 63,140
  decisiones (38 % a favor).

### 3.21 Focalizar con rejilla de 100 puntos (46)
- KPI strip: <20 % al quintil más pobre; 98,132.8M al 23 oct; 43.2 % de la
  factura residencial cubierta.
- Rejilla de 100 puntos (10×10): 20 en `--accent`, 80 en `--border`; lectura
  `<20%` y `100% DEL GASTO · 20 PESOS DE CADA 100`.
- Columna derecha: tres propuestas numeradas (focalizar por ingreso, ajustar la
  tarifa gradualmente, reducir pérdidas) + cierre.
- Sin barras horizontales: la rejilla hace visible la proporción.

### 3.22 Ley Fiscal 2026 (retirada)
- La lámina se retiró del deck en la revisión de diciembre de 2026. La idea
  (el subsidio no cabe en el espacio fiscal que la regla intentaba proteger)
  vive ahora en el footnote de Las 3 EDE (47) y en `guion.md` §6.
- No reintroducirla sin quitar otra lámina y sin actualizar contador, modal y
  rangos de teclas.

### 3.23 Origen del precio con fórmula (25)
- Cuatro pasos numerados: compra 15.82¢; pérdidas 40.2 %; costo real 26.4¢;
  tarifa 17.7¢.
- Franja de fórmula en mono: `15.82¢ ÷ (1 − 40.2%) = 26.4¢ − 17.7¢ = 8.7¢`.
- Remate: `El kWh vendido cuesta 26.4¢ en energía. La tarifa cobra 17.7¢. La
  diferencia la paga el Estado.`
- Sin líneas decorativas; la fórmula es el puente entre los cuatro pasos.

### 3.24 Cuatro épocas con línea (24)
- Cuatro cajas de época: 2016 ~12.0¢; 2019 12.89¢; 2020 10.94¢; 2022–2026
  15.8–17.4¢.
- Gráfico de línea de 4 puntos (12.0 → 12.89 → 10.94 → 15.82) con el último
  punto en `--accent` y etiqueta `+22.7 %`.
- Footnote: 2019 último año en paz; 2020 lo heredado; la diferencia es de
  precio, no de volumen.

### 3.25 Curva del dólar indexada (31)
- Gráfico de línea con dos series indexadas a 2019 = 100: dólar (117) y kWh
  comprado (123).
- Eje 80–140; etiquetas finales `Dólar 117` y `kWh 123`; leyenda de 2 claves.
- Lectura: `El kWh comprado pasó de RD$6.61 a RD$9.52 (+44%): RD$1.15 vienen
  del dólar y RD$1.76 del precio internacional.`
- El índice permite comparar dos escalas distintas sin ejes duales.

### 3.26 Tres presiones (37)
- `stage--data` con `.cols-3`: **01 Pérdidas** (40.2 % MEM · 43.9 % caja),
  **02 Tarifa** (congelada desde jul 2022) y **03 Externo** (gas, carbón y fuel
  oil; WTI +40–53 % vs 2019; dólar 60.15).
- Remate: `Ninguna se resuelve sola: las pérdidas toman años, descongelar la
  tarifa cuesta votos y el precio externo no se controla.`
- Footnote: MEM ago 2026; SIE Resolución 068-2022-TF; EIA/BCRD.
- La proyección no va aquí: vive en 38 Subsidio diario. No reintroducir el grid
  2×2 con una cuarta caja.

### 3.27 Subsidio diario con barra de 1.9 % (38)
- Ledger de tres celdas: acumulado RD$98,132.8M; proyección RD$118–121B;
  promedio RD$331.5M/día.
- Insight: no es un gasto puntual; con combustibles ronda RD$160–170B = 1.9 %
  del PIB.
- Barra fina de 1.9 % del PIB al pie, con etiqueta; escala fija al PIB nominal.
- Footnote: DIGEPRES vía Diario Libre; promedio = 98,132.8 ÷ 296 días.

### 3.28 Comparación regional y pérdidas (27–28)
- **27 La luz en la región:** `stage--ed` + `.data-table--compare` de cinco
  columnas: país, tarifa US$/kWh, energía de 355 kWh, vs. RD y peso en el
  ingreso. El Salvador 0.272/US$96.56/2.06×/21.1%; Uruguay 0.262/93.01/1.98×/4.6%;
  Colombia 0.234/83.07/1.77×/12.5%; Costa Rica 0.194/68.87/1.47×/4.4%;
  RD 0.132/46.92/1.00×/5.4%; México 0.107/37.99/0.81×/3.3%; Venezuela ~0.
  RD va en `.row-hi`. Remate: El Salvador costaría 2.06× y pesaría 21.1%.
- **28 Pérdidas y apagones:** `stage--ed` + dos columnas: `.hbars--compact` de
  pérdidas (RD 37.6%, LAC 13.6%, México 10.7%, El Salvador 9.3%, Costa Rica
  9.1%, Uruguay 8.5%, Colombia 7.8%) y tres tarjetas (`800,000` usuarios
  ilegales; `175–245 h` sin luz; `10.6 h` Uruguay). Footnote con SAIDI.
- La 27 usa tabla porque compara una factura concreta; la 28 usa barras porque
  compara una sola variable entre países.
- Fuente: `FUENTES.md` §18.

### 3.29 Contrafactual de cobranza (29)
- `stage--ed` + `.cols-3` con tres preguntas en mono: “¿Y si Danilo hubiera
  cobrado?”, “¿Y si el combustible no estuviera caro?” y “¿Y si Abinader
  abasteciera como 2019?”.
- Cada columna: cifra grande (`30.6% → 36.5%`, `4 choques`, `87.2% → 97.8%`) +
  una frase de contexto.
- Remate en `ed-insight`: culpa compartida (herencia + cuatro choques) y “Toy'
  Jalto con PLD y Fuerza del Pueblo”.
- No usar “~10 puntos” de pérdida: la serie del deck da +5.9 pp entre 2019 y
  2020. Fuente: `FUENTES.md` §20.

### 3.30 Refinería e inversión (33)
- `stage--ed` + barra 79/21 (importado / Refidomsa) + tres tarjetas:
  `US$3.6–6.0B` de capex, `+2.1%/año` de demanda y `US$54–87M/año` de inversión
  de seguimiento.
- Remate: `US$6,000M` equivale a 7.8 años del subsidio a combustibles de 2026;
  la decisión viene de hace 20 años.
- Unificar cifras con la lámina 32: consumo 145–150k bpd, importado 115–120k,
  capex US$3.6–6.0B, 5–7 años. Fuente: `FUENTES.md` §19.

---

## 4. Datos clave y referencias cruzadas

| Dato | Valor | Láminas | Fuente |
|---|---|---|---|
| Abastecimiento 2019 → 2026 | 87.2% → 97.8% | 08, 09, 10, 13, 19 | MEM |
| Pérdidas MEM 2019 → 2026 | 27.0% → 40.2% | 08, 09, 13, 19, 32, 41 | MEM |
| Pérdida total 2020 | 36.5% | 09, 19 | MEM |
| Demanda no cubierta 2019 | 12.8% | 10, 12, 13 | MEM |
| Compra 2019 → 2026 | 12.89¢ → 15.82¢ | 19, 22, 23, 28 | MEM |
| Pérdidas 2020 vs 2026 | RD$32.1B → RD$54.5B | 28 | MEM/BCRD |
| Dólar 2019 → 2026 | 51.25 → 60.15 | 19, 26 | BCRD |
| Tarifa congelada | desde jul 2022 | 24, 31 | SIE 068-2022-TF |
| Punta Catalina | 752 MW · ~US$2,340M | 17 | MEM/CDEEE/prensa |
| Punta Catalina, tiempo | 6a 7m 14d | 17 | El Dinero |
| COVID | 3a 3m 5d (30 ene 2020 → 5 may 2023) | 18 | OMS |
| Matriz térmica 2026 | 75.7% | 20 | CNE/OC |
| Factura 355 kWh | RD$2,950.03 | 24 | SIE/EDES |
| Serie mensual 2026 | 304–479 kWh | 25 | facturas propias |
| Subsidio eléctrico 2026 | ~RD$121,000M | 17, 32, 34, 38, 39 | DIGEPRES |
| Subsidio total con combustibles | ~RD$160–170B · 1.9% PIB | 32, 33, 34, 39 | DIGEPRES/MICM |
| Metro L2C | RD$32.3B | 17, 35 | OPRET/prensa |
| Metro L1+L2A | ~RD$126B hoy | 39 | OPRET/prensa |
| Reclamos 2025 | 90,589 · 38% a favor | 36, 37 | SIE/PROTECOM |

Para el detalle de cada cifra, ver `decks/001-sector-electrico/FUENTES.md` §3, §9, §10,
§13 y §14.

---

## 5. Inventario SVG

| Lámina | SVG | Notas |
|---|---|---|
| 01 | `1` | Portada | stage + hero |
| 02 | `2` | Tesis | stage--ed + thesis-grid (texto izq., logo der.) |
| 03 | `~` | Método | slide--stmt |
| 04 | `¬` | Toy' Jalto | slide--noir + noir-main--close + lockup vertical |
| 05 | `§` | La mentira colectiva | slide--noir + noir-main--stack + pie Racionalítico × Toy' Jalto |
| 06 | `j` | La posverdad no miente, te enseña lo que ya crees verdad | slide--noir + noir-main--stack + 3 cifras + pie Racionalítico × Toy' Jalto |
| 07 | `z` | Unidades | unit-split centrado + 2 unit-panel + SVG grifo/balde animado + contador `TOTAL ACUMULADO` |
| 08 | `ñ` | Ejemplo kW y kWh | cols-3 + big-num + statement |
| 09 | `+` | Siglas y Métricas | grid-2x2 + mini barras de progreso |
| 10 | `3` | Serie Anual MEM | data-table + título y bajada centrados + footnote |
| 11 | `4` | El vaso del abastecimiento | cols-3 + 3 SVG vasos + statement + footnote |
| 12 | `7` | Línea Tiempo 2020 | chart-wrap · SVG timeline de puntos |
| 13 | `8` | Dilema 2020 | choice-grid + statement + footnote |
| 14 | `9` | 2019 vs 2020 | chart-wrap · SVG hbars + leyenda + footnote |
| 15 | `w` | Crecimiento y compras | stage--ed + growth-compare + delta-rows + ed-insight |
| 16 | `e` | Isla y Choques | split · SVG mapa 640×360 |
| 17 | `%` | Lo complejo lleva tiempo | cols-3 + statement |
| 18 | `>` | Punta Catalina: 752 MW y costo | timeline con corte sin solape + cols-3 + big-num + footnote |
| 19 | `?` | La emergencia duró 3 años y 3 meses | slide--stmt + slide--panel + stmt-metrics + panel inverso claro/oscuro |
| 20 | `y` | 2019, 2020 y 2026 | stage--ed + data-table + ed-insight |
| 21 | `u` | El barrio no explica todo el déficit | stage--ed + split (comparación 16% vs 84%) |
| 22 | `o` | Matriz 2019 vs 2026 | stage--ed + kpi-strip + SVG barras verticales agrupadas |
| 23 | `` ` `` | Odebrecht | título y bajada en una línea + split + cronología 2016/2021/2024 + footnote |
| 24 | `d` | 4 Épocas | cols-4 + epoch-box + SVG línea 4 puntos |
| 25 | `g` | Origen del Precio kWh | título y bajada en una línea + cols-4 + epoch-box + formula-strip |
| 26 | `:` | Tu Factura 355 kWh | stage--ed + invoice + barra 52.9/47.1 + total animado + encabezado centrado |
| 27 | `5` | La luz en la región | stage--ed + data-table--compare + ed-insight |
| 28 | `6` | Pérdidas y apagones | stage--ed + hbars CSS de pérdidas + 3 tarjetas |
| 29 | `_` | ¿Y si la cobranza hubiera mejorado antes de 2020? | stage--ed + cols-3 de contrafactuales + ed-insight |
| 30 | `"` | Consumo y pago mes a mes | chart-wrap · SVG barras + línea + statement |
| 31 | `{` | Curva Dólar | chart-wrap · SVG línea indexada (2019=100) + statement |
| 32 | `}` | Petróleo y Refinación | chart-wrap · SVG barra 79/21 + cols-3 + big-num |
| 33 | `*` | Refinar todo el combustible | stage--ed + barra 79/21 + 3 tarjetas + ed-insight |
| 34 | `[` | Pérdidas 2026 vs 2020 | stage--data + chart-wrap · SVG cascada 860×330 + statement + footnote |
| 35 | `l` | Petróleo vs Gasolina | data-table + statement + SVG 300×210 |
| 36 | `$` | Gasolina ene–dic 2026 | stage--ed + chart-wrap · SVG 900×300 |
| 37 | `n` | Tres presiones | stage--data + cols-3 + statement + footnote |
| 38 | `\|` | Subsidio diario | stage--ed + ledger + barra 1.9% PIB + ed-insight |
| 39 | `s` | Amortiguar Precios | big-num + split (menos obras / factura popular) + footnote |
| 40 | `)` | Subsidios vs PIB | stage--ed + hbars CSS + ed-insight |
| 41 | `,` | Equivalencia Obras | chart-wrap · SVG hbars proporcionales + footnote |
| 42 | `@` | Reclamos de Usuarios | cols-3 + 3 SVG donuts 150×150 + insight |
| 43 | `&` | Analogía Restaurante | split + rejilla de 100 iconos + lectura 100/3/1 |
| 44 | `(` | Reflexión Subsidios | cols-3 + epoch-box + statement |
| 45 | `/` | Metro vs 1 Año | stage + 2 círculos a escala (área) + footnote |
| 46 | `.` | Focalizar Subsidios | stage--ed + kpi-strip + rejilla de 100 puntos + ed-grid-2 |
| 47 | `'` | Las 3 EDE | stage--ed + kpi-strip + ed-table + ed-grid-2 |
| 48 | `<` | Piensa, verifica, decide | slide--stmt |
| 49 | `-` | Racionalítico | stage + brand closing (wordmark completo) |
| 50 | `=` | Fuentes | split + split-line--plain |

Regla de escala: un solo `viewBox` de 800 para gráficos de ancho completo;
texto 11–14 px; no mezclar 640 con 800 salvo el mapa. Los vasos de 10 usan
120×180 a 160 px (1.33×) y no llevan texto interno. La cascada de 34 usa 860
para dar aire a cuatro barras y sus etiquetas. Los gráficos 300 y 900 son
excepciones justificadas (35 y 36). Las rejillas de puntos (43, 46) usan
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
- **Vaso 10:** el agua sube (1.25 s) y la superficie respira (4.8 s). No es
  decoración: muestra el nivel de abastecimiento.
- **Rejillas de puntos (43, 46):** entrada escalonada con `.anim-pop` o `--d`
  incremental; sin bucle. El último punto no late: la lectura es el conjunto.
- **Círculos (45):** entran con `.anim-pop`; el área es el dato, no un adorno.
- **Unidades (06):** paneles `d1`/`d2`, agua 1 s, chorro y gotas en bucle,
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
- La tecla `4` abre el vaso del abastecimiento (10). No reutilizarla.
- Los dots se generan desde el DOM; no se mantienen a mano.
- Todas las `.ed-context`, `.ed-foot` y `.ed-insight` usan la variante
  `--plain`. No reintroducir la regla roja lateral al añadir láminas.
- El cierre de marca (49) usa el wordmark completo `logo-white` / `logo-black`
  (RACIONALÍTICO con la corbata en la O), sin isotipo ni texto duplicado. El pie
  de la 05 sigue usando isotipo + texto.
- Las láminas noir se invierten con el tema: no fijar `background: #0A0A0A` ni
  colores literales en los SVG; usar `--noir-*`, `currentColor` y
  `var(--noir-bg)`.
- Si una lámina cambia de mensaje, actualiza también `guion.md`.
