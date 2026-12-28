# Fuentes — Sector Eléctrico RD (2019–2026)

Documento de respaldo del deck `racionalitico-sector-electrico.html`.
Cada dato publicado en las láminas debe poder rastrearse hasta aquí.

**Criterios**

- Se priorizan fuentes oficiales (MEM, CNE, OC, SIE, BCRD, MICM, DIGEPRES, OPRET, MOPC).
- Cuando el dato es una estimación propia, se marca **cálculo derivado** y se explica la fórmula.
- Cuando hay dos cifras oficiales en conflicto, se anotan ambas y se indica cuál usa el deck.
- Las fechas de corte importan: 2026 es año en curso y varias series llegan solo a ago–nov.

---

## 1. Energía y mercado mayorista — MEM / CDEEE

**Usos en el deck:** láminas 7, 8, 9, 10, 11, 13, 14, 15, 19, 20, 21, 24, 25, 27, 29, 32, 34 y 42.

| Dato | Valor usado | Corte |
|---|---|---|
| Abastecimiento 2019 | 87.2% | año completo |
| Abastecimiento 2020 | 96.5% | año completo |
| Abastecimiento 2026 | 97.8% | ene–ago |
| Pérdidas MEM 2019 | 27.0% | año completo |
| Pérdidas MEM 2020 | 33.1% | año completo |
| Pérdidas MEM 2026 | 39.2% | año móvil a agosto |
| Pérdida Total 2019 (100% − CRI) | 29.6% | año completo |
| Pérdida Total 2020 | 36.8% | año completo |
| Pérdida Total 2026 | 42.0% | año móvil a agosto (100% − CRI 58.0%) |
| Compra MEM 2019 | 12.89 ¢/kWh | año completo |
| Compra MEM 2020 | 10.94 ¢/kWh | año completo |
| Compra MEM 2026 | 15.82 ¢/kWh | ene–ago |
| Compras 2016 | ~13,800 GWh · ~US$1.65B | año completo |
| Compras 2019 | 15,150 GWh · US$1.95B | año completo |
| Compras 2026 | 14,260 GWh · US$2.26B | ene–ago |
| Generación 2019 | 17,411.5 GWh | año completo |
| Clientes facturados | 3,033,945 | ago 2026 |
| Clientes activos | 3,337,386 | ago 2026 |

**Fuente principal**

- MEM, *Informe de Desempeño del Sector Eléctrico — agosto 2026*:
  <https://mem.gob.do/wp-content/uploads/2026/11/Informe_Desempeno_EEE_agosto_2026-.pdf>
- MEM, informes anuales de desempeño 2016–2025 (misma familia de publicaciones).
- CDEEE, informes de gestión y boletines 2016–2021 (serie histórica de compras y pérdidas).

**Cálculos derivados**

- Pérdida Total = 100% − CRI. En 2026 se usa el CRI año móvil a agosto (58.0%): `100% − 58.0% = 42.0%`.
- Serie revisada: 2019 `1 − (1 − 0.270) × 0.965 = 29.6%`; 2020 `1 − (1 − 0.331) × 0.944 = 36.8%`; 2025 `1 − (1 − 0.388) × 0.964 = 41.0%`. La tabla anterior usaba 30.6% (2019), 36.5% (2020) y 42.5% (2025); se corrigen contra el CRI oficial del MEM.
- Pérdidas de energía 2020: `15,674 GWh × 33.1% = 5,188 GWh`.
- Pérdida total (caja) 2020: `15,674 GWh × 36.8% = 5,768 GWh`.
- Pérdidas de energía 2026: `14,259.5 GWh × 39.2% = 5,590 GWh` (tasa año móvil a ago, aplicada al volumen ene–ago).
- Pérdida total (caja) 2026: `14,259.5 GWh × 42.0% = 5,989 GWh` (ene–ago).
- Costo real por kWh vendido 2026 (solo energía): `15.82 ÷ (1 − 0.392) = 26.0 ¢/kWh`.
- Costo por kWh cobrado (CRI 58.0%): `15.82 ÷ 0.580 = 27.3 ¢/kWh`.
- Crecimiento de compras 2019→2026: `15.82 ÷ 12.89 − 1 = +22.7%` en dólares; en pesos `(15.82 × 60.15) ÷ (12.89 × 51.25) − 1 = +44.1%`.
- 2026 vs 2019 en volumen: `14,260 ÷ 15,150 = 94.1%` en 8 meses.
- Proyección lineal de compras 2026: `14,259.5 ÷ 8 × 12 = 21,389 GWh`; costo `US$2.26B ÷ 8 × 12 = US$3.39B`.
- Costo de las pérdidas 2020 (cascada 38): `5,188 GWh × 0.1094 US$/kWh = US$567.6M × 56.47 = RD$32,052M ≈ RD$32.1B`.
- Costo de las pérdidas 2026 (cascada 38): `5,590 GWh × 0.1582 US$/kWh = US$884.3M × 60.15 = RD$53,190M ≈ RD$53.2B`.
- Contrafactual 2026 a precios 2020 (cascada 38): mismo volumen `5,590 GWh` al precio y tipo de cambio de 2020 = `US$611.5M × 56.47 = RD$34,532M ≈ RD$34.5B`.
- Descomposición del delta (cascada 38): total `53.2 − 32.1 = +RD$21.1B`; volumen `+400 GWh` valorado a precios 2020 = `+RD$2.4B`; precio `53.2 − 34.5 = +RD$18.7B`.
- Compras 2026 a precios 2019 (cálculo de apoyo de la lámina 30): `14,260 GWh × 0.1289 × 51.25 = RD$94.2B`; a precios 2020, `RD$88.1B`; costo real 2026, `RD$135.7B`.

### 1.1 Demanda del SENI — serie canónica (OC-SENI)

La serie base del deck es la **demanda de energía del SENI** publicada por el OC y reproducida en el informe trimestral de HIC Investment Company (Q3 2026). No es generación bruta ni energía facturada.

| Año | Demanda (GWh) | Crecimiento |
|---|---|---|
| 2019 | 17,411 | +10.9% |
| 2020 | 17,663 | +1.4% |
| 2021 | 19,431 | +10.0% |
| 2022 | 20,098 | +3.3% |
| 2023 | 21,665 | +7.8% |
| 2024 | 23,069 | +6.5% |
| 2025 | 23,869 | +3.5% |
| 2026 | ~25,000 (rango 24,700–25,400) | proyección |

- 2026 ene–sep observado: **19,036 GWh**.
- Proyección central: extrapolación lineal `19,036 ÷ 9 × 12 = 25,381 GWh`; escenario conservador `23,869 × 1.035 = 24,700 GWh`.
- Crecimiento 2019→2026: `25,000 ÷ 17,411 − 1 = +43.6%` (rango +41.9% a +45.8%).
- Fuente: HIC Investment Company, *Información Financiera Trimestral Q3 2026*, tabla de demanda 2002–2026:
  <https://hic.com.do/wp-content/uploads/2026/10/HIC-Informacion-Financiera-Trimestral-Q3-2026.pdf>
- Contraste: la serie de **consumo eléctrico** de EIA/Datosmacro (18,526 GWh en 2019) es otra métrica y no se usa como demanda del SENI. La **generación bruta** CNE (16,763.1 GWh en 2018 → 26,188.0 GWh en 2025) tampoco es comparable con la demanda neta.

---

## 2. Matriz de generación — CNE / Organismo Coordinador

**Usos en el deck:** lámina 21.

| Tecnología | 2019 (GWh · %) | 2026 ene–jun (GWh · %) |
|---|---|---|
| Fuel Oil #6 | 6,793 · 39.0% | 1,343 · 11.5% |
| Gas natural | 5,213 · 29.9% | 4,800 · 41.1% |
| Carbón | 2,214 · 12.7% | 2,698 · 23.1% |
| Diésel (FO #2) | 1,150 · 6.6% | dentro de líquidos |
| Hidráulica | 1,025 · 5.9% | 769 · 6.6% |
| Solar / eólica / biomasa | 1,017 · 5.8% | 2,064 · 17.7% |
| **Total** | **17,411.5 GWh** | **11,678.7 GWh** |

**Fuentes**

- CNE, *Boletín Informativo CNE-10* (20 oct 2026):
  <https://cne.gob.do/wp-content/uploads/2026/10/Boletin-Informativo-CNE-10-20102026.pdf>
- Organismo Coordinador (OC), reportes anuales y mensuales del SENI.
- MEM, anuarios y boletines de generación 2019–2026.

**Cálculos derivados**

- Líquidos 2019 = FO #6 + diésel = `39.0% + 6.6% = 45.6%`.
- Renovable no hidro 2026 = solar 11.0% + eólica 5.8% + biomasa 0.9% = **17.7%**.
- Térmico 2026 = gas 41.1% + carbón 23.1% + fuel oil 11.5% = **75.7%**.
- Cambio de participación: líquidos −34.1 pp; renovable no hidro +11.9 pp; gas +11.2 pp; carbón +10.4 pp; hidráulica +0.7 pp.

**Nota:** 2019 fue un año seco (hidráulica 5.9% vs 10.5% en 2018), por eso la comparación separa hidráulica de renovables no hidro.

---

## 3. Tarifas y regulación — SIE

**Usos en el deck:** láminas 25 (factura de 355 kWh y tramos), 29 (consumo y pago mensual), 42 (factura residencial cubierta por el Estado) y 26 (tarifa residencial comparada).

**Factura residencial real (355 kWh, nov 2026)**

| Concepto | Tarifa | Subtotal |
|---|---|---|
| Cargo fijo (31 días) | RD$127.83 | RD$127.83 |
| 0–200 kWh | RD$6.17 / kWh | RD$1,234.00 |
| 201–300 kWh | RD$8.71 / kWh | RD$871.00 |
| 301–355 kWh | RD$13.04 / kWh | RD$717.20 |
| **Total 355 kWh** | **RD$8.31 / kWh prom.** | **RD$2,950.03** |

- La tarifa es **progresiva por tramos**: el tramo alto solo se aplica a los kWh que exceden los 300, no a todos. En esta factura, solo 55 kWh pagan RD$13.04.
- Importe sin subsidio: **RD$5,572.77**. Subsidio: **RD$2,622.74** = **47.1%** del importe sin subsidio.
- Promedio total: `2,950.03 ÷ 355 = RD$8.31/kWh`. Solo energía: `2,822.20 ÷ 355 = RD$7.95/kWh`.
- Tarifa congelada desde **julio 2022**: Resolución **SIE-068-2022-TF**.
- Tarifa media de venta MEM: **17.68 ¢/kWh** (jul 2026); es un promedio del sistema, no la tarifa residencial.
- Tarifa de referencia usada en la lámina 25: ~RD$15.50/kWh.

**Consumo por nivel de ingreso (referencia de trabajo)**

| Nivel | Consumo mensual |
|---|---|
| Ingresos bajos | menos de 200 kWh |
| Ingresos medios | 300–500 kWh |

- No es una estadística oficial 2026: son rangos de referencia para ordenar el argumento. La lámina 25 los rotula como “rangos aproximados de referencia”.
- La factura de 355 kWh (nov 2026) cae en el rango medio; el tramo 0–200 kWh concentra el consumo típico de ingresos bajos.

**Ejemplos de factura por consumo (misma tarifa, nov 2026)**

| Consumo | Cálculo | Total |
|---:|---|---:|
| 180 kWh | `127.83 + 180 × 6.17` | RD$1,238.43 |
| 300 kWh | `127.83 + 1,234.00 + 100 × 8.71` | RD$2,232.83 |
| 355 kWh | factura real | RD$2,950.03 |
| 450 kWh | `127.83 + 1,234.00 + 871.00 + 150 × 13.04` | RD$4,188.83 |

- Los ejemplos muestran que el tramo alto solo se cobra sobre el excedente de 300 kWh; no se aplica a toda la factura.

**Serie mensual de facturas 2026 (ene–nov)**

| Mes | kWh | Total facturado | Nota |
|---|---:|---:|---|
| Ene | 323 | RD$2,421.65 | — |
| Feb | 306 | RD$2,641.07 | incluye RD$330 de reconexión |
| Mar | 304 | RD$2,284.99 | — |
| Abr | 393 | RD$3,445.55 | — |
| May | 401 | RD$3,549.87 | — |
| Jun | 438 | RD$4,032.35 | período declarado se solapa con mayo |
| Jul | 397 | RD$3,497.71 | — |
| Ago | 445 | RD$4,123.63 | — |
| Sep | 479 | RD$4,566.99 | máximo del año |
| Oct | 406 | RD$3,615.07 | factura usada en la serie mensual (34) |
| Nov | 355 | RD$2,950.03 | factura vigente de la lámina 25 |

- La factura de **junio (438 kWh)** se asignó por secuencia mensual; su período declarado presenta un solape con el de mayo. Se marca en la nota al pie de la lámina 29.
- Ago–sep (445 y 479 kWh) vs. feb (306 kWh): `479 ÷ 306 − 1 = +56.5%`; la lámina 29 redondea a **hasta 57% más**.
- El pico de verano coincide con **El Niño 2026**: más calor y más aire acondicionado, no un cambio de tarifa.

**Fuentes**

- SIE, resoluciones tarifarias 2022–2026:
  <https://sie.gob.do/>
- SIE, *Deja sin efecto tarifa eléctrica anunciada para trimestre julio–septiembre*:
  <https://sie.gob.do/sie-dejara-sin-efecto-tarifa-electrica-anunciada-para-trimestre-julio-septiembre/>
- Presidencia, *El Gobierno mantiene congelada la tarifa eléctrica y refuerza subsidios*:
  <https://www.presidencia.gob.do/noticias/el-gobierno-mantiene-congelada-la-tarifa-electrica-y-refuerza-subsidios-para-proteger-el>
- **Facturas residenciales reales de 355 y 406 kWh** (pliegos SIE/EDES, oct–nov 2026), aportadas por el usuario.
- Tramos citados por el ministro de Energía y Minas, Joel Santos (19 oct 2026), con referencia Edesur: RD$6.09 / RD$8.59.
- NOAA Climate Prediction Center, *ENSO Diagnostic Discussion* (12 nov 2026):
  <https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml>

**Contexto climático (El Niño 2026)**

- Estado: **El Niño Advisory**. El Niño se fortaleció; se espera condición fuerte a muy fuerte hasta ene–mar 2027 (>79% de probabilidad).
- Niño 3.4: **+1.45 °C** en JJA y **+2.2 °C** en ASO (promedios estacionales). El último reporte (12 nov 2026) registra +2.5 °C en el índice.
- Uso en la lámina 29: el pico de consumo de jun–sep coincide con el verano y con El Niño; las barras de jun–sep van en rojo y el corchete marca el segmento. Es contexto, no una relación causal medida en la factura.

**Cálculos derivados**

- Factura 300 kWh: `127.83 + 200×6.17 + 100×8.71 = RD$2,232.83` (promedio RD$7.44/kWh).
- Factura 355 kWh: `127.83 + 1,234.00 + 871.00 + 55×13.04 = RD$2,950.03` (promedio RD$8.31/kWh).
- Factura 406 kWh: `127.83 + 1,234.00 + 871.00 + 106×13.04 = RD$3,615.07`.
- Factura 700 kWh: `127.83 + 200×6.17 + 100×8.71 + 400×13.04 = RD$7,448.83`.
- Factura 710 kWh: `7,448.83 + 10×13.04 = RD$7,579.23`; salto vs 700 kWh = **+RD$130.40 (+1.75%)**, no +28.5%.
- Sin subsidio (355 kWh): RD$5,572.77; subsidio RD$2,622.74; `2,622.74 ÷ 5,572.77 = 47.1%`.
- Sin subsidio (406 kWh): RD$6,364.80; subsidio RD$2,749.73; `2,749.73 ÷ 6,364.80 = 43.2%`.
- Costo MEM por kWh vendido: `15.82 ÷ (1−0.392) = 26.0¢`; por kWh cobrado `15.82 ÷ 0.580 = 27.3¢`; a RD$60.15/US$ = RD$15.66/kWh. Es una referencia de costo del sistema, no el importe sin subsidio del pliego.

**Discrepancia resuelta:** el ministro citó RD$6.09 y RD$8.59; las facturas reales de oct–nov 2026 usan **RD$6.17, RD$8.71 y RD$13.04**, más cargo fijo de RD$127.83. El deck usa la factura real y lo indica en la lámina 25. La versión anterior (RD$6.09 / RD$8.59 / RD$13.09 y “tramo alto a todos los kWh”) queda descartada.

---

## 4. Reclamos y protección al usuario — SIE / PROTECOM

**Usos en el deck:** lámina 39.

| Dato | Valor |
|---|---|
| Reclamos 2025 | 90,589 |
| Decisiones 2025 | 63,140 |
| Decisiones a favor 2025 | 38% ≈ 24,000 |
| Reclamos ene–sep 2026 | 67,778 |
| A favor 1er semestre 2026 | 33% |
| Proyección 2026 | ~90,000 |
| Clientes facturados | 3,033,945 |

**Desglose 2025**

- 1er semestre: 31,787
- 3er trimestre: 27,090
- 4to trimestre: 31,712
- Total: **90,589**

**Desglose 2026 (ene–sep)**

- 14,791 + 15,042 + 37,945 = **67,778**

**Fuentes**

- SIE, *Memoria Institucional 2025*:
  <https://sie.gob.do/wp-content/uploads/2026/02/Memoria-Institucional-2025-FINAL.pdf>
- PROTECOM, reportes de reclamos:
  <https://www.datos.gob.do/dataset/reporte-protecom-julio-2023>
- El Día, *EDE recibieron más de 90,000 reclamos por servicio de energía durante el 2025*:
  <https://eldia.com.do/ede-recibieron-mas-de-90000-reclamos-por-servicio-de-energia-durante-el-2025>

**Cálculos derivados**

- Tasa de reclamo: `90,589 ÷ 3,033,945 = 3.0%`.
- A favor: `63,140 × 38% ≈ 23,993 ≈ 24,000`.
- Usuarios únicos estimados: con ~1.6 reclamos por usuario, rondan **2%** de la base.
- Analogía restaurante: 100 clientes → 3 reclaman → 1 tiene razón (38% de 3 ≈ 1.14).

---

## 5. Combustibles — MICM / REFIDOMSA

**Usos en el deck:** láminas 31, 32, 34 y 35.

### Precios al público (RD$/galón)

| Producto | Cierre 2019 | Semana 21–27 nov 2026 | Cambio |
|---|---|---|---|
| Gasolina Premium | 231.20 | 362.10 | +56.6% |
| Gasolina Regular | 216.30 | 317.50 | +46.8% |
| Gasoil Regular | 182.20 | 270.80 | +48.6% |
| Gasoil Óptimo | 195.30 | 322.10 | +64.9% |
| GLP | 100.70 | 135.20 | +34.3% |

### WTI (US$/barril, promedio anual EIA)

| 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|
| 57 | 39 | 68 | 95 | 78 | 77 | 65 | ~85 (ene–nov) |

### Refinación

- ~79% de los combustibles se importa ya refinado.
- Refidomsa cubre ~21% y procesa ~30,000 bpd.
- Consumo nacional: 145,000–150,000 bpd.
- Refinería de 90,000–150,000 bpd costaría US$3,600–6,000M y tomaría 5–7 años (detalle en §19).

**Fuentes**

- MICM, *Gobierno congela precios de principales combustibles*:
  <https://micm.gob.do/gobierno-congela-precios-de-principales-combustibles/>
- MICM, comunicados semanales de precios de combustibles 2019–2026.
- REFIDOMSA, memoria anual y datos de refinación.
- EIA, *Short-Term Energy Outlook* y promedios anuales WTI.
- Diario Libre, precios de cierre 2019:
  <https://www.diariolibre.com/economia/los-dominicanos-pagan-la-gasolina-premium-mas-cara-de-america-central-GG16239096>
- MICM, paridad de importación y ajustes de septiembre 2026.
- Diario Libre, *Por qué explotó el subsidio a combustibles* (septiembre 2026).

**Cálculos derivados**

- Diferencial crudo–producto: el WTI sube +40–53% y la premium +56.6%; el resto lo explican refinación, dólar y volumen.
- Subsidio combustibles: **RD$45,598M al 20 nov 2026** y **RD$46,145M al 27 nov 2026** (MICM); proyección lineal ~**RD$50,000M** al cierre. La lámina 34 usa el corte del 27 nov; la 40, el del 20 nov. Son fechas distintas, no cifras contradictorias.
- Costo de mantener GLP y gas natural congelados: ~**RD$2,000M por semana** (MICM, sept 2026).

**Nota:** el deck usa “gasoil” como sinónimo de diésel. Los precios incluyen impuestos y márgenes.

---

## 6. Macro y tipo de cambio — BCRD

**Usos en el deck:** láminas 19, 27, 29, 30, 31, 32, 34 y 38.

| Año | RD$/US$ (promedio anual, venta) |
|---|---|
| 2019 | 51.25 |
| 2020 | 56.47 |
| 2021 | 57.20 |
| 2022 | 55.09 |
| 2023 | 56.15 |
| 2024 | 59.57 |
| 2025 | 61.99 |
| 2026 | 60.15 (25 nov) |

**Fuentes**

- BCRD, *Resultados preliminares de la economía dominicana, enero–septiembre 2026*:
  <https://cdn.bancentral.gov.do/documents/publicaciones-economicas/resultados-preliminares-de-la-economia-dominicana/documents/infeco_preliminar2026-09.pdf>
- BCRD, PIB corriente, índice de volumen encadenado y tasas de crecimiento, base 2018 (`pib_dolares_2018.xls`):
  <https://cdn.bancentral.gov.do/documents/estadisticas/sector-real/documents/pib_dolares_2018.xls>
- BCRD, series históricas de tipo de cambio y factura petrolera.

**Cálculos derivados**

- Costo en pesos del kWh comprado:
  - 2019: `12.89 ¢ × 51.25 = RD$6.606 ≈ RD$6.61`
  - 2026: `15.82 ¢ × 60.15 = RD$9.516 ≈ RD$9.52`
  - Variación: **+44.1%**. Descomposición: efecto dólar `12.89 × (60.15 − 51.25) = RD$1.15`; efecto precio `(15.82 − 12.89) × 60.15 = RD$1.76`; total RD$2.91.
- Dólar 2019→2026: `60.15 ÷ 51.25 − 1 = +17.4%`.

**Nota:** la serie usa el promedio anual BCRD para 2019–2025 y el tipo de cambio de compra del 25 nov 2026 para el año en curso.

---

## 7. Factura petrolera — BCRD

**Usos en el deck:** lámina 34.

| Año | US$M |
|---|---|
| 2019 | 3,557.6 |
| 2020 | 1,954.4 |
| 2026 ene–sep | 4,737.4 |
| 2026 proyección | 6,316.5 |

**Fuente**

- BCRD, balanza de pagos y comercio exterior, series 2019–2026:
  <https://www.bancentral.gov.do/a/d/2532-sector-externo>

**Cálculo derivado**

- Proyección oct–dic 2026: promedio mensual ene–sep = `4,737.4 ÷ 9 = 526.4`; tres meses = `1,579.2`; total = **US$6,316.5M**.

---

## 8. Fiscal — DIGEPRES / Congreso / Ley 35-24

**Usos en el deck:** láminas 36, 37, 38 y 41.

| Dato | Valor |
|---|---|
| Meta original de déficit (Ley 35-24) | 3.24% del PIB |
| Nueva meta (nov 2026) | 4.20% del PIB |
| Déficit 2026 | RD$365,968M |
| Aumento vs meta original | +RD$85.4B · +0.96 pp del PIB |
| Ingresos 2026 | RD$1,351,943M |
| Gastos 2026 | RD$1,717,911M |
| PIB nominal 2026 | RD$8,723,358.7M |

**Fuentes**

- DIGEPRES, ejecución presupuestaria 2026 y Marco Macroeconómico Plurianual 2026–2030.
- Congreso Nacional, modificación de la regla fiscal (nov 2026).
- El Dinero, *Marco macroeconómico a agosto 2026 acelera crecimiento*:
  <https://eldinero.com.do/378659/marco-macroeconomico-a-agosto-del-ano-2026-acelera-crecimiento>
- Diario Libre, *Gobierno busca suspender una regla fiscal* (19 nov 2026):
  <https://www.diariolibre.com/economia/macroeconomia/2026/11/19/gobierno-busca-suspender-una-regla-fiscal/3724964>

**Cálculos derivados**

- PIB implícito: `365,968 ÷ 0.042 = RD$8,713,524M`; el MMP reporta RD$8,723,358.7M. Diferencia <0.2% por redondeo.
- Peso de los subsidios: `~RD$170B ÷ RD$8,723,358.7M ≈ 1.9% del PIB`.

### 8.1 Presupuesto 2026 por destino — para dimensionar los subsidios

**Usos en el deck:** lámina 38 (“La paz social cuesta más que la salud”).

| Rubro | Monto | % del PIB |
|---|---|---|
| Educación (MINERD) | RD$328,145.1M | 3.8% |
| Salud (MSP) | RD$168,782.8M | 1.9% |
| Intereses de deuda | RD$362,550.0M | 4.2% |
| Inversión pública | RD$215,284.7M | 2.5% |
| Obras públicas (MOPC) | RD$74,058.9M | 0.8% |
| **Subsidios de energía (eléctrico + combustibles)** | **~RD$170B** | **1.9%** |

**Fuente primaria:** DIGEPRES, *Informe Explicativo y Marco Presupuestario de Mediano Plazo — PGE 2027* (sep 2026), tablas de gasto por clasificación institucional y económica:
<https://digepres.gob.do/wp-content/uploads/2026/09/2.-Informe-Explicativo-PGE-2027.pdf>

- PIB nominal 2026: RD$8,723,358.7M.
- Gasto total 2026: RD$1,622,833.4M = 18.7% del PIB.
- MOPC: presupuesto vigente RD$74,058.9M; ejecutó RD$34,173.4M en ene–jun (46.1%).
- Inversión pública: RD$215,284.7M = 2.5% del PIB (la modificación de nov 2026 eleva el gasto de capital a RD$230,786.7M).

**Cálculos derivados**

- Subsidios vs. salud: `165 ÷ 168.8 ≈ 98%`.
- Subsidios vs. MOPC: `165 ÷ 74.1 ≈ 2.2 veces`.
- Subsidios vs. educación: `165 ÷ 328.1 ≈ 50%`.
- Subsidios vs. inversión pública: `165 ÷ 215.3 ≈ 76%`.

---

## 9. Metro y obras — OPRET / MOPC / Presidencia

**Usos en el deck:** láminas 18 y 41.

| Obra | Costo | Duración |
|---|---|---|
| Metro L1 | US$762M | — |
| Metro L2A | US$813M | — |
| **Total L1 + L2A** | **US$1,575M ≈ RD$63B** (a ~RD$40/US$) | — |
| Túnel Plaza de la Bandera | RD$3.3B | ~18 meses (feb 2025 → jul 2026) · 1.5 años |
| Av. República de Colombia | RD$10B | 24 meses previstos · 2 años |
| Metro L2C Alcarrizos | RD$32.3B | ~48 meses (feb 2022 → feb 2026) · 4 años |

**Fuentes**

- CDN, *Metro Santo Domingo: 16 años de servicios y otros de discusiones*:
  <https://cdn.com.do/nacionales/metro-santo-domingo-16-anos-de-servicios-y-otros-de-discusiones>
- Acento, *En pasados gobiernos construir un kilómetro del Metro SD costaba US$58 millones; ahora solo US$45 millones*:
  <https://acento.com.do/el-financiero/en-pasados-gobiernos-construir-un-kilometro-del-metro-sd-costaba-us58-millones-ahora-solo-us45-millones-9034221.html>
- El Diario Universal, *Inversión en el Metro es de RD$72,000 MM y beneficia al 9% de pasajeros del GSD*:
  <https://eldiariouniversal.com/inversion-en-el-metro-es-de-rd72000-mm-y-beneficia-al-9-de-pasajeros-del-gsd>
- MOPC, *Nuevo túnel y paso rápido en Plaza de la Bandera*:
  <https://www.mopc.gob.do/noticias/nuevo-t%C3%BAnel-y-paso-r%C3%A1pido-en-plaza-de-la-bandera-es-una-obra-hecha-con-todos-los-est%C3%A1ndares-para-beneficio-de-la-poblaci%C3%B3n>
- Diario Libre, *Obras en la República de Colombia entran en fase clave* (14 oct 2026):
  <https://www.diariolibre.com/actualidad/ciudad/2026/10/14/obras-en-la-republica-de-colombia-entran-en-fase-clave/3688004>
- Presidencia, *Presidente Abinader inaugura el túnel de la Plaza de la Bandera* (19 jul 2026); la obra inició en febrero 2025 y tomó ~18 meses:
  <https://presidencia.gob.do/noticias/presidente-abinader-inaugura-el-tunel-de-la-plaza-de-la-bandera>
- MOPC, *Presidente Abinader inaugura el túnel de la Plaza de la Bandera*:
  <https://mopc.gob.do/noticias/presidente-abinader-inaugura-el-t%C3%BAnel-de-la-plaza-de-la-bandera-que-cambia-la-salida-hacia-el-sur-y-redefine-la-movilidad-del-gran-santo-domingo>
- Acento, *Abinader inaugura la Línea 2C del Metro hacia Los Alcarrizos* (24 feb 2026); construcción inició el 8 feb 2022:
  <https://acento.com.do/actualidad/abinader-inaugura-la-linea-2c-del-metro-hacia-los-alcarrizos-cinco-estaciones-14-comunidades-conectadas-y-un-ahorro-de-hasta-dos-horas-diarias-9628761.html>
- Presidencia, *Gobierno presenta proyecto “Solución Vial y Ambiental: Avenida República de Colombia y su Entorno”* (23 jul 2025): duración estimada 24 meses:
  <https://presidencia.gob.do/noticias/gobierno-presenta-proyecto-solucion-vial-y-ambiental-avenida-republica-de-colombia-y-su>
- La inversión aparece como US$201M en la presentación de 2025 y como “más de RD$10,000 millones” en Diario Libre (2026); la tabla usa la cifra en pesos por ser la más reciente y la de mayor precisión local.

**Cálculos derivados**

- Metro a pesos de hoy: `US$1,575M × 60.15 ≈ RD$94.7B` nominal; ajustado además por inflación de EE.UU. 2013–2026 se reporta ~**RD$126B**.
- Equivalencia: un año de subsidios (~RD$170B) ÷ RD$3.3B ≈ **51 túneles**; ÷ RD$10B ≈ **17 avenidas**; ÷ RD$32.3B ≈ **5 L2C**.

---

## 10. Punta Catalina — MEM / CDEEE / prensa

**Usos en el deck:** lámina 18 (timeline, costo de oportunidad y ficha técnica).

| Dato | Valor |
|---|---|
| Capacidad | 752 MW (2 × 376 MW) |
| Inversión total | ~US$2,340M |
| Primer palazo | dic 2013 |
| U1 operación comercial | 6 jul 2019 |
| U2 sincronizada | 11 oct 2019 |
| CDEEE recibe U2 | 24 abr 2020 |
| Inauguración oficial | 29 jul 2020 |
| Tiempo total | 6 años, 7 meses y 14 días |

**Fuentes**

- El Dinero, *Punta Catalina: controversial y costosa, inaugurada a 6 años, 7 meses y 14 días del primer palazo*:
  <https://eldinero.com.do/114838/punta-catalina-controversial-y-costosa-inaugurada-a-6-anos-7-meses-y-14-dias-del-primer-palazo>
- El Día, *Punta Catalina saldrá por US$2,340.5 millones*:
  <https://eldia.com.do/punta-catalina-saldra-por-us2340-5-millones/>
- CDEEE, informes de puesta en marcha 2019–2020.

**Cálculos derivados — costo de oportunidad (lámina 18)**

- Inversión en pesos de hoy: `US$2,340M × 60.15 ≈ RD$140,751M`; el deck redondea a **~RD$140,800M**.
- Equivalencia con Metro L2C: `140,751 ÷ 32,300 ≈ 4.36`; el deck usa **~4.4×**.
- Equivalencia con subsidio eléctrico 2026: `140,751 ÷ 121,022 ≈ 1.16`; el deck usa **~1.2 años**.
- Lectura: es una comparación de magnitud, no un contrafactual. El punto es que el dinero invertido en una obra no estuvo disponible para otra.
- La fuente de RD$32.3B para L2C y de ~RD$121,000M para el subsidio está en §9 y §13, respectivamente.

---

## 11. Odebrecht — SCJ / prensa

**Usos en el deck:** lámina 23.

| Dato | Valor |
|---|---|
| Sobornos admitidos en RD | ~US$92M |
| Sobornos admitidos globales | ~US$788M |
| Países con operación | 12 |
| Acusados en RD | 14 |
| Condenas firmes | 0 |
| Absolución SCJ | ago 2024 (Rondón y Díaz Rúa) |
| Multa de Odebrecht al DOJ (EE.UU.) | US$3,500M |

**Fuentes**

- Diario Libre, *SCJ absuelve a todos los condenados por caso Odebrecht* (9 ago 2024):
  <https://www.diariolibre.com/actualidad/justicia/2024/08/09/scj-absuelve-a-todos-los-condenados-por-caso-odebrecht-/2814585>
- Hoy, *SCJ absuelve únicos dos condenados sobornos*:
  <https://hoy.com.do/el-pais/scj-absuelve-unicos-dos-condenados-sobornos_1013889.html>
- Departamento de Justicia de EE.UU., acuerdo con Odebrecht (2016).

---

## 12. FMI y focalización

**Usos en el deck:** lámina 42.

**Fuente**

- Proceso, *FMI pide al Gobierno dominicano revisar subsidios eléctricos y a combustibles ante presión fiscal* (23 nov 2026):
  <https://proceso.com.do/2026/11/23/fmi-pide-al-gobierno-dominicano-revisar-subsidios-electricos-y-a-combustibles-ante-presion-fiscal>

**Nota:** la afirmación “~70% de los clientes recibe tarifa subsidiada” proviene de declaraciones de la CDEEE en **2016** (Rubén Jiménez Bichara) y de estimaciones posteriores; no se localizó una publicación oficial 2026 que replique el porcentaje. El deck la usa como orden de magnitud y la atribuye a “FMI y economistas”, no a una medición propia.

- La Nación al Día, *El Gobierno subsidia al 70% de los clientes eléctricos* (7 sep 2016):
  <https://lanacionaldia.com/el-gobierno-subsidia-al-70-de-los-clientes-electricos>

---

## 13. Subsidio eléctrico y ejecución

**Usos en el deck:** láminas 18, 32, 37, 38, 40 y 41.

| Dato | Valor |
|---|---|
| Subsidio eléctrico al 23 oct 2026 | RD$98,132.8M |
| Proyección al cierre 2026 | ~RD$121,000M |
| Subsidio eléctrico 2025 | RD$105,849M |
| Subsidio diario 2026 | ~RD$331.5M |
| Combustibles al 20 nov 2026 | RD$45,598M |
| Combustibles al 27 nov 2026 | RD$46,145M |
| Proyección combustibles 2026 | ~RD$50,000M |

**Fuentes**

- DIGEPRES, ejecución del gasto 2025–2026.
- Diario Libre, *Subsidio eléctrico consume RD$3,315 millones cada día de 2026* (5 nov 2026):
  <http://www.diariolibre.com/economia/energia/2026/11/05/subsidio-electrico-consume-rd3315-millones-cada-dia-de-2026/3711228>
- Presidencia, comunicados sobre congelamiento tarifario y refuerzo de subsidios.

**Cálculos derivados**

- Proyección eléctrica: `98,132.8 ÷ 296 días × 365 ≈ RD$121,022M`.
- Promedio diario: `98,132.8 ÷ 296 ≈ RD$331.5M`. El titular de Diario Libre dice “RD$3,315 millones cada día”; la aritmética con el acumulado da RD$331.5M/día, que es la cifra que usa el deck.
- Proyección combustibles: `45,598 ÷ 324 días × 365 ≈ RD$51,363M`; el deck redondea a ~RD$50,000M.
- Total subsidios 2026: `~121,000 + ~50,000 = ~RD$171,000M`; el deck usa **~RD$170B** (redondeo de RD$171B) y lo presenta como 1.9% del PIB.

---

## 14. COVID-19 — cronología de la emergencia

**Usos en el deck:** láminas 13, 17 y 19.

| Fecha | Hito | Fuente |
|---|---|---|
| 19 mar 2020 | Primer cierre nacional y toque de queda | Listín Diario / Presidencia |
| 20 jul 2020 | Declaratoria formal del estado de emergencia (Decreto 265-20) | Presidencia |
| 11 oct 2021 | **Decreto 622-21**: se levanta el estado de emergencia y quedan sin efecto el toque de queda y las restricciones a tránsito, asociación y reunión | Presidencia |
| 16 feb 2022 | **Se suspenden todas las medidas restrictivas**: mascarilla, tarjeta de vacunación y restricciones en espacios públicos | Presidencia / Listín Diario |
| 5 may 2023 | **La OMS declara el fin de la emergencia de salud pública internacional (PHEIC)** | OMS / JAMA |

**Fuentes**

- Presidencia de la República Dominicana, *Poder Ejecutivo dispone levantamiento del estado de emergencia a partir del lunes* (8 oct 2021):
  <https://presidencia.gob.do/noticias/poder-ejecutivo-dispone-levantamiento-del-estado-de-emergencia-partir-del-lunes>
- Decreto 622-21 (PDF oficial):
  <https://presidencia.gob.do//sites/default/files/decree/2021-10/Decreto%20622-21.pdf>
- Presidencia, *Presidente Abinader elimina restricciones por el COVID-19 y dice que cuidarse es una responsabilidad individual* (16 feb 2022):
  <https://presidencia.gob.do/noticias/presidente-abinader-elimina-restricciones-por-el-covid-19-y-dice-que-cuidarse-es-una>
- Listín Diario, *Ponen fin a las restricciones tras 2 años del Covid-19* (17 feb 2022):
  <https://listindiario.com/la-republica/2022/02/17/709378/ponen-fin-a-las-restricciones-tras-2-anos-del-covid-19.html>
- Listín Diario, *El país lleva tres años de lucha contra el Covid-19* (1 mar 2023):
  <https://listindiario.com/la-republica/2023/03/01/764935/el-pais-lleva-tres-anos-de-lucha-contra-el-covid-19.html>
- Listín Diario, reportaje retrospectivo *Hace cuatro años el país “se cerró” por el Covid* (mar 2024), citado por el usuario. No se localizó una URL canónica estable; se usa como contexto y se cruza con las fuentes oficiales de arriba.
- OMS, *Statement on the fifteenth meeting of the IHR (2005) Emergency Committee on the COVID-19 pandemic* (5 may 2023):
  <https://www.who.int/news/item/05-05-2023-statement-on-the-fifteenth-meeting-of-the-international-health-regulations-(2005)-emergency-committee-regarding-the-coronavirus-disease-(covid-19)-pandemic>
- JAMA Network, *WHO Declares End of COVID-19 Global Health Emergency* (17 may 2023):
  <https://jamanetwork.com/journals/jama/fullarticle/2805298>

**Cálculo derivado**

- Duración de la emergencia global: 30 ene 2020 → 5 may 2023 = **3 años, 3 meses y 5 días**.
- Restricciones nacionales: 19 mar 2020 → 16 feb 2022 = **1 año, 10 meses y 28 días** (casi 2 años).
- Ventana completa de gestión de la emergencia (restricciones + transición sanitaria): **mar 2020 → may 2023**, poco más de 3 años.

**Nota de encuadre:** la lámina 19 no exonera ni condena; fija el calendario. La crítica al desempeño 2020–2026 sigue en pie, pero juzgar ese tramo como si hubiera sido un trienio normal ignora que el Gobierno operó buena parte del tiempo bajo emergencia sanitaria, restricciones y reactivación.

---

## 15. Prensa y contexto

- Presidencia, *El Gobierno mantiene congelada la tarifa eléctrica y refuerza subsidios*:
  <https://www.presidencia.gob.do/noticias/el-gobierno-mantiene-congelada-la-tarifa-electrica-y-refuerza-subsidios-para-proteger-el>
- SIE, comunicados de resoluciones y tarifas 2022–2026.
- Diario Libre, El Día, El Dinero, Acento, CDN y Proceso para contexto y verificación cruzada.
- EIA, promedios anuales WTI y perspectivas 2026.

---

## 16. Discrepancias y pendientes

1. **Tarifa residencial:** resuelta con las facturas reales de 355 y 406 kWh (oct–nov 2026): cargo fijo RD$127.83; tramos RD$6.17 / RD$8.71 / RD$13.04; el tramo alto solo aplica al consumo que excede 300 kWh. El ministro había citado RD$6.09 / RD$8.59 el 19 oct 2026; el deck usa la factura y lo indica en la lámina 25.
2. **“~70% recibe tarifa subsidiada”:** no hay publicación oficial 2026; la referencia más sólida es CDEEE 2016. Se mantiene como orden de magnitud.
3. **Facturas reales del usuario:** serie completa ene–nov 2026 en §3. La factura vigente de la lámina 25 es la de 355 kWh (nov 2026); la de 406 kWh (oct 2026) queda como mes anterior y se usa en la serie de la lámina 29. La factura de junio (438 kWh) tiene un período declarado que se solapa con mayo; se marca en la nota al pie.
4. **Tipo de cambio 2019:** unificado en **51.25** (promedio anual BCRD). El cálculo `12.89¢ × 51.25 = RD$6.61` se usa en las láminas 19, 24, 28 y 30.
5. **Proyecciones 2026:** son lineales desde el último dato oficial (ene–ago para GWh; ene–sep/nov para gasto). No incorporan estacionalidad de diciembre ni cambios tarifarios. La proyección de compras es ~21,390 GWh y ~US$3.39B (láminas 15 y 19).
6. **PIB nominal 2026:** RD$8,723,358.7M (MMP 2026–2030, ago 2026). Si se revisa, el “~1.9% del PIB” se mueve en décimas.
7. **PIB real 2020:** el *Informe 2020* del BCRD publicó −6.7%; la serie oficial base 2018 (`pib_dolares_2018.xls`) publica **−7.64%** y 2019 **+4.90%**. El deck usa la serie base 2018 vigente para no mezclar vintages con el +4.6% de 2026 (preliminar ene–sep, que se mantiene como dato oficial parcial).

---

## 17. Reproducibilidad

- **Lámina 07 — ejemplo del aire acondicionado (estimación didáctica, no dato del
  sistema):** 12,000 BTU inverter (16 SEER) a 24 °C, 8 h/día, 30 días →
  **≈150 kWh/mes** (144–150 kWh/mes en condiciones favorables; hasta ~180 con
  mayor carga térmica). Los **750 W** de la lámina son la referencia de cálculo
  (12,000 BTU ÷ 16 SEER), no un promedio medido: 180 kWh equivale a 750 W
  medios y 144–150 kWh a 600–625 W. El Inmetro/PBE mide para la mediana de 462
  modelos inverter de 12,000 BTU **1,130 W a carga plena** (35 °C exterior) y
  **406 W en carga parcial**; 8 h/día × 30 días da un rango de **97–271
  kWh/mes**, y 150 kWh cae dentro. Fuentes: Inmetro/PBE vía wattcerto.com.br
  (23 nov 2026); ABAL, *¿Cuánta luz consume un aire acondicionado?* (oct 2026);
  CasaPractic, *Air conditioner electricity use* (oct 2026). El bombillo y la
  plancha son aritmética directa: `10 W × 100 h = 1 kWh` y `1,500 W × ~0.67 h
  ≈ 1 kWh` (40 min efectivos por el termostato).
- Todas las series y cálculos están en este documento y en las notas al pie de cada lámina.
- El deck es un solo HTML autocontenido; los logos van embebidos como data URI.
- Fecha de cierre de datos: **26 nov 2026**.
- Si una fuente cambia, actualizar primero este documento y luego la lámina correspondiente.

---

## 18. Comparación regional — tarifa, salario, PIB y peso en el ingreso

**Usos en el deck:** láminas 26 (`:`), 27 (`;`) y 28 (`5`).

**Tarifa residencial, salario y PIB (2026)**

| País | Tarifa US$/kWh | Salario medio US$/mes | Año salario | PIB pc 2026 US$ | PIB país 2026 US$B | Energía 355 kWh RD$ | Energía 355 kWh US$ | Vs. RD | Peso en salario |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **RD - Punta Cana (mi factura)** | **0.381** | **485** | 2025 | **13,245** | **145.4** | **8,130** | **135.15** | **2.76×** | **27.9%** |
| Guatemala | 0.301 | 501 | 2025 | 6,980 | 132.3 | 6,427 | 106.85 | 2.18× | 21.3% |
| Uruguay | 0.255 | 1,192 | 2024 | 27,339 | 95.2 | 5,445 | 90.53 | 1.85× | 7.6% |
| El Salvador | 0.255 | 507 | 2025 | 6,124 | 39.4 | 5,445 | 90.53 | 1.85× | 17.9% |
| Honduras | 0.232 | 433 | 2025 | 3,663 | 41.0 | 4,954 | 82.36 | 1.68× | 19.0% |
| Chile | 0.231 | 1,024 | 2024 | 19,962 | 402.2 | 4,933 | 82.01 | 1.67× | 8.0% |
| Colombia | 0.212 | 499 | 2025 | 10,726 | 572.7 | 4,527 | 75.26 | 1.53× | 15.1% |
| Perú | 0.187 | 563 | 2025 | 11,498 | 399.6 | 3,993 | 66.39 | 1.35× | 11.8% |
| Panamá | 0.177 | 929 | 2025 | 20,877 | 96.5 | 3,779 | 62.83 | 1.28× | 6.8% |
| Costa Rica | 0.171 | 1,205 | 2025 | 21,282 | 115.3 | 3,652 | 60.71 | 1.24× | 5.0% |
| Brasil | 0.166 | 607 | 2025 | 12,397 | 2,654.8 | 3,545 | 58.93 | 1.20× | 9.7% |
| **Rep. Dominicana** | **0.138** | **485** | 2025 | **13,245** | **145.4** | **2,950** | **49.04** | **1.00×** | **10.1%** |
| México | 0.110 | 551 | 2025 | 16,191 | 2,176.2 | 2,349 | 39.05 | 0.80× | 7.1% |
| Ecuador | 0.097 | 538 | 2025 | 7,575 | 138.2 | 2,072 | 34.44 | 0.70× | 6.4% |
| Argentina | 0.092 | 811 | 2025 | 16,021 | 768.2 | 1,964 | 32.66 | 0.67× | 4.0% |
| Paraguay | 0.056 | 429 | 2025 | 9,907 | 64.0 | 1,196 | 19.88 | 0.41× | 4.6% |

- **Tarifa:** Global Petrol Prices, *Electricity prices*, actualización Q3 2026; promedio residencial 2023–2026. Es un promedio residencial, no la tarifa industrial ni el costo de compra del MEM. Para RD se usa la **tarifa efectiva de la factura total** (`0.138`), no la tarifa de energía sola.
- **Salario medio:** OIT/ILOSTAT, indicador `EAR_EMTA_SEX_CUR_NB` (ingreso medio mensual de asalariados, US$ corrientes), último año disponible: 2025; Uruguay y Chile 2024. Es salario bruto de asalariados, no ingreso disponible del hogar ni ingreso de toda la población.
- **PIB pc 2026:** FMI, *World Economic Outlook* octubre 2026, `NGDPDPC` (PIB per cápita, precios corrientes, US$). Es una proyección/estimación para 2026, no un dato cerrado.
- **PIB país 2026:** FMI, *World Economic Outlook* octubre 2026, `NGDPD` (PIB, precios corrientes, US$ miles de millones). Para 2026 es una proyección/estimación, no un dato cerrado.
- **Energía de 355 kWh:** `355 × tarifa`. Para RD se usa la **factura total real con cargo fijo**: `RD$2,950.03 ÷ 60.15 = US$49.04` (tarifa efectiva `49.04 ÷ 355 = 0.1381 US$/kWh = 13.8¢/kWh`), no la energía sola (`RD$2,822.20 = US$46.92`, `13.2¢/kWh`). La factura incluye `RD$127.83` de cargo fijo y el tramo subsidiado `<700 kWh`.
- **Energía en RD$:** `energía US$ × 60.15` (tipo de cambio de la factura, RD$/US$). Para RD se usa el monto real de la factura total: `RD$2,950.03`. El monto en RD$ se muestra primero y el US$ después, en tamaño menor y más opaco.
- **Vs. RD:** `energía de 355 kWh en US$ del país ÷ 49.04`. Es una razón contra la **factura total** dominicana, no contra la energía activa; por eso RD queda en 1.00×. Diez países quedan por encima de RD (Guatemala, Uruguay, El Salvador, Honduras, Chile, Colombia, Perú, Panamá, Costa Rica y Brasil); cuatro por debajo (México, Ecuador, Argentina y Paraguay).
- **Punta Cana (CEPM):** contrafactual con la tarifa única residencial `RBT-1 = RD$22.90/kWh`, sin cargo fijo, sin escalones y sin subsidio FETE. `355 × 22.90 = RD$8,129.50`; `8,129.50 ÷ 60.15 = US$135.15` (tarifa efectiva `0.3807 US$/kWh`, se muestra `0.381`). Vs. RD: `135.15 ÷ 49.04 = 2.76×`. Peso: `135.15 ÷ 485 = 27.9%`. La fila usa el mismo salario y los mismos PIB que la fila de RD porque describe el mismo país bajo otra distribuidora, no otro país.
- **Punta Cana ≠ promedio nacional:** la fila es un escenario (“mi factura si viviera allá”), no la tarifa representativa de RD. La fila `Rep. Dominicana` conserva la factura real de las EDE con subsidio; por eso ambas filas conviven y no se promedian.
- **Peso en salario:** `energía de 355 kWh ÷ salario medio`. Para RD se usa la factura total (`49.04 ÷ 485.14 = 10.1%`); si se usara solo la energía, el peso sería `9.7%`. En los demás países no se suma cargo fijo porque no se dispone de él; el peso es una estimación mínima.
- **Sin subsidio (RD):** `RD$5,572.77 ÷ 60.15 = US$92.65`, equivalente a `RD$15.70/kWh` (`0.261 US$/kWh`). Es el costo sin el aporte del Estado que muestra la lámina 25; queda en el rango de Uruguay (`0.255`) y El Salvador (`0.255`). Cálculo: `RD$5,572.77 = 355 × RD$15.70`.
- **Venezuela:** excluida. No hay salario medio comparable en ILOSTAT y la tarifa nominal casi cero no representa el costo real de un sistema colapsado.
- **Bolivia y Nicaragua:** excluidas de la tabla por falta de salario medio reciente en US$ (Bolivia sin serie USD; Nicaragua, último dato 2014).

**Contexto metodológico (lámina 28 `5`)**

- **Perfil de consumo:** `355 kWh/mes` es un hogar de clase media o media-baja con equipamiento básico. El hogar dominicano promedio consume menos y cae en los tramos `0–200` y `201–300 kWh`; su factura y peso en el ingreso suelen ser menores que el caso mostrado.
- **Umbral de subsidio:** en RD el subsidio es escalonado hasta `700 kWh`. Por encima de ese límite se pierde y la factura pasa a tarifa plena (`~RD$13.04+/kWh`), el tramo más caro de la región. Otros países usan subsidios focalizados por consumo muy bajo (`<100–150 kWh` en Centroamérica), por estrato socioeconómico (Colombia, Perú) o subsidios directos a la generación (Paraguay, Ecuador, Argentina, México).
- **Tarifa ≠ servicio:** la tarifa internacional promedia energía, cargos fijos e impuestos, pero cada país estructura el recibo distinto (potencia, punta/valle, alumbrado público, IVA). El precio por kWh no mide estabilidad, apagones ni necesidad de respaldo en el hogar.

**Fuentes**

- Global Petrol Prices, *Electricity prices* (Q3 2026): <https://www.globalpetrolprices.com/electricity_prices/>
- CEPM, *Tarifa Eléctrica* (actualizada oct 2026): <https://cepm.com.do/tarifa-electrica>
- OIT, ILOSTAT, *Average monthly earnings of employees* (`EAR_EMTA_SEX_CUR_NB`), consulta 2026-12-05: <https://ilostat.ilo.org/data/>
- FMI, *World Economic Outlook* octubre 2026, `NGDPDPC`: <https://www.imf.org/external/datamapper/NGDPDPC@WEO>
- FMI, *World Economic Outlook* octubre 2026, `NGDPD`: <https://www.imf.org/external/datamapper/NGDPD@WEO>
- OLADE / Banco Mundial, indicadores de pérdidas y SAIDI 2024.
- MEM, *Informe de desempeño del sector eléctrico* 2024–2025.
- CUED, declaraciones sobre usuarios ilegales (2024), vía prensa dominicana.

**Nota:** las tarifas y los salarios son promedios nacionales; dentro de cada país hay dispersión. El salario medio de asalariados no captura la economía informal, por lo que el peso en el ingreso es una aproximación. La comparación sirve para orden de magnitud, no para fijar una tarifa. La fila de Punta Cana es la única excepción: no es un promedio nacional, es la tarifa publicada de un concesionario privado aplicada al mismo perfil de consumo.

**Pérdidas totales de electricidad, 2024**

| País | Pérdidas |
|---|---:|
| Rep. Dominicana | 37.6% |
| América Latina y el Caribe (promedio) | 13.6% |
| México | 10.7% |
| El Salvador | 9.3% |
| Costa Rica | 9.1% |
| Uruguay | 8.5% |
| Colombia | 7.8% |

- RD: pérdidas totales (energía + cobranza), MEM 2024. El promedio LAC y los países comparados: OLADE / Banco Mundial, 2024.
- **Usuarios ilegales:** ~**800,000** (CUED, 2024). Como control: 298,649 de 3.17 millones de clientes sin medidor (MEM, dic-2024).
- **SAIDI (horas sin luz al año):** RD 175–245 h (MEM/EDE, 2024–2025); Uruguay 10.6 h; México 16.7 h; Colombia 25.5 h; Chile 27.6 h (OLADE/BM, 2024).
- **Cálculo derivado:** `37.6 ÷ 13.6 = 2.76 ≈ 2.8 veces` el promedio de América Latina.

**Fuentes**

- Global Petrol Prices, *Electricity prices* (marzo 2026): <https://www.globalpetrolprices.com/electricity_prices/>
- Banco Mundial, *GDP per capita (current US$)* 2024: <https://data.worldbank.org/indicator/NY.GDP.PCAP.CD>
- OLADE / Banco Mundial, indicadores de pérdidas y SAIDI 2024.
- MEM, *Informe de desempeño del sector eléctrico* 2024–2025.
- CUED, declaraciones sobre usuarios ilegales (2024), vía prensa dominicana.

**Nota:** las tarifas y los ingresos son promedios nacionales; dentro de cada país hay dispersión. La comparación sirve para orden de magnitud, no para fijar una tarifa.

---

## 19. Refinería, demanda e inversión — REFIDOMSA / MICM

**Uso en el deck:** lámina 32 (`*`).

| Dato | Valor | Corte |
|---|---|---|
| Consumo nacional de combustibles | 145,000–150,000 bpd | 2026 |
| Refidomsa procesa | ~30,000 bpd (capacidad 34,000) | 2026 |
| Importado ya refinado | ~115,000–120,000 bpd (79%) | 2026 |
| Capex refinería nueva | US$3.6–6.0 mil millones | benchmarks 2026 |
| Rango de capacidad | 90,000–150,000 bpd | — |
| Tiempo de construcción | 5–7 años | — |
| Crecimiento de demanda 2015–2024 | +2.10% anual (CAGR) | serie histórica |
| Demanda 2019–2024 | −0.14% anual | serie histórica |
| Crecimiento supuesto 2026–2036 | +1.5% anual | escenario |
| Demanda adicional a 2036 | +23,278 bpd | cálculo |
| Capex adicional | US$582–931M | cálculo |
| Inversión anual de seguimiento | US$54–87M/año | cálculo |
| Regla por punto de crecimiento | ≈ +1,450 bpd/año ≈ US$36–58M/año | cálculo |
| Subsidio a combustibles 2026 | RD$46,145M ÷ 60.21 = US$766M | 27 nov 2026 |
| Años de subsidio equivalentes a US$6.0B | 7.8 | cálculo |

- **Capex:** `US$40,000/bpd × 90,000–150,000 bpd = US$3.6–6.0B`. Es una estimación de orden de magnitud con benchmarks EPC 2026; no incluye financiamiento, permisos ambientales ni terreno.
- **Demanda:** CAGR 2015–2024 = +2.10%; 2019–2024 = −0.14%. El deck usa el +2.1% histórico y un escenario conservador de +1.5% anual.
- **Demanda adicional:** `145,000 × [(1.015)^10 − 1] ≈ 23,278 bpd` a 2036. Capex adicional: `23,278 × US$25,000–40,000 = US$582–931M`.
- **Inversión anual:** `US$582–931M ÷ 10 años = US$54–87M/año`.
- **Regla:** cada 1% de crecimiento ≈ +1,450 bpd/año; a US$25,000–40,000/bpd ≈ US$36–58M/año.
- **Equivalencia con el subsidio:** `6,000 ÷ 766 = 7.83 ≈ 7.8 años`.
- **Almacenamiento:** 25–30 días de cobertura hoy; meta 60–90 días. US$20M en 2027 para 2 de 9 tanques.

**Fuentes**

- Refidomsa, Samuel Pereyra, declaraciones del 26 nov 2026 (consumo, refinación, capex y tiempos).
- MICM, precios y volúmenes de combustibles 2026:
  <https://micm.gob.do/gobierno-congela-precios-de-principales-combustibles-2/>
- Benchmarks EPC 2026 para refinerías de 90,000–150,000 bpd.
- Serie histórica de demanda de combustibles: MICM / BCRD, 2015–2024.

**Nota:** refinar localmente no elimina la importación de crudo; sustituye parte del producto refinado importado por crudo y reduce el margen de refino pagado fuera. El ahorro estimado de margen es US$210–420M/año, con payback de 14–29 años.

---

## 20. Contrafactual de cobranza y obras ajustadas por inflación

**Uso en el deck:** láminas 28 (`_`, contrafactual) y 41 (`/`, Metro ajustado).

**Serie de pérdida total y abastecimiento (MEM)**

| Año | Pérdida total (100% − CRI) | Abastecimiento |
|---|---:|---:|
| 2019 | 29.6% | 87.2% |
| 2020 | 36.8% | 96.5% |
| 2026 | 42.0% (año móvil a ago) | 97.8% (ene–ago) |

- **Cálculo derivado:** la lámina 28 usa la serie del propio deck (29.6% → 36.8%, +7.2 pp), no el “~10 puntos” que a veces se cita en la discusión pública. La serie MEM no sostiene 10 puntos entre 2019 y 2020.
- **Choques externos citados:** pandemia (2020), invasión de Ucrania (2022), aranceles de EE.UU. (2025) y cierre de Hormuz / nueva guerra (2026).
- **“Toy' Jalto”:** expresión editorial del autor; no es un dato ni una medición.

**Obras ajustadas a RD$ de octubre 2026 (IPC 142.04)**

| Obra | Costo nominal | Año base | Costo ajustado | Veces que cabe ~RD$170B |
|---|---:|---|---:|---:|
| Túnel Plaza Banderas | RD$3.3B | 2025–26 | RD$3.42B | ~50× |
| Av. República Colombia | RD$10B | 2025 | RD$10.35B | ~16× |
| Metro L2C | RD$32.3B | 2022–26 | RD$35.54B | ~4.8× |

- Ajuste: `costo nominal × (142.04 ÷ IPC del año base)`. Para el Túnel y la Av. Colombia se usa el IPC de 2025–26; para el Metro L2C se ajusta tramo por tramo.
- La lámina 41 usa el Metro L1 + L2A ajustado (~RD$126B) frente a un año de subsidios (~RD$170B). Las equivalencias ~50×, ~16× y ~4.8× se retiraron con la lámina de equivalencia de obras; la tabla queda como respaldo de cálculo.

**Fuentes**

- MEM, serie de pérdidas y abastecimiento 2019–2026 (§1 de este documento).
- BCRD, IPC octubre 2026 = **142.04**.
- OPRET / MOPC / Presidencia, costos de las obras (§9 de este documento).
- Cálculos propios de ajuste y de equivalencia.

**Nota:** el ajuste por inflación hace comparables obras de distintos años; no incorpora sobrecostos ni cambios de alcance.

---

## 21. Puente de gestión 2020–2026 — láminas 18, 22 y 29

**Uso en el deck:** lámina 18 (`>`, Punta Catalina), lámina 29 (`_`, herencia y choques) y lámina 22 (`k`, balance 2020–2026).

**Regla de lectura:** la lámina 18 juzga el activo y su sobrecosto, no la gestión completa; la auditoría cubre 2013–2021 e incluye el primer año de Abinader. Las láminas 22 y 29 separan el punto de partida (agosto 2020) del resultado a agosto 2026. No se mezclan denominadores: capacidad, generación y pérdidas usan cortes distintos y se declaran en cada fila.

### 21.1 Punta Catalina (lámina 18)

| Dato | Valor | Corte | Fuente | Conf. |
|---|---|---|---|---|
| Capacidad | 752 MW (2 × 376 MW) | operación comercial | MEM, *Informe de Desempeño EEE ago 2026* | A |
| Contrato original | US$1,945M | 2013 | Cámara de Cuentas, auditoría CTPC 2013–2021 | A |
| Desembolso del Estado | US$3,276M (RD$148,021.2M) | 2013–2021 | Cámara de Cuentas, publicada 2 sep 2025 | A |
| Sobrecosto vs. contrato | US$1,331M (+68.4%) | 2013–2021 | Cálculo propio: `(3,276 − 1,945) ÷ 1,945` | B |
| Generación facturada | 2,757.2 GWh, −14.8% interanual | ene–ago 2026 | MEM, *Informe ago 2026*, p. 13 | A |
| Peso en el SENI | 16.6% de 16,629.5 GWh | ene–ago 2026 | Cálculo propio: `2,757.2 ÷ 16,629.5` | B |
| Precio de venta | 13.13 cUS¢/kWh | ene–ago 2026 | MEM, *Informe ago 2026* | A |

- El desembolso incluye RD$21,100.1M “no validados” y RD$10,091.0M pagados por Hacienda fuera de la contabilidad de la CDEEE.
- **No usar** un “costo final único”: conviven US$1,945M (contrato), US$3,276M (desembolso auditado) y ~US$2,340M (estimación de prensa, §10). La lámina usa contrato y desembolso, que son los dos extremos documentados.
- La generación de 2026 cae frente a 2025 (3,235.3 GWh comparables); no se usa para negar la planta, sino para mostrar que su aporte ya no crece.

### 21.2 Herencia de agosto de 2020 (láminas 22 y 29)

| Dato | Valor | Corte | Fuente | Conf. |
|---|---|---|---|---|
| Pérdidas MEM | 33.1% | 2020 | MEM, *Informe dic 2020* | A |
| Pérdida total | 36.8% | 2020 | Cálculo propio: `1 − (1 − 0.331) × 0.944` | B |
| Aportes del Gobierno a las EDE | US$578.6M | 2020 | MEM, resultados financieros EDE | A |
| PIB real | −7.64% | 2020 | BCRD, serie PIB base 2018 (`pib_dolares_2018.xls`) | A |
| Pobreza monetaria general | 23.4% | 2020 | MEPyD, Boletín de pobreza monetaria | A |
| Deuda corriente con generadores | US$36.9M | 2020 | MEM, sección “Deuda corriente con generadores” | A |
| Capacidad instalada | 3,981 MW | 2018 | CNE, Boletín Informativo CNE 10 | A |

- La capacidad de 3,981 MW es el último dato comparable antes de 2020; se usa como base del crecimiento, no como foto de agosto de 2020.
- **No usar** salario mínimo ni inversión pública de 2020: no hay base comparable verificada (§16 y dossier §7). **Deuda pública 2020 verificada:** BCRD, `Deuda_Consolidada_Por_Sector.xls`: consolidada 69.40% del PIB (US$54,469.25M; PIB US$78,481.4M) y SPNF 56.86% (US$44,622.33M); con el PIB base 2018 (US$78,686.5M) el mismo saldo daría 69.22%. No se usa en el balance para no mezclar perímetros con la deuda con generadores.

### 21.3 Balance 2020–2026 (lámina 22)

| Dato | 2020 | 2026 | Cálculo / corte | Fuente | Conf. |
|---|---|---|---|---|---|
| Capacidad instalada | 3,981 MW (2018) | 7,623 MW (jun) | `7,623 ÷ 3,981 − 1 = +91.5%` → deck redondea **+92%** | CNE, Boletín CNE 10 | A / B |
| Renovables instaladas | — | 2,915.62 MW (jun) | `2,915.62 ÷ 7,623 = 38.2%` → deck usa **38%** | CNE, Boletín CNE 10 | A / B |
| Renovables en generación bruta | 9.1% | 18.0% (ene–ago) | no convencionales, sin hidro | MEM | A |
| Pérdida total | 36.8% | 42.0% (año móvil a ago) | `1 − CRI` | MEM / cálculo propio | A / B |
| Aportes a las EDE | US$578.6M | US$1,659.3M (2025); US$1,284.7M (ene–ago 2026) | año completo 2025 vs. corte 2026 | MEM | A |
| Deuda corriente con generadores | US$36.9M | US$200.3M (ago) | — | MEM | A |
| PIB real | −7.64% | +4.6% (ene–sep) | base 2018; 2020 serie oficial vigente | BCRD | A |
| Pobreza monetaria general | 23.4% | 14.58% (1er sem, preliminar) | no cerrar el año | MEPyD / prensa oct 2026 | A / B |

- **Denominadores de renovables:** 38% es capacidad instalada; 18.0% es generación bruta no convencional (sin hidro). No son intercambiables. El 27.66% de energía neta del CNE incluye hidro y generación distribuida (dossier §2).
- **Aportes:** la comparación 2020 vs. 2025 es año completo contra año completo; el dato 2026 es parcial (ene–ago) y no se anualiza en la lámina.
- **Pobreza:** 14.58% es promedio semestral preliminar; la lámina lo marca como tal y no lo presenta como cierre anual.

**Fuentes**

- MEM, *Informe de Desempeño del Sector Eléctrico, agosto 2026*:
  <https://mem.gob.do/wp-content/uploads/2026/11/Informe_Desempeno_EEE_agosto_2026-.pdf>
- Cámara de Cuentas, auditoría CTPC 2013–2021 (2 sep 2025):
  <https://camaradecuentas.gob.do/index.php/ultimas-auditorias/item/635-informe-de-la-auditoria-practicada-en-el-ministerio-de-energia-y-minas-mem-sobre-el-activo-central-termoelectrica-punta-catalina-ctpc-desde-sus-inicios-en-el-ano-2013-2021>
- CNE, *Boletín Informativo CNE 10* (20 oct 2026):
  <https://cne.gob.do/wp-content/uploads/2026/10/Boletin-Informativo-CNE-10-20102026.pdf>
- BCRD, serie PIB base 2018 (`pib_dolares_2018.xls`) y preliminar ene–sep 2026.
- MEPyD, *Boletín de pobreza monetaria* (A6-N8) y prensa de oct 2026.
- Cálculos propios de sobrecosto, crecimiento, participación y pérdida total.

**Nota editorial:** el puente describe un balance, no una absolución ni una condena. La 18 reconoce la planta y separa el sobrecosto; la 22 fija el punto de partida y muestra que la capacidad y las renovables crecieron, pero la economía de la distribución y el subsidio empeoraron; la 29 reparte la herencia entre ambos gobiernos y los choques externos.

---

## 22. CEPM y Punta Cana — tarifa privada, pérdidas y calidad

**Usos en el deck:** láminas 27 (`;`), 28 (`5`) y 44 (`'`), como contraste.

**Ficha de la tarifa**

- **Afirmación:** la tarifa residencial única de CEPM para baja tensión es RD$22.90/kWh.
- **Valor:** RD$22.90/kWh (RBT-1).
- **Unidad:** pesos dominicanos por kilovatio-hora.
- **Período:** tarifa vigente, actualización de octubre 2026.
- **Corte:** consulta 2026-12-10.
- **Fuente:** [A] CEPM, *Tarifa Eléctrica*, «Tarifa baja tensión regular (RBT-1): RD$22.90 kWh», actualizada octubre 2026. Resolución SIE-147-2026-TF (sep 2026), citada por el pliego.
- **URL:** <https://cepm.com.do/tarifa-electrica>
- **Cálculo:** `355 kWh × RD$22.90 = RD$8,129.50`; `8,129.50 ÷ 60.15 = US$135.15`; tarifa efectiva `22.90 ÷ 60.15 = 0.3807 US$/kWh` (se muestra `0.381`).
- **Contraste:** EXEN, *Tarifas eléctricas de República Dominicana por distribuidora* (consulta 2026-12-10), reproduce RD$22.90 para CEPM y la Resolución SIE-147-2026-TF.
- **Confianza:** Alta — tarifa publicada por el concesionario y replicada por el regulador.
- **Nota:** RBT-1 no lleva cargo fijo ni escalones; tampoco recibe el subsidio FETE de las EDE. El usuario pidió RD$8,129.50 y US$135.14; la división exacta a 60.15 da **US$135.15**, que es la cifra que usa el deck. La diferencia de un centavo es redondeo, no una corrección de tarifa.

**Ficha de pérdidas**

- **Afirmación:** CEPM registra un índice de pérdidas en distribución de 3.23%, muy por debajo de las EDE estatales.
- **Valor:** 3.23%.
- **Período:** cierre de febrero de 2025.
- **Fuente:** [A] CEPM, *CEPM reafirma su liderazgo en suministro eléctrico confiable ante ministro de Energía y Minas* (2025).
- **URL:** <https://cepm.com.do/cepm-reafirma-su-liderazgo-en-suministro-electrico-confiable-ante-ministro-de-energia-y-minas>
- **Confianza:** Alta — dato publicado por la empresa; no es una medición independiente.
- **Nota:** es pérdida de distribución (energía comprada no vendida en su red), no la pérdida total del SENI. No se compara directamente con el 37.6% nacional de 2024 ni con el 39.2% MEM de 2026; se usa como orden de magnitud del modelo privado.

**Ficha de calidad del servicio**

- **Afirmación:** los clientes de CEPM acumulan 6 horas de interrupción al año (SAIDI), frente a las 520 horas que permite la regulación para el resto del país.
- **Valor:** 6 h/año; 520 h/año de tope regulatorio.
- **Período:** acumulado a diciembre 2025; tope de la Resolución 066-2016 de la SIE.
- **Fuente:** [A] CEPM, *Indicadores Calidad de Servicio*.
- **URL:** <https://cepm.com.do/indicadores-calidad-de-servicio>
- **Cálculo:** disponibilidad `1 − 6 ÷ 8,760 = 99.93%`.
- **Confianza:** Alta — indicador declarado por el concesionario y marco regulatorio identificado.
- **Nota:** el SAIDI mide duración media de interrupción por cliente; no mide frecuencia (SAIFI) ni calidad de voltaje. El contraste con las 520 h es contra el máximo regulatorio, no contra el promedio real de las EDE (175–245 h en 2024–2025, §18).

**Ficha de pérdidas de las EDE estatales**

- **Afirmación:** entre enero y septiembre de 2026 las EDE perdieron el equivalente al 44.4% de la energía adquirida; Edeeste llegó a 60.7% hasta agosto.
- **Valor:** 44.4% (EDE, ene–sep 2026); 60.7% (Edeeste, ene–ago 2026).
- **Unidad:** porcentaje de la energía adquirida.
- **Corte:** septiembre 2026 (EDE); agosto 2026 (Edeeste).
- **Fuente:** [A] MEM, *Informe de Desempeño del Sector Eléctrico*, ene–sep 2026, citado por Diario Libre / CREES (10 dic 2026); [D] elDinero, *Distribuidoras de electricidad recibieron 582,099 reclamos hasta agosto 2026*, para el desglose por EDE.
- **URL:** <https://diariolibre.com/economia/finanzas/2026/12/09/las-ede-con-un-menor-margen-de-venta-y-elevadas-perdidas/3744865>
- **URL:** <https://eldinero.com.do/389219/distribuidoras-de-electricidad-recibieron-582099-reclamos-hasta-agosto-2026>
- **Cálculo:** `44.4%` es pérdida total (energía no facturada + facturada no cobrada); por cada 100 kWh comprados se recuperan ingresos de 55.6 kWh.
- **Confianza:** Alta — cifra del informe de desempeño del MEM; el desglose por EDE se apoya en la misma familia de reportes.
- **Nota:** no confundir con la lámina 44, que usa **energía** de julio 2026 (Edeeste 56.7%) y caja 60.3%. El 60.7% de Edeeste es **pérdida total** a agosto; por eso la lámina 27 dice «no cobran 44.4% de lo que compran» y no mezcla las dos métricas.

**Fuentes**

- CEPM, *Tarifa Eléctrica*: <https://cepm.com.do/tarifa-electrica>
- CEPM, *Indicadores Calidad de Servicio*: <https://cepm.com.do/indicadores-calidad-de-servicio>
- CEPM, *CEPM reafirma su liderazgo en suministro eléctrico confiable ante ministro de Energía y Minas*: <https://cepm.com.do/cepm-reafirma-su-liderazgo-en-suministro-electrico-confiable-ante-ministro-de-energia-y-minas>
- MEM, *Informe de Desempeño del Sector Eléctrico*, ene–sep 2026, vía Diario Libre / CREES (10 dic 2026): <https://diariolibre.com/economia/finanzas/2026/12/09/las-ede-con-un-menor-margen-de-venta-y-elevadas-perdidas/3744865>
- elDinero, *Distribuidoras de electricidad recibieron 582,099 reclamos hasta agosto 2026*: <https://eldinero.com.do/389219/distribuidoras-de-electricidad-recibieron-582099-reclamos-hasta-agosto-2026>
- SIE, Resolución 066-2016 (tope de SAIDI) y Resolución SIE-147-2026-TF (tarifa CEPM).
