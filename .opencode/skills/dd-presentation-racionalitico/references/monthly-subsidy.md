# Tabla mensual de precio, subsidio y volumen

Guía para la lámina `monthly`: la evolución mes a mes del precio oficial, el
precio sin subsidio, el subsidio por galón, los galones y la cuenta fiscal.
Nació del deck de combustibles (lámina 20) y es el patrón por defecto para
cualquier tema con una serie mensual de precios y subsidios.

## 1. Cuándo usarla

- Hay 6–12 meses y varias columnas relacionadas: precio oficial, precio sin
  subsidio, subsidio unitario, volumen y acumulados.
- La lectura principal es una comparación mes a mes, no una tendencia continua.
- Hace falta que el público vea la cifra exacta y la aritmética.

Si solo hay 2–3 meses o una sola serie, usa `table` o `line`. Si la idea es
“cuánto pesa cada parte”, usa `sharebar` o `stackbar`.

## 2. Modelo de datos

El renderer `monthly` se alimenta de `copy.groups`, `copy.months` y
`copy.total`. Cada columna tiene una `key`; cada mes trae una propiedad con esa
`key`.

```json
{
  "type": "monthly",
  "copy": {
    "title": "La gasolina mes a mes: **lo que costó no pagarla.**",
    "sub": "Precio oficial, precio sin subsidio y subsidio por galón.",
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
        "month": "Oct",
        "officialRegular": "317.50",
        "officialPremium": "358.10",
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
    "insight": "Octubre: la regular debía costar ***RD$373.15***."
  },
  "checks": [
    { "left": ["officialRegular", "subsidyRegular"], "right": "withoutRegular", "tolerance": 0.02 }
  ],
  "validation": {
    "vary": ["gallons"],
    "total": { "columns": ["gallons", "monthly"], "tolerance": 0.2 }
  }
}
```

Convención de `key` usada en combustibles:

| Bloque | Keys |
|---|---|
| Precio oficial | `officialRegular`, `officialPremium` |
| Precio sin subsidio | `withoutRegular`, `withoutPremium` |
| Subsidio por galón | `subsidyRegular`, `subsidyPremium` |
| Cuenta fiscal | `gallons`, `monthly`, `cumulative` |

Puedes cambiar los nombres; lo que no cambia es que cada `key` exista en todos
los meses y que `checks`/`validation` apunten a esas keys.

## 3. Fuentes y reglas de cálculo

### 3.1 Galones mensuales

- Fuente primaria: DGII, *Volumen de hidrocarburos gravados*. Publica un XLSX
  por año en `dgii.gov.do/estadisticas/hidrocarburos/`.
- Usa los meses observados. **Nunca** rellenes la columna con un promedio diario
  fijo (`bpd × 42 × días`): así enero y octubre salen casi iguales y la tabla
  miente.
- Si faltan meses, proyéctalos con la estacionalidad del año anterior:
  `participación nov–dic del año previo × ene–oct del año actual`. Marca el mes
  con `*` y explica el método en `footnote`.
- El total anual es `observado + proyectado`; si la suma de los meses redondeados
  difiere en 0.1, usa una tolerancia de 0.2 en `validation.total`.

### 3.2 Precios oficiales

- Fuente: avisos semanales del MICM (PDF y notas de prensa).
- Elige **una semana de referencia por mes**. Regla por defecto: la semana de
  mayor subsidio del mes, porque muestra el costo real de mantener el precio.
  Dilo en `footnote` y en `notes`.
- No mezcles el precio de una semana con el promedio del mes sin advertirlo.
- Si el mes tiene un cambio de precio, la fila usa el precio de la semana de
  referencia, no el de cierre.

### 3.3 Precio sin subsidio

- `precio sin subsidio = precio oficial + apoyo por galón`.
- Si no hubo apoyo, coincide con el oficial y el subsidio va como `—`.
- Etiqueta la columna como “Precio sin subsidio” y, si ayuda, “debería costar”.
  Evita “precio real”: es ambiguo y sugiere que el oficial no existe.

### 3.4 Premium

- MICM no publica una serie mensual de subsidio por octanaje.
- Estima la premium con la brecha de paridad y el diferencial impositivo
  (~RD$11.3/gal en combustibles), y ancla los meses con apoyo publicado.
- Declara en `footnote` qué meses son estimación y cuáles están anclados.

### 3.5 Cuenta fiscal

- El subsidio del mes y el acumulado cubren **todos los combustibles**, no solo
  la gasolina.
- No multipliques los galones totales por el subsidio de la gasolina: son dos
  universos distintos.
- La asignación mensual suele ser una estimación reconciliada con los
  acumulados oficiales; dilo en `footnote`.

## 4. Aritmética declarada

`check-deck.mjs` valida lo que el spec declare:

```json
"checks": [
  { "left": ["officialRegular", "subsidyRegular"], "right": "withoutRegular", "tolerance": 0.02 },
  { "left": ["officialPremium", "subsidyPremium"], "right": "withoutPremium", "tolerance": 0.02 }
],
"validation": {
  "vary": ["gallons"],
  "total": { "columns": ["gallons", "monthly"], "tolerance": 0.2 }
}
```

- `checks`: la suma de `left` debe igualar `right`. Los meses con `—` se omiten.
- `validation.vary`: falla si la columna no cambia entre meses. Es el
  guardarraíl contra el promedio fijo.
- `validation.total`: la suma de los meses debe acercarse al total declarado.

## 5. Copy y presentación

- Una fila por mes, 12 filas máximo. Si hay más, parte la serie o usa `line`.
- Resalta **un** mes: el pico (`peak`) o el corte (`now`). Proyecciones en
  cursiva (`projected`).
- El remate (`insight`) explica la lectura principal con 1–2 cifras, no repite
  la tabla.
- El `footnote` cubre: proyecciones, fuente de galones, definición de “sin
  subsidio”, límite de la premium y separación de la cuenta fiscal.
- No uses “plata” ni jerga. Español es-DO directo.

## 6. QA específico

- [ ] La columna de volumen varía mes a mes y coincide con la fuente.
- [ ] `official + subsidy = withoutSubsidy` en todos los meses con apoyo.
- [ ] El total anual cuadra con la suma (tolerancia por redondeo).
- [ ] El mes pico está resaltado y es realmente el mayor.
- [ ] Proyecciones marcadas y explicadas.
- [ ] La cuenta fiscal no se presenta como subsidio de la gasolina.
- [ ] Cabe en 1366×768 y 1920×1080, light y dark, sin overflow.
- [ ] No quedan cifras viejas en HTML, `guion.md`, `FUENTES.md` ni CSV.

## 7. Ejemplo vivo

`decks/002-combustibles-en-rd/deck.json`, lámina `u` (20): 12 meses, 10 columnas, total
anual, octubre resaltado y septiembre/octubre/noviembre anclados a apoyos
publicados. Es la referencia para copiar el patrón, no las cifras.
