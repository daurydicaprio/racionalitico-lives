# Notas de cálculo — serie anual 2019–2026 y equivalencias del subsidio

Archivos:

- `serie-anual-2019-2026.csv`
- `serie-mundial-2017-2026.csv`
- `obras-equivalentes.csv`

## Serie anual

| Columna | Fuente | Regla |
|---|---|---|
| `gasolina_premium_rd_gal` | MICM | Precio de cierre de año; 2026: semana 28 nov–4 dic. |
| `gasolina_regular_rd_gal` | MICM | Precio de cierre de año; 2026: semana 28 nov–4 dic. |
| `wti_us_bbl` | EIA, Cushing WTI spot | Promedio anual; 2026: promedio ene–oct (87.02), igual que la serie mundial. |
| `tc_rd_us` | BCRD | Promedio anual; 2026: tipo de cambio de la semana 28 nov–4 dic (60.21). |
| `gasolina_refinada_us_gal` | EIA, U.S. Gulf Coast regular spot | Promedio anual; 2026: promedio ene–oct (3.031). |
| `costo_producto_rd_gal` | Cálculo propio | `gasolina_refinada_us_gal × tc_rd_us`. |
| `costo_sobre_precio` | Cálculo propio | `costo_producto_rd_gal ÷ gasolina_regular_rd_gal`. |
| `prima_pct` | Cálculo propio | `(gasolina_refinada_us_gal × 42 ÷ wti_us_bbl − 1) × 100`. |

### Verificación

- Premium 2019→2026: `362.10 ÷ 231.20 − 1 = 56.6%`.
- Regular 2019→2026: `317.50 ÷ 216.30 − 1 = 46.8%`.
- 2019: `1.701 × 51.25 = 87.18`; `87.18 ÷ 216.30 = 40.3%`.
- 2022: `2.949 × 55.09 = 162.46`; `162.46 ÷ 274.50 = 59.2%`.
- 2026: `3.031 × 60.21 = 182.50`; `182.50 ÷ 317.50 = 57.5%`.
- Prima 2026: `3.031 × 42 = 127.30`; `127.30 ÷ 87.02 − 1 = 46.3%`.
- Prima 2019: `1.701 × 42 = 71.44`; `71.44 ÷ 56.99 − 1 = 25.4%`.

El costo de 2026 (RD$182.50) queda 2% por encima del PPI oficial de la semana
(RD$178.99) porque el spot promedio ene–oct no incluye el repunte de noviembre.
La columna sirve para comparar la estructura del costo, no para sustituir el PPI.

### Límites

- El spot del Golfo es un proxy FOB del producto refinado; excluye fletes,
  seguros, impuestos y márgenes locales.
- Los precios de gasolina son de cierre de año, no promedios anuales. La
  comparación con promedios de crudo y dólar es de orden de magnitud.
- 2026 no tiene promedio anual de WTI ni de tipo de cambio: se usa la referencia
  de la última semana.

## Serie mundial 2017–2026 (barril vs producto refinado)

Archivo: `serie-mundial-2017-2026.csv`. Alimenta la lámina 14.

| Columna | Fuente | Regla |
|---|---|---|
| `wti_us_bbl` | EIA, Cushing WTI spot (FRED `DCOILWTICO`) | Promedio anual de cotizaciones diarias; 2026: ene–oct. |
| `refinada_us_gal` | EIA, U.S. Gulf Coast regular spot (FRED `AGASUSGULF`) | Promedio anual; 2026: ene–oct. |
| `refinada_us_bbl` | Cálculo propio | `refinada_us_gal × 42`. |
| `prima_pct` | Cálculo propio | `(refinada_us_bbl ÷ wti_us_bbl − 1) × 100`. |
| `tc_rd_us` | BCRD; 2017–2018, Banco Mundial (`PA.NUS.FCRF`) | Promedio anual. 2017: 47.53; 2018: 49.51. |

### Verificación

- 2017: `1.602 × 42 = 67.28`; `67.28 ÷ 50.80 − 1 = 32.4%`.
- 2022: `2.949 × 42 = 123.86`; `123.86 ÷ 94.90 − 1 = 30.5%`.
- 2026: `3.031 × 42 = 127.30`; `127.30 ÷ 87.02 − 1 = 46.3%`.
- Prima promedio 2017–2025: `27.2%`. Prima 2026: `46.3%`.
- Prima promedio 2017–2026: `29.1%`.

### Límites

- El spot del Golfo es un proxy FOB del producto refinado; excluye fletes,
  seguros, impuestos y márgenes locales. No es el precio exacto de importación
  de RD, pero sí la referencia pública más cercana y comparable.
- La prima incluye margen de refinación, fletes y estrechez de producto; no es
  un arancel ni un impuesto fijo. Varía con cada choque.
- Se usa WTI para mantener una sola referencia en el deck (MICM también cita
  WTI) y porque el spot del Golfo se cotiza contra el crudo estadounidense.
  Contra Brent, la prima 2017–2025 promedia 18.9% y la de 2026, 32.1%.
- 2026 es parcial: WTI y gasolina, ene–oct. No se compara con el cierre de
  noviembre para no mezclar promedio con spot.

## Serie mensual 2026 (apertura)

Archivos: `serie-mensual-2026.csv` y `precios-locales-2026.csv`. Alimentan la
lámina 06, que abre la sección «El precio».

| Columna | Fuente | Regla |
|---|---|---|
| `wti_us_bbl` | EIA, Cushing WTI spot | Promedio mensual, enero–octubre 2026. |
| `refinada_us_gal` | EIA, U.S. Gulf Coast regular spot | Promedio mensual, enero–octubre 2026. |
| `refinada_us_bbl` | Cálculo propio | `refinada_us_gal × 42`. |
| `prima_pct` | Cálculo propio | `(refinada_us_bbl ÷ wti_us_bbl − 1) × 100`. |
| `premium_rd_gal` / `regular_rd_gal` | MICM | Precio oficial al inicio de 2026 y en la semana 28 nov–4 dic. |

### Verificación

- Enero: `2.050 × 42 = 86.10`; `86.10 ÷ 60.04 − 1 = 43.4%`.
- Octubre: `3.341 × 42 = 140.32`; `140.32 ÷ 102.07 − 1 = 37.5%`.
- Enero→octubre: WTI `102.07 ÷ 60.04 − 1 = 70.0%`; refinada
  `140.32 ÷ 86.10 − 1 = 63.0%`.
- Premium RD: `362.10 ÷ 290.10 − 1 = 24.8%`; regular
  `317.50 ÷ 272.50 − 1 = 16.5%`.

### Límites

- Son promedios mensuales, no la cotización de una semana específica. El
  precio local es el precio oficial congelado, no un promedio mensual.
- La comparación mezcla el promedio internacional enero–octubre con el precio
  local de la semana del 27 de noviembre; sirve para mostrar la dirección y la
  magnitud, no para calcular un subsidio exacto.
- La brecha entre el producto refinado y el precio local incluye impuestos,
  márgenes de comercialización y subsidio; no es toda subsidio.

## Equivalencias del subsidio

Subsidio de referencia: **RD$46,145M** acumulados al 27 nov 2026 (MICM).

Método: cada obra se lleva a **RD$ de 2026** antes de dividir.

- Obras en pesos: `costo_2026 = costo_nominal × (IPC 2026 ÷ IPC del año)`,
  con el IPC nacional del BCRD (base oct 2019–sep 2020 = 100), promedio anual;
  2026 = promedio ene–oct (139.594).
- Obras en dólares: `costo_2026 = costo_usd × (CPI EE.UU. 2026 ÷ CPI del año) × 60.21`,
  con el CPI-U del BLS (2026 = promedio ene–oct, 332.401) y el tipo de cambio
  de la semana 28 nov–4 dic (60.21).

`veces_subsidio_2026 = 46,145 ÷ costo_2026_rd_m`.

| Obra | Año | Nominal | RD$ de 2026 | Veces |
|---|---:|---:|---:|---:|
| Metro L1 | 2009 | US$750M | 69,957 | 0.66× |
| Teleférico L1 | 2018 | US$60.7M | 4,838 | 9.5× |
| Túnel Luperón | 2026 | RD$3,300M | 3,300 | 14.0× |
| UASD Santo Domingo Este | 2026 | RD$1,615M | 1,615 | 28.6× |
| UASD Cotuí | 2025 | RD$1,227M | 1,284 | 35.9× |
| Paseo 30 de Mayo | 2013 | RD$253M | 418 | 110.4× |
| Escuela promedio | 2025 | RD$78M | 81.6 | 565× |
| UASD Neiba | 2026 | RD$783M | 783 | 58.9× |
| UASD Santiago Rodríguez | 2026 | RD$684M | 684 | 67.5× |

### Factores de ajuste

- RD 2013 → 2026: `139.594 ÷ 84.472 = 1.6526`.
- RD 2025 → 2026: `139.594 ÷ 133.426 = 1.0462`.
- EE.UU. 2009 → 2026: `332.401 ÷ 214.565 = 1.5492`.
- EE.UU. 2018 → 2026: `332.401 ÷ 251.100 = 1.3237`.
- Tipo de cambio: RD$60.21/US$ (MICM/BCRD, semana 28 nov–4 dic 2026).

### Verificación

- Metro L1: `750 × 1.5492 × 60.21 = 69,957`; `46,145 ÷ 69,957 = 0.66`.
- Teleférico L1: `60.7 × 1.3237 × 60.21 = 4,838`; `46,145 ÷ 4,838 = 9.5`.
- Túnel Luperón: `46,145 ÷ 3,300 = 14.0`.
- UASD SDE: `46,145 ÷ 1,615 = 28.6`.
- UASD Cotuí: `1,227 × 1.0462 = 1,284`; `46,145 ÷ 1,284 = 35.9`.
- Paseo 30 de Mayo: `253 × 1.6526 = 418`; `46,145 ÷ 418 = 110.4`.
- Escuela promedio: `78 × 1.0462 = 81.6`; `46,145 ÷ 81.6 = 565`.
- UASD Neiba: `46,145 ÷ 783 = 58.9`.
- UASD Santiago Rodríguez: `46,145 ÷ 684 = 67.5`.

### Lectura de costo de oportunidad

El mismo monto alcanza para **una** de estas tres cosas, no para las tres:

- `46,145 ÷ 81.6 = 565` escuelas promedio.
- `46,145 ÷ 1,615 = 28.6` universidades (UASD Santo Domingo Este).
- `46,145 ÷ 69,957 = 0.66` Metro L1.

### Límites

- Los costos son de la obra completa y del año indicado; no reconstruyen el
  presupuesto oficial ni incluyen sobrecostos, mantenimiento o expropiaciones.
- Obras en dólares: se mantiene el monto en US$ y se ajusta con inflación de
  EE.UU. y el tipo de cambio de 2026. No se usa el tipo de cambio histórico
  porque el objetivo es comparar con el subsidio de 2026, no reconstruir el
  desembolso de cada año.
- El promedio por escuela (RD$81.6M de 2026) es un techo: los RD$11,391M del
  presupuesto 2025 incluyen ampliaciones y rehabilitaciones además de 146
  planteles nuevos.
- El túnel Luperón corresponde a la segunda etapa de la solución vial; la
  primera fase (Isabel Aguiar) tuvo un costo separado de ~RD$2,500M.
