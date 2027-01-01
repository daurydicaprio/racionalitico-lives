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
- `metro-constante-2026.csv`
- `chile-combustibles-2026-2028.csv`
- `macro-2026.csv`
- `precio-crudo-mandatos-2004-2026.csv`
- `precios-gasolina-internacional-2026.csv`
- `subsidio-electrico-2020-2026.csv`
- `subsidio-pib-2026.csv`
- `crecimiento-2026-chile-rd.csv`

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

Archivo: `serie-mundial-2017-2026.csv`. Alimenta la tabla anual de la lámina 17
y la serie de primas de la lámina 16.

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

## Serie mensual 2026 (apertura, láminas 8–10)

Archivos: `serie-mensual-2026.csv` y `precios-locales-2026.csv`. Alimentan las
láminas 8–16, que abren la sección «El precio».

| Columna | Fuente | Regla |
|---|---|---|
| `wti_us_bbl` | EIA / FRED `DCOILWTICO` | Promedio mensual de cotizaciones diarias, enero–noviembre 2026; diciembre parcial al 22 dic (16 observaciones; último dato 86.64). |
| `wti_indice` | Cálculo propio | `wti_us_bbl ÷ 60.04 (enero 2026) × 100`. |
| `refinada_us_gal` | EIA, U.S. Gulf Coast regular spot | Promedio mensual, enero–octubre 2026. |
| `refinada_us_bbl` | Cálculo propio | `refinada_us_gal × 42`. |
| `prima_pct` | Cálculo propio | `(refinada_us_bbl ÷ wti_us_bbl − 1) × 100`. |
| `gasolina_eeuu_us_gal` | EIA / FRED `GASREGW` | Promedio mensual de medias semanales, enero–noviembre 2026; diciembre parcial al 21 dic (3 semanas; última 3.324). |
| `gasolina_eeuu_indice` | Cálculo propio | `gasolina_eeuu_us_gal ÷ 2.809 (enero 2026) × 100`. |
| `regular_rd_gal` / `premium_rd_gal` | MICM | Precio oficial vigente al cierre de cada mes; diciembre: semana 26 dic 2026–1 ene 2027. |
| `regular_rd_indice` / `premium_rd_indice` | Cálculo propio | `precio mensual ÷ precio de enero 2026 × 100` (regular 272.50; Premium 290.10). |
| `estado_wti` / `estado_eeuu` / `estado_rd` | Cálculo propio | `observado` / `parcial` / `oficial`; diciembre marca el corte parcial de WTI y EE.UU. |

### Verificación

- Enero: `2.050 × 42 = 86.10`; `86.10 ÷ 60.04 − 1 = 43.4%`.
- Octubre: `3.341 × 42 = 140.32`; `140.32 ÷ 102.07 − 1 = 37.5%`.
- Noviembre (WTI): `89.38`; índice `148.87`.
- Diciembre parcial: WTI `83.37` (índice `138.86`, +38.9% vs enero); gasolina
  EE.UU. `3.394` (índice `120.83`, +20.8%).
- Picos: WTI mayo `170.10` y octubre `170.00` (+70.0% vs enero); gasolina EE.UU.
  mayo `159.45` (+59.5%).
- Premium RD: `362.10 ÷ 290.10 − 1 = 24.8%` (índice `124.82`); regular
  `317.50 ÷ 272.50 − 1 = 16.5%` (índice `116.51`).
- La lámina 8 usa un solo eje (índice enero 2026 = 100) para comparar cuatro
  series con unidades distintas; la animación recorre los 12 meses, actualiza
  nivel, variación del mes y acumulada, y pinta cada cifra según su dirección
  (sube en rojo, baja en verde, congelado en ámbar) con un pulso breve;
  diciembre se marca con círculo hueco y un asterisco por ser parcial.
- La lámina 9 muestra la tabla mensual con el precio del crudo WTI destacado
  (precio, variación del mes e índice), la gasolina de EE.UU. y los precios
  oficiales de RD. La lámina 10 resume diciembre en cuatro indicadores con
  cambio del mes y cambio desde enero. La lámina 11 explica por qué el surtidor
  no baja cuando cae el costo internacional; las antiguas 11–15 pasan a 12–16.

### Límites

- Son promedios mensuales, no la cotización de una semana específica. El
  precio local es el precio oficial congelado, no un promedio mensual.
- Diciembre es parcial: WTI al 22 dic y gasolina EE.UU. al 21 dic. El valor de
  RD es el precio oficial de la semana 26 dic 2026–1 ene 2027, no un promedio.
- La comparación mezcla promedios internacionales con el precio local de cierre
  de mes; sirve para mostrar dirección y magnitud, no para calcular un subsidio
  exacto.
- La brecha entre el producto refinado y el precio local incluye impuestos,
  márgenes de comercialización y subsidio; no es toda subsidio.
- `refinada_us_gal` y `prima_pct` solo se calculan ene–oct: no se mezclan los
  promedios mensuales con el cierre parcial de noviembre–diciembre.

## Regular por mandato en pesos de noviembre de 2026 (lámina 21)

`gasolina-regular-real-mandatos-2012-2026.csv` combina los avisos semanales
del MICM con el IPC mensual general de la serie empalmada oficial del BCRD.
Se usan los cuatro mandatos con registros desde su inicio (16 de agosto de
2012 en adelante). El corte parcial es el 30 de noviembre de 2026, último
mes disponible en ambos insumos.

- Se reconstruyen los intervalos inclusivos de los avisos con sus días de
  inicio y fin. Cuando la etiqueta mensual cae en un cruce de mes, se
  prioriza el intervalo de siete días y el comienzo en sábado. En duplicados
  del mismo inicio se conserva la última fila; en solapes, el aviso más
  reciente. No se rellenan los días sin precio.
- Cada precio diario se multiplica por `142.7402 ÷ IPC del mes del día`,
  y se promedian los mismos días observados en nominal y real. El mandato
  2020–2024 tiene 1,447 de 1,461 días; los otros tres tienen cobertura completa
  hasta sus respectivos cortes. Se mantiene la precisión del archivo del MICM.

## Regular en pesos y dólares, 2010–2026 (serie de respaldo)

`gasolina-regular-2010-2026.csv` usa medias simples de precios semanales de
regular en el CSV del MICM. Ante una fecha etiquetada dos veces se conserva
la última fila; para 2026 se añaden las semanas del 5, 12, 19 y 26 de diciembre
a RD$317.50/galón. Se conserva la precisión publicada en el CSV, que no siempre
incluye centavos. Son medias de observaciones disponibles, no de días
ponderados por volumen.

- RD en US$/galón = media RD$/galón ÷ tasa media. Tasas de 2010–2018: Banco
  Mundial/FMI; 2019–2025: serie BCRD del deck; 2026: tasa de venta acumulada
  del BCRD vía dolar.do (60.44, consulta 29 dic).
- WTI y gasolina de la Costa del Golfo: promedios de cotizaciones diarias
  no vacías (EIA/FRED `DCOILWTICO` y `DGASUSGULF`). Para 2026 ambas tienen
  245 observaciones al 22 dic. WTI ÷ 42 expresa el costo equivalente por
  galón de crudo, no el costo de producir un galón de gasolina.
- Brecha = `100 × (regular en US$/galón ÷ spot refinado del Golfo − 1)`,
  calculada antes de redondear. No equivale al subsidio: se contrasta un
  precio minorista local con un precio mayorista FOB.
- El subtotal de 2026 combina el corte conocido de cada serie; no es un
  promedio definitivo de año cerrado. El precio de cierre de RD$317.50
  no se trata como promedio anual.

## Subsidio, costo de oportunidad y Chile (edición 0.15.0, láminas 26–36)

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

Base principal: **observado+anunciado**, no la proyección.

- Electricidad: cierre estimado **RD$121,501.5M** (Digepres vía Diario Libre, 7
  dic 2026); presupuesto inicial 2026 RD$92,475.8M (Ley 99-25).
- Combustibles: observado+anunciado **RD$48,323M**.
- Total base: `121,501.5 + 48,323 = 169,824.5` (redondeo de título: ~RD$170,000M).
- Participación base: `121,501.5 ÷ 169,824.5 = 71.5%`;
  `48,323 ÷ 169,824.5 = 28.5%`.
- Escenario con proyección de combustibles (`~50,000`):
  `121,501.5 + 50,000 = 171,501.5` (redondeo: ~RD$171,500M); participación
  electricidad `70.8%`; combustibles `29.2%`.
- Denominadores (presupuestos aprobados 2026, Ley 99-25, PGE 2027 Tabla 40):
  MINERD RD$332,030.6M; Salud RD$180,686.7M; MOPC RD$73,881.7M.
- Ratios base: `169,824.5 ÷ 332,030.6 = 51.1%` (Educación);
  `÷ 180,686.7 = 94.0%` (Salud); `÷ 73,881.7 = 229.9%` (MOPC, 2.30 veces).
- Ratios con proyección de combustibles: `171,501.5 ÷ 332,030.6 = 51.7%`;
  `÷ 180,686.7 = 94.9%`; `÷ 73,881.7 = 232.1%` (2.32 veces).

### Chile (solo combustibles)

- Dipres, Informe Financiero Sustitutivo de la Ley 21.857 (16 nov 2026), CLP
  millones de 2026, 2026–2028: 2026 `−278,827`; 2027 `−523,411`; 2028
  `−18,349`; total `−820,587`.
- Conversión con CLP$1,029.39/US$ (CNE, 24 dic 2026): 2026
  `278,827 ÷ 1,029.39 = US$270.9M`; 2027 `US$508.5M`; 2028 `US$17.8M`; total
  `US$797.2M`.
- RD combustibles base: `48,323 ÷ 60.21 = US$802.6M ≈ US$803M` (tipo de cambio
  de referencia de la semana, BCRD). Con proyección de cierre:
  `50,000 ÷ 60.21 = US$830.4M ≈ US$830M`.
- La lámina 30 compara solo combustibles; la conversión de electricidad daría
  `121,501.5 ÷ 60.21 = US$2,018.0M`, pero no se usa en esa comparación.
- Instrumentos: RD congela precios y compensa semanalmente (tope RD$1,500M;
  vigencia hasta 7 ene 2027). Chile varía el impuesto específico vía MEPCO
  (Ley 20.765) y, con la Ley 21.857 (17 nov 2026), topa gasolinas y rebaja el
  diésel CLP$100/L hasta el 7 abr 2027; el MEPCO normal retoma el 8 abr 2027.

### Metro en pesos de 2026 (lámina 28)

Archivo: `metro-constante-2026.csv`. Estimación provisional, no liquidación
auditada.

| Tramo | Nominal (RD$M) | Factor aprox. | Pesos 2026 (RD$M) |
|---|---:|---:|---:|
| Línea 1 | 25,130 | 2.0604 | 51,778 |
| Línea 2A | 34,619 | 1.6675 | 57,727 |
| Línea 2B | 21,788 | 1.4433 | 31,446 |
| Línea 2C | 43,404 | 1.0199 | 44,266 |
| Subtotal 4 líneas | 124,941 | — | 185,217 |
| Ampliación Línea 1 | 13,925 | 1.0660 | 14,844 |
| Total | 138,866 | — | 200,061 |

- Ratios contra el subsidio combinado base (169,824.5):
  `169,824.5 ÷ 200,061 = 84.9%`; `169,824.5 ÷ 185,217 = 91.7%`.
- Con la proyección de combustibles (171,501.5): `85.7%` y `92.6%`
  (redondeo de la lámina: 85–92%).
- Factores aproximados usados: L1 2.0604; L2A 1.6675; L2B 1.4433; L2C 1.0199;
  ampliación L1 1.0660. Se derivan de la actualización por IPC a noviembre de
  2026 (BCRD: índice 142.74; variación mensual +0.49%; interanual +4.91%) y de
  los años de inversión reportados. No son una liquidación factura por factura.
- Las cifras nominales son redondeos de costos reportados en Hacienda, OPRET y
  prensa (ver `deck.json → sources`). Los antecedentes no coinciden entre sí:
  CDN reporta L1 US$762M, L2A US$813M y L2B US$469M; OPRET citó un total
  2005–2018 de US$1,795.25M; la L2C aparece en RD$43,403.6M (Listín/Hacienda);
  la ampliación de L1 se reportó en ~US$260M por OPRET, mientras la tabla usa
  un nominal de RD$13,925M. Son referencias de orden de magnitud.
- Excluye teleféricos y otras extensiones en construcción. El subsidio es de un
  solo año (2026); el costo del Metro se acumuló durante varios años.

### Balance macro (lámina 32)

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
  (electricidad) y un piso observado+anunciado (combustibles) con cortes y
  fuentes distintos; el escenario con proyección se declara aparte.
- El piso observado+anunciado de combustibles es ~RD$48,323M; la proyección de
  prensa ~RD$50,000M supone un ritmo mayor y no se trata como observada.
- Los presupuestos de Educación, Salud y MOPC son **aprobados**, no ejecutados.
- Las cifras de Dipres son estimaciones, no ejecución; dependen de la vigencia
  de la ley, la paridad proyectada y el tipo de cambio.
- La comparación RD–Chile es de instrumento y orden de magnitud, no de tamaño
  de economía. Chile mide un paquete de tres años; RD, un año de combustibles.
- La estimación del Metro en pesos de 2026 es provisional, con factores
  aproximados y nominales redondeados; no es una liquidación auditada y no
  incluye teleféricos ni otras extensiones en construcción.

## Nota sobre comparaciones retiradas y la comparación con el Metro

La equivalencia con obras (túneles, escuelas y otras) se retiró en la
reestructuración de diciembre de 2026; `obras-equivalentes.csv` se eliminó para
no dejar cifras atadas al acumulado anterior de RD$46,145M. La única
comparación de magnitud vigente es la del Metro en `metro-constante-2026.csv`,
presentada con sus propios límites y como estimación provisional.

## Crudo real por mandato (lámina 18)

Archivo: `precio-crudo-mandatos-2004-2026.csv`. Fuente: EIA/FRED `DCOILWTICO`
(serie diaria) y BLS/FRED `CPIAUCSL` (IPC mensual de EE.UU., desestacionalizado).

| Mandato | Inicio | Fin | Días WTI | WTI nominal (US$) | IPC promedio | WTI real 2026 (US$) |
|---|---|---|---:|---:|---:|---:|
| Leonel Fernández 2.º | 2004-08-16 | 2008-08-15 | 920 | 72.31 | 202.57 | 120.37 |
| Leonel Fernández 3.º | 2008-08-16 | 2012-08-15 | 966 | 80.39 | 220.40 | 123.00 |
| Danilo Medina 1.º | 2012-08-16 | 2016-08-15 | 993 | 74.99 | 235.66 | 107.30 |
| Danilo Medina 2.º | 2016-08-16 | 2020-08-15 | 1002 | 53.58 | 250.89 | 72.01 |
| Luis Abinader 1.º | 2020-08-16 | 2024-08-15 | 1002 | 76.53 | 290.25 | 88.90 |
| Luis Abinader 2.º* | 2024-08-16 | 2026-12-22 | 586 | 75.34 | 325.24 | 78.11 |

- Regla: WTI real = WTI nominal × 337.196 (IPC nov 2026) ÷ IPC promedio del
  mandato. El promedio del IPC usa los meses con observaciones dentro del
  mandato; el WTI usa cotizaciones diarias.
- Fechas de inicio y fin: 16 de agosto a 15 de agosto, según las tomas de
  posesión dominicanas. El último mandato es parcial al 22 dic 2026 y se marca
  con asterisco en la lámina.
- Límites: es una comparación de poder de compra en dólares de EE.UU., no de
  inflación dominicana; no mide precios locales ni impuestos. El promedio por
  mandato no representa un año calendario.
- Contexto anual, en dólares de nov 2026: US$68.25 en 2025 y US$87.94 en
  2026 hasta el 22 dic. Para estos dos valores se deflacta cada observación
  diaria por el CPI-U desestacionalizado de su mes y luego se promedia.
  Diciembre de 2026 usa el IPC de noviembre, último dato disponible en la
  copia local. El máximo diario real de 2026 en ese corte es US$116.23.

## Precios internacionales de gasolina 95 (lámina 22)

Archivo: `precios-gasolina-internacional-2026.csv`. Fuente: GlobalPetrolPrices,
corte 21 dic 2026, precio por litro en USD.

- Valores usados en la lámina: Uruguay 2.10; Francia 2.00; Perú 1.77; Costa
  Rica 1.76; RD 1.57; España 1.53; Chile 1.51; México 1.42; Argentina 1.36;
  Brasil 1.14; Guatemala 1.02; EE.UU. 0.96; promedio mundial 1.29.
- Otros del mismo corte: El Salvador 1.31; Honduras 1.25; Colombia 1.22;
  Panamá 1.13.
- Octanaje: GPP usa gasolina 95 en la mayoría de países; EE.UU. publica
  mid-grade (EIA), que GPP reporta como el grado más cercano a 95; RD es
  Premium 95 con precio congelado por MICM. La comparación es de nivel, no de
  impuestos ni de octanaje idéntico.
- La página de RD muestra un porcentaje interno de 97.44% del promedio mundial
  que no concuerda con el cociente directo 1.57 ÷ 1.29; no se usa ese
  porcentaje. El promedio mundial de 1.29 aparece en las páginas de país del
  mismo corte.

## Subsidio eléctrico 2020–2026 (lámina 24)

Archivo: `subsidio-electrico-2020-2026.csv`. Fuente: Digepres, serie citada por
El Nacional (22 jun 2026) para 2020–2025; cierre 2026 de Digepres vía Diario
Libre (7 dic 2026).

- 2020 34,286.7; 2021 55,842.15; 2022 99,315.25; 2023 84,836.73; 2024
  106,542.59; 2025 107,855.07; 2026 121,501.5 (cierre estimado), en RD$M.
- Multiplicador 2026/2020: `121,501.5 ÷ 34,286.7 = 3.54×`.
- Suma 2020–2025: `488,678.49`. El reportaje de El Nacional titula una suma de
  RD$547,514.55M en seis años, pero incluye 2019 y no coincide con esta serie
  2020–2025; no se usa ese total.
- Límites: 2020 incluye a Danilo Medina hasta el 15 de agosto y a Luis Abinader
  desde el 16 de agosto; la serie empieza en 2020 y no permite comparar
  gobiernos completos. 2026 es cierre estimado, no ejecución final auditada.
  Presupuesto inicial 2026: RD$92,475.8M; devengado 1S2026: RD$58,851.3M (PGE
  2027, Tabla 59).

## Subsidio como porcentaje del PIB (lámina 27)

Archivo: `subsidio-pib-2026.csv`.

- PIB nominal 2026: RD$8,723,358.7M (Ley 99-26; PGE 2027, Tabla 19, marco
  revisado al 25 ago 2026).
- Déficit financiero 2026: RD$365,968.3M = `365,968.3 ÷ 8,723,358.7 = 4.20%`.
- Subsidio combinado: `169,824.5 ÷ 8,723,358.7 = 1.9468% ≈ 1.95%` del PIB.
- Subsidio ÷ déficit: `169,824.5 ÷ 365,968.3 = 46.40%`.
- Límites: el numerador del subsidio mezcla cierre estimado de electricidad y
  observado+anunciado de combustibles; no es una ejecución auditada.

## Crecimiento RD y Chile 2026 (lámina 31)

Archivo: `crecimiento-2026-chile-rd.csv`. Fuentes: BCRD, IPoM diciembre 2026;
BCCh, IPoM diciembre 2026 (nota de prensa y resumen oficial).

- RD: +4.7% en 2026 (escenario central), impulsado por la recuperación de la
  inversión privada y la resiliencia del sector externo.
- Chile: −0.5% en 2026; minería −7.5%; PIB no minero +0.5%.
- Son proyecciones de cierre, no cifras observadas. La comparación no atribuye
  causalidad al MEPCO ni a la Ley 21.857; Chile cae principalmente por minería.
