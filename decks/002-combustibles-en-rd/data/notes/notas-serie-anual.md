# Notas de cálculo — series 2019–2026, subsidio y costo de oportunidad

Archivos:

- `serie-anual-2019-2026.csv`
- `serie-mundial-2017-2026.csv`
- `serie-mensual-2026.csv`
- `precios-locales-2026.csv`
- `premium-mensual-2026.csv`
- `consumo-mensual-2026.csv`
- `subsidio-mensual-2026.csv`
- `subsidio-combinado-2026.csv`
- `costo-oportunidad-2026.csv`
- `chile-combustibles-2026-2028.csv`
- `macro-2026.csv`

## Serie anual

| Columna | Fuente | Regla |
|---|---|---|
| `gasolina_premium_rd_gal` | MICM | Precio de cierre de año; 2026: semana 26 dic 2026–1 ene 2027. |
| `gasolina_regular_rd_gal` | MICM | Precio de cierre de año; 2026: semana 26 dic 2026–1 ene 2027. |
| `wti_us_bbl` | EIA, Cushing WTI spot | Promedio anual; 2026: promedio ene–oct (87.02), igual que la serie mundial. |
| `tc_rd_us` | BCRD | Promedio anual; 2026: tipo de cambio de la semana 26 dic 2026–1 ene 2027 (60.21). |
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
  de la última semana. Los precios locales siguen congelados hasta el 7 de enero
  de 2027.

## Serie mundial 2017–2026 (barril vs producto refinado)

Archivo: `serie-mundial-2017-2026.csv`. Alimenta la tabla anual de la lámina 16
y la serie de primas del acto «El precio».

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

Archivos: `serie-mensual-2026.csv` y `precios-locales-2026.csv`. Alimentan las
láminas 8–14, que abren la sección «El precio».

| Columna | Fuente | Regla |
|---|---|---|
| `wti_us_bbl` | EIA, Cushing WTI spot | Promedio mensual, enero–octubre 2026. |
| `refinada_us_gal` | EIA, U.S. Gulf Coast regular spot | Promedio mensual, enero–octubre 2026. |
| `refinada_us_bbl` | Cálculo propio | `refinada_us_gal × 42`. |
| `prima_pct` | Cálculo propio | `(refinada_us_bbl ÷ wti_us_bbl − 1) × 100`. |
| `premium_rd_gal` / `regular_rd_gal` | MICM | Precio oficial al inicio de 2026 y en las semanas 28 nov–4 dic y 26 dic 2026–1 ene 2027. |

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
  local de la semana del 26 de diciembre; sirve para mostrar la dirección y la
  magnitud, no para calcular un subsidio exacto.
- La brecha entre el producto refinado y el precio local incluye impuestos,
  márgenes de comercialización y subsidio; no es toda subsidio.

## Subsidio, costo de oportunidad y Chile (láminas 20–25)

### Combustibles: observado, anunciado y proyección

- Observado al 18 dic 2026: **más de RD$47,800M** (MICM/Diario Libre).
- Semanas anunciadas: **RD$231.7M** (19–25 dic) + **RD$291.0M** (26 dic 2026–1
  ene 2027) = **RD$522.7M**.
- Piso observado+anunciado: `47,800 + 231.7 + 291.0 = 48,322.7 ≈ RD$48,323M*`.
- Diciembre mensual: `47,800 − 46,145 = 1,655` derivado al 18 dic; más 522.7 =
  `2,177.7 ≈ 2,178*`. La suma de los meses da `48,323*`.
- Proyección de cierre: **~RD$50,000M** (datos MICM citados por Acento, 19 nov
  2026). No es ejecución oficial; se muestra etiquetada como proyección.

### Cuenta combinada y costo de oportunidad

- Electricidad: cierre estimado **RD$121,501.5M** (Digepres vía Diario Libre, 7
  dic 2026); presupuesto inicial 2026 RD$92,475.8M (Ley 99-25).
- Combustibles: proyección de cierre **~RD$50,000M**.
- Combinado: `121,501.5 + 50,000 = 171,501.5` (redondeo de título: 171,500).
- Participación: `121,501.5 ÷ 171,501.5 = 70.8%`; `50,000 ÷ 171,501.5 = 29.2%`.
- Denominadores (presupuestos aprobados 2026, Ley 99-25, PGE 2027 Tabla 40):
  MINERD RD$332,030.6M; Salud RD$180,686.7M; MOPC RD$73,881.7M.
- Ratios: `171,501.5 ÷ 332,030.6 = 51.7%`; `÷ 180,686.7 = 94.9%`;
  `÷ 73,881.7 = 232.1%` (2.32 veces).

### Chile (solo combustibles)

- Dipres, Informe Financiero Sustitutivo de la Ley 21.857 (16 nov 2026), CLP
  millones de 2026, 2026–2028: 2026 `−278,827`; 2027 `−523,411`; 2028
  `−18,349`; total `−820,587`.
- Conversión con CLP$1,029.39/US$ (CNE, 24 dic 2026): 2026
  `278,827 ÷ 1,029.39 = US$270.9M`; 2027 `US$508.5M`; 2028 `US$17.8M`; total
  `US$797.2M`.
- RD combustibles: `50,000 ÷ 60.21 = US$830.4M` (tipo de cambio de referencia
  de la semana, BCRD). La conversión de electricidad daría
  `121,501.5 ÷ 60.21 = US$2,018.0M`, pero la lámina 24 compara solo
  combustibles.
- Instrumentos: RD congela precios y compensa semanalmente (tope RD$1,500M;
  vigencia hasta 7 ene 2027). Chile varía el impuesto específico vía MEPCO
  (Ley 20.765) y, con la Ley 21.857 (17 nov 2026), topa gasolinas y rebaja el
  diésel CLP$100/L hasta el 7 abr 2027; el MEPCO normal retoma el 8 abr 2027.

### Balance macro (lámina 25)

- Crecimiento RD: **+5.1% interanual en noviembre de 2026** (BCRD); no es
  promedio anual.
- Déficit: **4.2% del PIB** (Ley 99-26; RD$365,968.3M); gasto adicional
  RD$54,100M, de los cuales 81.3% (≈RD$44,000M) fueron subsidios.
- Deuda SPNF: **46.5% del PIB** al 30 nov 2026 (US$67,430.12M; DGCP,
  preliminar).
- No se afirma causalidad única entre subsidio y crecimiento ni entre el
  mecanismo chileno y su evolución macroeconómica.

### Límites

- La cuenta combinada no es un registro contable único: suma un cierre estimado
  (electricidad) y una proyección (combustibles) con cortes y fuentes distintos.
- El piso observado+anunciado de combustibles es ~RD$48,323M; la proyección de
  prensa ~RD$50,000M supone un ritmo mayor y no se trata como observada.
- Los presupuestos de Educación, Salud y MOPC son **aprobados**, no ejecutados.
- Las cifras de Dipres son estimaciones, no ejecución; dependen de la vigencia
  de la ley, la paridad proyectada y el tipo de cambio.
- La comparación RD–Chile es de instrumento y orden de magnitud, no de tamaño
  de economía. Chile mide un paquete de tres años; RD, un año de combustibles.

## Nota sobre la equivalencia con obras (retirada)

La comparación con obras (Metro L1, túneles, escuelas) se retiró del deck en la
reestructuración de diciembre de 2026. El archivo `obras-equivalentes.csv` se
eliminó para evitar que siguiera circulando con el acumulado anterior de
RD$46,145M. El costo de oportunidad vigente se calcula contra presupuestos
aprobados en `costo-oportunidad-2026.csv`.
