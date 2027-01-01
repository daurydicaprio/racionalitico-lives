# `deck.json` — especificación y renderers

El `deck.json` es la **fuente única de verdad** de un deck Racionalítico. De él
se generan:

- `racionalitico-<slug>.html` — un solo archivo, offline.
- `guion.md` — hoja de rodaje lámina por lámina.
- `FUENTES.md` — ledger de fuentes y cobertura.
- `README.md` — ficha del deck y estado.
- `HISTORIAL.md` — emisiones y correcciones.

El CSS, el JS, el teclado, los temas y las animaciones **no** se escriben en el
spec: se extraen del deck canónico en cada build.

```
decks/00X-<slug>/
├── deck.json                   ← fuente única de verdad
├── racionalitico-<slug>.html   ← generado
├── guion.md                    ← generado
├── FUENTES.md                  ← generado
├── README.md                   ← generado
├── HISTORIAL.md                ← generado
├── NOTAS.md                    ← manual, opcional
├── AUDITORIA.md                ← manual, opcional
└── data/                       ← evidencia
    ├── README.md               ← procedencia y SHA-256
    ├── raw/                    ← originales, ignorados por git
    ├── processed/              ← CSV versionados
    └── notes/                  ← fórmulas y metodología
```

El deck `001-sector-electrico` es canónico: su HTML se edita a mano y su
`deck.json` solo lleva metadata (`canonical: true`). El resto se genera.

Esquema formal: `references/deck.schema.json`. Para elegir el renderer según la
pregunta de la lámina, ver `references/chart-library.md`.

---

## 1. Estructura mínima

```json
{
  "slug": "sector-salud",
  "title": "Racionalítico — Salud RD (2019–2026)",
  "shortTitle": "Salud RD",
  "lang": "es",
  "theme": "dark",
  "footer": "Todas las fuentes en la descripción.",
  "meta": {
    "number": "006",
    "status": "draft",
    "version": "0.1.0",
    "created": "2026-12-03",
    "updated": "2026-12-03",
    "period": "2019–2026",
    "summary": "Una frase con la tesis del deck.",
    "emission": { "planned": "2026-12-17", "published": null, "platform": null, "url": null },
    "nextReview": null,
    "history": [
      { "type": "created", "date": "2026-12-03", "version": "0.1.0", "note": "Creación del deck.", "slides": [] }
    ]
  },
  "acts": [
    { "name": "Apertura", "from": 1, "to": 6 },
    { "name": "Evidencia", "from": 7, "to": 12 },
    { "name": "Cierre", "from": 13, "to": 15 }
  ],
  "sources": [],
  "slides": []
}
```

| Campo | Uso |
|---|---|
| `slug` | Carpeta y nombre del HTML. Minúsculo, guiones. |
| `title` | `<title>` y encabezado de documentos. |
| `shortTitle` | Portada por defecto y nombres cortos. |
| `subtitle` | Descripción y meta description. |
| `lang` | `es` por defecto. |
| `theme` | `light` o `dark`; el default es `dark`. |
| `footer` | Remate por defecto de cierre y fuentes. |
| `canonical` | Si es `true`, el HTML no se reconstruye. |
| `html` | Nombre del HTML; obligatorio si `canonical` es `true`. |
| `meta.number` | Número de tres dígitos; coincide con la carpeta. |
| `meta.status` | `draft`, `review`, `ready`, `published` o `archived`. |
| `meta.version` | Semver: `0.x` antes de emitir, `1.0.0` en la emisión. |
| `meta.created` / `updated` | Fechas ISO `YYYY-MM-DD`. |
| `meta.emission` | Fecha planeada, publicada, plataforma y URL. |
| `meta.nextReview` | Fecha ISO o `null`. |
| `meta.history` | Eventos de creación, migración, emisión y corrección. |
| `meta.slideCount` | Solo canónico: número de láminas del HTML hecho a mano. |
| `acts` | Rangos para el modal de atajos y los encabezados del guion. |
| `sources` | Fichas de fuentes. |
| `slides` | Láminas en orden. Vacío solo en el canónico. |

---

## 1.1 Ciclo de vida

Los estados y las reglas de versión viven en `docs/ciclo-de-vida.md`. En
resumen:

- `deck:issue` cambia `status` a `published`, fija `emission.published`, sube a
  `1.0.0` si aún estaba en `0.x` y añade un evento `emission`.
- `deck:revise` sube el patch, registra un evento `correction` con las láminas
  afectadas y deja el deck en `review` solo si no estaba publicado.
- `deck-list` muestra estado, versión, emisión y próxima revisión.
- `decks:due` filtra los que están en `draft`/`review` o con revisión vencida.

---

## 2. Lámina

Campos comunes:

```json
{
  "key": "4",
  "title": "Costo",
  "type": "metrics",
  "act": "Costo",
  "objective": "Qué debe entender el público.",
  "duration": 45,
  "data": "Cifras visibles, unidad y período.",
  "visual": "Componente y receta.",
  "animation": "Entrada y bucle, si aplica.",
  "source": ["MEM-2026"],
  "footnote": "Fuente y advertencia de corte.",
  "notes": "Notas de presentación.",
  "copy": {}
}
```

- `key`: **un** carácter único. No usar `t`, `b`, `f`, `m`, `a` (controles) ni
  la barra espaciadora (navegación).
- `title`: nombre corto para el dot, el mapa y el guion.
- `type`: uno de los renderers de §3.
- `source`: IDs de `sources`; se validan en el build.
- `footnote`: cita visible de una línea (≤110 caracteres); el detalle y la URL
  viven en `sources` / `FUENTES.md`.

### 2.1 Apertura fija y patrón de lectura

Las primeras siete láminas son la introducción del autor y no cambian entre
decks, salvo la portada:

| # | `key` | Tipo | Contenido fijo |
|---|---|---|---|
| 01 | `1` | `cover` | Tema y período del deck. |
| 02 | `2` | `thesis` | “El dato vence al relato.” Texto izquierda, logo derecha. |
| 03 | `~` | `statement` | “Un relato se repite. Un dato se verifica. El dato vence al relato.” |
| 04 | `¿` | `truth` | “¿Qué es la verdad?” + explicación + “Ningún dato habla solo.” + remate. |
| 05 | `¬` | `toy` (`manifesto`) | Toy' Jalto + cuatro líneas + lockup. |
| 06 | `§` | `toy` (`lie`) | La mentira colectiva + tres pasos. |
| 07 | `j` | `toy` (`posttruth`) | La posverdad + tres cifras. |

Reglas duras:

- 02–07 se copian verbatim; no se rediseñan ni se adaptan al tema.
- La 04 lleva el copy canónico de la verdad y cita a Nietzsche en el pie;
  `check-deck.mjs` lo exige.
- La 02–07 no lleva `footnote`, `stmt-foot`, kicker ni microcopy. La 01 no
  lleva `footnote`: solo tema y período; si el dato de portada importa, va en el
  subtítulo o en una lámina de datos.
- Patrón de contenido: **titular → una bajada → datos → footnote**. La bajada
  va en una línea (≤140 caracteres, y debe caber a 1366×768). No se agrega
  `copy.note` ni `copy.insight` después del gráfico; si aportan, se funden con
  la bajada o el titular.
- **Piso de legibilidad:** todo texto funcional renderiza a ≥12 px en
  1366×768. Las tablas no usan subetiquetas `<span>` diminutas: la unidad va
  inline en el encabezado (`Precio oficial · RD$/gal`). Si no cabe, se acorta
  la etiqueta o se elimina una columna; no se reduce la letra. Ver
  `references/legibilidad.md`.
- `build-deck.mjs` advierte por bajada >140, footnote >110 y nota posterior a
  los datos. `check-deck.mjs` verifica las teclas de la apertura.

### Texto enriquecido

En `copy` y `footnote`:

- `**texto**` → `<span class="accent">texto</span>` (rojo de marca).
- `***texto***` → `<span class="big">texto</span>` (dato grande; solo dentro de
  un bloque de lectura como `.ed-insight`).
- `\n` → `<br />`.

No se acepta HTML arbitrario salvo en `type: "raw"`.

---

## 3. Renderers

### 3.1 `cover`

Portada tipográfica.

```json
{ "type": "cover", "copy": { "headline": "SECTOR\n**ELÉCTRICO RD**", "sub": "2019 — 2026" } }
```

### 3.2 `thesis`

Tesis de marca: texto a la izquierda, isotipo a la derecha.

```json
{ "type": "thesis", "copy": { "lines": ["EL DATO", "VENCE AL", "**RELATO.**"] } }
```

### 3.3 `statement`

Declaración a sangre. La última línea va en rojo salvo `accentLast: false`.
Cada línea puede ser un objeto con `tone`: `dim`, `red`, `paper`, `ink`.

```json
{
  "type": "statement",
  "copy": {
    "lines": ["Un relato se repite.", "Un dato se verifica.", "El dato vence al relato."],
    "footnote": "Remate opcional."
  }
}
```

### 3.4 `panel`

Panel de acento a sangre con líneas y métricas.

```json
{
  "type": "panel",
  "copy": {
    "lines": [
      { "text": "La emergencia duró", "tone": "paper" },
      { "text": "casi 3 años.", "tone": "ink" }
    ],
    "metrics": [
      { "value": "3a 3m 5d", "label": "duración global" },
      { "value": "16 FEB 2022", "label": "reapertura total" }
    ],
    "footnote": "Fuente."
  }
}
```

### 3.4b `truth`

Lámina constante de todas las presentaciones: recuerda que toda cifra tiene un
marco y que el objetivo es investigar, comparar y decidir, no ganar la
discusión. Es un panel de acento a sangre completa (`.slide--truth`), con
comilla tipográfica de marca de agua y cita al pie.

```json
{
  "type": "truth",
  "copy": {
    "title": "¿Qué es la verdad?",
    "quote": "Ningún dato habla solo.",
    "body": "Una cifra cambia de sentido según qué se mide, con qué se compara y qué se deja fuera. El contexto importa.",
    "close": "Verifica, compara y decide.",
    "footnote": "Friedrich Nietzsche, fragmentos póstumos (1886–1888)."
  }
}
```

- `body` es la explicación; `quote` la línea de cierre en acento; `close` el
  remate. Puede usarse `title` para el titular.
- El copy es canónico: no se adapta al tema ni se acorta. `check-deck.mjs`
  valida `quote`, `body`, `close` y la cita a Nietzsche.
- Va en la posición 04, después de Método y antes de Toy' Jalto.
- En oscuro es rojo con tinta negra; en claro es negro con tinta blanca. El
  chrome se invierte con `body.on-accent`.

### 3.5 `metrics`

Tira de KPI. `unit` se pinta pequeño; `accent` resalta un KPI. Los KPI entran
escalonados (`.anim` + `.d1`…`.d4`); no hace falta declarar animación.

```json
{
  "type": "metrics",
  "copy": {
    "title": "Tres cifras que **ordenan** la historia.",
    "sub": "Contexto breve.",
    "items": [
      { "label": "Base", "value": "12.4", "unit": "%", "sub": "2020" },
      { "label": "Pico", "value": "40.2", "unit": "%", "sub": "2025", "accent": true }
    ],
    "sub": "Lectura de una línea."
  }
}
```

### 3.6 `table`

Tabla de datos. `rows` acepta arrays o `{ "cells": [...], "highlight": true }`.
`columns` acepta strings o `{ "label": "...", "align": "left|center|right" }` para
romper la alineación numérica por defecto.

```json
{
  "type": "table",
  "copy": {
    "title": "La serie completa.",
    "sub": "Cada fila es un año; la resaltada es la lectura principal.",
    "columns": ["Año", { "label": "Evento", "align": "left" }, "Valor", "Cambio"],
    "rows": [
      ["2020", "COVID", "12.4%", "—"],
      { "cells": ["2026", "Hormuz", "38.9%", "**−1.3 pp**"], "highlight": true }
    ]
  }
}
```

Para una serie anual larga (10 filas), deja una sola columna de texto alineada a
la izquierda, resalta solo el año de corte y explica el período parcial en el
`footnote` (por ejemplo, `2026*` = ene–oct).

### 3.6b `monthly`

Tabla mensual de precio, subsidio y volumen. Es la variante especializada de
`table` para series de 12 meses con varios bloques de columnas. El renderer
genera el encabezado de dos niveles, la fila de total y el remate de lectura.

```json
{
  "type": "monthly",
  "copy": {
    "title": "La gasolina mes a mes: **lo que costó no pagarla.**",
    "sub": "Precio oficial, precio sin subsidio y subsidio por galón.",
    "titleStyle": "max-width: none;",
    "subStyle": "max-width: 96ch;",
    "roomy": true,
    "monthLabel": "Mes",
    "groups": [
      {
        "label": "Precio oficial",
        "unit": "RD$/gal",
        "columns": [
          { "key": "officialRegular", "label": "Regular" },
          { "key": "officialPremium", "label": "Premium" }
        ]
      },
      {
        "label": "Precio sin subsidio",
        "unit": "debería costar",
        "columns": [
          { "key": "withoutRegular", "label": "Regular" },
          { "key": "withoutPremium", "label": "Premium" }
        ]
      },
      {
        "label": "Subsidio por galón",
        "unit": "RD$/gal",
        "columns": [
          { "key": "subsidyRegular", "label": "Regular" },
          { "key": "subsidyPremium", "label": "Premium" }
        ]
      },
      {
        "label": "Cuenta fiscal · todos los combustibles",
        "columns": [
          { "key": "gallons", "label": "Galones", "sub": "millones · DGII" },
          { "key": "monthly", "label": "Subsidio del mes", "sub": "RD$M" },
          { "key": "cumulative", "label": "Subsidio acumulado", "sub": "RD$M" }
        ]
      }
    ],
    "months": [
      {
        "month": "Sep",
        "officialRegular": "317.50",
        "officialPremium": "353.10",
        "withoutRegular": "386.82",
        "withoutPremium": "398.91",
        "subsidyRegular": "69.32",
        "subsidyPremium": "45.81",
        "gallons": "150.2",
        "monthly": "5,200",
        "cumulative": "33,900"
      },
      {
        "month": "Oct",
        "officialRegular": "317.50",
        "officialPremium": "358.10",
        "withoutRegular": "373.15",
        "withoutPremium": "384.49",
        "subsidyRegular": "55.65",
        "subsidyPremium": "26.39",
        "gallons": "182.5",
        "monthly": "8,400",
        "cumulative": "42,300",
        "peak": true
      }
    ],
    "total": {
      "label": "Total 2026 · todos los combustibles",
      "values": { "gallons": "1,977.9*", "monthly": "47,895*", "cumulative": "—" }
    },
    "insight": "Octubre: la regular debía costar ***RD$373.15*** y se vendió a RD$317.50: ***RD$55.65*** de subsidio."
  },
  "checks": [
    { "left": ["officialRegular", "subsidyRegular"], "right": "withoutRegular", "tolerance": 0.02 },
    { "left": ["officialPremium", "subsidyPremium"], "right": "withoutPremium", "tolerance": 0.02 }
  ],
  "validation": {
    "vary": ["gallons"],
    "total": { "columns": ["gallons", "monthly"], "tolerance": 0.2 }
  }
}
```

| Campo | Uso |
|---|---|
| `groups[].label` | Título del bloque; va en la primera fila del `thead`. |
| `groups[].unit` | Unidad pequeña bajo el título del bloque. |
| `groups[].columns[]` | Columnas del bloque: `key` (obligatorio), `label`, `sub`, `align`, `hi` (o `highlight: true`) para destacar la columna en acento con `.col-hi`. |
| `months[]` | Una fila por mes. `month` + una propiedad por `key`. |
| `months[].peak` | Resalta el mes más caro o el punto de giro (`is-peak`). |
| `months[].projected` | Marca el mes proyectado (`is-proj`, cursiva y gris). |
| `months[].now` | Marca el mes de corte (`is-now`). |
| `total.label` | Texto de la fila de total; ocupa las columnas que no tienen valor. |
| `total.values` | Objeto `key → valor` para las últimas columnas, o array posicional. |
| `roomy` | `true` añade `.fuel-table--roomy` para dar más aire a tablas de pocas columnas (≤4 series). No cambia el modelo de datos. |
| `insight` | Remate de lectura; acepta `**` y `***`. |
| `checks[]` | Aritmética declarada: `left` suma y debe igualar `right`. |
| `validation.vary[]` | Columnas que deben variar entre meses (evita promedios fijos). |
| `validation.total` | Columnas que deben sumar el total, con tolerancia. |

Reglas de datos:

- Los valores se escriben como texto tal como se muestran (`1,977.9*`,
  `—`). El validador los limpia para comprobar la aritmética.
- Un mes sin apoyo usa `—`; `checks` lo ignora y no lo cuenta como cero.
- `vary` es obligatorio cuando la columna es un volumen observado: si todos los
  meses traen el mismo número, el build falla. Es el guardarraíl contra el
  promedio diario fijo.
- La cuenta fiscal y el subsidio por galón son cosas distintas: no se
  multiplican entre sí. Si la tabla mezcla ambos, dilo en `sub` y `footnote`.
- El CSS `.fuel-monthly` / `.fuel-table` ya vive en el shell canónico; no se
  duplica por deck.

### 3.7 `hbars`

Barras horizontales HTML. `value` se escala contra `max` (100 por defecto);
`display` es el texto visible. `loop: true` añade un pulso a **una** barra.

- `rank`: número o texto en un círculo antes de la etiqueta.
- `icon`: glifo corto en una caja antes de la etiqueta.
- `benchmark` (global): línea vertical de referencia en todas las barras;
  `benchmarkLabel` la explica. `bar.benchmark: false` la omite en una fila.
  `benchmarkPosition: "top"` mueve la etiqueta arriba, como leyenda.
- `delta` + `up`: variación junto al valor.
- `bar.meta`: columna numérica secundaria (población, base, n). Actívala con
  `metaLabel`; `header: true` añade una fila de encabezados (`labelLabel`,
  `metaLabel`, `valueLabel`). `compact: true` reduce alto y separación para
  listas de 12–15 filas.

```json
{
  "type": "hbars",
  "copy": {
    "title": "Dos países, dos tasas.",
    "max": 70,
    "benchmark": 17.6,
    "benchmarkLabel": "mediana regional 17.6",
    "header": true,
    "compact": true,
    "labelLabel": "País",
    "metaLabel": "Población 2024",
    "valueLabel": "Tasa 2025",
    "bars": [
      { "label": "Haití", "value": 68.0, "display": "68.0", "meta": "11,772,557", "accent": true, "loop": true },
      { "label": "Chile", "value": 5.4, "display": "5.4", "meta": "19,764,771", "delta": "−1.0" }
    ]
  }
}
```

### 3.8 `bars`

Barras verticales agrupadas. Una entrada por grupo; `values` en el orden de
`series`. La base es **cero** y admite valores negativos: la línea cero se
dibuja sola y las barras crecen hacia arriba o hacia abajo. `min`/`max`
opcionales; `unit` va pegado al valor; `zeroLabel` rotula la base.
`item.loop: true` deja una barra en glaseado (`.loop-glow`); úsalo en un solo
grupo por lámina.

```json
{
  "type": "bars",
  "copy": {
    "title": "Dos años, cuatro rubros.",
    "unit": "%",
    "series": ["2020", "2026"],
    "max": 50,
    "items": [
      { "label": "Hogares", "values": [22, 42], "accent": true },
      { "label": "Comercio", "values": [30, -28] }
    ]
  }
}
```

### 3.9 `timeline`

Timeline de puntos 76→724. El último evento lleva anillo y acento salvo que se
desactive con `accent: false` / `ring: false`.

```json
{
  "type": "timeline",
  "copy": {
    "title": "Cuatro hitos, una dirección.",
    "events": [
      { "date": "ENE 2020", "label": "Punto de partida", "detail": "Base" },
      { "date": "DIC 2025", "label": "Máximo", "detail": "Lectura principal" }
    ]
  }
}
```

Con `"mode": "axis"` el timeline usa un eje continuo: `from` y `to` fijan los
extremos, `ticks` rotula la escala y cada `event.at` es su posición numérica
(año o valor). La posición del hito es la fecha, no un reparto igual.

### 3.10 `line`

Serie de línea. Acepta tres formatos de datos:

```json
"series": { "labels": ["2019", "2020", "2026"], "values": [10.2, 12.4, 38.9] }
```

```json
"labels": ["2019", "2020", "2026"],
"series": [
  { "label": "Demanda", "values": [10.2, 12.4, 38.9], "tone": "text" },
  { "label": "Oferta",  "values": [11.0, 11.8, 30.1], "tone": "muted" }
]
```

- `tone`: `text`, `text-sec`, `muted`, `accent`, `faint`. Sin verdes ni azules.
- `dashed: true` en una serie; `showValues: true` para rotular todos sus puntos.
- `min`/`max` opcionales; `zeroLine: true` fuerza incluir el cero.
- `threshold`: número u `{ "value": 30, "label": "meta" }` → línea roja punteada.
- `thresholds`: `[{ "value": 50, "label": "50 %" }]` → varios umbrales; el
  rótulo va sobre el extremo izquierdo.
- `edgeLabels: true` rotula solo el primer y el último punto en tamaño titular;
  `startCaption` / `endCaption` añaden una línea bajo cada extremo.
- `bands`: `[{ "from": 2, "to": 5, "label": "sequía", "opacity": 0.08 }]`.
- `events`: `[{ "index": 4, "label": "FEB 2022", "date": "reapertura" }]` →
  línea vertical y rótulo bajo el eje.
- `callouts`: `[{ "series": 0, "index": 3, "value": "38.9%", "label": "pico" }]`.
- `endLabels: true` rotula cada serie a la derecha (reserva 142 px). Si dos
  series terminan cerca, usa `endLabelDy` en cada serie para separar el rótulo
  en vertical (p. ej. `-9` y `13`).
- `highlight`: índice resaltado; `highlightSeries`: serie del punto final.
- `pulse: true`: añade un anillo al punto resaltado (o al último de la serie
  resaltada). Es el único bucle de la lámina.
- `unit`: se pega a los valores del eje y a las etiquetas.

```json
{
  "type": "line",
  "copy": {
    "title": "La serie no es lineal.",
    "unit": "%",
    "labels": ["2019", "2020", "2021", "2022", "2023", "2026"],
    "series": [
      { "label": "Demanda", "values": [10.2, 12.4, 18.1, 22.4, 31.0, 38.9], "tone": "text" },
      { "label": "Oferta", "values": [11.0, 11.8, 14.2, 16.0, 24.0, 30.1], "tone": "muted", "dashed": true }
    ],
    "threshold": { "value": 30, "label": "umbral crítico" },
    "events": [{ "index": 3, "label": "2022", "date": "quiebre" }],
    "callouts": [{ "series": 0, "index": 5, "value": "38.9%", "label": "máximo" }],
    "endLabels": true
  }
}
```

### 3.11 `donut`

Una o varias donas. `value`/`total` definen el arco; `display` permite escribir
el texto central exacto.

```json
{
  "type": "donut",
  "copy": {
    "title": "Tres de cada cien reclaman.",
    "items": [
      { "value": 97, "total": 100, "label": "sin reclamo", "note": "97 de 100", "accent": false },
      { "value": 3, "total": 100, "label": "con reclamo", "note": "3 de 100" }
    ],
    "insight": "En 100 casos: 3 se quejan. **1 tiene razón.**"
  }
}
```

### 3.12 `circles`

Dos o más círculos con **área proporcional**. El diámetro se calcula como
`maxSize × √(valor / máximo)`. `scale` explica la lectura. `item.loop: true`
deja un círculo en glaseado; úsalo en el dato que se señala.

```json
{
  "type": "circles",
  "copy": {
    "title": "Un año de esto vs. ocho de aquello.",
    "items": [
      { "value": 63, "display": "~RD$63B", "label": "Obra A", "sub": "8 años" },
      { "value": 165, "display": "~RD$165B", "label": "Costo B", "sub": "1 año", "accent": true }
    ],
    "scale": "Área proporcional al dato."
  }
}
```

En la variante simple, `note` se pinta debajo de los círculos; `scale: false`
omite la línea de escala cuando la lectura ya está explicada en el `note` o en
el `footnote`.

Variante `layout: "works"`: un círculo grande de referencia (subsidio) con el
ancla dentro y, a la derecha, una lista de obras con círculos a la misma escala
y la cifra “cabe N×”. La lista se reparte en dos columnas y usa `cost`/`times`:

```json
{
  "type": "circles",
  "copy": {
    "title": "El subsidio = **un Metro L1**.",
    "layout": "works",
    "maxSize": 250,
    "reference": { "value": 46145, "label": "Subsidio 2026", "headline": "RD$46,145M = 1 Metro L1", "sub": "Sobran RD$987M." },
    "hero": { "value": 45158, "display": "1×", "label": "Metro L1" },
    "items": [
      { "label": "Teleférico L1", "cost": "RD$3,655M · 2018", "value": 3655, "times": "12.6×" }
    ],
    "scale": "Área ∝ costo · la cifra indica cuántas veces cabe el subsidio."
  }
}
```

### 3.13 `closing`

Cierre de marca con el wordmark completo (RACIONALÍTICO con la corbata en la O)
y slogan. No se compone con isotipo ni con texto HTML.

```json
{ "type": "closing", "copy": { "sub": "Donde **el dato vence al relato**." } }
```

### 3.14 `sources`

Columnas generadas desde `sources`; no se escriben a mano. Con 18 fuentes o
menos van dos columnas; con más, tres, y con más de 28, cinco. Para listas
densas se usa `compact: true` (12 px, menos gap) y, si supera ~40 entradas,
`tight: true` (interlineado 1.1 y columnas CSS balanceadas por altura); `cols`
fuerza el número de columnas. La letra nunca baja de 12 px.

```json
{ "type": "sources", "copy": { "title": "Fuentes oficiales", "compact": true, "tight": true, "cols": 6 } }
```

Si el listado completo no cabe a 12 px, declara los IDs principales en
`slide.source`. El cierre muestra esa selección y enlaza al archivo completo;
sin selección muestra todas las fuentes.

### 3.15 `raw`

Escotilla para una lámina que el sistema todavía no cubre. El HTML se inserta
tal cual. Úsala solo si el componente ya existe en el CSS canónico.

```json
{
  "type": "raw",
  "classes": ["slide--stmt"],
  "html": "      <div class=\"stmt\">...</div>\n"
}
```

### 3.16 `step`

Igual que `line`, pero la serie cambia en escalón. Úsalo para regímenes,
tarifas, umbrales o metas que cambian por tramos, no para tendencias continuas.
Acepta `series`, `lines` o `{ labels, values }`, y todas las anotaciones de
`line` (`threshold`, `bands`, `events`, `endLabels`).

```json
{
  "type": "step",
  "copy": {
    "title": "La tarifa cambió por tramos.",
    "unit": "RD$/kWh",
    "labels": ["2019", "2020", "2021", "2022", "2026"],
    "values": [9.8, 9.8, 12.1, 12.1, 15.4],
    "endLabels": true
  }
}
```

### 3.17 `sharebar`

Barra de participación 100%. Cada `segment` es una parte; `value` se normaliza
contra `total` o contra la suma. `display` es el texto de la leyenda;
`barDisplay` es el texto dentro del segmento (por ejemplo, el porcentaje,
mientras `display` queda con el conteo). `tone`: `text`, `muted`, `accent`,
`faint`. `segment.loop: true` deja un segmento en glaseado.

```json
{
  "type": "sharebar",
  "copy": {
    "title": "De cada 100 pesos, ¿a dónde va?",
    "chartTitle": "Composición del gasto",
    "chartValue": "100%",
    "segments": [
      { "label": "Generación", "value": 52, "display": "52%", "tone": "accent" },
      { "label": "Distribución", "value": 27, "display": "27%", "tone": "text" },
      { "label": "Pérdidas y otros", "value": 21, "display": "21%", "tone": "muted" }
    ],
    "insight": "Más de la mitad del costo nace antes del medidor."
  }
}
```

### 3.18 `stackbar`

Columnas apiladas con total. Una `column` por categoría o período; cada
`segment` se apila de abajo hacia arriba. `total` se calcula o se escribe;
`max` fija la escala. `dashed: true` deja un segmento en contorno. La leyenda
(`.rc-legend`) se genera sola a partir de los segmentos de la primera columna;
no hace falta escribirla a mano.

```json
{
  "type": "stackbar",
  "copy": {
    "title": "El costo se acumula por capas.",
    "unit": "RD$B",
    "max": 200,
    "columns": [
      {
        "label": "2020",
        "total": "98",
        "segments": [
          { "label": "Combustible", "value": 52, "tone": "accent" },
          { "label": "Compras", "value": 30, "tone": "text" },
          { "label": "Otros", "value": 16, "tone": "muted" }
        ]
      },
      {
        "label": "2026",
        "accent": true,
        "total": "164",
        "segments": [
          { "label": "Combustible", "value": 96, "tone": "accent" },
          { "label": "Compras", "value": 48, "tone": "text" },
          { "label": "Otros", "value": 20, "tone": "muted" }
        ]
      }
    ],
    "insight": "La capa que más creció es la que menos controla el país."
  }
}
```

### 3.19 `waterfall`

Cascada de contribuciones. `type`: `start` (base), `delta` (cambio, por
defecto) o `total` (resultado). Los conectores unen cada nivel con el
siguiente. Los negativos se pintan en acento. `item.loop: true` deja un tramo
en glaseado; normalmente el total.

```json
{
  "type": "waterfall",
  "copy": {
    "title": "De dónde sale la diferencia.",
    "center": true,
    "unit": " pp",
    "items": [
      { "label": "2019", "value": 12.8, "type": "start" },
      { "label": "Demanda", "value": 9.4 },
      { "label": "Pérdidas", "value": 6.1 },
      { "label": "Hidrología", "value": -3.2 },
      { "label": "2026", "value": 25.1, "type": "total" }
    ]
  }
}
```

`copy.center: true` usa `.stage--center` y libera el ancho del titular
(`titleStyle: max-width: none;`): titular, bajada, gráfico y footnote quedan
centrados. Se usa cuando la cascada es el gráfico protagonista; sin la bandera
la lámina conserva la alineación izquierda de datos.

### 3.20 `dots`

Dos modos:

- **Unidad** (por defecto): cada grupo dibuja puntos según `value / perUnit`.
  `groups: [{ label, value, perUnit, display, unit, tone, loop }]`.
  `empty: true` completa hasta `group.max` con puntos en contorno.
  `group.loop: true` deja los puntos llenos de ese grupo en glaseado.
- **Waffle** (`"mode": "waffle"`): 100 celdas; cada `segment.value` es el número
  de celdas. Ideal para “de cada 100”. `glyph: "window"` dibuja una ventana en
  cada celda y engrandece el waffle a 18–26 px.

```json
{
  "type": "dots",
  "copy": {
    "title": "Cada punto es un caso.",
    "perUnit": 10,
    "perUnitLabel": "Cada punto representa 10 reclamos.",
    "groups": [
      { "label": "Resueltos", "value": 72, "display": "72", "unit": "%" },
      { "label": "Pendientes", "value": 28, "display": "28", "unit": "%", "tone": "accent" }
    ]
  }
}
```

```json
{
  "type": "dots",
  "copy": {
    "title": "De cada 100, tres reclaman.",
    "mode": "waffle",
    "segments": [
      { "label": "Sin reclamo", "value": 97, "tone": "text" },
      { "label": "Con reclamo", "value": 3, "tone": "accent" }
    ]
  }
}
```

### 3.21 `ranges`

Barras de rango. Las filas van en `rows` (canónico); `items` se acepta como
alias para no dejar el gráfico vacío. Modos:

- **Rango** (por defecto): `from`–`to` por fila; `marker` o `markers` para
  señalar un valor dentro del rango.
- **Lollipop** (`"mode": "lollipop"`): línea fina con dos marcadores.
- **Gantt**: usa `from`/`to` como posiciones en el eje de tiempo y
  `ticks` para rotular la escala. Si los ticks son años, añade `tickLabels`
  en el mismo orden para evitar el separador de miles (`2,026` → `2026`).

```json
{
  "type": "ranges",
  "copy": {
    "title": "La factura se movió dentro de una banda.",
    "unit": "RD$",
    "min": 0,
    "max": 6000,
    "ticks": [0, 3000, 6000],
    "rows": [
      { "label": "2020", "sub": "mín–máx", "from": 1800, "to": 3400, "marker": 2600 },
      { "label": "2026", "sub": "mín–máx", "from": 3200, "to": 5900, "marker": 4380, "tone": "accent" }
    ]
  }
}
```

### 3.22 `heatmap`

Matriz de intensidad. `columns` son los encabezados; cada fila trae `cells`
(número u objeto `{ value, display, estimate }`). La intensidad usa
`color-mix()` sobre el acento; `estimate: true` deja el borde punteado.

```json
{
  "type": "heatmap",
  "copy": {
    "title": "Dónde se concentra el costo.",
    "rowLabel": "Rubro",
    "columns": ["2020", "2022", "2024", "2026"],
    "rows": [
      { "label": "Combustible", "cells": [42, 61, 88, 96] },
      { "label": "Compras", "cells": [30, 34, 40, 48] },
      { "label": "Pérdidas", "cells": [12, 18, 24, 29] }
    ],
    "note": "Cifras en RD$B; 2026 es estimación."
  }
}
```

### 3.23 `stack`

Pila de capas explicativa (no es un gráfico de datos). Cada capa es una fila
con `label` y `note`; `tone: "base"` pinta la capa de acento y `"plain"` la
neutraliza. Sirve para “qué compone esto”, de arriba hacia abajo.

```json
{
  "type": "stack",
  "copy": {
    "title": "Cuatro capas, una factura.",
    "layers": [
      { "label": "Generación", "note": "52%" },
      { "label": "Transmisión", "note": "9%" },
      { "label": "Distribución", "note": "27%" },
      { "label": "Pérdidas y subsidio", "note": "12%", "tone": "base" }
    ],
    "note": "La capa roja es la que paga el Estado."
  }
}
```

### 3.24 `figures`

Dos o tres siluetas dibujadas a la misma escala; la altura es el dato. `shape`:
`tower`, `arch` o `block`. `year` va bajo la línea de base; `facts` añade hasta
dos líneas de apoyo. `aside` es una ficha lateral con 2–3 filas numeradas
(`label` + `detail`). El bloque gráfico se mantiene en 470–520 px y la ficha a
20–32 px para que se lean juntos.

```json
{
  "type": "figures",
  "copy": {
    "title": "Dos torres, dos escalas.",
    "unit": "pisos",
    "items": [
      { "label": "Empire State", "value": 100, "display": "100", "year": "1931", "shape": "tower" },
      { "label": "Salesforce Tower", "value": 61, "display": "61", "year": "2018", "shape": "arch", "accent": true }
    ],
    "aside": {
      "title": "El flujo no aguanta.",
      "rows": [{ "label": "Pagan tarde", "detail": "90 días de espera" }]
    }
  }
}
```

### 3.25 `steps`

Escalera de proceso. 4–6 pasos; la altura es ordinal, no magnitud, y el pie debe
declararlo. El último paso va en acento salvo `accentLast: false`. Cada paso
acepta `num`, `label`, `value` (cifra grande) y `detail`.

```json
{
  "type": "steps",
  "copy": {
    "title": "De la compra a la tarifa.",
    "steps": [
      { "label": "Compra", "value": "15.82¢", "detail": "por kWh comprado" },
      { "label": "Pérdidas", "value": "39.2%", "detail": "de lo comprado no se factura" }
    ]
  }
}
```

### 3.26 `growth`

Cono de crecimiento entre dos valores. El lado de cada cuadrado crece con
`√(valor)` para que el área sea honesta. `from`/`to` aceptan `value`, `display` y
`caption`; `periodLabel` rotula el tramo. Si el cuadrado final supera el alto, se
reduce el inicial y se conserva la razón. El pie declara la razón salvo
`scale: false`.

```json
{
  "type": "growth",
  "copy": {
    "title": "El gasto diario se multiplicó por cien.",
    "from": { "value": 500, "display": "RD$500", "caption": "por día" },
    "to": { "value": 50000, "display": "RD$50,000", "caption": "por día" },
    "periodLabel": "4 MESES"
  }
}
```

### 3.27 `plan`

Proyección por etapas. 3–6 etapas con `year`, `label` y `detail`; la altura es
una secuencia, no una magnitud. `allocation` añade una barra de reparto con 2–4
segmentos (`label`, `value`, `display`, `tone`). El total se escribe en la
etiqueta o en `note`.

```json
{
  "type": "plan",
  "copy": {
    "title": "Treinta meses para tener caja positiva.",
    "stages": [
      { "year": "2026", "label": "Piloto", "detail": "Validación con clientes" },
      { "year": "2027", "label": "Ventas", "detail": "Primer equipo comercial" }
    ],
    "allocation": {
      "label": "Uso de los RD$5M",
      "segments": [
        { "label": "Producto", "value": 55, "tone": "accent" },
        { "label": "Ventas", "value": 30, "tone": "muted" }
      ]
    }
  }
}
```

### 3.28 `sync` (dos paneles alineados)

Dos series con **unidades o escalas distintas** a lo largo del mismo tiempo.
Nunca se dibujan en un eje dual: van en dos paneles apilados, cada uno con su
propio `min`/`max` y sus `ticks`, y comparten el mismo eje de años. Una banda y
un punto por panel marcan el mismo año en ambos.

```json
{
  "type": "sync",
  "copy": {
    "title": "Crecimiento y deuda, año por año.",
    "sub": "PIB real anual y deuda consolidada como % del PIB, 2000–2025. Dos escalas propias y un mismo eje de años.",
    "labels": ["2000", "2001", "2025"],
    "focus": 2,
    "stepMs": 600,
    "panels": [
      {
        "label": "Crecimiento real del PIB, variación anual (%)",
        "shortLabel": "PIB real",
        "type": "bars",
        "values": [4.65, 2.47, 2.35],
        "min": -10, "max": 15, "ticks": [-10, 0, 10],
        "decimals": 2, "signed": true, "unit": "%"
      },
      {
        "label": "Deuda pública consolidada (% del PIB)",
        "shortLabel": "Deuda",
        "type": "line",
        "values": [18.2, 19.76, 57.93],
        "min": 0, "max": 80, "ticks": [0, 20, 40, 60, 80],
        "decimals": 2, "unit": "%"
      }
    ]
  }
}
```

- `panels`: exactamente dos; `type` es `bars` o `line`. `values` tiene una
  entrada por `labels`; `label` es el título del panel y `shortLabel` la
  etiqueta corta del marcador. `min`/`max` son obligatorios.
- `focus`: índice del año que se ve en el estado estático (reduced motion / QA).
- `stepMs` (600 por defecto): ritmo del recorrido anual. `loop: true` repite
  tras `holdMs` (2200 por defecto); sin `loop`, el recorrido es una sola pasada
  y termina en el último año.
- `signed: true` antepone `+` a los positivos (para variaciones); `decimals`
  fija decimales; `unit` se pega al valor (`%` por defecto).
- El SVG tiene `max-width: 1000px`; el texto del gráfico se dimensiona para
  leerse a ≥12 px efectivos a 1366×768.
- No lleva `copy.note` posterior: la aclaración de corte o método va en `sub` o
  en `footnote`.

---

## 4. Fuentes

```json
{
  "id": "MEM-2026",
  "org": "MEM",
  "title": "Informe de desempeño del sector eléctrico",
  "url": "https://...",
  "period": "ene–ago 2026",
  "cut": "31 ago 2026",
  "accessed": "30 nov 2026",
  "unit": "GWh",
  "geography": "República Dominicana",
  "formula": "Suma de compras del MEM",
  "confidence": "A",
  "notes": "Serie revisada el 15 nov 2026."
}
```

Reglas:

- `id` único; se referencia desde `slide.source`.
- `confidence`: A oficial verificable, B oficial parcial, C prensa seria,
  D estimación.
- Toda lámina con cifras debe tener `source` o `footnote`.
- El build falla si una lámina referencia un `id` inexistente.
- `FUENTES.md` calcula la cobertura y las láminas de cada fuente.

---

## 5. Comandos

```bash
# 1. Crear carpeta numerada + spec + HTML inicial
npm run deck:new -- sector-salud "Racionalítico — Salud RD (2019–2026)" \
  --period "2019–2026" --emission 2026-12-17 --status draft

# 2. Editar decks/00X-sector-salud/deck.json y reconstruir
npm run deck:build -- 006

# 3. Validar estructura y cross-check con el spec
npm run deck:check -- 006

# 4. QA de overflow + capturas
npm run deck:qa -- 006 --shots 1,4,last

# 5. Emitir y corregir
npm run deck:issue -- 006 --date 2026-12-17 --platform YouTube --url ...
npm run deck:revise -- 006 --note "Ajuste de cifra" --slides 14
```

El resolvedor acepta número (`006`), slug (`sector-salud`) o rutas. Sin
`package.json`, los scripts funcionan igual con `node
.opencode/skills/dd-presentation-racionalitico/scripts/...`.

---

## 6. Extender el sistema

1. El componente nace en el deck canónico y se documenta en
   `design-system.md` y `slide-snippets.md`.
2. Se añade un renderer en `scripts/lib/renderers.mjs`.
3. Se agrega el tipo a `SLIDE_TYPES` (`scripts/lib/spec.mjs`) y al schema.
4. Se prueba con un deck demo a 1366×768 y 1920×1080, dark y light.
5. Si el componente es genérico, se queda en el canónico. No se bifurca por
   tema.

### 3.24 `map`

Mapa mundi equirectangular con puntos geolocalizados. La tierra es Natural Earth
110m (dominio público) proyectada a `viewBox 0 0 1000 420`; los puntos se
declaran con `lon`/`lat` y se numeran en el orden del array. `share` y `note`
alimentan la leyenda lateral. La animación es un *ping* sobre el punto acento,
no un flujo en bucle.

```json
{
  "type": "map",
  "copy": {
    "title": "Por un estrecho de **39 km** pasa **26%** del petróleo marítimo.",
    "sub": "Estrecho de Hormuz, 2025.",
    "points": [
      { "label": "Malacca", "share": "23.2 mb/d · 29%", "lon": 101.5, "lat": 2.5 },
      { "label": "Hormuz", "detail": "39 km", "share": "20.9 mb/d · 26%", "note": "2T2026: 4.9 mb/d (−77%)", "lon": 56.5, "lat": 26.6, "accent": true }
    ],
    "scale": "Participación sobre 79.8 mb/d de comercio marítimo."
  }
}
```

`view: [x, y, w, h]` recorta el `viewBox` para acercar una región; los paths ya
están proyectados, así que no hay que regenerarlos.

**Países y punto propio.** Para dar contexto geográfico sin convertirlo en una
coropleta, `copy.countries` rotula países con un punto pequeño y
`copy.home` marca un punto propio con un pulso infinito:

```json
{
  "countries": [
    { "label": "Rusia", "lon": 90, "lat": 62, "dx": 0, "dy": 9, "anchor": "middle" },
    { "label": "Arabia Saudita", "lon": 45, "lat": 24, "dx": -8, "dy": 8, "anchor": "end", "leader": true }
  ],
  "home": { "label": "RD", "lon": -69.9, "lat": 18.5, "dx": 9, "dy": 3, "anchor": "start" }
}
```

- `dx`/`dy` desplazan la etiqueta respecto al punto; `anchor` es
  `start`, `middle` o `end`. `label` acepta `\n` para dos líneas y
  `lineHeight` ajusta el interlineado.
- `leader: true` dibuja un conector fino cuando la etiqueta se separa del punto
  (útil en el cluster de Medio Oriente).
- `home` usa el acento y es el **único bucle** de la lámina: el ping del cuello
  acento es de una sola pasada.
- Los países se rotulan en `--text-sec` con halo del fondo; no compiten con los
  números de los cuellos.

### 3.25 `flows`

Cuatro o más flujos horizontales con grosor proporcional al valor. Se conserva
para decks que quieran comparar volúmenes, pero **no** es la lámina de cuellos de
botella: ahí se usa `map`. `items[].label`, `value`, `display`, `share` y
`accent`; `maxThick`/`minThick` controlan el rango.

### 3.26 `toy`

Segmento noir obligatorio de la apertura. Tres variantes, todas sin rojo, sin
kicker y sin footline; se invierten con el tema:

| Variante | Tecla canónica | Copy |
|---|---|---|
| `manifesto` | `¬` (05) | `hero`, `heroDim` y `lines`: “Yo toy' jalto.” + cuatro líneas. |
| `lie` | `§` (06) | `title`, `titleLead`, `titleDim`, `sub`, `steps[]` y `close`/`closeDim`. |
| `posttruth` | `j` (07) | `title`, `titleLead`, `titleDim`, `sub`, `stats[]` y `close`/`closeDim`. |

```json
{
  "type": "toy",
  "copy": {
    "variant": "posttruth",
    "title": "La posverdad no miente,",
    "titleLead": "",
    "titleDim": "te enseña lo que ya crees verdad.",
    "sub": "No hace falta inventarlo todo. Basta con darte la razón: repetir lo que ya crees y descartar lo que te contradice.",
    "stats": [
      { "value": "6×", "text": "más rápido se difunde una noticia falsa que una verdadera (MIT, Science, 2018)." },
      { "value": "70%", "text": "más probable es que se comparta una noticia falsa que una verdadera (mismo estudio)." },
      { "value": "85%", "text": "de las personas dice preocuparle la desinformación en línea (UNESCO/Ipsos, 2023)." }
    ],
    "close": "Una mentira se desmiente con un dato.",
    "closeDim": "Tu sesgo de confirmación la hace verdad."
  }
}
```

- El titular se compone en **dos líneas**: `title` + `titleLead` en la primera y
  `titleDim` en la segunda, atenuada. Si `titleLead` está vacío, no deja espacio.
- `stats` se pinta en tres columnas, con la cifra grande y la explicación debajo.
- `close` + `closeDim` cierran la lámina: la primera frase en tinta, el remate
  atenuado.
- Va siempre después de `lie` y antes del contenido. `new-deck.mjs` la crea;
  `check-deck.mjs` la exige.
