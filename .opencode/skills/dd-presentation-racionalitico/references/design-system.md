# Sistema de diseño — deck Racionalítico

Todo vive en un `<style>` dentro del HTML. No hay framework, ni build, ni
dependencias. Este documento describe el estado actual y las reglas para
extenderlo sin romper la coherencia.

## 1. Anatomía del archivo

```
<html data-theme="light">  <!-- T alterna dark/light -->
  <head>
    <style> … tokens, layout, componentes, animaciones, responsive … </style>
  </head>
  <body>
    .progress-bar
    header.topbar (.brand-lockup, .slide-meta)
      .slide-meta: ← INICIO · contador · tema · atajos
    main.deck
      section.slide[data-key][data-title] × N
        .stage
    footer.bottombar (.dots, .hint-inline)
    .blackout
    .modal (.modal-box, .s-row)
    <script> … navegación, tema, atajos … </script>
  </body>
</html>
```

## 2. Tokens

| Token | Dark | Light | Uso | Contraste |
|---|---|---|---|---|
| `--accent` | `#E52421` | `#E52421` | Marca, énfasis, barras | 4.14:1 dark · 4.33:1 light (solo relleno) |
| `--accent-text` | `#F04A47` | `#D61F1C` | Etiquetas pequeñas acentuadas | **5.19:1 dark** · **4.90:1 light** |
| `--muted` | `#82828B` | `#55555B` | Footnotes, ejes, metadatos | **4.96:1 dark** · 7.03:1 light |
| `--bg` | `#111111` | `#F9F9F9` | Fondo | — |
| `--surface` | `#181818` | `#F2F2F2` | Botones, fondos de barra | — |
| `--elevated` | `#222222` | `#EAEAEA` | Rieles de donut, barras neutras | — |
| `--border` | `#2A2A2E` | `#DCDCDC` | Líneas, bordes | 1.32:1 dark (no texto) |
| `--map-neutral` | `#55555F` | `#A3A3AB` | Haití en el mapa (relleno) | 4.0:1 dark · 3.0:1 light (solo relleno) |
| `--text` | `#F9F9F9` | `#111111` | Texto principal | 17.94:1 dark |
| `--text-sec` | `#EAEAEA` | `#181818` | Texto secundario | 15.70:1 dark |

Regla de acento: `--accent` se reserva para rellenos, barras y bordes. Para texto
pequeño (`.mono.accent`, `.sub .accent`, `svg text[fill="var(--accent)"]` a
11–14 px) el CSS aplica `--accent-text`, que sí cumple AA. Los títulos y
`.big-num` conservan el rojo de marca.

### 2.1 Aire y tipografía (tokens de presentación)

El deck usa una escala única para que las láminas respiren igual. No inventes
tamaños ni márgenes sueltos: usa estos tokens.

| Token | Valor | Uso |
|---|---|---|
| `--fs-title` | `clamp(1.75rem, 3.1vw, 2.65rem)` | Titular de lámina |
| `--fs-sub` | `clamp(.95rem, 1.25vw, 1.08rem)` | Bajada y contexto |
| `--fs-body` | `clamp(.92rem, 1.1vw, 1rem)` | Cuerpo en bloques |
| `--fs-foot` | `.76rem` | Footnote trazable |
| `--lh-title` | `1.1` | Interlínea del titular |
| `--lh-body` | `1.45` | Interlínea de lectura |
| `--measure-title` | `30ch` | Ancho máximo del titular |
| `--measure-sub` | `84ch` | Ancho máximo de la bajada (una línea) |
| `--space-1` … `--space-6` | `6, 12, 18, 26, 36, 48 px` | Separaciones verticales |
| `--stage-max` | `1120px` | Láminas narrativas |
| `--stage-max-wide` | `1200px` | Láminas de datos |
| `--graphic-gap` | `clamp(22px, 3.4vh, 36px)` | Aire antes de un gráfico |
| `--radius-panel` | `14px` | Tarjetas y paneles |

Regla de aire: si un bloque necesita más de `--space-4` para separarse, probablemente
sobra texto o sobra un elemento. El espacio no se rellena: se respeta.

## 3. Tipografía

| Rol | Selector | Tamaño | Peso | Detalles |
|---|---|---|---|---|
| Hero | `.hero` | `clamp(3rem, 6.8vw, 6rem)` | 900 | line-height .96; tracking −.04em |
| Statement | `.statement` | `clamp(1.9rem, 3.6vw, 3.1rem)` | 850 | 1.15; −.03em; max 28ch |
| Título | `.title` | `var(--fs-title)` | 850 | `var(--lh-title)`; −.03em; max `--measure-title` |
| Subtítulo | `.sub` | `var(--fs-sub)` | 500 | `var(--lh-body)`; opacity .74; mt `--space-1`; max `--measure-sub` |
| Footnote | `.footnote` | `var(--fs-foot)` | normal | muted; mt `--space-4`; max 102ch |
| Cifra | `.big-num` | `clamp(2.4rem, 4.5vw, 4rem)` | 900 | tabular-nums; −.04em |
| Mono | `.mono` | hereda | — | `ui-monospace`, `SFMono-Regular`, Consolas, monospace |

Familias: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` y
`ui-monospace, "SFMono-Regular", Consolas, monospace`. El deck es offline y no
carga fuentes: el stack del sistema es explícito para que el render sea
predecible. Si se embeben subsets woff2, se declaran con `@font-face` y se
prueba el peso 850/900 en el equipo del live.

Reglas:

- Una sola idea acentuada por lámina.
- **Piso de legibilidad:** todo texto funcional mide ≥12 px a 1366×768; el
  cuerpo ideal es `.78rem` (12.5 px) o más. Las fuentes al pie y el chrome son
  la única excepción. No se baja el tamaño para que quepa: se acorta, se
  elimina o se cambia el gráfico. Ver `legibilidad.md`.
- Los títulos no deben pasar de 2 líneas; `.title` está limitado a 32ch.
- `.big-num` siempre con unidad y periodo cuando aplique.
- **Unidad consistente dentro de un bloque.** En un ledger o tabla con
  decimales se usa `MM` (millones) en todas las celdas; en titulares y
  comparaciones se usa `B` (miles de millones). No se mezcla `M`, `MM` y `B` en
  la misma fila. Ejemplo: `RD$98,132.8 MM` → `RD$118,000–121,000 MM` →
  `RD$331.5 MM`; el remate puede decir `~RD$170B`.

### 3.1 Reglas de lectura (no negociables)

1. **Titular → una bajada → datos → fuente.** Ese es el patrón de la lámina
   bien resuelta (modelo: lámina 14 de muertes en acción policial). No se
   intercala un segundo párrafo entre los datos y la fuente.
2. **La bajada va en una línea.** Hasta ~140 caracteres, pero debe caber a
   1366×768. Si de verdad hace falta una segunda línea, debe aportar
   información esencial (unidad, corte o advertencia), no decoración ni una
   frase de relleno.
3. **Prohibido `copy.note` después del gráfico.** Si la nota aporta, se funde
   con la bajada o con el titular; si no, se elimina. `copy.insight` sigue la
   misma regla. `build-deck.mjs` advierte cuando hay nota + bajada.
4. **La fuente va en una línea.** Máximo ~110 caracteres. La cita mínima
   (organización, año) vive en la lámina; el detalle metodológico, la URL y la
   fórmula viven en `FUENTES.md`. Sin URL en `FUENTES.md`, la cifra no entra.
5. **Sin microcopy decorativo.** Nada de footlines, remates, micro-etiquetas ni
   etiquetas pequeñas dentro del área del título. Las únicas letras pequeñas
   permitidas identifican un dato dentro de un gráfico o una tabla, y aun así
   respetan el piso de 12 px.
6. **Aire entre datos.** Las filas de `hbars` y las tablas necesitan separación
   visible; si se ven pegadas, sube el `gap` antes de reducir la tipografía.
7. **Nada se arregla reduciendo la letra.** Si una tabla, leyenda o anotación
   no cabe, se acorta la etiqueta, se quita una columna o se cambia el gráfico.
   Ejecuta `npm run legibility:audit -- <deck>` antes de aprobar la lámina.
8. **La etiqueta nombra la magnitud exacta.** Un costo importado no es un
   «producto refinado»; una proporción no es un «costo». Si el valor está en
   US$/galón y la referencia en US$/barril, declara la conversión
   (`140.32/bbl ÷ 42 gal`). Los encabezados de tabla se leen solos:
   «Costo imp. ÷ regular», no «Costo/regular».

## 4. Layout

| Clase | Grid | Notas |
|---|---|---|
| `.slide` | absolute inset 0, flex center | padding `clamp(52px,7vh,84px) clamp(48px,6vw,96px)` |
| `.stage` | flex column, center | `max-width: var(--stage-max)` |
| `.stage--data` | flex column, izquierda | título y gráfico comparten eje; `max-width: var(--stage-max-wide)` |
| `.stage--center` | flex column, center | gráfico protagonista; título, bajada, leyenda y footnote centrados |
| `.stage--ed` | flex column, izquierda | narrativa con tabla, tarjetas o muchas series; `max-width: 1200px` |
| `.title--wide` | — | anula `max-width` del titular para evitar saltos huérfanos |
| `.statement--one-line` | — | fuerza una línea en desktop; vuelve a `normal` a ≤900 px |
| `.split` | 2 columnas, gap 48, mt 36 | `align-items: center` |
| `.split-line` | — | `border-left` + `padding-left: 48px` |
| `.cols-3` | 3 columnas, gap 36, mt 38 | `align-items: start` |
| `.cols-4` | 4 columnas, gap 24, mt 36 | — |
| `.grid-2x2` | 2×2, gap 26/48, mt 34 | `text-align: left` |
| `.epoch-box` | bloque | `border-top: 2px`; `.hi` en acento |
| `.chart-wrap` | bloque | `width: 100%`, `max-width: 1000px`, `margin: 28px auto 0` |
| `.chart-legend` | grid 3 columnas | `max-width: 1000px`; `.legend-key` + `.legend-desc` |

Responsive: a `max-width: 860px` el deck deja de ser una lámina fija y pasa
a **modo lectura**: scroll vertical, una lámina por pantalla como mínimo,
topbar fijo y dots/atajos ocultos. Los grids colapsan a 1 columna, el
`.split-line` pasa a borde superior y las tablas y gráficos anchos se recorren
en horizontal dentro de su propio contenedor. Ver §15. En escritorio no hay
ajuste por altura; el deck asume 16:9 de proyector.

## 5. Componentes

### 5.1 Eyebrow / etiqueta
Patrón inline usado en casi todas las láminas:

```html
<div class="mono accent" style="font-size: .85rem; font-weight: 800;">01 · PÉRDIDAS</div>
```

Recomendación: convertirlo en `.eyebrow` y `.eyebrow--accent` para dejar de
repetir estilos inline.

### 5.2 Stat (cifra + etiqueta)

```html
<div>
  <div class="big-num accent" style="font-size: 2.5rem;">87.2%</div>
  <div class="sub">Abastecimiento<br />(12.8% sin servicio)</div>
</div>
```

El `font-size` inline (2.3–2.8rem) varía por lámina. Estandarizar en
`.stat-num` (2.5rem) y `.stat-num--lg` (2.8rem).

### 5.3 Statement / quote
`.statement` centrado, máximo 28ch, con `<br />` manuales para controlar el
ritmo. El énfasis va en `<span class="accent">`; el remate puede ir en
`<span class="muted">`.

### 5.4 Sin líneas decorativas

No existe `.red-rule` ni ningún separador ornamental. La jerarquía se construye
con tamaño, peso, color y espacio. Las reglas horizontales de una tabla de datos
sí se permiten porque son lectura, no decoración. Si un shell legado conserva
`.red-rule`, se elimina en la siguiente pasada; no se reutiliza.

### 5.4b Texto enriquecido en el spec

El spec no acepta HTML, pero sí dos marcadores que el renderer convierte:

| Marcador | HTML | Uso |
|---|---|---|
| `**texto**` | `<span class="accent">texto</span>` | Énfasis de marca (rojo). |
| `***texto***` | `<span class="big">texto</span>` | Dato grande dentro de un remate. |

`.big` solo tiene efecto dentro de un bloque de lectura (`.ed-insight`,
`.ed-insight--plain`), donde sube el peso a 900; no cambia el tamaño. No lo uses
en tablas ni en el titular: para eso ya existe `.accent` y la jerarquía del
`h2`.

### 5.5 Tabla de datos
`.data-table`: 100% ancho, `border-collapse`, números tabulares, alineación a la
derecha salvo la primera columna (mono, 800). Cabecera mono .72rem uppercase
tracking .06em. `.row-hi` resalta fila con `rgba(229,36,33,.08)` y año en acento.

### 5.5b Tabla mensual (`.fuel-table`)

Variante compacta de tabla para 12 meses × varios bloques. El renderer
`monthly` la genera; no se escribe a mano.

- `.fuel-monthly .fuel-table-wrap`: margen superior `clamp(8px, 1.4vh, 14px)`.
- `.fuel-table`: 100%, `border-collapse`, números tabulares.
- Cabecera de dos niveles: bloques con `colspan` y unidad pequeña; columnas
  hijas en mono 800, uppercase, `.72em`.
- Filas: `is-peak` (mes pico, fondo de acento al 12% y barra interior),
  `is-now` (corte), `is-proj` (proyección, gris e itálica).
- Total: `is-total`, borde superior de 2 px, fondo tenue y 900.
- `copy.roomy: true` añade `.fuel-table--roomy`: más aire vertical y
  tipografía mayor para tablas de pocas columnas (p. ej. 12 meses × 4 series).
  Se usa cuando la tabla es la única protagonista de la lámina; no sustituye la
  compactación de una tabla densa.
- Ancho: 10 columnas caben a 1366×768; si añades una, reduce el `sub` o parte
  la tabla antes de bajar la letra.

### 5.6 Barras horizontales
Fondo `.surface` + barra `.svg-hbar` con `transform-origin: left` y
`scaleX(0→1)`. El ancho codifica el valor. **Definir la escala en el comentario
del SVG** (ej. `380 px = 100%`).

### 5.7 Barras verticales
`.svg-bar` con `transform-origin: bottom` y `scaleY(0→1)`. `y = baseline − h`.

### 5.8 Línea
`.svg-line` con `stroke-dasharray: 1400; stroke-dashoffset: 1400 → 0`.
Sirve para paths de hasta 1400 unidades.

Para una serie secundaria punteada se usa **`.svg-line-dashed`**:

```css
.svg-line-dashed { stroke-dasharray: 6 5; stroke-dashoffset: 0; }
```

No lleva animación de trazo (perdería el punteado). Se revela con el fade del
contenedor `.anim`. Aplicado en la lámina 14 (comparación 2019/2020).

### 5.8b Leyenda de gráfico
`.chart-legend` es un grid de 3 columnas bajo el SVG:

```html
<div class="chart-legend anim d2">
  <div>
    <div class="legend-key">Pérdidas MEM</div>
    <div class="legend-desc">Energía comprada que no se factura.</div>
  </div>
  …
</div>
```

`.legend-key` va en mono .7rem/800 uppercase `--text-sec`; `.legend-desc` en
.76rem `--muted`. En móvil colapsa a 1 columna. Se usa en la lámina 14.

### 5.8c Dos paneles sincronizados (`sync`)
Para dos magnitudes con **unidades o escalas distintas** en el mismo período.
No se usa eje dual: dos paneles apilados comparten un solo eje de años.

- `viewBox` 900×384, `max-width: 1000px`; panel de barras arriba (eje propio,
  línea cero sólida, barras positivas `--text-sec`, negativas `--accent`) y
  panel de línea abajo (eje propio, línea `--accent`, puntos de 2.6 px).
- Cada panel rotula su escala con ticks de 12.5 px y su título en 13.5 px; el
  eje de años rotula cada 5 años; el texto SVG se mide con `--include-svg`.
- El marcador común es una banda vertical `--accent` al 10 % y un punto por
  panel (`.sync-band`, `.sync-focus-dot`), más un marcador de lectura
  (`.sync-readout-year`, `.sync-readout-value`) con año y valores actuales. El
  estado estático usa `copy.focus` y debe leerse sin animación.
- El recorrido es una sola pasada (`startSyncTour`/`resumeSyncTour`), 600 ms
  por año; termina en el último año y no compite con un bucle. `A` pausa y
  reanuda el año actual; `prefers-reduced-motion` y `#qa-static` dejan el foco
  estático del render. No combinar con `trace`, `tour` ni otro bucle.
- El contraste no afirma causalidad: el copy describe las dos series y deja la
  lectura al espectador.

### 5.9 Donut
Círculo de fondo `--elevated`, arco de acento con
`stroke-dasharray="{pct*C} {C}"`, `stroke-linecap: round`,
`transform="rotate(-90 cx cy)"`. Para un segundo segmento, `stroke-dashoffset`
negativo igual al primer arco.

Circunferencias usadas: r=72 → **452.4**; r=82 → **515.2**.

Regla: un donut solo codifica un porcentaje real. Si el centro es una etiqueta
cualitativa, dejar solo el anillo de fondo sin arco de color. El donut de la
lámina 32 codifica la composición importado/Refidomsa (79/21); no lleva arco
decorativo.

Animación: cada arco lleva `.donut-seg` con `--len` igual a su longitud y `--d`
escalonado (.15/.35/.55 s). El arco se dibuja de 0 a `--len`; no se anima el
`stroke-dasharray` final. Sin bucle: una dona que late distrae del porcentaje.

### 5.10 Timeline de puntos (estilo aprobado)
Línea horizontal + círculos + tres niveles de texto (fecha mono, hecho, detalle).
El último hito va en acento y con radio mayor. Es el estilo aprobado de las
láminas 13 y 18; usarlo a menudo, horizontal o vertical.

- Track: `stroke="var(--border)"`, 3 px.
- Nodos: 7–8 px; el primero puede ir en `--muted`; los intermedios en `--text`;
  el último en `--accent` con radio 10.
- Fechas arriba en mono 13 px/800; hecho 14 px/700; detalle 12 px `--muted`.
- Sin cajas, sin fondo, sin líneas verticales: solo el track y los nodos.
- Escala: 800×165 para 4 hitos; el texto no debe bajar de 12 px efectivos.
- Etiquetas: cuando dos hitos caen cerca, acorta el hecho («Unidad 1»,
  «Unidad 2») y deja el contexto en la fecha y el `aria-label`. No apiles tres
  etiquetas largas en el mismo renglón y no resuelvas el choque reduciendo la
  letra: usa anclas (`text-anchor`) o una segunda fila.
- Animación: los nodos llevan `.anim-pop` con `--d` .05→.35 s en orden
  cronológico. El nodo final suma `.pulse-ring` con `--delay` ≥ 1.3 s; es el
  único bucle y señala dónde termina la historia. El track no anima.

### 5.11 Mapa de La Española (lámina 17)
Dos paths reales, no un símbolo: costa de Haití y de República Dominicana
extraída de **Natural Earth 10m** (`ne_10m_admin_0_countries`), simplificada con
Douglas-Peucker (`ε = 0.005°`) y proyectada en equirectangular con corrección
`cos(lat)`. El resultado conserva golfos, penínsulas y la isla de la Gonâve.

- Haití: `fill="var(--map-neutral)"` (`#55555F` dark · `#A3A3AB` light).
  No usar `--elevated`: en light casi desaparece sobre `--bg`.
- RD: `fill="var(--accent)"`. Etiqueta **`REPÚBLICA DOMINICANA`** en dos líneas,
  mono 14 px/900, `#F9F9F9`, centrada dentro del país. No usar `RD`.
- Etiqueta `HAITÍ` mono 11 px, `--text` al 80 %, sobre el istmo oriental.
- Choques externos: **4** líneas punteadas `--accent` (`stroke-dasharray: 5 6`)
  con punto de impacto de 3.2 px y etiqueta mono 11 px en `--muted`:
  `PANDEMIA` (arriba, apunta a RD, no a Haití), `PETRÓLEO · GUERRAS` (noreste),
  `GUERRA DE ARANCELES` (abajo, centro) e `INFLACIÓN GLOBAL` (abajo, derecha).
- `viewBox="0 0 640 360"`; el `stage` de esa lámina sube a `max-width: 1400px`
  y el `split` a `1.25fr / 0.75fr` para que el mapa domine.
- Sin `stroke` en la costa ni en la frontera: el cambio de color separa los
  países. Nada de reglas decorativas.

El SVG vive en dos capas reutilizables, como los logos. La **base**
`assets/shared/map-la-espanola.svg` contiene solo la isla, los países y las
etiquetas: úsala siempre. La **capa de choques**
`assets/shared/map-la-espanola-choques.svg` añade las 4 flechas punteadas y sus
etiquetas: úsala solo si el choque externo es parte del argumento (001, lámina
12). En `004` (lámina 17) va solo la base, con otra explicación. Ambas traen
fallbacks de tokens y el comentario de origen. Se copia el bloque a la lámina;
no se edita a mano. Se regenera con el script de `replication.md` §Mapa.

### 5.11b Iconos
- Biblioteca: `assets/icons/` (30 SVG, 24×24, trazo 1.75, `currentColor`).
- Se pega el sprite una vez (`npm run icons:build -- --inline`) y se usa
  `<svg class="icon"><use href="#i-rayo"/></svg>`.
- `.icon` hereda `fill: none`, `stroke: currentColor`, `stroke-width: 1.75`,
  remates redondos. El acento se aplica con el color del contenedor.
- Tamaño funcional: 20 px en topbar y etiquetas, 24–32 px en una tarjeta.
  Nunca por debajo de 16 px ni como decoración gigante.
- Un icono acompaña una etiqueta o un dato; no la sustituye. Si el icono
  comunica solo, lleva `role="img"` y `<title>`.
- No se usan emoji ni iconos de relleno. El catálogo se revisa en
  `assets/icons/preview.html` a 20 px, dark y light.

### 5.12 Chrome
- Área segura vertical: `.slide` usa padding simétrico `clamp(64px, 8vh, 96px)`
  arriba y abajo. El topbar y los dots viven dentro de ese margen; el contenido
  no debe invadirlo. Si una lámina densa no cabe, se compacta la tabla o el
  interlineado, nunca el margen ni la letra.
- Barra de progreso: 3 px, acento, ancho `(i+1)/N`.
- Topbar: 24 px arriba, 48 px laterales; brand 20 px + wordmark .78rem/800/
  tracking .16em; meta mono .76rem muted.
- Botones: pill, `--surface`, borde `--border`, hover acento.
- Dots: 5 px; activo 16 px y acento; tooltip = `data-title`.
- Hints: mono .7rem, ocultos en móvil.
- Blackout: negro puro, z90, clic para salir.
- Modal: fondo rgba(0,0,0,.75) + blur 6, caja `--surface`, radio 12, max 560.

### 5.13 Marca
- Topbar: cuadrado rojo 20×20 radio 5 + letra R blanca + wordmark.
- Cierre: wordmark completo `RACIONALÍTICO` (logo-white / logo-black), sin isotipo ni texto duplicado.
- Palabra clave: `RACIONALÍTICO` en mayúsculas, tracking amplio.
- Claim: `Donde el dato vence al relato.`

### 5.14 Métricas dentro del panel rojo (`.stmt-metrics`)
Tres columnas con borde superior translúcido, cifra 900 y etiqueta corta.
Se usa en la lámina 19 (COVID) para que el panel rojo no quede solo en copy.

```html
<div class="stmt-metrics anim d1">
  <div class="stmt-metric"><b>96.5%</b><span>abastecimiento<br />+9.3 pp vs 2019</span></div>
  …
</div>
```

- `.stmt-metric b`: `clamp(2rem, 4vw, 3.6rem)`, `#111`, tabular.
- `.stmt-metric span`: 700, `#111` al 76%, dos líneas máximo.
- En `max-height: 820px` baja a `clamp(1.7rem, 3.2vw, 2.6rem)`.

### 5.14b Consumo y tramos (`.tier-cols` / `.tier-strip`)
**Receta retirada como lámina independiente:** se fusionó en **24 Tu Factura**.
Se conserva para otros decks. Tres columnas sin tarjetas ni bordes: rango en
mono `--muted`, tarifa en 900 grande y `por kWh` debajo. La tarifa más alta va
en acento.

- Título: `La mayoría consume menos de 200 kWh.` Subtítulo: `Cada tramo paga
  una tarifa distinta. La tarifa sigue congelada desde julio de 2022.`
- `0–200 kWh` → `RD$6.17`; `201–300 kWh` → `RD$8.71`; `301+ kWh` →
  `RD$13.04` (acento).
- La **24 actual ya no usa `.tier-cols`**: los tramos se leen en las filas de la
  factura y la nota del salto de +RD$130.40. Los ejemplos 300/700/710 se
  retiraron por sobrecarga; la receta queda para otros decks.
- Nota: el tramo alto solo se cobra sobre el excedente de 300, así que pasar de
  700 a 710 suma RD$13.04 por kWh, no un salto de tramo. Rangos de ingreso de
  referencia, no estadística oficial.

### 5.15 Factura personal (`.invoice-grid` / `.invoice`)
Dos columnas: tarjeta de factura a la izquierda, lectura grande a la derecha.
La tarjeta usa `--surface`, radio 14, cabecera con borde inferior grueso y filas
mono de tres columnas (concepto, tarifa, monto). El total va en 900 y en
`--accent`; al entrar, sube con `count-up`.

```html
<div class="invoice-grid anim d1">
  <div class="invoice">
    <div class="invoice-head"><strong>MI FACTURA</strong><span>31 DÍAS · NOV 2026</span></div>
    <div class="invoice-row"><span>Cargo fijo</span><span>—</span><span>RD$127.83</span></div>
    …
    <div class="invoice-total"><span>TOTAL</span>
      <b class="count-up count-up--accent" data-countup data-to="2950.03"
         data-decimals="2" data-prefix="RD$" data-final="RD$2,950.03"
         data-dur="1700">RD$2,950.03</b></div>
  </div>
  <div class="invoice-side">…</div>
</div>
```

- Sin `border-left` ni reglas rojas: la jerarquía la da el borde superior y el
  peso tipográfico.
- `.invoice-note` es la única nota; una línea, mono, `--muted`.
- La lámina 26 usa la factura de **355 kWh**: cargo fijo RD$127.83; tramos
  RD$6.17 / RD$8.71 / RD$13.04; total RD$2,950.03; sin subsidio RD$5,572.77;
  subsidio RD$2,622.74 (47.1 %); promedio RD$8.31/kWh.
- La columna derecha se reduce a: “COSTO SIN SUBSIDIO” en gris, cifra
  RD$5,572.77 en gris y barra 52.9 / 47.1 con los dos montos debajo. **No**
  lleva dona ni párrafo explicativo: el total rojo es el protagonista.
- Bajo el título va un `.sub` con `Noviembre 2026`, antes de la tarjeta.
- La lámina 30 añade la serie mensual (ene–nov 2026) en barras verticales con
  la línea de pagos encima; ver §5.23.

### 5.16 Ledger de datos (`.ledger`)
Tres celdas con borde superior; la primera puede ir en acento. Sirve para
acumulado / proyección / promedio diario (lámina 37).

```html
<div class="ledger anim d1">
  <div class="ledger-cell ledger-cell--accent">
    <div class="ledger-label">Acumulado</div>
    <div class="ledger-num">RD$98,132.8M</div>
    <div class="ledger-sub">al 23 de octubre de 2026</div>
  </div>
  …
</div>
```

- `.ledger-num`: `clamp(1.7rem, 3.4vw, 3rem)`, 900, tabular.
- `.ledger-label`: mono 800, uppercase, tracking .1em.
- En `max-height: 820px` reduce a `clamp(1.5rem, 2.8vw, 2.2rem)`.

### 5.17 Tarjetas de precio (`.price-grid` / `.price-card`)
Dos tarjetas con borde superior de 3 px; la de acento usa `--accent`. Cifra
grande, delta mono y una nota de una línea. **Sin uso en el deck de 46
láminas**: la comparación de precios de combustibles se resolvió con tabla y
KPI strip (lámina 35). Se conserva como receta para otros decks.

- `.price-num`: `clamp(2.8rem, 5.4vw, 4.8rem)`, 900, line-height .92.
- `.price-delta`: mono 800, `--text`.
- `.price-note`: `--muted`, 1.35 de interlineado.

### 5.18 Barras grandes para % del PIB (`.hbar--lg`)
Variante de `.hbars` para comparar magnitudes macro (lámina 38):
`grid-template-columns: minmax(150px, .95fr) minmax(0, 2.6fr) minmax(120px, auto)`.
Etiqueta 0.95–1.1rem, track 16–22 px, valor 1–1.25rem. La escala se fija al
rubro mayor (4.2% del PIB) y los demás se dibujan en proporción.

La misma variante sirve para la comparación regional (lámina 27): escala fija a
la tarifa mayor (El Salvador), RD en `--accent` y el % del ingreso en la
leyenda de cada fila. El país propio siempre va en acento; el resto en
`--muted` o `--text`, sin colores por país.

### 5.19 Variantes sin línea
Para las láminas rediseñadas se evita la regla roja lateral. Usar:

- `.ed-context.ed-context--plain` — quita `border-left` y `padding-left`.
- `.ed-foot.ed-foot--plain` — idem; **la especificidad debe ser doble**
  (`.ed-foot.ed-foot--plain`) porque `.ed-foot` se define después.
- `.ed-insight.ed-insight--plain` — quita solo el borde; conserva el fondo
  `--surface` y el padding.
- `.kpi-strip--plain` — quita los bordes superior/inferior del strip y los
  separadores verticales de cada `.kpi`. Disponible; en el deck actual la
  mayoría de las láminas usa `.kpi-strip` directo.
- `.split-line.split-line--plain` — quita la línea vertical (y la horizontal en
  móvil) y el padding del segundo bloque. Se usa en la lámina 46.

Regla: si una lámina nueva usa `.ed-context`, `.ed-foot`, `.ed-insight` o
`.kpi-strip`, añade la variante `--plain` para no reintroducir la línea roja que
el autor no quiere en su sistema.

### 5.20 Fondo de acento a sangre completa (`.slide--panel`)
Cuando una lámina cambia el fondo a color, el color debe llegar a los cuatro
bordes del viewport, no quedar como un recuadro dentro de la lámina. Hoy la usan
la lámina 19 (`?`, emergencia) y el panel de la verdad (04), que tiene su propia
clase `.slide--truth`. La llamada a la reflexión (40) se queda en versión clara
porque tiene tres métricas y un footnote: el panel la apretaría.

```html
<section class="slide slide--stmt slide--panel" data-key="?" data-title="…">
  <div class="stmt stmt--panel">…</div>
</section>
```

- En tema oscuro: `background: var(--accent)` (rojo) con tinta `#111`.
- En tema claro se invierte: `background: #111` con tinta `#F9F9F9` y el
  remate `.ink` en `--accent`. No dejar una lámina de panel solo en oscuro.
- `.slide--panel .stmt--panel` es transparente, sin radio y conserva solo su
  padding para mantener la posición del contenido.
- Las métricas del panel usan `--panel-card` y
  `--panel-ink`; no fijar `#111` ni `rgba(255,255,255,…)` a mano. Sin bordes
  de colores distintos: un solo fondo translúcido por tarjeta.
- El script alterna `body.on-accent` en `goTo()` según
  `slides[current].classList.contains('slide--panel')`. Ese estado invierte el
  chrome (barra de progreso, contador, botones, dots, hints y `kbd`) a `#111`
  en oscuro y a `#F9F9F9` en claro, y cambia el logo a la variante que
  corresponda.
- No usar un `background` de acento en un `div` interno: siempre en la
  `<section>` y con la clase `slide--panel`.

**Encabezado centrado (27).** Para centrar título y bajada, `text-align:center`
en el contenedor no basta si el subtítulo tiene `max-width`: la caja sigue
pegada a la izquierda. Añadir `margin-inline: auto` al subtítulo. La tarjeta y
las barras de la lámina siguen alineadas a la izquierda.

### 5.20b Panel de la verdad (`.slide--truth`, lámina 04)

Lámina constante de todas las presentaciones. No es un adorno: recuerda que
el contexto cambia la lectura de una cifra y que el objetivo es investigar,
comparar y decidir, no ganar la discusión. Mismo mecanismo de fondo a sangre
que `.slide--panel`, pero con composición propia:

```html
<section class="slide slide--truth" data-key="¿" data-title="¿Qué es la verdad?">
  <div class="truth">
    <div class="truth-mark anim" aria-hidden="true">“</div>
    <div class="truth-main">
      <h2 class="truth-title anim d1">¿Qué es la verdad?</h2>
      <p class="truth-body anim d2">Una cifra cambia de sentido según qué se mide, con qué se compara y qué se deja fuera. El contexto importa.</p>
      <p class="truth-quote anim d2">Ningún dato habla solo.</p>
      <p class="truth-close anim d3">Verifica, compara y decide.</p>
    </div>
    <p class="truth-foot anim d4">Friedrich Nietzsche, fragmentos póstumos (1886–1888).</p>
  </div>
</section>
```

- En oscuro: fondo rojo (`--accent`) con tinta `#111`. En claro: fondo `#111`
  con tinta `#F9F9F9`. Las variables `--truth-ink` y `--truth-soft` cambian con
  el tema; el cuerpo usa tinta plena, no opacidad reducida.
- El acento `--truth-emphasis` (`#FFF6EE` en oscuro, `#F04A47` en claro) se usa
  solo en `Ningún dato habla solo.` y en la comilla, para que la frase de cierre
  tenga peso propio sin competir con el titular.
- La comilla `.truth-mark` es marca de agua (opacidad .11), no decoración: no
  compite con el titular. Arranca dentro del área segura, debajo del topbar,
  para no chocar con el logo.
- `.truth` centra `.truth-main` verticalmente y no lleva `padding-bottom`
  asimétrico: el bloque respira igual arriba y abajo. `.truth-foot` se ancla al
  pie del área segura y no desplaza el contenido.
- `.truth-title` es el titular grande (`clamp(3rem, 8vw, 7.2rem)`,
  `text-wrap: balance`); `.truth-body` explica; `.truth-quote` es la línea de
  cierre en acento (`clamp(1.55rem, 2.7vw, 2.5rem)`); `.truth-close` remata y
  `.truth-foot` cita al pie.
- `goTo()` activa `body.on-accent` también para `.slide--truth`, así el chrome
  y el logo cambian a la tinta correcta. En claro, el logo del topbar usa la
  variante blanca (`brand-mark--dark`).
- El copy es canónico y `check-deck.mjs` lo valida. No se adapta al tema ni se
  acorta.

### 5.21 Tarjetas de decisión (`.choice-grid` / `.choice`)
Estilo aprobado de la lámina 14 (`8`, Dilema 2020): dos opciones enfrentadas,
sin líneas, con fondo `--surface` y radio grande.

- `.choice-grid`: 2 columnas, gap 22–40 px.
- `.choice`: `--surface`, radio 12–18 px, padding 22–34 px, texto a la izquierda.
- `.choice-label`: mono 0.75rem/800, uppercase, `--muted`.
- `.choice-num`: `clamp(2.6rem, 4.6vw, 4.2rem)`, 900, tabular.
- `.choice--accent`: la opción elegida; la etiqueta y la cifra en `--accent`.
- Debajo, un `.statement` de una o dos líneas cierra la disyuntiva. La cifra
  12.8 % significa **demanda no cubierta / menos horas de luz**, no clientes sin
  servicio.

### 5.22 Dona de importación (lámina 32)
Un SVG de 150×150 con dos segmentos: 79 % importado y 21 % Refidomsa. Anillo
de fondo `--elevated` y arcos de acento con `stroke-dasharray` proporcional al
porcentaje real.

- Circunferencia: r=60 → **377.0**; ajustar el arco al porcentaje exacto.
- Centro con el total o la etiqueta «combustibles»; debajo, la leyenda 79/21.
- No añadir un tercer segmento ni un segundo donut.
- Los donuts de reclamos se retiraron con la lámina 47; su dato vive en la
  rejilla de 100 de la lámina 39.

### 5.23 Barras mensuales + línea de pagos (lámina 30)
Serie de 11–12 barras verticales de kWh con una línea roja de RD$ pagados
encima, en ejes duales. Las barras del período destacado van en `--accent` al
52 % de opacidad; el resto en `--elevated`. El rojo va en las barras, no en el
fondo.

- `viewBox` 800×250; barras de 38 px, gap 27 px, baseline en y=205.
- Eje izquierdo kWh (0 / 250 / 500); eje derecho RD$ (0 / 2,500 / 5,000).
  La equivalencia es 500 kWh ↔ RD$5,000.
- Número dentro de cada barra, un poco sobre la base, mono 10.5 px/800 en
  `--text-sec`; debajo, `kWh` en 7.5 px/700 `--muted`. El pico de sep va en
  `--text` y 11 px.
- Valor RD$ encima de cada punto, mono 10.5 px/800, con halo `--bg` para que
  no se pierda sobre la línea; el pico en acento.
- Meses debajo, mono 11 px/700; el período en acento.
- El segmento destacado se marca con un corchete minimalista: línea de 1.5 px
  en `--accent` de JUN a SEP, ticks verticales de 6 px en los extremos y
  etiqueta mono 10/800 encima. Sin fondo ni caja.
- Leyenda de 3 columnas (barras kWh, línea RD$, verano/El Niño) y un
  `.statement` con la conclusión.
- No usar gradientes ni sombras; el color plano es el que marca el período.
- Animación: barras `.svg-bar` con `--d` .04→.44 s de izquierda a derecha; el
  pico de septiembre recibe `.anim-pop` y un `.pulse-ring` con `--delay` 2.2 s.
  La línea de RD$ no anima: el ojo debe seguir las barras, no dos trazos.

### 5.24 Constantes de apertura (láminas 01–07)
La apertura es **la misma en todos los decks**. Solo la portada cambia de tema
y período; 02–07 se copian verbatim:

1. **01 · Tema** — portada: `TEMA` + período. Única pieza variable.
2. **02 · Tesis** — `EL DATO VENCE AL RELATO.` Texto a la izquierda, logo a la
   derecha. Sin footline, sin remate, sin microcopy.
3. **03 · Método** — `Un relato se repite. Un dato se verifica. El dato vence
   al relato.` Tratamiento `.slide--stmt`. Sin footline.
4. **04 · ¿Qué es la verdad?** — `¿`: panel de acento a sangre (`.slide--truth`)
   con titular grande, explicación, `Ningún dato habla solo.` en acento y cita a
   Nietzsche al pie.
5. **05 · Toy' Jalto** — `¬`: “Yo toy' jalto.” + cuatro líneas + lockup.
6. **06 · Mentira colectiva** — `§`: tres pasos + pie Racionalítico × Toy'
   Jalto.
7. **07 · Posverdad** — `j`: titular en dos líneas + sesgo de confirmación +
   tres cifras + cierre.

La 02 no se rediseña: es el layout aprobado. La 03 usa el mismo tratamiento de
declaración, no una composición nueva, y su copy es **exacto**: primera línea
`tone: "dim"`, segunda en tinta, última en rojo (`clase .red`). Las láminas
02–07 no llevan rojo, micro-etiquetas ni footline, salvo el panel de acento de
la 04; 05–07 se invierten con el tema. **No reordenar, no sustituir y no añadir
texto pequeño decorativo.** `check-deck.mjs` verifica las teclas
`1 2 ~ ¿ ¬ § j`, exige la 04 y valida su copy canónico.

Toy' Jalto lleva exactamente cuatro líneas: “De la manipulación.”, “De los
datos sesgados.”, “De las mentiras viles.” y “De la ignorancia colectiva.” La
verdad cita a Nietzsche y no se reescribe. La posverdad no lleva footnote
visible; sus fuentes (MIT 2018, UNESCO 2023) se declaran en `sources` y se
citan dentro de la lámina.

**Tema por defecto:** todo deck abre en `data-theme="dark"`. `theme: "dark"` (o
sin `theme`) en `deck.json`; el light es variante alternable con `T`.

### 5.24b Constantes de cierre (últimas tres láminas)

El cierre también es idéntico en todos los decks:

1. **Prescripción** — `statement` con “Piensa. / Verifica. / Decide.”, última
   línea en rojo y pie: `Racionalítico · <shortTitle> <período>. Cada cifra de
   este deck se puede rastrear en FUENTES.md.`
2. **Logo** — `closing` con el wordmark `RACIONALÍTICO` y “Donde el dato vence
   al relato.”
3. **Fuentes** — `sources` “Fuentes oficiales”, siempre la última lámina.

No se inserta nada entre ellas ni después de las fuentes.


### 5.25 Ejemplo cotidiano kW vs kWh (lámina 09)
Tres columnas `.cols-3` sin tarjetas ni bordes; una idea por columna. Explica la
diferencia entre potencia y energía con electrodomésticos, antes de entrar en
siglas y datos.

- Etiqueta mono acento (`BOMBILLO LED`, `PLANCHA DE VAPOR`, `AIRE ACONDICIONADO`).
- Cifra `.big-num` (`10 W`, `1,500 W`, `750 W`), tiempo en 800 y resultado
  en acento: `= 1 kWh` en bombillo; `≈ 1 kWh` en plancha; `≈ 150 kWh/mes` en
  el aire (`750 W de referencia × 8 h/día × 30 días`, 12,000 BTU inverter,
  16 SEER, a 24 °C; 144–150 kWh/mes en condiciones favorables, hasta ~180 con
  mayor carga térmica).
- Título `Tres formas de gastar energía.`; subtítulo con la fórmula y la
  comparación (`1 kWh = 1,000 W × 1 h`; LED 100 h, plancha 40 min, aire 150
  kWh/mes).
- Remate en dos líneas: `El kWh es lo que pagas.` / `El kW solo dice a qué
  velocidad lo gastas.`
- Sin líneas decorativas; la jerarquía la da el tamaño y el acento.
- Ubicación fija: después de Unidades (06), antes de Siglas (08).

### 5.26 Vaso del abastecimiento (lámina 12)
Tres `.glass` dentro de `.cols-3`; cada una es una columna flex centrada con
etiqueta de época, SVG, cifra y demanda sin cubrir.

- SVG `viewBox="0 0 120 180"`; vaso de 80 unidades arriba y 64 abajo, fondo
  redondeado. Contenedor `max-width: 160px` (inline, para que el checker lo
  reconozca).
- Fondo del vaso: `--elevated`. Agua: `--accent` al 88 %, recortada con
  `clipPath` y una altura proporcional al abastecimiento.
- Niveles: 87.2 % → `y=33.71`, `height=134.29`; 96.5 % → `y=19.39`,
  `height=148.61`; 97.8 % → `y=17.39`, `height=150.61`.
- Línea de superficie: `--accent` al 55 %, 2.5 px, de pared a pared.
- Contorno: `--text-sec`, 2.5 px, `stroke-linejoin="round"`.
- Etiqueta: mono 0.72rem/800, `--muted`, uppercase.
- Cifra: `clamp(2.1rem, 3.4vw, 3rem)`, 900, tabular.
- Demanda sin cubrir: mono 0.78rem/700; la de 2019 en `--accent-text`; el resto
  en `--muted`.
- Animación: el agua y su línea van dentro de `<g class="glass-water" style="--d: …">`;
  el grupo sube 176 unidades en 1.25 s. La línea lleva `.glass-surface` y
  `--delay` para un vaivén de 4.8 s. Escalonar los tres vasos .15 / .35 / .55 s
  para leer 2019 → 2020 → 2026. Sin ejes, sin leyenda, sin cuarto vaso.

### 5.27 Segmento Toy' Jalto + posverdad (`.slide--noir`, láminas 05–07)
Tres láminas entre la verdad y Unidades. Lenguaje de manifiesto en blanco y
negro absoluto, **sin rojo**, que **se invierte con el tema**: en dark, negro
con tinta blanca; en light, blanco con tinta negra. No es un fondo negro fijo.

- **05 · Toy' Jalto (`¬`)** — `.noir-main noir-main--close` en dos columnas
  `max-content` centradas: a la izquierda el hero `Yo toy' / jalto.` y cuatro
  líneas (manipulación, datos sesgados, mentiras viles, ignorancia colectiva);
  a la derecha el lockup vertical (badge de puños cruzados + wordmark Toy'
  Jalto). El modificador acerca frases y logo al centro óptico; no volver al
  grid ancho 1.35fr/0.65fr. Sin micro-etiquetas, sin footline.
- **06 · La mentira colectiva (`§`)** — `.noir-main--stack`: titular, bajada,
  tres pasos sin numeritos y cierre. Pie con Racionalítico (isotipo + texto) ·
  X grande · Toy' Jalto (badge + wordmark).
- **07 · La posverdad no miente (`j`)** — `.noir-main--stack`: titular en dos
  líneas (`La posverdad no miente,` + remate `<em>` atenuado `te enseña lo que ya
  crees verdad.`), bajada que nombra el sesgo de confirmación, tres cifras
  grandes en columna con su explicación y cierre `Una mentira se desmiente con
  un dato. Tu sesgo de confirmación la hace verdad.` Mismo pie que 06.
- **Variables locales** en `.slide--noir`: `--noir-bg`, `--noir-ink`,
  `--noir-hero-dim`, `--noir-body`, `--noir-title-dim`, `--noir-sub`,
  `--noir-step`, `--noir-rule`. En `html[data-theme="light"]` se redefinen a la
  inversa (fondo blanco, tinta negra y grises oscuros).
- **SVG:** el badge y el lockup usan `currentColor` para la tinta y
  `var(--noir-bg)` para los huecos; nunca `#FFFFFF` / `#0A0A0A` literales
  dentro de la lámina.
- **Chrome:** `body.on-noir` define `--chrome-ink`, `--chrome-btn-*`,
  `--chrome-dot`, `--chrome-hint` y `--chrome-kbd-*`; `html[data-theme="light"]
  body.on-noir` los invierte. El isotipo del topbar alterna
  `.brand-mark--dark` / `.brand-mark--light`.
- **Pie:** el bloque Racionalítico es isotipo + `<span>RACIONALÍTICO</span>`;
  no uses un PNG de wordmark en el pie. El lockup Toy' Jalto va como SVG inline
  horizontal (`viewBox 0 0 740 240`).
- **Reglas:** sin rojo, sin líneas decorativas, sin letras mono pequeñas de
  relleno. Una idea por lámina; el contraste lo da la inversión, no un acento.

```html
<section class="slide slide--noir" data-key="¬" data-title="Toy' Jalto">
  <div class="noir-shell">
    <div class="noir-main">
      <div>
        <div class="noir-hero anim">Yo toy'<br /><span class="noir-hero__dim">jalto.</span></div>
        <div class="noir-lines anim d2">
          <span>De la manipulación.</span>
          <span>De los datos sesgados.</span>
          <span>De las mentiras viles.</span>
          <span>De la ignorancia colectiva.</span>
        </div>
      </div>
      <div class="noir-mark anim d1"><!-- lockup vertical Toy' Jalto --></div>
    </div>
  </div>
</section>
```

### 5.28 Unidades con grifo y balde (08)
Dos `.unit-panel` dentro de `.unit-split`: **POTENCIA · kW** (grifo/caudal) y
**ENERGÍA · kWh** (balde). El contraste es velocidad vs cantidad.

- `.unit-label`: mono .86rem/800, `--accent-text`, uppercase.
- `.unit-svg`: alto `clamp(175px, 25vh, 268px)`; el SVG ocupa 100 %. El bloque
  `.unit-split` se limita a `940px` y cada `.unit-panel` a `390px` para que los
  paneles no se separen ni pierdan el aire central.
- `.unit-big`: `clamp(1.65rem, 2.6vw, 2.2rem)`, 900; `.unit-eq` mono .86rem
  `--muted`.
- Grifo: tubería horizontal, chorro discontinuo en `--accent`, gotas; el texto
  `por segundo` ancla la idea de caudal.
- Balde: recipiente con agua en `--accent` y etiqueta `kWh`; el volumen
  acumulado es la energía total.
- Remate: `Tu factura cobra kWh, no kW.` Sin tarjetas ni ejes.
- Animación: los paneles entran escalonados (`d1`/`d2`), el chorro usa
  `.loop-dash` (flujo continuo) y el agua del balde `.unit-water` (sube 1 s);
  las gotas usan `.unit-drop`. El remate entra en `d3`.

### 5.29 Mini barras de progreso (10)
Cada sigla del grid 2×2 lleva una barra fina que compara 2019 con 2026 sin
ocupar una lámina extra.

```html
<div style="position: relative; flex: 1; height: 6px; background: var(--surface); border-radius: 3px;">
  <div style="width: 97.8%; height: 100%; background: var(--accent); border-radius: 3px;"></div>
  <div style="position: absolute; left: 87.2%; top: -3px; width: 2px; height: 12px; background: var(--text);"></div>
</div>
```

- Relleno = valor 2026; marca vertical = valor 2019.
- Etiqueta mono a la derecha con el valor final (`97.8%`).
- Escala 0–100 %; no recortar el eje. La marca de 2019 es el dato de contraste.
- Sin animación propia: entra con el `.anim` del grid.

### 5.30 Barras verticales agrupadas (23)
Cinco fuentes × dos años. `viewBox="0 0 800 205"`, baseline `y=168`, barras de
30 px, dos por fuente.

- 2019: `--muted` al 55 %; 2026: `--text`; renovable no hidro 2026 en
  `--accent`.
- Etiqueta de valor encima de cada barra; nombre de la fuente debajo.
- Leyenda de 3 claves (2019, 2026, renovable no hidro).
- Escala única para las cinco fuentes; la comparación es de participaciones,
  no de GWh absolutos.
- Animación: `.svg-bar` con `--d` .05 s (2019) y .2 s (2026); sin bucle.

### 5.31 Franja de fórmula (29)
Puente mono entre los cuatro pasos del precio:

```html
<div class="anim d2" style="display:flex; justify-content:center; gap:9px; flex-wrap:wrap;
     font-family:'JetBrains Mono',ui-monospace,monospace; font-size:clamp(.76rem,1vw,.9rem);
     color:var(--text-sec);">
  <span>15.82¢</span><span class="muted">÷ (1 − 39.2%)</span><span>=</span>
  <span class="accent" style="font-weight:900;">26.0¢</span><span class="muted">−</span>
  <span>17.7¢</span><span>=</span><span class="accent" style="font-weight:900;">8.3¢ que paga el Estado</span>
</div>
```

- Sin caja ni borde: la fórmula es el puente, no un componente.
- Resultados en `--accent` 900; operadores en `--muted`.
- Debe caber en una línea a 1366×768; si no, permitir `flex-wrap`.

### 5.32 Donut dentro de la factura (retirada)
La lámina 26 usaba un donut de 76×76 para codificar el 47.1 %. En la revisión de
diciembre se sustituyó por una **barra 52.9 / 47.1** con los dos montos debajo,
porque el total rojo ya es el protagonista y el donut competía con él.

- Se conserva la receta para otros decks: `viewBox 0 0 100 100`, r=40, C=251.3,
  arco `stroke-dasharray="118.4 251.3"`, `stroke-linecap: round`,
  `transform="rotate(-90 50 50)"`.
- No reintroducir el donut en 26 sin quitar la barra.

### 5.33 Línea indexada 2019 = 100 (31)
Dos series en la misma escala sin ejes duales: dólar (117) y kWh comprado (123).

- `viewBox="0 0 800 250"`; eje 80–140 con cuatro guías punteadas.
- Serie dólar `--muted` 3 px; serie kWh `--accent` 3.5 px; puntos de 3.6–4 px.
- Etiquetas finales `Dólar 117` y `kWh 123`; leyenda de 2 claves debajo.
- El índice permite comparar magnitudes distintas; el footnote explica la
  conversión y el periodo.
- Animación: `.svg-line` 1.1 s (kWh con `--d: .2s`); anillo en el punto 2026.

### 5.34 Rejilla de 90 días (receta retirada)
La lámina de crisis de combustibles (antigua 32) se retiró porque sus cifras no
tenían fuente verificada. Se conserva la receta para otros decks: un punto por
día de congelamiento, en HTML/CSS (no SVG):

```html
<div style="display:grid; grid-template-columns:repeat(30, 8px); gap:3px;">
  <span style="width:8px;height:8px;border-radius:2px;background:var(--accent);"></span>
  …
</div>
```

- 30 columnas × 3 filas = 90 puntos de 8 px, radio 2 px, gap 3 px.
- Todos en `--accent`; el tiempo se lee como bloque, no como número abstracto.
- Etiqueta mono encima: `90 DÍAS DE CONGELAMIENTO · AJUSTE PARCIAL EN
  SEPTIEMBRE`.
- Sin bucle; la entrada puede escalonar por filas.

### 5.35 Barra de 1.9 % del PIB (43)
Barra fina al pie del ledger, con escala fija al PIB nominal.

- Track `--surface`; relleno `--accent` al ancho del porcentaje (1.9 %).
- Etiqueta a la izquierda `1.9% del PIB`; nota al lado con el monto
  (~RD$165B).
- No dibujar 100 % del PIB: la barra solo muestra la porción; el footnote
  explica la base (RD$8,723,358.7M).
- Sin animación de bucle; `.anim` estándar.

### 5.36 Equivalencia en obras (46)
Tres barras horizontales proporcionales a **cuántas veces cabe un año de
subsidio** en cada obra, no al costo de la obra.

- `viewBox="0 0 800 220"`; tres filas de 26 px con `rx=4`.
- Túnel Plaza Banderas RD$3.3B → 400 px (51×); Av. República Colombia RD$10B →
  231.6 px (17×); Metro L2C RD$32.3B → 126.3 px (5×).
- Colores: `--accent`, `--text`, `--muted` para distinguir escalas.
- Título y footnote dicen explícitamente que la longitud es “veces que cabe”.
- Animación: `.svg-hbar` con `--d` .05/.2/.35 s.

### 5.37 Rejilla de 100 iconos (48)
Un icono de persona por cliente, 10×10, en SVG (`viewBox 0 0 340 340`).

- 97 en `--muted` al 40 %; 3 en `--accent` (contorno o relleno); 1 de los 3
  sólido para “tiene razón”.
- Leyenda de 3 claves con el mismo símbolo.
- Lectura a la derecha en tres filas `100 / 3 / 1` con su explicación.
- Sin bucle; si se anima, escalonar por filas y terminar en <1 s.

### 5.38 Rejilla de 100 puntos (51)
10×10 puntos de 9 px (radio 50 %), gap 4 px.

- 20 en `--accent`; 80 en `--border`.
- Etiqueta `<20%` grande y nota `100% DEL GASTO · 20 PESOS DE CADA 100`.
- La rejilla sustituye a las barras: hace visible la proporción sin ejes.
- Sin bucle; el énfasis va en el bloque de 20, no en un punto que late.

### 5.39 Barras 3.24 % vs 4.20 % (receta retirada)
Dos `.hbar` con la misma escala: meta original 77.1 % del ancho (3.24/4.20) y
nueva meta 100 %.

- `hbar-fill--muted` para la meta original; `hbar-fill--accent` para la nueva.
- Valores a la derecha (`3.24%`, `4.20%`); lectura debajo: el subsidio
  energético (~RD$165B = 1.9 % del PIB) ya no cabe en el espacio que la regla
  intentaba proteger.
- La barra larga es la nueva meta: el desplazamiento es el dato.
- Animación: `.hbar-fill` con `--d` .1/.25 s.

### 5.40 Barras proporcionales Metro vs subsidio (receta retirada)
**Ya no se usa en 41:** esa lámina pasó a dos círculos a escala (§5.41). Se
conserva para otros decks que prefieran barras. Dos `.hbar` en la misma escala:
Metro ajustado ~RD$126B (74.1 %) y subsidios ~RD$170B (100 %).

- Metro en `--muted`; subsidios en `--accent`.
- Etiquetas con el monto y una nota (`ajustado a pesos de hoy`).
- No mezclar con la lámina 32: aquí la longitud codifica **costo**, no “veces
  que cabe”.
- Remate: `Un año de subsidios cuesta más que 8 años de Metro.`

### 5.41 Dos círculos a escala (41)
Comparación de área: el diámetro crece con la raíz del dato, no con el dato.
Sirve para “¿cuánto es esto al lado de aquello?” con una frase, sin ejes.

```html
<div class="circle-compare anim d2">
  <div class="circle-item">
    <div class="circle anim-pop" style="--size: clamp(160px, 14.6vw, 200px);">~RD$126B</div>
    <div class="circle-label">Metro L1 + L2A<small>8 años</small></div>
  </div>
  <div class="circle-item">
    <div class="circle anim-pop circle--accent"
         style="--size: clamp(182px, 16.6vw, 228px); --d: .12s;">~RD$165B</div>
    <div class="circle-label">Subsidios 2026<small>1 año</small></div>
  </div>
</div>
```

- Diámetro: `d = D × sqrt(valor / valor_máximo)`. Con el mayor en 228:
  `228 × sqrt(126/165) ≈ 199.3`; el deck usa 228 y 200 (ratio 0.877).
- `--size` es el diámetro; no reutilizar `--d`, que es el retardo de `.anim-pop`.
- Círculo base `--elevated` + borde `--border`; el mayor o el foco en
  `.circle--accent`. Texto interior en 900 y unidad visible.
- `.circle-label` en 800 con `small` en `--muted`; una línea de contexto basta.
- Si el área codifica el dato, decirlo una vez: “Área proporcional al costo”.
- Sin bucle; los dos círculos entran con `.anim-pop` y `--d` 0/.12 s.

### 5.42 Obras: referencia + lista aireada (`layout: "works"`)
Para traducir un monto grande a obras concretas sin una tira de círculos
diminutos ni etiquetas pegadas.

```html
<div class="works-layout">
  <div class="works-hero">
    <div class="works-hero__stage" style="--size: 250px;">
      <div class="works-hero__ref"></div>
      <div class="works-hero__fill">1×</div>
    </div>
    <div class="works-hero__caption">
      <span>SUBSIDIO 2026</span>
      <b>RD$46,145M = 1 Metro L1</b>
      <small>El Metro costó RD$45,158M; sobran RD$987M.</small>
    </div>
  </div>
  <div class="works-list">
    <div class="works-item">
      <div class="works-item__circle" style="--size: 73px; --d: .12s;"></div>
      <div class="works-item__label">
        <b>Teleférico L1</b><small>RD$3,655M · 2018</small>
        <span class="works-item__times">cabe 12.6×</span>
      </div>
    </div>
  </div>
</div>
<p class="works-scale">Área ∝ costo · la cifra indica cuántas veces cabe el subsidio.</p>
```

- Izquierda: anillo punteado = referencia; relleno rojo = ancla (casi igual).
- Derecha: dos columnas con `gap` generoso; el círculo usa la **misma** escala
  que la referencia, con piso de 20 px para que no desaparezca.
- No repetir la cifra dentro del círculo pequeño: va en `.works-item__times`.
- El hero no lleva cifra de costo; la cifra grande es “veces que cabe”.

### 5.43 Mapa de cuellos de botella (`map`)
Mapa mundi equirectangular (Natural Earth 110m, dominio público) con puntos
numerados y leyenda lateral.

```html
<div class="map-layout">
  <div class="choke-map">
    <svg viewBox="0 0 1000 420" preserveAspectRatio="xMidYMid meet">
      <g class="choke-map__land"><path d="…" /></g>
      <g class="choke-points">
        <g class="choke-point choke-point--accent" transform="translate(657 170)" style="--d: .23s;">
          <circle class="choke-point__ping" r="13" />
          <circle class="choke-point__dot" r="13" />
          <text class="choke-point__num" y="0.5">2</text>
        </g>
      </g>
    </svg>
  </div>
  <div class="choke-legend">…</div>
</div>
```

- Proyección: `x = (lon + 180)/360 × 1000`, `y = (84 − lat)/142 × 420`.
- La Antártida se excluye del dataset; el `viewBox` recorta el resto.
- Puntos neutros en `--text`; el acento en `--accent` y con *ping*.
- La leyenda repite el número, el nombre y la participación; los países se
  rotulan aparte, en gris y con halo, para no amontonar el cluster.
- No usar líneas de flujo animadas: el movimiento es un pulso, no una corriente.

**Países del conflicto y punto propio.** Los países van en una capa aparte,
antes de los cuellos, para que los números queden encima:

```html
<g class="choke-countries">
  <g class="choke-country">
    <line class="choke-country__leader" x1="625" y1="177" x2="617" y2="185" />
    <circle class="choke-country__dot" cx="625" cy="177" r="2.2" />
    <text class="choke-country__label" x="617" y="185" text-anchor="end">Arabia Saudita</text>
  </g>
</g>
<g class="choke-home" transform="translate(306 194)">
  <circle class="choke-home__ring" r="4.6" />
  <circle class="choke-home__dot" r="3.1" />
  <text class="choke-home__label" x="9" y="3">RD</text>
</g>
```

- `leader` solo cuando la etiqueta se separa del punto; el conector es de 1 px
  y 35% de opacidad.
- `home` usa el acento y su anillo es el **único bucle** de la lámina. El ping
  del cuello acento se limita a una pasada.
- La etiqueta lleva `paint-order: stroke` con `stroke: var(--bg)` para leerse
  sobre tierra y agua en ambos temas.
- Si el país es demasiado pequeño, rotula en el mar adyacente y usa `leader`.

### 5.44 Composición selectiva y patrones de la revisión 2026-12

Estas piezas nacieron al pulir el deck 001. No son decoración: resuelven
problemas concretos de eje, aire y secuencia.

**Centrado selectivo.** `.stage--center` centra título, bajada, gráfico y
leyenda cuando el gráfico es la idea (dona, barra única, equivalencia). Para
tablas, muchas series o columnas de datos se mantiene `.stage--data` /
`.stage--ed`. No mezclar un titular centrado con una tabla alineada a la
izquierda. `.title--wide` elimina el ancho máximo del titular; `.statement--one-line`
mantiene el remate en una línea y se libera en móvil. El renderer `waterfall`
acepta `copy.center: true` para aplicar `.stage--center` y liberar el titular.

**Dos escenarios con vasos (`.scenario-grid` / `.scenario-panel`).** Dos
paneles separados en `.surface` con título grande (`.scenario-title`, variante
`--up` en acento) y un SVG de tres vasos con etiquetas de ≥15 unidades en un
`viewBox` de ~480 px. Cada vaso usa `.glass-water` (llenado al activar) y
`.glass-surface`; el nivel de precio queda congelado en ambos escenarios y el
subsidio sube o baja según el costo. La frase de cierre va en
`.scenario-caption`, nunca como rótulo diminuto. Debajo, `.stat-row` centra
tres cifras esenciales sin reglas ni tarjetas.

**Tira de cifras centrada (`.stat-row`).** Tres columnas centradas con
`.stat-row__item`, valor grande `.stat-row__value` (variante `.is-accent`) y
`.stat-row__label`; sin bordes ni líneas divisorias. Se usa debajo de una dona
o un gráfico protagonista para retirar datos laterales que competían con la
figura. En pantallas estrechas pasa a una columna.

**Ecuación de factores (`.fx-equation` / `.fx-factor` / `.fx-op`).** Tres
tarjetas centradas unidas por operadores `×` e `=` para explicar un efecto
compuesto (por ejemplo, crudo en dólares × tipo de cambio = crudo en pesos).
Cada tarjeta lleva `.fx-factor__label`, una serie de dos filas
`.fx-factor__series` / `.fx-factor__year` (año mono a la izquierda, valor
grande a la derecha) y `.fx-factor__pct` en acento para la variación. La
tarjeta resultado usa `.fx-factor--result` con fondo elevado. Sustituye a
barras pequeñas cuando la idea es la multiplicación de dos alzas.

**Dona protagonista (`.import-donut--hero`).** Variante centrada y grande de
`.import-donut` (hasta ~360 px, número central hasta 5rem) cuando la proporción
es la única idea de la lámina. Se acompaña de `.stat-row` y un footnote
centrado; no se añaden leyendas laterales ni líneas conectoras.

**Cadena a ancho completo (`.chain-row` / `.chain-badge` / `.chain-num` /
`.chain-progress`).** Cadena vertical de pasos con un eje de 3 px, badge
circular numerado, título y explicación a la izquierda, y cifra/unidad a la
derecha. Sin paneles laterales ni micro-etiquetas decorativas: ocupa el ancho
útil con tipografía grande y se centra con `.stage--center`. Conserva la
animación secuencial (`--i` 0–3) y el relleno del eje con `.chain-progress`;
`A` pausa y `prefers-reduced-motion` deja el estado final.

**Comparación de pérdida y choques (`.blame-grid`).** Dos columnas: a la
izquierda, filas `.loss-row` con año, gobierno, barra `.loss-track > i` y cifra;
a la derecha, `.supply-flow` (cifras separadas por flechas) y `.shock-list`
(año mono en acento + hecho). Se usa cuando la lámina reparte una
responsabilidad entre gobiernos y factores externos. La barra declara su escala
en `.blame-label` (`escala 0–50%`) y anima con `transform: scaleX(0→1)`; no se
mezclan unidades en la misma barra. No usar tarjetas de hipótesis para datos
observados: si el dato existe, se compara; si es un contrafactual, se dice.

**Dona de importación (`.import-donut` / `.import-legend`).** Dos arcos con
`stroke-dasharray` calculado sobre `2πr` (r=60 → 377). El acento representa la
importación; el texto, el aporte local. El número central va en 30 px y la
leyenda repite solo las dos categorías. Evita una barra de 79/21 cuando la
proporción es el mensaje.

**Rejilla FMI (`.fmi-grid` / `.fmi-dots` / `.fmi-highlight`).** Dos columnas de
igual ancho, centradas en vertical. Izquierda: propuestas en tarjetas con número
mono. Derecha: 100 puntos (10×10), 20 en acento, y la cifra `20%` debajo. Sin
rótulos de columna ni caption: el titular, la bajada y el footnote ya explican
qué mide el porcentaje. El remate «8 de cada 10» va debajo, en `.fmi-highlight`
centrado y con ancho máximo, no dentro de una columna. Los puntos en acento
entran con `fmiDot` y `--i`; el resto queda fijo.

**Tarjetas de Punta Catalina (`.pc-cards` / `.pc-card`).** Tres tarjetas
centradas para capacidad, contrato y desembolso. Reemplazan párrafos con `<br>`
y alinean las tres cifras al mismo eje. La 23 las usa con el remate del
sobrecosto (US$1,331M, +68.4%) y la 18 conserva la timeline y el costo de
oportunidad.

**Balance de dos direcciones (`.balance-grid`).** Dos columnas sin tarjetas,
con rótulo mono `MEJORÓ` / `NO MEJORÓ`, cifra grande y detalle de una línea por
bloque. Se usa cuando el argumento es que hubo avance y retroceso al mismo
tiempo; no convertir las dos columnas en cuatro tarjetas. La 25 lo aplica a
capacidad, renovables, pérdida total y aportes a las EDE.

**Franja de herencia (`.kpi-strip--plain`).** Tres KPI sin bordes ni fondo,
con una cifra en acento. Sirve para fijar un punto de partida (agosto 2020) sin
convertirlo en una tabla. La 24 la usa con pérdidas MEM, pérdida total y
aportes a las EDE.

**Secuencia del restaurante (`.diner`).** Las 100 cabecitas entran en cascada
(`--din`), luego las 3 que reclaman y al final la que tiene razón. Es una
secuencia de una sola pasada (`both`), no un bucle infinito; `A` pausa y
`prefers-reduced-motion` deja el estado final.

**Barra HTML animada (`.anim-bar`).** Para anchos que no justifican un SVG:
`transform-origin: left`, `scaleX(0→1)` y `--d` para escalonar. Se usa en la
composición del subsidio, el 1.9% del PIB y la barra de costo real.

**Columna destacada (`.col-hi`).** En una tabla de años, resalta la columna del
corte actual con `--accent-text` y fondo tenue. Una sola columna por tabla.

**Bombillo y batería (`.bulb-ray`, `.battery-bolt`, `.battery-shell`).** Los
rayos laten en cascada (`--r`), el rayo de la batería pulsa y la carcasa respira.
La batería se llena con `.battery-fill`; el bombillo no gira ni cambia de color.

### 5.45 Factura privada y tres razones (`.pcy-grid`, lámina 27)

Dos columnas: a la izquierda, la factura privada; a la derecha, tres tarjetas
operativas. La factura usa `.pcy-label`, `.pcy-row`, `.pcy-total` y
`.pcy-delta`: la primera fila repite la factura real de la lámina anterior
(`Hoy, con la EDE`), la segunda declara la tarifa privada y el total va en
acento. Cada diferencia se parte en dos líneas (cifra y qué significa). Las
tarjetas `.pcy-why` llevan métrica grande (`3.23%`, `6 h`, `RD$0`), título y
una explicación de dos o tres líneas; si la cifra necesita una causa, la causa
va en esa misma tarjeta. El remate `.pcy-conclusion` cierra con el intercambio:
pagas más, pero compras calidad. No añadir una cuarta tarjeta ni un bucle: la
comparación es estática.

Cuando la tabla regional suma una fila (16 países), en pantallas de hasta
920 px de alto se compacta con `.slide--region`: padding de 3 px, fuente de
0.8rem y la nota `row-note` en línea. No bajar de 12 px; si no cabe, se acorta
el footnote y la metodología se remite a `FUENTES.md`. A 1920×1080 la tabla
conserva 0.9rem y padding de 6 px, suficiente para que el titular no invada el
topbar.

### 5.46 Gráfico indexado de cuatro series y cursor mensual (deck 002, lámina 08)

La apertura de «El precio» compara cuatro series con unidades distintas —WTI
(US$/barril), gasolina regular de EE.UU. (US$/galón), regular RD y Premium RD
(RD$/galón)— sin ejes duales.

- **Una sola escala:** índice enero 2026 = 100; eje y 90–180 con guías
  punteadas y etiquetas mono de 13 unidades en un `viewBox` de 1120 px (≥12 px
  efectivos a 1366).
- **Cuatro series, tres tonos:** WTI en `--accent` sólido; gasolina EE.UU. en
  `--muted` sólido; regular RD en `--text` sólido; Premium RD en `--text` con
  `stroke-dasharray="2 5"`. La leyenda va dentro del SVG y cada serie termina
  en un marcador hueco.
- **Diciembre parcial:** los valores de diciembre se marcan con círculo hueco,
  la etiqueta `DIC*` en negrita y un asterisco en el título/pie que declara el
  corte (WTI al 22 dic; gasolina EE.UU. al 21 dic). No se dibuja el mes parcial
  como si fuera observación completa.
- **Tarjetas de nivel, mes a mes:** arriba, `.kpi-strip--plain` con cuatro
  tarjetas; cada una muestra el nivel del mes activo, la variación del mes
  (`mes` vs mes anterior) y la acumulada (`año` vs enero). La tarjeta de WTI
  lleva `kpi--accent`; las demás no compiten con el acento. El HTML por defecto
  queda en diciembre para QA, impresión y movimiento reducido.
- **Un solo bucle que informa:** `[data-month-tour]` con
  `data-step-ms="3500"` y `data-hold-ms="4000"`; un JSON embebido
  (`.month-tour-data`) guarda meses, coordenadas `x`, `ys` y valores. El JS
  `startMonthTour()` mueve el cursor `.idx-cursor` y los cuatro puntos
  `.idx-tour-dot`, actualiza las cuatro tarjetas (`[data-tour-value]`,
  `[data-tour-sub]`) y marca la etiqueta `.idx-month.is-current`. Cada mes
  permanece 3.5 s (42.5 s por ciclo). Al cambiar de mes, cada tarjeta recibe
  `is-up`, `is-down`, `is-flat` o `is-base` y `is-tick`: la cifra se pinta con
  `--tour-up` (rojo), `--tour-down` (verde), `--tour-flat` (ámbar) o el tono
  base, y hace un pulso breve (`monthTick` / `monthSubTick`, 1.15 s) para
  señalar el cambio mientras el presentador habla. `A` pausa y reanuda
  conservando el mes; `prefers-reduced-motion` deja diciembre sin mover el
  cursor y sin animación.
- **Pie de una línea:** declara diciembre parcial, fuentes, base enero = 100 y
  que los precios RD son el precio oficial de cierre de mes, no promedios.

### 5.46b Precios mensuales y variación acumulada (deck 002, lámina 09)

Después del gráfico indexado, una sola tabla resuelve el detalle exacto sin
competir con la animación; la antigua tabla resumen de cuatro filas se eliminó
al simplificar el ritmo:

- **Tabla mensual (09):** `monthly` de 12 filas con dos grupos: precios y
  variación frente a enero. Cada grupo conserva el orden de la lámina 08:
  Crudo WTI, Gasolina EE.UU., RD regular y RD Premium.
  Usa `copy.roomy: true` (`.fuel-table--roomy`) para ganar aire en una tabla de
  cuatro columnas. La columna de crudo lleva `hi: true`, que el renderer
  traduce a `.col-hi` en `th` y `td`; el CSS del shell la pinta en
  `--accent-text`, peso 900 y fondo acento al 10%. Una sola columna destacada
  por tabla; el resto de las cifras queda en tinta neutra.
- **Regla de lectura:** las unidades de precio van en los encabezados. Cada
  fila muestra sus porcentajes con enero como base. `Dic*` remite al pie
  con los cortes por serie. RD muestra el precio oficial vigente al cierre
  de cada mes. `copy.center: true` centra el bloque completo.
- **Bajada y fuente:** `.sub--wide` permite usar el ancho disponible sin
  forzar una sola línea en pantallas estrechas. `.footnote--airy` y
  `.ed-foot--airy` separan la cita breve de los datos.

### 5.47 Flujo anual frente a costo acumulado: Metro (deck 002, lámina 26)

La comparación «un año de subsidio ≈ 85–92% del Metro» es una lámina `raw`
con dos barras HTML y una tabla `.ed-table`.

- **Barras de pista:** la pista gris es el costo estimado del Metro
  (RD$200,061M total; RD$185,217M sin la ampliación de L1) y el relleno rojo es
  el subsidio combinado observado+anunciado (RD$169,824.5M): 84.9% y 91.7%.
  Los porcentajes van al extremo derecho, no dentro del relleno.
- **Tabla al lado:** Tramo / Nominal (RD$M) / Pesos 2026 (RD$M), con subtotal
  de cuatro líneas, ampliación L1 y total (`row-hi`). El pie de tabla recuerda
  que es una estimación provisional, no una liquidación auditada.
- **Caveats obligatorios en la lámina:** el subsidio es de un solo año; el
  costo del Metro se acumuló durante varios años; la estimación en pesos de
  2026 usa factores IPC aproximados (BCRD, nov 2026); excluye teleféricos y
  otras extensiones en construcción; los nominales por línea provienen de
  fuentes que no concilian entre sí (Hacienda, OPRET, prensa).
- No se presenta como causalidad ni como «lo que se pudo construir con el
  subsidio»: es una comparación de orden de magnitud con horizontes distintos.

### 5.48 Fuentes densas: `compact` + `tight` (≥40 fuentes)

Cuando la lista de fuentes supera ~40 entradas, la lámina `sources` usa
`copy.compact: true`, `copy.tight: true` y `copy.cols: 6`.

- `compact` mantiene la letra en **12 px** y reduce separación; `tight` baja el
  interlineado a 1.1, el gap vertical a 2 px, el gap horizontal a 10 px y el
  margen superior a 2 px. Nunca reduce la fuente por debajo de 12 px.
- `tight` reparte las fuentes en **columnas CSS balanceadas por altura**
  (`column-count`, `break-inside: avoid`) en vez de columnas secuenciales; así
  una columna con títulos largos (DIPRES, BCN) no estira toda la lámina.
- QA obligatorio a 1366×768: la lista debe quedar dentro del margen seguro
  entre topbar y dots; si no cabe, se acorta el título de la fuente o se
  reduce el número de fuentes redundantes, no la letra.


### 5.49 Ranking compacto con referencia mundial (deck 002, lámina 20)

Doce países en `hbars` con `compact: true`, `header: true` y una línea vertical
de referencia (no es decoración: marca el promedio mundial de US$1.29/L).

- `compact` reduce alto y separación pero mantiene etiquetas y valores en
  12–13 px; el ancho de la etiqueta admite «República Dominicana» sin partir ni
  recortar. Si un país no cabe, se acorta el nombre, no la letra.
- `benchmark` global + `benchmarkLabel` debajo de las barras; `benchmarkPosition`
  por defecto. La barra de RD va en acento y con `loop`; el resto en `--text`.
- Orden descendente; el titular solo puede afirmar lo que el orden demuestra
  (aquí: RD supera el promedio mundial y a EE.UU., España y Chile). El footnote
  declara octanaje, corte y países omitidos del gráfico.
- Con 12 filas, los valores van alineados a la derecha (`US$1.57`) y el
  encabezado de unidad reemplaza cualquier caption. No se añade una nota al
  gráfico: la lectura ya está en bajada, titular y pie.

### 5.50 Dólares reales, % del PIB y crecimiento con signo (deck 002, 18, 22, 25, 29)

Cuatro variantes del mismo lenguaje de barras, sin ejes duales ni líneas
decorativas:

- **Serie real por mandato (`hbars`, lámina 18):** seis filas cronológicas con
  `sub` para el período y `display` en dólares de 2026; el último tramo parcial
  lleva `*`, `sub` «parcial» y `loop`. El footnote explica la deflactación
  (IPC nov 2026 ÷ IPC promedio del mandato) y que el promedio no es un año
  calendario.
- **Serie anual de subsidio (`hbars`, lámina 22):** siete años en RD$ millones;
  2026 en acento con `sub` «cierre estimado». La nota de método va solo en el
  footnote, no como caption bajo las barras.
- **Parte del déficit (`hbars`, lámina 25):** solo dos filas (subsidio y
  déficit) con `max` común de 5 puntos porcentuales; el remate cuantifica la
  proporción (46.4%) sobre una base declarada. No se dibuja una tercera barra
  para el cociente: se dice en texto.
- **Crecimiento con signo (`bars`, lámina 29):** cuatro columnas con `min: -8`,
  `max: 8`, `unit: "%"`; la línea cero es del renderer y las barras negativas
  bajan. El titular dice el signo y la bajada desagrega la causa (minería
  −7.5%, no minería +0.5%) sin atribuir causalidad al instrumento de precios.

## 6. Recetas de gráficos

### 6.1 Regla de oro de escala
El texto dentro de un SVG escala con el `viewBox`. Si un SVG de 700 unidades se
renderiza a 1120 px, su texto de 12 px se ve a 19 px; si se renderiza a 720 px,
se ve a 12 px. **Fijar un solo ancho de `viewBox` (recomendado: 800) y un
`max-width` de contenedor consistente (recomendado: 1000 px)** para que todas
las láminas tengan etiquetas del mismo tamaño.

### 6.2 Barras porcentuales
```
plotW = 380; x0 = 170; max = 100
width = value/100 * plotW
```
Si se comparan grupos, usar la misma escala en todos los grupos.

### 6.3 Barras relativas
```
max = max(values); plotW = 380
width = value/max * plotW
```
Etiquetar la unidad y, si la barra no codifica el valor nominal, explicarlo.

### 6.4 Línea temporal
```
x = pad + i * (plotW/(n-1))
y = base - ((v-min)/(max-min)) * plotH
```
Dominio fijo por lámina; no mezclar escalas entre láminas comparables.

### 6.5 Cascada de pérdidas (33)
Cuatro barras verticales que descomponen un total: inicio (2020), delta de
volumen, delta de precio y total (2026). Las barras de delta flotan entre el
nivel anterior y el nuevo; las líneas punteadas conectan el cierre de una con
el inicio de la siguiente. La barra de precio va en `--accent`; el resto en
`--muted`, `--text-sec` y `--text`. Ecuación visible en el footnote
(`5,188 GWh × 10.94¢ × 56.47 = RD$32.1B`; `5,590 GWh × 15.82¢ × 60.15 =
RD$53.2B`). `viewBox 860×330`, `.svg-bar` con `--d` .05/.18/.31/.44 s. No usar
dos escalas ni un eje dual. La serie de pérdidas es año móvil a agosto: 2026
39.2% de energía y 42.0% de caja.

### 6.6 Equivalencia
Si la barra codifica "cuántas veces cabe", el título debe decirlo. Si codifica
costo, la barra más larga debe ser la obra más cara. No mezclar ambas.

### 6.7 Biblioteca de gráficos generados (`.rc-*`)

Los renderers nuevos usan un bloque CSS propio, `/* RC CHART LIBRARY */`, al
final de `racionalitico-sector-electrico.html`. Todos consumen tokens de tema
(`--text`, `--muted`, `--accent`, `--surface`, `--border`, `--bg`) y ninguno fija
color de marca. Clases principales:

| Componente | Clases | Notas |
|---|---|---|
| Barra 100 % | `.rc-sharebar`, `.rc-sharebar-seg--{tone}` | Segmentos con `scaleX` al activar. `copy.connectors: true` añade `.rc-sharebar-labels--aligned`: columnas del ancho de cada tramo y línea guía vertical hasta la cifra. |
| Columnas apiladas | `.rc-columns`, `.rc-column-seg--{tone}` | Totales arriba; segmentos con `scaleY`. |
| Puntos / waffle | `.rc-dots`, `.rc-dot--{tone}` | Un punto = una unidad; waffle = 100 celdas. |
| Rangos / lollipop | `.rc-ranges`, `.rc-range-bar--line` | Marcadores absolutos dentro del riel. |
| Mapa de calor | `.rc-heatmap`, `.rc-heat--hi`, `.rc-heat--est` | Intensidad con `color-mix()`. |
| Pila de capas | `.rc-stacklayers`, `.rc-layer--base` | Sin bordes; la base va en acento. |
| Leyenda | `.rc-legend`, `.rc-legend-swatch` | Automática en `stackbar` y waffle; multi-serie en el resto. |
| Recorrido de línea | `.line-trace-layer`, `.line-trace-dot`, `.line-trace-card` | `copy.trace: true`. Un punto recorre la serie y una tarjeta muestra año, muertes y acumulado. Lo controla JS, no CSS. |
| Recorrido de círculos | `.circle-tour-dot` | `copy.tour: true`. Un punto salta de círculo en círculo y dispara el contador de cada cifra. Lo controla JS. |
| Paneles sincronizados | `.sync-band`, `.sync-focus-dot`, `.sync-readout-year`, `.sync-readout-value` | Tipo `sync`. Banda y puntos recorren el mismo año en dos paneles; escalas propias, un eje de años. Lo controla JS, no CSS. |

La decisión de qué arquetipo usar vive en `chart-library.md`; las recetas de
campos, en `deck-spec.md` §3. Regla de marca: series en `text → muted → accent
→ faint`; el acento señala una sola idea por lámina.

## 7. Sistema de animación

La animación existe para **explicar**, no para adornar. Cada movimiento debe
responder a una pregunta del presentador: ¿cuánto subió?, ¿dónde termina?,
¿qué se movió?, ¿cuál es el dato que importa? Si no responde nada, se quita.

### 7.1 Principios

1. **Una idea, un foco.** Una lámina puede tener entrada escalonada y, como
   máximo, **un bucle ambiental**. Nunca dos bucles compitiendo.
2. **Entrada una vez; ambiente después.** El bucle no arranca hasta que la
   entrada terminó (delay ≥ 1.3 s). Al cambiar de lámina, el bucle se detiene
   porque `.active` desaparece.
3. **Lento y corto.** Entradas de .4–1.25 s; bucles de 3.6–4.8 s. Nada de
   rebotes largos, giros ni parallax.
4. **Escalonar para leer, no para lucir.** 80–120 ms entre marcas; máximo
   ~600 ms acumulados. El orden del stagger sigue el orden de la historia
   (2019 → 2020 → 2026; pasado → hoy; barras de menor a mayor o de arriba a
   abajo).
5. **Un solo acento en movimiento.** El bucle va sobre el dato que el
   presentador señala: la superficie del agua, el punto final de una línea, el
   pico de septiembre, la barra que importa. El resto queda quieto.
6. **Accesible por defecto.** `prefers-reduced-motion: reduce` deja el estado
   final sin desplazamiento; `A` pausa los bucles sin romper la entrada. Los
   bucles no parpadean ni superan 3 Hz.
7. **El estado final es el dato.** El QA se hace con la lámina activa y, si es
   posible, tras 2–3 s de animación; nunca se valida el HTML en reposo.

### 7.2 Capas y clases

| Clase | Efecto | Duración | Se activa con | Variables |
|---|---|---|---|---|
| `.slide` | fade + translateY(10→0) | .35 s | `.active` | — |
| `.anim` | fade + translateY(12→0) | .4 s | `.slide.active` | — |
| `.d1` / `.d2` | delay .07 / .14 s | — | `.slide.active` | — |
| `.svg-bar` | `scaleY(0→1)` desde su base | .7 s | `.slide.active` | `--d` |
| `.svg-hbar` | `scaleX(0→1)` desde su izquierda | .75 s | `.slide.active` | `--d` |
| `.svg-line` | `stroke-dashoffset 1400→0` | 1.1 s | `.slide.active` | `--d` |
| `.hbar-fill` | `scaleX(0→1)` | .7 s | `.slide.active` | `--d` |
| `.anim-pop` | `scale(0→1)` con rebote suave | .45 s | `.slide.active` | `--d` |
| `.donut-seg` | arco `0→--len` | 1.05 s | `.slide.active` | `--len`, `--d` |
| `.glass-water` | agua sube 176 u | 1.25 s | `.slide.active` | `--d` |
| `.unit-water` | agua del balde sube 58 u | 1 s | `.slide.active` | `--d` |
| `.unit-drop` | gota respira (opacidad) | 2.6 s ∞ | `.slide.active` | `--d` |
| `.pulse-ring` | anillo 0.9→2.1, fade | 3.8 s ∞ | `.slide.active` | `--delay` |
| `.glass-surface` | superficie ±1.4 u | 4.8 s ∞ | `.slide.active` | `--delay` |
| `.loop-dash` (path o `<g>`) | `stroke-dashoffset` fluye | 4.6 s ∞ | `.slide.active` | `nth-child` |
| `.loop-glow` | opacidad .72→1 | 3.6 s ∞ | `.slide.active` | `--delay` |
| `.dumb-dot` | pop con posición preservada | .4 s | `.slide.active` | auto `nth-of-type` |

Curva de entrada: `cubic-bezier(0.22, 1, 0.36, 1)`. Rebote de puntos:
`cubic-bezier(0.34, 1.56, 0.64, 1)`. Bucles: `ease-in-out`; el flujo de guiones
usa `linear` para no acelerar el patrón.

**Dos variables, dos usos:**

- `--d`: retardo de **entrada** (transición). Se pone en la marca.
- `--delay`: retardo del **bucle** (animación). Se pone en el elemento que
  loopa.

No confundirlas. `--d` no reinicia el bucle; `--delay` no escalona la entrada.

### 7.3 Recetas por gráfico

| Recurso | Entrada | Bucle | Dónde |
|---|---|---|---|
| Vaso de abastecimiento | agua sube; 3 vasos a .15/.35/.55 s | superficie ±1.4 u, 4.8 s | 12 |
| Barras horizontales comparadas | `--d` .05→.55 s | — | 15, 28, 29, 36, 38, 43 |
| Unidades grifo/balde | paneles `d1`/`d2`; agua 1 s | chorro fluye; gotas respiran | 08 |
| Dos círculos a escala | `.anim-pop` 0/.12 s | — | 41 |
| Timeline de puntos | `.anim-pop` .05→.35 s | anillo en el punto final, 3.8 s | 13, 18 |
| Mapa de choques | puntos de impacto `.anim-pop` .35→.8 s | guiones fluyen, 4.6 s | 17 |
| Línea temporal | trazo 1.1 s | anillo en el punto final, 3.8 s | 24, 31, 35 |
| Barras verticales | `--d` .04→.44 s | `.loop-glow` en el pico, 3.6 s | 30 |
| Barras agrupadas | `--d` .05/.2 s por par | — | 21 |
| Línea con corte | trazo 1.1 s | `.pulse-ring` en el punto resaltado | 13, 18 |
| Puntos, círculos, participación o cascada | entrada estándar | `.loop-glow` en el dato señalado, 3.6 s | 17, 33, 39 |
| Donas | arco `--len` .15/.35/.55 s | — | 32 |
| Rejillas de puntos/iconos | `.anim-pop` .01→.9 s | — | 39, 42 |
| Filas con puntos | `.dumb-dot` .1/.2/.3 s | — | 29 |

### 7.4 Reglas de implementación

- El bucle se define solo bajo `.slide.active`; nunca en `.slide` a secas.
- Para pausar: `body.motion-paused .slide.active .pulse-ring { animation-play-state: paused; }`.
  La especificidad debe incluir `.slide.active`, o la regla de entrada gana.
- `pulse-ring` va **detrás** del punto final, con `fill="none"`, `stroke` de
  acento y `pointer-events: none`.
- `donut-seg` necesita `--len` igual a la longitud del arco y `stroke-dasharray`
  final `var(--len) 377`; la circunferencia base es 377.
- `svg-bar` y `svg-hbar` usan `transform-box: fill-box` para crecer desde su
  propia base, no desde el borde del `viewBox`.
- El agua del vaso se agrupa con su línea de superficie; si se animan por
  separado, la línea se despega del nivel.
- No animar texto con `scale` grande ni opacidad por debajo de .7: se vuelve
  ilegible en proyector.

### 7.5 Movimiento reducido y pausa

```css
@media (prefers-reduced-motion: reduce) {
  /* sin transiciones; todo en su estado final */
  .slide .anim, .slide .anim-pop { opacity: 1; transform: none; }
  .slide .dumb-track .dumb-dot { opacity: 1; transform: translate(-50%, -50%); }
  .slide .svg-bar, .slide .svg-hbar, .slide .hbar-fill { transform: none; }
  .slide .svg-line { stroke-dashoffset: 0; }
  .slide .donut-seg { stroke-dasharray: var(--len, 377) 377; }
  .slide .glass-water { transform: none; }
  .slide.active .pulse-ring, .slide.active .loop-dash path,
  .slide.active .glass-surface, .slide.active .loop-glow { animation: none !important; }
  .pulse-ring { display: none; }
}
```

- `A` alterna `body.motion-paused`. Solo pausa los bucles; la entrada y la
  navegación siguen funcionando. El hint del pie cambia a “Reanudar”.
- La pausa es persistente entre láminas: si el presentador la activa, se queda
  hasta que la desactive.
- WCAG 2.2.2: todo movimiento que dura más de 5 s y no es esencial debe poder
  pausarse. Los bucles duran indefinidamente, así que `A` es obligatorio.

### 7.6 Mapa de animación del deck canónico

| Lámina | Entrada | Bucle | Intención |
|---|---|---|---|
| 08 | paneles d1/d2; agua 1 s; contador 1.1 s | chorro + gotas | caudal vs volumen; el total acumulado |
| 12 | agua sube .15/.35/.55 | superficie | el nivel es el dato |
| 13 | puntos .05→.35 | anillo en 16 AGO | “todo cambió antes de agosto” |
| 15 | hbars .05→.55 | — | 2019 vs 2020, dos por bloque |
| 17 | impactos .35→.8 | guiones | choques que llegan de fuera |
| 18 | puntos .05→.35 | anillo en inauguración | seis años, siete meses |
| 21 | barras .05/.2 | — | líquidos caen, gas y carbón suben |
| 22 | columnas .06→.2 | — | creció la capacidad; también el costo |
| 24 | línea 1.1 s | anillo en 2026 | +22.7% entre 2019 y 2026 |
| 26 | total 0 → RD$2,950.03 en 1.7 s | — | la factura completa y el 47.1% |
| 27 | tabla .07→.28 | fila RD en acento | factura menor, energía perdida |
| 28 | hbars .05→.47 | — | 37.6% se pierde |
| 29 | tarjetas .07→.28 | — | herencia y cuatro choques |
| 30 | barras .04→.44 | marca y anillo en SEP | el pago sigue al consumo |
| 31 | línea 1.1 s | anillo en 2026 | dólar 17% vs kWh 23% |
| 32 | barra 79/21 y tarjetas .05→.28 | — | refinar costaría hasta US$6,000M |
| 33 | barras .05/.18/.31/.44 | — | volumen vs precio en las pérdidas |
| 34 | mini barras .05/.2/.35; puntos | — | no todo es crudo |
| 35 | líneas 1.1 s | anillo en Premium | la brecha la pagó el subsidio |
| 38 | hbars .05→.55 | — | subsidios vs salud |
| 42 | 100 puntos .01→.6 | brillo en 20% | ocho de cada diez pesos |
| 43 | hbars .05→.5 | — | EdeEste pierde más de la mitad |

Si una lámina nueva no está en esta tabla, no necesita bucle: la entrada
estándar es suficiente.

### 7.7 Recorridos de datos (JS)

Tres animaciones no son bucles CSS: dependen del estado de la lámina y del
botón `A`. Se activan desde `goTo()` y se detienen al salir.

| Flag / tipo | Lámina | Efecto | Implementación |
|---|---|---|---|
| `copy.trace: true` | `line` | Un punto recorre la polilínea; una tarjeta muestra año, muertes y acumulado; ~25 s por vuelta. | `startLineTrace()` / `stopLineTrace()` leen `data-line-trace`, `data-values` y `data-labels`; dibujan en `.line-trace-layer`. |
| `copy.tour: true` | `circles` | Un punto salta de círculo en círculo; cada cifra sube desde 0; ~12 s por vuelta. | `startCircleTour()` / `stopCircleTour()` leen `data-circle-tour` y `data-tour-value`; usan `.circle-tour-dot`. |
| `type: "sync"` | `sync` | Banda y puntos marcan el mismo año en dos paneles alineados; una sola pasada, 600 ms/año, termina en el último año (o repite si `loop: true`). | `startSyncTour()` / `pauseSyncTour()` / `resumeSyncTour()` leen `data-sync`, `data-x`, `data-y-0/1`, `data-display-0/1`, `data-label-0/1` y los años; mueven `.sync-band`, `.sync-focus-dot`, `.sync-readout-*`. |

Reglas:

- El renderer solo emite los atributos si el flag o tipo corresponde; sin flag
  no hay capa ni JS.
- `A` detiene y reanuda; `goTo()` detiene el recorrido anterior. En `sync`,
  pausar conserva el año actual y reanudar continúa desde ahí.
- `#qa-static` (inyectado por `qa-deck.mjs`) deja el estado final: línea sin
  punto, círculos con su cifra y `sync` en su año estático (`focus`). Las
  capturas de QA no dependen del tiempo.
- No combinar `trace`, `tour` y `sync` en la misma lámina.

## 8. Teclado

| Tecla | Acción |
|---|---|
| `→` / `Espacio` / `PageDown` | Siguiente |
| `←` / `Backspace` / `PageUp` | Anterior |
| `1 2 ~ ¬ § j z ñ +` | Láminas 01–09 |
| `3 4 7 8 9 w e % >` | Láminas 10–18 |
| <code>? y u o &#96; d g : &quot;</code> | Láminas 19–27 |
| <code>{ } [ l $ n &#124; s )</code> | Láminas 28–36 |
| <code>, @ &amp; ( / . &#x27; ; &lt;</code> | Láminas 37–45 |
| `- =` | Láminas 46–47 |
| `T` | Dark/light |
| `A` | Pausa/reanuda los bucles ambientales |
| `B` | Blackout (pantalla en negro) |
| `F` | Fullscreen |
| `M` | Modal de atajos |
| `Esc` | Cierra modal/blackout |

Reglas:

- Las teclas de lámina se derivan de `data-key`; mantenerlas de un carácter.
- Nunca usar `t`, `a`, `b`, `f`, `m`: están reservadas a controles.
- Si cambia el número de láminas, actualizar el modal y el contador inicial.

## 9. Comportamiento JS

- `slides = [...document.querySelectorAll('.slide')]`.
- Los dots se crean desde el DOM y se enlazan a `goTo(i)`.
- `goTo(idx)` quita `.active` al actual, la pone al nuevo, actualiza progreso y
  contador (`padStart(2,'0')`) y reinicia los recorridos de línea y círculos.
- `revealUI()` muestra el chrome y lo oculta a los 2 s si el modal está cerrado.
  Se dispara con `mousemove` y con un tap (`touchstart`).
- El swipe vive en el shell: un dedo, ≤ 900 ms, ≥ 48 px horizontales y
  dominancia 1.4 sobre el vertical. Avanza o retrocede una lámina, no revela el
  chrome y se ignora con el modal abierto. Un deck nuevo lo hereda del canónico.
- El tema alterna `data-theme` en `<html>`; no persiste.
- `A` alterna `body.motion-paused`; además detiene/reanuda `startLineTrace` y
  `startCircleTour`, y el hint del pie cambia a “Reanudar”.
- El modal se cierra al clic fuera o con `Esc`.
- `keyMap` se construye desde `data-key`; el handler revisa primero el mapa y
  luego los controles.
- `goTo(0)` al cargar.

Deudas: sin hash, sin `localStorage`, sin Home/End, sin print/PDF, sin notas del
orador, sin reloj/contador de tiempo.

## 10. Accesibilidad y proyección

- Contraste mínimo 4.5:1 para texto pequeño; 3:1 para texto grande. El deck
  **cumple** desde el ajuste de tokens: `--muted` 4.96:1 dark y
  `--accent-text` 5.19:1 dark / 4.90:1 light. `--accent` puro se reserva para
  rellenos (4.14:1 no alcanza AA en texto pequeño).
- No codificar información solo por color: las barras llevan etiqueta numérica.
- Tamaño mínimo legible en proyector: 12 px efectivos en SVG, .78rem en cuerpo.
- Evitar texto sobre `--surface` a opacity baja.
- Añadir `aria-label` a dots y `role="dialog"` al modal.
- `user-select: none` y `cursor: none` son decisiones de escenario; documentar
  cómo desactivarlas para edición.
- Añadir foco visible si se navega con teclado más allá de los atajos.

## 11. Reglas de archivo único

- Sin `fetch`, sin CDN, sin Google Fonts, sin imágenes externas.
- Logos: SVG inline o `<img src="data:image/svg+xml;base64,…">`.
- Fuentes: stack del sistema; si se necesita una fuente propia, embeberla en
  base64 (y aceptar el peso) o renunciar a ella.
- Cualquier propuesta que introduzca build, npm o red debe rechazarse o
  discutirse explícitamente.

## 12. Integración de logo

1. Definir una sola vez:

```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="logo-mark" viewBox="0 0 32 32">
    <!-- paths del logo -->
  </symbol>
</svg>
```

2. Usar `<svg class="logo"><use href="#logo-mark"/></svg>` en topbar y cierre.
3. Tamaños: 20×20 (topbar), 72×72 (cierre), 32×32 (favicon).
4. Área de respeto: al menos 25% del ancho del logo.
5. Variante monocroma para light si el rojo pierde contraste.
6. Favicon: `<link rel="icon" href="data:image/svg+xml,…">`.


## 13. Láminas de declaración (`.slide--stmt`)

Lenguaje de póster: una idea, tipografía enorme, sin gráfico. Se usa como
interludio entre bloques densos.

```html
<section class="slide slide--stmt" data-key="~" data-title="Método">
  <div class="stmt">
    <div class="stmt-lines anim">
      <span>Un relato</span>
      <span>se repite.</span>
      <span class="red">Un dato se verifica.</span>
    </div>
    <p class="stmt-foot anim d1">Fuente y cifras de respaldo.</p>
  </div>
</section>
```

Variantes:

- `.stmt` — fondo del tema; líneas blancas/negras y última en `--accent`.
- `.stmt--panel` — panel rojo a sangre con radio; primera línea `.paper`
  (blanco) y segunda `.ink` (negro). Nota al pie en negro translúcido. Puede
  llevar `.stmt-metrics` (tres cifras) debajo del copy.
- `.stmt--number` — `.stmt-bignum` rojo + `.stmt-sub`; sin micro-etiqueta
  encima.
- **Declaración en panel rojo (18):** estructura
  `.slide--stmt slide--panel` + `.stmt--panel`; el copy va en `.paper`/`.ink`
  y el énfasis en blanco. Sirve para interrumpir el ritmo sin añadir un
  gráfico. No usar fondo rojo en dos láminas consecutivas.
- **Reflexión (40):** se mantiene en versión clara (tres `.epoch-box` +
  footnote). La variante roja se evaluó y se descartó: el panel está pensado
  para una sola idea y esta lámina carga tres métricas.

Tokens:

- `.stmt-lines`: `clamp(2.9rem, 7.4vw, 7.2rem)`, weight 900, line-height 0.97,
  letter-spacing −0.05em.
- `.slide--stmt.stmt--loose .stmt-lines`: line-height 1.06 para declaraciones
  largas a tamaño máximo; evita que la línea roja toque la anterior (lámina 25
  del deck de muertes).
- `.stmt--panel .stmt-lines`: `clamp(2.5rem, 6.1vw, 5.9rem)`.
- `.stmt-bignum`: `clamp(4rem, 11.6vw, 10.8rem)`, color `--accent`.
- `.stmt-foot`: mono, `0.6–0.76rem`, absoluto al pie, `max-width: 96ch`.
- Padding vertical de `.slide--stmt`: `clamp(58px, 7.2vh, 80px)` para no chocar
  con topbar/bottombar en 1366×768.

Reglas: una idea por lámina; no añadir tablas, KPIs ni barras; la nota al pie
solo contiene fuente y cifras de control.

## 14. Sitio índice (catálogo)

El índice de `public/index.html` lo genera `build-site.mjs`; no se edita a mano.
Comparte la marca con los decks, pero tiene su propia escala: es una página de
lectura, no una lámina proyectada.

### 14.1 Tokens del sitio

| Token | Dark | Light | Uso |
|---|---|---|---|
| `--bg` | `#101012` | `#F5F3ED` | Fondo de la página |
| `--hero` | `#151518` | `#EFEBE1` | Banda del hero, un paso sobre el fondo |
| `--hero-glow` | `rgba(229,36,33,.16)` | `rgba(229,36,33,.10)` | Resplandor radial rojo del hero |
| `--header` | `#08080A` | `#E8E5DC` | Pie de página |
| `--nav-red` | `#A81612` | `#A81612` | Pie de tarjeta de concepto en hover claro |
| `--surface` | `#17171A` | `#FBFAF6` | Tarjetas, bloque de síntesis |
| `--surface-2` | `#1E1E22` | `#EEECE5` | Hover y relleno secundario |
| `--text` | `#F2F1EC` | `#131315` | Texto principal |
| `--muted` | `#9A9AA4` | `#68686F` | Bajadas y metadatos |
| `--line` / `--line-strong` | `#26262B` / `#3B3B42` | `#E0DDD4` / `#C9C5BA` | Bordes mínimos |
| `--accent` | `#E52421` | `#E52421` | Rojo de marca: «dato», círculos en hover |
| `--accent-text` | `#F04A47` | `#D61F1C` | Iconos y texto pequeño acentuado |
| `--focus` | `#F04A47` | `#D61F1C` | Outline de foco de teclado (2 px, offset 3 px) |
| `--header-h` | `74px` | `74px` | Alto real de la barra en escritorio (64 px a ≤760 px) |

Regla de color: el rojo de marca (`#E52421`) es el único acento. `--accent` se
usa en rellenos y la palabra «dato» del hero (texto grande). Para texto pequeño
se usa `--accent-text`, que cumple AA. `--nav-red` es un rojo oscuro reservado
al pie de las tarjetas de concepto en hover sobre tema claro, donde
`--accent-text` no alcanza contraste; no se usa en la barra, en texto corrido
ni en superficies opacas. No se introducen terracotas, naranjas ni rojos
alternativos.

`--header-h` es la altura real de la barra, no una aproximación: 20 px de
padding del `header` + 10/10 px del `.header-inner` + 32 px de logo en
escritorio = 74 px; en móvil 16 + 8/8 + 28 = 64 px. La navegación usa
`line-height: 1` para que su alto no altere la cuenta. Si cambia el logo o el
padding, se corrige el token.

### 14.2 Escala de aire

El sitio usa una sola escala vertical. Los valores medidos a 1366 px son la
referencia; los `clamp()` solo reducen en móvil y crecen hasta un tope.

| Tramo | Regla | Medido |
|---|---|---|
| Alto del hero | `min-height: 100vh` → `100svh` | alto del viewport |
| Contenido del hero | `padding: calc(--header-h + 32px) 24px 48px` | — |
| Titular → bajada | `24px` | 24 px |
| Bajada → método | `clamp(56px, 6vw, 80px)` | 80 px |
| Hero → live | `.lives` `padding-top: clamp(64px, 7vw, 96px)` | 96 px |
| Live → presentaciones | `.decks` `padding-top: clamp(64px, 7vw, 96px)` | 96 px |
| Encabezado de sección → contenido | `clamp(22px, 2.8vw, 32px)` | 32 px |
| Rejilla de decks | `gap: clamp(18px, 2vw, 26px)` | 26 px |
| Presentaciones → about | `.decks` `padding-bottom: clamp(88px, 9vw, 120px)` | 120 px |
| Bloques del «about» | `gap: clamp(40px, 5vw, 64px)` | 64 px |
| About → conceptos | `.about` `padding-bottom: clamp(56px, 6vw, 80px)` | 80 px |
| Cierre de conceptos | `padding-bottom: clamp(88px, 8vw, 112px)` | 110 px |
| Rejilla de conceptos | `gap: clamp(12px, 1.4vw, 18px)` | 18 px |
| Términos del panel | `gap: 22px clamp(24px, 3vw, 40px)` | 22 / 40 px |

Ningún hueco se escribe a mano fuera de esta tabla. Si un tramo necesita más
aire, se sube el token del tramo, no un `margin` suelto.

### 14.3 Barra integrada al hero

La barra vive dentro de la banda del hero. El `<header>` es `sticky`, conserva
su altura en el flujo y el hero lo cubre con un margen negativo:

```css
.intro {
  margin: calc(-1 * var(--header-h)) 0 0;
  padding-top: calc(var(--header-h) + 32px);
}
```

- En el tope de la página el `.header-inner` es **transparente**: el logo, la
  navegación y el botón de tema flotan sobre la banda, sin caja visible. El
  `<header>` deja 20 px arriba en escritorio y 16 px en móvil para que no quede
  pegado al borde.
- Al bajar (`scrollY > 8`) el header recibe `.is-scrolled` y se convierte en
  píldora: ancho **80 %** con tope de **850 px** (92 % a ≤380 px), fondo
  `color-mix(in srgb, var(--bg) 68%, transparent)`, borde
  `color-mix(in srgb, var(--line) 82%, transparent)` y
  `backdrop-filter: blur(18px) saturate(140%)`; el logo baja a `.94`. **Sin
  sombra y sin rojo**: la barra es casi transparente y deja leer el contenido
  que pasa por debajo. La transición dura 400 ms para el ancho y 300 ms para
  el fondo, con `cubic-bezier(.22, 1, .36, 1)`.
- Logo y navegación conservan los colores del tema en ambos estados. Con
  scroll no se fuerza blanco: en oscuro se ve `logo-white.png` y en claro
  `logo-black.png`.
- Ancho máximo en reposo **1080 px**, radio **12 px**, padding `10px 18px` en
  escritorio y `8px 14px` en móvil. No ocupa todo el ancho y no lleva línea
  inferior.
- La navegación tiene un solo enlace: **Lives** (`#lives` en el home o
  `index.html#lives` desde fuentes), más el botón de tema. «Presentaciones» y
  «Fuentes» no viven en la barra: el catálogo ya está en la página y el archivo
  de fuentes se alcanza desde la tarjeta y el pie. El enlace tiene padding
  `9px 12px`, radio 8 px, texto `.84rem` en `--muted` y `line-height: 1`; en
  hover se aclara a `--text` con fondo `color-mix(text 7%)`. El enlace activo
  usa `aria-current` y una línea inferior roja de 2 px que entra con `navLine`.
- El botón de tema es un círculo de **34 px** (32 px en móvil) con borde
  `--line`, icono sol/luna de 15 px en `--muted` y giro leve en hover. Cambia
  `html[data-theme]` y guarda la preferencia en `localStorage`
  (`racionalitico-theme`); el `aria-label` alterna «Cambiar a tema claro» y
  «Cambiar a tema oscuro». El script de cabecera aplica el tema guardado antes
  de pintar para evitar destello.
- El wordmark usa los PNG canónicos `logo-white.png` y `logo-black.png`. La
  «I» antes de «CO» vive en el asset: no se simula con CSS ni se sustituye por
  texto. Si se cambia el wordmark, se corrige el PNG y se reconstruye.
- El foco de teclado usa el outline global de 2 px en `--focus`; hay un enlace
  «Saltar al contenido» visible solo al enfocar.
- `scroll-padding-top: 92px` y `scroll-behavior: smooth` (auto con movimiento
  reducido) para que la barra no corte el destino del ancla.

### 14.4 Hero

```html
<h1>El <span class="accent">dato</span> vence al relato.</h1>
<p>Racionalítico convierte los datos … qué se deja fuera.</p>
<ol class="method" aria-label="Cómo se lee un dato">…</ol>
<a class="hero-cta" href="#decks">Aprender con datos</a>
```

- La banda es a sangre completa: fondo `--hero`, resplandor radial
  `--hero-glow` desde arriba y esquinas inferiores redondeadas (28 px en
  escritorio, 20 px en móvil). Empieza en `y=0` y mide el alto del viewport
  (`min-height: 100svh`), de modo que al entrar solo se ve el hero y el
  catálogo queda debajo del pliegue.
- El contenido se centra con `display: grid; align-content: center` y un
  `padding` de `calc(--header-h + 32px) 24px 48px`. El centro óptico queda unos
  píxeles por debajo del geométrico por la barra; no se compensa con márgenes
  sueltos.
- Titular `clamp(2.4rem, 5.6vw, 4.8rem)`, peso 800, línea .96, tracking −.05em,
  centrado y `text-wrap: balance`.
- Solo «dato» va en `--accent`. El resto en `--text`. No se colorea la frase
  completa ni se usan dos acentos en el mismo titular.
- Bajada a 56ch, `--muted`, 1.6 de interlineado y 24 px bajo el titular. Es una
  sola idea; no lleva kicker ni eyebrow.
- Después del método va el botón **Aprender con datos** (`a.hero-cta`), centrado
  con `justify-self: center`, `min-width: 250px`, padding `17px 32px`, radio
  rectangular de 6 px, fondo `--accent` y texto blanco de 1.04 rem. Enlaza a
  `#decks`, baja con `margin-top: clamp(44px, 4vw, 58px)` (38 px en móvil) y no
  lleva flecha ni icono. Es el único llamado a la acción del hero y no
  reemplaza la lectura del método. En la interfaz del sitio no se usan glifos
  de flecha («→», «←», «↗», «↓») en botones, enlaces ni filas; el icono de play
  de los lives no es una flecha.
- Entrada con `riseIn` (solo `transform: translateY(10px) → none`, 650 ms); no
  se anima `opacity` para no retrasar el LCP. La bajada entra con 80 ms de
  retardo.

### 14.5 Método dentro del hero

El método dejó de ser una sección aparte: vive en el hero, debajo de la
bajada, como la explicación visual de «qué se mide, con qué se compara y qué se
deja fuera». Es decorativo (un `<ol>`, no enlaces).

- Tres columnas centradas, `gap: clamp(24px, 4vw, 56px)`, ancho máximo 900 px
  y `margin-top: clamp(56px, 6vw, 80px)` para despegarlo del titular.
- Cada paso: círculo de **72 px** (60 px en móvil) **sin borde**, fondo
  `color-mix(in srgb, var(--text) 6%, transparent)` e icono de 30 px en
  `--accent-text`. Así el círculo se funde con la banda del hero.
- Copia corta: **Medir**, **Comparar**, **Verificar**, con una línea de detalle
  («Qué entra y qué queda fuera», «Contra qué se contrasta», «En la fuente
  original»).
- **Hover:** solo cambia el círculo. Crece a `scale(1.1)`, invierte a
  `--accent` con icono blanco. El título **no cambia de color**, para que el
  movimiento se lea en un solo elemento. Se aplica en `li:hover` y
  `li:focus-within`; transición de 300 ms.
- Sin numeritos, sin flechas entre pasos y sin líneas conectoras.
- En móvil pasa a una columna con 48 px sobre el primer paso y 24 px entre
  pasos. El botón «Aprender con datos» queda debajo, centrado y sin ocupar
  todo el ancho.

### 14.6 Conceptos de pensamiento crítico

Después de «Del relato al dato» entra una sección de lectura, no de catálogo.
Explica el ecosistema que sostiene el método con cuatro piezas y un panel de
términos. Sin ejemplos y sin copy introductorio: solo definición y función.

- Encabezado centrado: `h2` «Pensamiento crítico», sin bajada ni eyebrow. El
  título es lo único que abre la sección.
- Cuatro tarjetas en una fila (2×2 a ≤1000 px, 1 columna a ≤760 px):
  **Epistemología**, **Sesgos cognitivos**, **Posverdad** y **Educación
  mediática**. Fondo `--surface`, radio 14 px, padding 24 px y altura mínima
  232 px. Cada tarjeta lleva el número (`01`–`04`) en mono de 1.9 rem y
  `color-mix(text 24%)`, título de 1.1 rem, definición breve de .92 rem en
  `--muted` y, al pie, su papel en `--accent-text` de .82 rem: «Fija las
  reglas», «Son la falla», «Es el entorno», «Es la defensa». Ese pie carga la
  síntesis: la cadena se lee en las cuatro tarjetas. Hover: fondo
  `--surface-2`, la tarjeta sube 3 px y el número pasa a `--accent-text`; en
  claro, el pie pasa a `--nav-red` para conservar contraste sobre
  `--surface-2`.
- A ≤760 px la tarjeta se vuelve una fila: número en una columna de 40 px y
  texto a la derecha; sin altura mínima ni desplazamiento en hover.
- Panel de términos en `--surface` con radio 14 px y padding
  `clamp(24px, 3vw, 34px)`. Sin encabezado: el panel arranca directo en los
  seis términos en tres columnas (2 a ≤1000 px, 1 a ≤380 px): cámaras de eco,
  infodemia, falacias lógicas, navaja de Hanlon, Dunning-Kruger e inoculación.
  Término en `dt` de .94 rem y definición breve en `dd` de .86 rem.
- Sin iconos: la jerarquía es número, título, definición y papel. La sección
  no compite con las tarjetas de deck.

### 14.7 Tarjetas de deck

- Los decks publicados o en estado `ready` forman la fila destacada
  (`.deck-feature`): una tarjeta a ancho completo con miniatura a la izquierda
  y texto a la derecha (`minmax(0, 1.35fr) minmax(300px, .85fr)`). Los decks en
  revisión o borrador viven debajo en una rejilla de **tres columnas** (2 a
  ≤1000 px, 1 a ≤680 px) con `gap: clamp(18px, 2vw, 26px)`, paginada de seis
  en seis.
- La tarjeta tiene fondo `--surface`, borde mínimo `1px solid var(--line)`,
  radio 16 px y `overflow: hidden`. El sistema no usa sombras: el relieve lo
  dan el borde, el cambio a `--surface-2` y un desplazamiento de −4 px en
  hover.
- Sobre la miniatura solo va el número (`001`) en mono con sombra de texto; sin
  franja degradada, sin píldora de estado y sin insignias.
- Debajo de la miniatura, el cuerpo muestra el título visible en `<h3>`
  (enlazado, `1.12rem` en tarjeta normal; `clamp(1.6rem, 2.6vw, 2.3rem)` en la
  destacada) y el pie con la fecha localizada (`Emitido 23 dic 2026`,
  `Emisión prevista …` o `Actualizado …`) y el enlace `Fuentes` (con el conteo
  en el `aria-label`). La destacada conserva además su resumen de una bajada;
  las tarjetas pequeñas no muestran resumen, período, láminas, estado ni «Ver
  live». Los enlaces no se recortan: el pie usa `flex-wrap`.
- La fecha se escribe en es-DO corto (`23 dic 2026`), nunca en ISO.
- **Paginación del catálogo:** las tarjetas de rejilla se reparten en páginas
  de seis (`data-deck-page`). La barra `.deck-pagination` muestra «Anterior»,
  números de página y «Siguiente»; al cambiar de página se hace scroll a
  `#decks` (instantáneo con movimiento reducido). Sin JavaScript la barra se
  oculta (`html:not(.js)`). Al final de la sección queda el enlace discreto
  «Ver todas las fuentes»; el encabezado «Presentaciones» no lleva botón.
- Las miniaturas se cargan sin `loading="lazy"` (92 KB en total) para que el
  catálogo completo esté disponible en la primera visita y en capturas de
  página completa. La destacada usa `fetchpriority="high"`.
- Las tarjetas **no** dependen de `[data-reveal]`: se pintan siempre visibles.
  Un salto de scroll o una captura instantánea no puede dejar una miniatura en
  opacidad 0. El reveal se reserva para bloques secundarios (about, conceptos y
  filas del archivo), nunca para la tarjeta de un deck ni para la pieza del
  live.
- Hover: `--surface-2`, borde `--line-strong`, elevación de 4 px y zoom de
  1.035 en la miniatura. El título enlazado pasa a `--accent-text`.
- Un deck en borrador sin HTML construido no aparece en el índice; el 000 de
  sistema tampoco se publica.
- **Toda edición refresca el índice:** tras reconstruir cualquier deck —nuevo o
  existente— se ejecuta `npm run site:build` y se verifica la tarjeta en
  `public/index.html` (fecha, número de fuentes y enlace), salvo que el autor
  pida no actualizarlo. El catálogo completo se regenera; no se edita a mano.

### 14.8 Último live

La sección `#lives` se genera sola a partir de `deck.json → meta.emission`:
solo entran los decks con `published` y `url`. Se ordena por fecha descendente
y muestra el más reciente como pieza principal; si hay más, van como lista de
enlaces debajo.

- El video se reconoce por la URL (`youtube.com/live/<id>`, `watch?v=<id>`,
  `youtu.be/<id>` o `embed/<id>`). La portada local vive en
  `assets/lives/<videoId>.webp` (versionada, con su procedencia en
  `assets/lives/README.md`); si falta, se usa la miniatura remota de YouTube.
- La pieza principal es una tarjeta sobria de dos columnas
  (`minmax(0, 1.2fr) minmax(300px, .8fr)`): a la izquierda el medio 16:9 y a
  la derecha la fecha (`Emitido …`), el deck, el título del video
  (`meta.emission.title` o el título del deck), un resumen de hasta tres
  líneas y dos enlaces discretos con subrayado fino: **Abrir presentación**
  (acentuado) y **Ver en YouTube**. El encabezado enlaza al canal. Sin insignia
  de plataforma, sin pulso y sin botones tipo píldora: el protagonismo es del
  video y del titular.
- **Sin carga externa hasta que el usuario pulsa play.** La portada es un
  `<button class="live-play">` con icono de reproducción; al hacer clic se
  inyecta un `<iframe>` de `youtube-nocookie.com` con `autoplay=1&rel=0` y se
  enfoca. El título del video va en `aria-label`, `title` del iframe y
  `VideoObject` del JSON-LD.
- Sobre la portada solo va un botón circular de play translúcido. Hover:
  cambia a `--accent`; sin zoom lento de la portada.
- Debajo de la pieza principal va **Más lives**, en orden descendente: si un
  deck tiene `meta.emission.planned` sin `published`, su próxima emisión abre
  la lista como fila estática «Próximo live · <deck> · <día> <fecha>»; siguen
  los lives publicados adicionales (enlaces con fecha y título, sin flecha) y,
  si faltan, se completan hasta tres filas con el marcador atenuado
  «Próximamente / Live por publicar».
- Micro-animaciones del sitio: `heroGlow` muy lento en el resplandor del hero,
  `riseIn` en titular/bajada y en la cabecera de fuentes, y entrada con
  `[data-reveal]` + `IntersectionObserver` solo en bloques secundarios (about,
  conceptos y filas del archivo). Las tarjetas de deck y el live no usan
  reveal. Todas usan `cubic-bezier(.22, 1, .36, 1)`; nada rebota ni llama la
  atención sin scroll.
- Con `prefers-reduced-motion: reduce` se apagan `heroGlow`, `softPulse`,
  `riseIn`, la entrada por reveal, los desplazamientos en hover y el zoom de
  las miniaturas. El sitio queda quieto y completo.

### 14.9 Pie

- Fondo `--header`, sin línea superior. Frase de cierre a la izquierda; enlaces
  Presentaciones, Fuentes y GitHub más fecha localizada y licencia CC
  BY-NC-SA 4.0 a la derecha.
- La fecha del pie sale de la emisión publicada más reciente o del `updated`
  más nuevo, formateada en es-DO corto.
- En móvil se apila a la izquierda y conserva el mismo orden. La misma pieza
  (`siteFooter`) se reutiliza en el índice y en el archivo de fuentes.

### 14.10 Reglas del índice

1. Una sección, una idea. El hero no compite con el live, los decks, el about
   ni los conceptos.
2. Sin líneas decorativas: la jerarquía es tamaño, peso, color y espacio.
3. El rojo es énfasis, no superficie: solo «dato», iconos, números de concepto,
   círculos en hover y el botón primario. No se tiñen bloques grandes.
4. Nada de microcopy de relleno ni contadores resumen. Cada sección tiene un
   solo encabezado.
5. El título del deck es visible en la tarjeta y se conserva en el `alt`, el
   `aria-label` y el JSON-LD `ItemList`. No se muestran píldoras de estado ni
   metadatos de período o láminas en las tarjetas.
6. El enlace «← INICIO» de los decks apunta a `../../index.html`, para que
   funcione igual en producción y en local.
7. `prefers-reduced-motion` deja el sitio quieto: sin `heroGlow`, sin `riseIn`,
   sin reveal, sin transición de la barra y sin hover animado.
8. La sección de live no se muestra si no hay ninguna emisión publicada con
   URL; no se deja un bloque vacío. Si hay un live publicado, las filas
   restantes se completan con la próxima emisión planeada y marcadores
   «Próximamente», nunca ceros ni tarjetas vacías con imágenes rotas.
9. El índice y el archivo de fuentes comparten tokens, cabecera, pie y scripts
   en `scripts/lib/site-ui.mjs`. Si cambia la marca o la navegación, se cambia
   allí y se reconstruyen ambos.
10. Sin flechas decorativas en la interfaz del sitio: ni en el CTA, ni en
    enlaces de sección, ni en filas, ni en el archivo de fuentes.

### 14.11 Archivo de fuentes

- **Layout de documentación en tres columnas.** Todas las páginas de fuentes
  usan `.docs-layout`: barra lateral izquierda fija con «Todas las fuentes» y
  las presentaciones con fuentes (número, título, conteo y estado); cuerpo
  central; y, en las páginas de presentación, TOC derecho «En esta página» con
  anclas a cada ficha o sección y estado activo al hacer scroll. A ≤1160 px se
  oculta el TOC derecho; a ≤820 px la barra lateral se convierte en una fila
  horizontal desplazable. Referencia visual: documentación tipo CloudPanel.
- `/fuentes/` es el **archivo público paginado**: agrupa las fuentes de todos
  los decks con `sources[]`, deduplicadas por institución, título y URL,
  ordenadas alfabéticamente por institución y título. Muestra tarjetas
  compactas en dos columnas (una en móvil), 12 por página, con «Anterior»,
  números con elipsis y «Siguiente», contador de rango y buscador que filtra
  por institución, título, URL, período, corte, acceso, unidad, geografía,
  fórmula, notas y decks. Buscar reinicia a la página 1; `?q=` y `?page=` se
  sincronizan en la URL; sin JavaScript se ve la lista completa. Cada tarjeta
  enlaza a la ficha en `/fuentes/<carpeta>/index.html#src-<id>` y a la
  presentación donde se usó.
- `/fuentes/<carpeta>/index.html` es el **documento de fuentes de cada
  presentación**: los decks generados muestran sus fichas con institución,
  confianza, título, URL, campos (período, corte, acceso, unidad, geografía,
  formato), fórmula y notas. Cada ficha tiene `id="src-<id>"`. `buildSources()`
  devuelve este enlace para las tarjetas del índice y el pie del deck.
- El documento temático de `001` (`FUENTES.md`) vive en
  `/fuentes/001-sector-electrico/index.html` como documento de 22 secciones por
  tema, con secciones numeradas y tablas con scroll horizontal, dentro del
  mismo layout de tres columnas.
- `?deck=<carpeta>` en `/fuentes/index.html` se conserva como redirección
  JavaScript a `/fuentes/<carpeta>/index.html` para no romper enlaces
  anteriores. El JSON por deck se conserva en `/fuentes/<carpeta>.json`.
- La cabecera del archivo es sobria: título «Todas las fuentes», una bajada
  corta y una línea de métricas (fuentes, presentaciones, actualizado). Sin
  kicker, sin panel de metadatos al lado y sin tarjetas de resumen.

## 15. Lectura móvil del deck

Por debajo de `860px` el deck no se encoge: cambia de modo. La composición de
escritorio queda intacta; el modo lectura vive en un bloque `@media
(max-width: 860px)` al final del CSS del shell canónico.

### 15.1 Reglas

1. **Flujo vertical.** `html, body` pasan a `height: auto; overflow-y: auto`.
   `.deck` pierde el alto fijo y cada `.slide` es `position: relative` con
   `min-height: 100svh`, `height: auto` y `padding: 72px 20px 40px`. La lámina
   crece si el contenido no cabe; nunca se recorta.
2. **Una lámina por pantalla como mínimo.** `scrollIntoView` al avanzar con
   swipe, teclado o hash. El scroll manual actualiza la lámina activa: la que
   cruza el topbar manda en contador, tema de fondo y animaciones.
3. **Topbar fijo, chrome mínimo.** El topbar queda visible con fondo
   translúcido y blur; `#slideCounter` y el botón «Inicio» permanecen. Se
   ocultan dots, hint-inline y botones que no existen en táctil. El logo baja a
   18 px y la etiqueta de marca se oculta.
4. **Swipe sin competir con el scroll.** Un dedo horizontal sigue cambiando de
   lámina, salvo que el gesto empiece dentro de una tabla o un gráfico ancho:
   ahí manda el desplazamiento horizontal del contenedor.
5. **Tablas anchas.** En móvil, `wrapWideTables()` envuelve cada
   `table.data-table` en `.table-scroll` (`overflow-x: auto`, `touch-action:
   auto`). La tabla conserva su `min-width` y se recorre; el documento no crece
   a lo ancho.
6. **Gráficos anchos.** `.chart-wrap` hace scroll horizontal y su SVG directo
   mantiene `width: 980px` (`max-width: none`). Así las etiquetas de datos
   conservan el tamaño efectivo de escritorio; no se encogen hasta ser ruido.
7. **Tipografía.** Títulos con `clamp`, cuerpo `max(0.92rem, 1rem)`, pies a
   `0.78rem` (12.5 px a 500 px de ancho) y `0.75rem` a ≤420 px. Nunca por
   debajo del piso de 12 px.
8. **Pies absolutos.** `.stmt-foot`, `.truth-foot` y `.stage--data .footnote`
   dejan de ser absolutos: pasan al flujo con `margin-top`. Sin esto se
   superponen al remate en las láminas de declaración.
9. **Animación.** El estado final se fuerza visible (`opacity: 1; transform:
   none`) y `prefers-reduced-motion` sigue mandando. En lectura no hay entrada
   por lámina que espere al observador.

### 15.2 Punto de quiebre

- `≤860px`: modo lectura.
- `≤420px`: menos padding lateral (16 px), pies a 0.75rem y botón «Inicio» más
  compacto.
- El escritorio (>860px) no cambia: mismas láminas absolutas, dots y atajos.

### 15.3 Validación

```bash
# Overflow y capturas con Chromium (mínimo 500 px de ancho en headless)
chromium --headless=new --window-size=500,844 \
  --screenshot=/tmp/deck.png "file://…/deck.html"
```

- [ ] `document.documentElement.scrollWidth` ≤ ancho del viewport.
- [ ] Portada, tesis, método, verdad, noir, tabla, gráfico, regional y cierre
      revisadas a 500×844.
- [ ] Recargar la página siempre abre la lámina 01 (sin restaurar el hash previo).
- [ ] Swipe avanza y retrocede; no dispara al hacer pan en tabla o gráfico.
- [ ] Claro y oscuro sin solapamientos.
- [ ] 390×844 y 360×800 validados por emulación o dispositivo; Chromium
      headless no baja de 500 px.
