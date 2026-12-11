# Biblioteca visual — estilos, gráficos, animaciones y assets

Catálogo único para que cualquier deck —actual o futuro— se vea como parte del
mismo sistema. No reemplaza a `design-system.md` ni a `chart-library.md`: los
resume en recetas copiables y fija el orden de consulta.

**Orden de consulta**

1. ¿Qué pregunta responde la lámina? → `chart-library.md` §1.
2. ¿Cómo se ve y se mide? → este archivo, §1–§4.
3. ¿Qué movimiento lleva? → este archivo, §5.
4. ¿Ya existe una figura o asset? → este archivo, §6.
5. ¿Detalle de implementación? → `design-system.md` y `deck-spec.md`.

---

## 1. Paleta

El sistema es **monocromo + un solo rojo**. Nunca se introducen verdes, azules,
degradados ajenos ni una segunda familia de color.

| Token | Dark (default) | Light | Uso |
|---|---|---|---|
| `--accent` | `#E52421` | `#E52421` | Rellenos, barras, énfasis grande |
| `--accent-text` | `#F04A47` | `#D61F1C` | Texto pequeño acentuado (AA) |
| `--text` | `#F9F9F9` | `#111111` | Texto principal |
| `--text-sec` | `#EAEAEA` | `#181818` | Texto secundario |
| `--muted` | `#82828B` | `#55555B` | Ejes, footnotes, metadatos |
| `--bg` | `#111111` | `#F9F9F9` | Fondo |
| `--surface` | `#181818` | `#F2F2F2` | Botones, fondos de barra |
| `--elevated` | `#222222` | `#EAEAEA` | Rieles, barras neutras |
| `--border` | `#2A2A2E` | `#DCDCDC` | Bordes (nunca texto) |
| `--map-neutral` | `#55555F` | `#A3A3AB` | Haití en el mapa |

Reglas:

- El rojo de marca se reserva para **una** idea por lámina: la barra que importa,
  el total, la última línea del método, el dato señalado.
- Para texto pequeño acentuado usar `--accent-text`; para títulos y cifras
  grandes, `--accent`.
- El tema oscuro es el **default**. Todo deck abre en `data-theme="dark"`;
  el light es una variante completa que se alterna con `T`.

---

## 2. Márgenes, rejilla y aire

| Token / clase | Valor | Uso |
|---|---|---|
| `--stage-max` | `1120px` | Láminas narrativas |
| `--stage-max-wide` | `1200px` | Láminas de datos |
| Excepción mapa | `1400px` | Solo la lámina del mapa |
| `--space-1` … `--space-6` | `6, 12, 18, 26, 36, 48px` | Separación vertical |
| `--graphic-gap` | `clamp(22px, 3.4vh, 36px)` | Aire antes de un gráfico |
| `--radius-panel` | `14px` | Tarjetas y paneles |
| `.stage` | centrado | Láminas narrativas |
| `.stage--data` | alineado a la izquierda | Título + tabla/gráfico |
| `.split` | `1.25fr / 0.75fr` | Texto + figura |

Reglas:

- **Una idea por lámina:** titular, una bajada, 1–3 datos y fuente.
- Los bloques de datos llevan `margin-top: var(--space-5)` respecto al subtítulo.
- Si una lámina se ve apretada, sube el `gap`; no reduzcas la letra.
- No mezcles un titular centrado con una tabla pegada al borde izquierdo.
- Fondos de color, a sangre completa (`.slide--panel`).

---

## 3. Tipografía

| Token | Valor | Uso |
|---|---|---|
| `--fs-title` | `clamp(1.75rem, 3.1vw, 2.65rem)` | Titular |
| `--fs-sub` | `clamp(.95rem, 1.25vw, 1.08rem)` | Bajada |
| `--fs-body` | `clamp(.92rem, 1.1vw, 1rem)` | Cuerpo |
| `--fs-foot` | `.76rem` | Fuente al pie (excepción al piso) |
| `--lh-title` | `1.1` | Interlínea de titular |
| `--lh-body` | `1.45` | Interlínea de lectura |
| `--measure-title` | `30ch` | Ancho del titular |
| `--measure-sub` | `84ch` | Ancho de la bajada |

- Piso de legibilidad: **12 px a 1366×768** para todo texto funcional.
  Fuentes al pie y chrome son la única excepción.
- Sin kickers, eyebrows ni micro-etiquetas antes del titular.
- Titular → una bajada → datos → fuente. Sin segundo párrafo de conclusión.

---

## 4. Gráficos: receta rápida

La decisión se toma por la pregunta, no por la forma. La tabla completa está en
`chart-library.md` §1. Estas son las recetas mínimas que cubren el 90 % de los
casos.

### 4.1 Barras horizontales — `hbars`

**Pregunta:** ¿quién es mayor y en qué orden?

```json
{
  "type": "hbars",
  "copy": {
    "title": "Tres países, una misma tasa.",
    "max": 70,
    "bars": [
      { "label": "Haití", "value": 68.0, "display": "68.0", "accent": true, "loop": true },
      { "label": "Chile", "value": 5.4, "display": "5.4" }
    ]
  }
}
```

- Ordena de mayor a menor; una sola barra en acento.
- `loop: true` en una sola barra.
- Para 12–15 filas: `compact: true` + `header: true`.

### 4.2 Barras verticales — `bars`

**Pregunta:** ¿cómo cambió cada categoría entre dos momentos?

```json
{
  "type": "bars",
  "copy": {
    "title": "Dos años, dos rubros.",
    "unit": "%",
    "series": ["2020", "2026"],
    "items": [
      { "label": "Hogares", "values": [22, 42], "accent": true },
      { "label": "Comercio", "values": [30, 12] }
    ]
  }
}
```

- Máximo 3 series; base cero; `item.loop: true` en un solo grupo.

### 4.3 Línea — `line`

**Pregunta:** ¿cuál es la tendencia y cuándo cambió?

```json
{
  "type": "line",
  "copy": {
    "title": "La serie no es lineal.",
    "unit": "%",
    "labels": ["2019", "2020", "2021", "2022", "2026"],
    "series": [
      { "label": "Demanda", "values": [10.2, 12.4, 18.1, 22.4, 38.9], "tone": "text" }
    ],
    "threshold": { "value": 30, "label": "umbral" },
    "highlight": 4,
    "pulse": true,
    "endLabels": true
  }
}
```

- 4+ puntos. `pulse: true` es el único bucle.
- Máximo 3 series; tonos `text`, `muted`, `accent`, `faint`.
- Para dos o tres umbrales: `thresholds: [{ "value": 50, "label": "50 %" }]`.
- Para rotular solo los extremos: `edgeLabels: true` + `startCaption` y
  `endCaption`. El resto de los valores se calla.

### 4.4 Dona — `donut`

**Pregunta:** ¿qué parte de un todo es una cifra?

```json
{
  "type": "donut",
  "copy": {
    "title": "Tres de cada cien reclaman.",
    "items": [
      { "value": 97, "total": 100, "label": "sin reclamo", "accent": false },
      { "value": 3, "total": 100, "label": "con reclamo" }
    ]
  }
}
```

- Máximo 3 donas por lámina; el arco se anima con `.donut-seg`.

### 4.5 Cascada — `waterfall`

**Pregunta:** ¿qué contribuyó al cambio?

```json
{
  "type": "waterfall",
  "copy": {
    "title": "De dónde sale la diferencia.",
    "unit": " pp",
    "items": [
      { "label": "2019", "value": 12.8, "type": "start" },
      { "label": "Demanda", "value": 9.4 },
      { "label": "Pérdidas", "value": -3.2 },
      { "label": "2026", "value": 25.1, "type": "total", "loop": true }
    ]
  }
}
```

- Empieza y termina en totales; `loop: true` solo en el total.

### 4.6 Timeline — `timeline`

**Pregunta:** ¿cuándo ocurrió cada hito?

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

- Máximo 6 hitos; el último lleva anillo salvo `ring: false`.
- Para ubicar fechas en un eje continuo: `mode: "axis"` con `from`, `to`,
  `ticks` y `events[].at`. La posición del hito es su fecha; el eje puede
  rotular cada año y el hito no tiene que caer sobre la marca.

### 4.7 KPI — `metrics`

**Pregunta:** ¿cuál es la cifra que ordena la historia?

```json
{
  "type": "metrics",
  "copy": {
    "title": "Tres cifras que **ordenan** la historia.",
    "items": [
      { "label": "Base", "value": "12.4", "unit": "%", "sub": "2020" },
      { "label": "Pico", "value": "40.2", "unit": "%", "sub": "2025", "accent": true }
    ]
  }
}
```

- Máximo 4 cifras; una sola en acento.

### 4.8 Mapa — `map` o asset compartido

**Pregunta:** ¿dónde ocurre físicamente?

- Usa la base `assets/shared/map-la-espanola.svg` (sin flechas) siempre que
  necesites la isla.
- Añade `assets/shared/map-la-espanola-choques.svg` solo si las flechas
  explican el argumento (001, lámina 12).
- En `raw`, copia el bloque SVG; no lo redibujes.

### 4.9 Declaración — `statement`

**Pregunta:** ¿qué dice el dato, sin gráfico?

```json
{
  "type": "statement",
  "copy": {
    "lines": [
      { "text": "Un relato se repite.", "tone": "dim" },
      "Un dato se verifica.",
      "El dato vence al relato."
    ]
  }
}
```

- La última línea va en rojo (`accentLast` por defecto).
- Es la forma canónica del Método (03) y de la prescripción de cierre.

### 4.10 Siluetas a escala — `figures`

**Pregunta:** ¿cuánto ocupa cada cosa en la misma escala física?

```json
{
  "type": "figures",
  "copy": {
    "title": "Dos torres, dos escalas.",
    "unit": "pisos",
    "items": [
      { "label": "A", "value": 100, "display": "100", "year": "1931", "shape": "tower",
        "facts": ["Costo RD$472M", "Listo en ~1 año"] },
      { "label": "B", "value": 61, "display": "61", "year": "2018", "shape": "arch",
        "accent": true, "facts": ["Costo RD$1.4B", "Listo en ~6 años"] }
    ],
    "aside": {
      "title": "El flujo no aguanta.",
      "rows": [{ "label": "Pagan tarde", "detail": "90 días de espera" }]
    }
  }
}
```

- Dos o tres siluetas; todas comparten escala y línea de base.
- `shape`: `tower`, `arch` o `block`; la altura es el dato.
- `aside` es opcional: 2–3 filas numeradas para probar la tesis.
- El bloque gráfico usa 470–520 px y la ficha lateral queda a 20–32 px.
- La animación es una subida (`scaleY`) desde la base; nunca un trazo
  incompleto.

### 4.11 Cono de crecimiento — `growth`

**Pregunta:** ¿cuánto creció una cifra y cuánto pesa el salto?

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

- Un solo salto por lámina; el área del cuadrado representa el valor.
- El lado crece con `√(v2/v1)`; si el cuadrado final supera el alto, se reduce
  el inicial y se conserva la razón.
- El pie declara la razón (`Áreas a escala · ×100`) salvo `scale: false`.

### 4.12 Escalera de proceso — `steps`

**Pregunta:** ¿qué pasos ordenan un proceso?

```json
{
  "type": "steps",
  "copy": {
    "title": "Cinco preguntas antes de creer una cifra.",
    "steps": [
      { "label": "Fuente", "detail": "¿Quién lo dice y con qué método?" },
      { "label": "Unidad", "detail": "¿Pesos, dólares o millones?" }
    ]
  }
}
```

- 4–6 pasos; el último en acento salvo `accentLast: false`.
- La altura es ordinal: el pie lo declara (“alturas = secuencia, no magnitud”).
- `value` es opcional: una cifra grande dentro del paso, con `detail` debajo.

### 4.13 Proyección por etapas — `plan`

**Pregunta:** ¿cómo se llega a la meta por etapas y a qué costo?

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
        { "label": "Ventas", "value": 30, "tone": "muted" },
        { "label": "Operaciones", "value": 15, "tone": "faint" }
      ]
    }
  }
}
```

- 3–6 etapas; la altura es secuencia, no magnitud.
- `allocation` reparte el monto o el uso en 2–4 segmentos; declara el total en
  la etiqueta.

### 4.14 Waffle con glifo — `dots`

**Pregunta:** ¿de cada 100, cuántos caen en cada grupo?

```json
{
  "type": "dots",
  "copy": {
    "title": "Casi la mitad no ha empezado.",
    "mode": "waffle",
    "glyph": "window",
    "segments": [
      { "label": "implementando", "value": 21, "tone": "text" },
      { "label": "no ha comenzado", "value": 49, "tone": "accent" },
      { "label": "en proceso", "value": 30, "tone": "faint" }
    ]
  }
}
```

- 100 celdas exactas; `glyph: "window"` dibuja una ventana y da textura de
  ledger.
- Las celdas del waffle crecen a 18–26 px; no se confunden con los puntos de
  unidad.

---

## 5. Animaciones

La animación explica; no decora. **Máximo un bucle por lámina.** Si el
movimiento no ayuda a entender el dato, se quita.

### 5.1 Clases de entrada

| Clase | Efecto | Duración | Variable |
|---|---|---|---|
| `.anim` | fade + `translateY(12→0)` | .4 s | — |
| `.d1` / `.d2` | delay .07 / .14 s | — | — |
| `.svg-bar` | `scaleY(0→1)` | .7 s | `--d` |
| `.svg-hbar` | `scaleX(0→1)` | .75 s | `--d` |
| `.svg-line` | `stroke-dashoffset 1400→0` | 1.1 s | `--d` |
| `.anim-pop` | `scale(0→1)` con rebote | .45 s | `--d` |
| `.donut-seg` | arco `0→--len` | 1.05 s | `--len`, `--d` |
| `.glass-water` | agua sube | 1.25 s | `--d` |
| `.dumb-dot` | pop con posición preservada | .4 s | auto |

### 5.2 Bucles permitidos

| Clase | Efecto | Duración | Variable |
|---|---|---|---|
| `.pulse-ring` | anillo `0.9→2.1`, fade | 3.8 s ∞ | `--delay` |
| `.loop-dash` | guiones fluyen | 4.6 s ∞ | `nth-child` |
| `.loop-glow` | opacidad `.72→1` | 3.6 s ∞ | `--delay` |
| `.glass-surface` | superficie ±1.4 u | 4.8 s ∞ | `--delay` |
| `.unit-drop` | gota respira | 2.6 s ∞ | `--d` |

### 5.3 Combinaciones aprobadas

| Recurso | Entrada | Bucle |
|---|---|---|
| Ranking `hbars` | `--d` .05→.55 s | `loop-glow` en una barra |
| Barras `bars` | `--d` .04→.44 s | `loop-glow` en el pico |
| Línea `line` | trazo 1.1 s | `pulse-ring` en el punto |
| Timeline | `.anim-pop` .05→.35 s | `pulse-ring` en el último |
| Dona | arco .15/.35/.55 s | — |
| Cascada | `.svg-bar` escalonado | `loop-glow` en el total |
| Mapa de choques | puntos `.anim-pop` | `loop-dash` en las flechas |
| Vaso | agua sube | `glass-surface` |
| Factura privada + 3 tarjetas (`.pcy-grid`) | `.anim` .05→.28 s | — |

### 5.4 Reglas

- `--d` escalona **entradas**; `--delay` retrasa **bucles**. No se confunden.
- El bucle se define solo bajo `.slide.active`.
- `A` pausa los bucles; `prefers-reduced-motion` deja todo en estado final.
- El estado final es el dato: la lámina debe leerse en una captura estática.
- Nada de rebotes largos, giros, parallax ni dos bucles compitiendo.

---

## 6. Figuras y assets reutilizables

### 6.1 Assets de marca

| Asset | Uso |
|---|---|
| `assets/brand/isotipo-dark.png` / `isotipo-light.png` | Topbar |
| `assets/brand/logo-white.png` / `logo-black.png` | Cierre (wordmark completo) |
| `assets/brand/toy-jalto-*.svg` | Lockups Toy' Jalto |
| `assets/brand/isotipo-black-and-red.png` | Favicon |

Se embeben como data-URI; el HTML sigue siendo un archivo único.

### 6.2 Assets compartidos

| Asset | Uso |
|---|---|
| `assets/shared/map-la-espanola.svg` | Mapa base, sin flechas |
| `assets/shared/map-la-espanola-choques.svg` | Capa opcional de choques |

### 6.3 Iconos

`assets/icons/` es la biblioteca de línea: **24×24**, trazo **1.75**,
`currentColor`, sin relleno salvo puntos. Hay 30 iconos en comida, energía y
economía. Se inyectan una vez como `<symbol>` y se usan con `<use>`:

```html
<svg class="icon" width="20" height="20" aria-hidden="true">
  <use href="#i-rayo"/>
</svg>
```

```css
.icon {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}
```

Reglas: leer a 20 px, un icono por idea, color por herencia (nunca hex dentro
del SVG) y `aria-hidden` cuando la etiqueta ya está al lado. Catálogo y
manifiesto en `assets/icons/`; se regenera con `npm run icons:build`.

### 6.4 Plantillas de gráfico

`assets/charts/` guarda SVG de arranque con tokens, clases de animación y datos
de ejemplo. Son para una figura `raw` que no justifica un renderer nuevo; si el
patrón se repite, se convierte en renderer.

| Archivo | Figura |
|---|---|
| `bar-horizontal.svg` | Ranking de 3 barras |
| `bar-vertical.svg` | 2 series × 3 grupos |
| `line.svg` | Línea con umbral y punto final |
| `donut.svg` | Dona 97/3 |
| `timeline.svg` | 4 hitos |
| `waterfall.svg` | Base + 2 deltas + total |
| `figures.svg` | Dos siluetas a escala |
| `growth.svg` | Cono con áreas honestas |
| `kpi-strip.svg` | 3 cifras |

Cada plantilla usa `var(--…)` con fallback para que se vea incluso fuera del
deck. Antes de publicar, mide el texto con `--include-svg`.

### 6.5 Cómo insertar una figura

1. Copia el SVG en `slide.html` (tipo `raw`) o crea un renderer si se repite.
2. Conserva `viewBox`, clases de animación y tokens; no cambies colores a mano.
3. Ajusta los datos y verifica la aritmética.
4. Mide el texto renderizado: `npm run legibility:audit -- <deck> --include-svg`.
5. Revisa overflow en 1366×768 y 1920×1080, light y dark.

---

## 7. Constantes que no se tocan

- Apertura: portada → tesis → método → Toy' Jalto → mentira colectiva →
  posverdad.
- Método: “Un relato se repite.” (atenuado) / “Un dato se verifica.” /
  “El dato vence al relato.” (rojo).
- Toy' Jalto: cuatro líneas exactas.
- Cierre: “Piensa. Verifica. Decide.” → logo → fuentes.
- Tema: dark por defecto.
- Una idea por lámina; cada cifra rastreable; piso de 12 px.

---

## 8. QA de una figura nueva

- [ ] Responde una sola pregunta de `chart-library.md` §1.
- [ ] Usa solo tokens de la paleta; un solo acento.
- [ ] El texto renderizado mide ≥ 12 px a 1366×768 (`--include-svg`).
- [ ] Entra en 1366×768 y 1920×1080, light y dark, sin overflow.
- [ ] La animación termina en el dato y se puede pausar.
- [ ] Si el patrón se repite, se convirtió en renderer y se documentó aquí.
