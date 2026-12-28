# Metodología y trazabilidad — deuda pública RD (2000–2026)

> Nota de cálculo del deck 004. Fecha de acceso a fuentes: **26 dic 2026**.
> Última actualización metodológica: **27 dic 2026** (crecimiento real del PIB).
> Todos los archivos originales están en `data/raw/` (ignorado por git) y sus
> URL, cortes y SHA-256 están en `../README.md`.

## 1. Fuentes oficiales usadas

| Uso en el deck | Archivo / documento | Corte |
|---|---|---|
| Serie anual consolidada, SPNF, BCRD e intragubernamental | BCRD, `Deuda_Consolidada_Por_Sector.xls`, hojas `Por Sector (US$)` y `Por Sector (% PIB)` | 2000–2025 (cierre) |
| Composición trimestral T3 2026 | BCRD, `Deuda_Consolidada_Por_Sector_Trimestral.xlsx`, hojas `Sector (US$)` y `Sector (%PIB)` | T3 2026 (30 sep 2026) |
| Verificación de externa/interna y consolidación | BCRD, `Deuda_Consolidada_Por_Fuente_Trimestral.xlsx` | T3 2026 |
| Deuda SPNF mensual y acreedores | DGCP / Ministerio de Hacienda, `Noviembre-2026-Cifras-de-deuda-Web-MHE.xlsx`, `Octubre-2026-Cifras-de-deuda-Web-MHE_5597.xlsx`, `Diciembre-2025-Cifras-de-deuda-Web-MHE.xlsx`, hoja `Saldo Deuda` | 31 dic 2025, 31 oct 2026 y 30 nov 2026 |
| Contexto pre-2000 (solo deuda externa) | BCRD, `Deuda1961-2004.xls` | 1996–1999 (cierre) |
| PIB nominal en US$ (verificación de denominadores) | BCRD, `pib_dolares_2018.xls` | 1996–2025(p) |
| Crecimiento real anual del PIB (base 2018) | BCRD, `pib_dolares_2018.xls`, hoja `PIB per Cápita` (índice de volumen encadenado) | 1996–2025(p) |
| PIB trimestral base 2018 (verificación 2026) | BCRD, `pib_2018.xlsx`, hoja `PIB_Trimestral` | Q1–Q2 2026(p) |
| Presupuesto 2027 y reformulaciones 2026 | DIGEPRES, Informe Explicativo Ley 103-26 (PGE 2027) | nov 2026 |
| Macroeconomía 2026 | BCRD, Resultados preliminares de la economía dominicana, enero–septiembre 2026 | sep 2026 |
| Crisis bancaria y recapitalización | Ley 167-07, Ley 6-06, Decreto 1093-04 y estados financieros auditados del BCRD 2004–2005 | 2003–2007 |
| Reglas fiscales y tributo | Ley 35-24 y Ley 30-26 | 2024–2026 |

## 2. Definiciones y fórmulas

- **SPNF (Sector Público No Financiero):** Gobierno Central + Resto del SPNF.
  Es la deuda que usualmente se atribuye al Gobierno en la comparación
  internacional. En el archivo anual: fila 14 de `Por Sector (US$)`.
- **BCRD bruta:** pasivos del Banco Central (fila 25). Incluye deuda externa
  (DEG, reportos, bonos) y deuda interna (certificados, bonos).
- **Deuda intragubernamental:** deuda del Gobierno Central frente al BCRD por
  los bonos de capitalización y recapitalización. El BCRD la descuenta para
  evitar doble contabilización. Desde 2005 incluye la capitalización
  (Ley 121-05) y la recapitalización (Ley 167-07); a partir de 2017 también
  incluye obligaciones por la declaratoria de emergencia conforme a la
  Ley 692-16 y la Ley 183-02. En el archivo anual: fila 18.
- **BCRD neta:** `BCRD bruta − intragubernamental`.
- **Deuda Pública Consolidada:**
  `SPNF + BCRD bruta − deuda intragubernamental`.
  Comprobación T3 2026:
  `68,171.14 + 16,152.07 − 2,224.90 = 82,098.31` US$M.
- **Ratios:** deuda / PIB nominal × 100. Los ratios anuales se toman de la
  hoja `Por Sector (% PIB)` del archivo anual del BCRD, que usa su propio PIB
  nominal (fila 28). No se recalculan con otro archivo de PIB.

## 3. Regla de cortes y comparabilidad

- **Comparación entre gobiernos:** se usan cierres oficiales de año
  (2000, 2004, 2012, 2020) y el último dato oficial consolidado (T3 2026,
  30 sep 2026). No se usa el estimado de traspaso de agosto de 2020 (~61% /
  ~49.7%), que no está respaldado por una serie oficial comparable.
- **Cierre 2020:** Deuda Consolidada 54,469.25 US$M / 69.40% del PIB;
  SPNF 44,622.33 US$M / 56.86%; BCRD bruta 12,227.83 US$M / 15.58%;
  intragubernamental 2,380.91 US$M / 3.03%.
- **T3 2026:** Consolidada 82,098.31 US$M / 56.61%; SPNF 68,171.14 US$M /
  47.01%; BCRD bruta 16,152.07 US$M / 11.14%; intragubernamental
  2,224.90 US$M / 1.53%; BCRD neta 13,927.17 US$M / 9.60%.
  Externa consolidada 49,325.73 US$M / 34.01%; interna consolidada
  32,772.58 US$M / 22.60%.
- **SPNF mensual (DGCP) no se mezcla con la consolidada trimestral (BCRD).**
  El último dato mensual oficial del SPNF es noviembre de 2026:
  67,430.12 US$M / 46.5% del PIB. Octubre de 2026: 67,629.31 US$M / 46.6%.
  Diciembre de 2025: 61,549.89 US$M / 47.9%.
- **Cambio 2020–T3 2026:** 5 años y 9 meses desde el cierre de 2020
  (31 dic 2020) hasta el 30 sep 2026. Variación consolidada:
  `56.61 − 69.40 = −12.79` puntos; por año: `−12.79 / 5.75 = −2.22` pts/año.
  SPNF: `47.01 − 56.86 = −9.85` puntos.
- **Variaciones por gestión (cierres oficiales):**

| Gestión | Consolidada inicio → fin | Var. | SPNF inicio → fin | Var. | Años | Pts/año |
|---|---|---:|---|---:|---:|---:|
| 2000–2004 (Mejía) | 18.20% → 46.90% | +28.70 | 13.41% → 28.40% | +14.99 | 4 | +7.18 |
| 2004–2012 (Fernández) | 46.90% → 41.34% | −5.56 | 28.40% → 32.10% | +3.70 | 8 | −0.70 |
| 2012–2020 (Medina) | 41.34% → 69.40% | +28.06 | 32.10% → 56.86% | +24.76 | 8 | +3.51 |
| 2020–T3 2026 (Abinader) | 69.40% → 56.61% | −12.79 | 56.86% → 47.01% | −9.85 | 5.75 | −2.22 |

  La convención de períodos usa el cierre del año de inicio y el cierre o corte
  del año final; no pretende fechar el traspaso de mando día por día.

## 4. Radiografía 2026: composición y participación

- **Participación en la consolidada T3 2026:**
  - SPNF: `68,171.14 / 82,098.31 = 83.04%`.
  - BCRD neta: `13,927.17 / 82,098.31 = 16.96%`.
  - Para el pie: BCRD bruta `16,152.07 / 82,098.31 = 19.67%`;
    intragubernamental `2,224.90 / 82,098.31 = 2.71%`.
- **Externa vs interna del SPNF (nov 2026):**
  - Externa: `7,869.01 + 2,101.01 + 37,935.04 = 47,905.06` US$M (71.04%).
  - Interna: `19,435.33 + 89.74 = 19,525.07` US$M (28.96%).
- **Acreedores del SPNF (nov 2026, 67,430.12 US$M):**

| Acreedor | US$M | % SPNF |
|---|---:|---:|
| Bonos externos | 37,935.04 | 56.26% |
| Bonos internos | 19,435.33 | 28.82% |
| Organismos multilaterales | 7,869.01 | 11.67% |
| Bilaterales | 2,101.01 | 3.12% |
| Banca / suplidores | 89.74 | 0.13% |

  Bonos externos + internos = `57,370.37` US$M = **85.08%** del SPNF.
- **Variación dic 2025 → nov 2026 (SPNF, DGCP):**
  `67,430.12 − 61,549.89 = +5,880.23` US$M (`+9.55%`, ~+9.6%);
  ratio `47.9% → 46.5%` (`−1.4` pp). El PIB nominal usado por DGCP pasó de
  128,424.4 a 145,026.7 US$M. El archivo anual del BCRD para 2025 muestra
  SPNF 48.14% porque usa un PIB de 127,849.2 US$M; se cita como nota de pie.

## 5. Discrepancias de denominadores (PIB) y de cifras de prensa

- **PIB 2025:** BCRD anual `Deuda_Consolidada_Por_Sector.xls` usa
  127,849.2 US$M (consolidada 57.93%; SPNF 48.14%). El trimestral usa
  127,861.4 US$M (consolidada 57.92%; SPNF 48.14% redondeado). El archivo
  `pib_dolares_2018.xls` reporta 2025(p) 127,437.3 US$M y 2020 78,686.5 US$M
  frente a 78,481.4 US$M en el archivo de deuda. Son vintages y revisiones
  distintas; por eso los ratios anuales se leen directamente del archivo de
  deuda y no se recalcula el denominador.
- **DGCP mensual:** usa PIB 128,424.4 US$M para dic 2025 y 145,026.7 US$M
  para 2026. Por eso el cierre 2025 de DGCP es 47.9% y el anual BCRD 48.14%.
  La comparación dic 2025 → nov 2026 se hace dentro de la misma familia DGCP
  (47.9% → 46.5%) y el dato anual BCRD va al pie.
- **CREES / prensa (84,804.4 US$M / 58.5%):** suma SPNF de octubre
  (67,629.3) más una cifra bruta del BCRD sin restar la deuda
  intragubernamental y mezcla cortes. La cifra oficial consolidada BCRD del
  T3 2026 es **82,098.31 US$M / 56.61%** (SPNF 68,171.14 + BCRD bruta
  16,152.07 − intragubernamental 2,224.90). No se usa 84,804.4 / 58.5%.
- **2020:** el cierre oficial anual es 69.40% consolidada (US$54,469.25M) y
  56.86% SPNF (US$44,622.33M), con el perímetro SPNF + BCRD bruto −
  intragubernamental y el PIB de US$78,481.4M del propio archivo anual. Ese
  archivo indica que los ratios se actualizaron con el PIB revisado en
  febrero de 2023. Con el PIB base 2018 de `pib_dolares_2018.xls`
  (US$78,686.5M), el mismo saldo consolidado daría **69.22%**
  (`54,469.25 / 78,686.5`). La nota del BCRD de 2021 citaba 69.2%
  preliminar (<https://www.bancentral.gov.do/a/d/5029-politica-economica-deuda-publica-y-mercados-financieros-en-tiempos-de-pandemia>).
  No se usa el estimado de traspaso de agosto de 2020
  (~61% / ~49.7%) ni se presenta como dato oficial.
- **Ley 35-24:** el ancla de `<40%` del PIB a 2035 del artículo 4 aplica al
  **Gobierno General Nacional** (Administración Pública Central,
  descentralizadas no financieras e instituciones de seguridad social), no
  exactamente al perímetro consolidado SPNF + BCRD. En la lámina de rangos se
  usa como referencia legal y se advierte la diferencia de perímetro.

## 6. Historia 2003–2007: crisis, rescate y marco legal

- **2003:** caída de BANINTER y problemas de BANCRÉDITO y Banco Mercantil.
  El Estado otorgó facilidades de liquidez por **RD$105,695,384,251**.
- **Pérdidas acumuladas del BCRD al 31 dic 2005 (estados financieros
  auditados): RD$202,140,583,810.** De ellas, RD$39,535,672,978 (19.6%)
  se generaron hasta el 31 dic 2002 y RD$162,604,910,832 (80.4%) después de
  la crisis de 2003. Fuente: Ley 167-07, considerandos.
- **Decreto 1093-04 (3 sep 2004):** transfiere del BCRD a la Secretaría de
  Estado de Finanzas la responsabilidad del registro y servicio de la deuda
  externa del SPNF, con efecto **1 oct 2004**. Asigna al Departamento de
  Crédito Público el registro y seguimiento de la deuda; deroga el
  Decreto 216-88.
- **Ley 121-05 (abril 2005):** autorizó un bono de **RD$2,325,000,000** para
  capitalizar el BCRD. La Ley 167-07 la cita con fecha 7 de abril de 2005;
  los estados financieros auditados del BCRD 2004–2005 dicen que se promulgó
  el 8 de abril de 2005. En el deck se usa solo el mes para no fijar una
  fecha contradictoria entre fuentes oficiales.
- **Ley 6-06 (20 ene 2006):** Ley de Crédito Público; crea el Consejo de la
  Deuda Pública y la Dirección General de Crédito Público (DGCP) como
  dependencia de la Secretaría de Estado de Hacienda.
- **Ley 167-07 (13 jul 2007):** autoriza la emisión de hasta
  **RD$320,000,000,000** en bonos de recapitalización en un plazo de 10 años.
  Ese monto autorizado **no es** la pérdida acumulada de RD$202,140.6M; esta
  última es la cifra auditada al cierre de 2005 que originó el plan. La ley
  cita la Ley 494-06 y la Ley 121-05.
- **Decreto 534-05 (23 sep 2005)** creó la Comisión de Alto Nivel; el Plan de
  Recapitalización fue aprobado el 25 jul 2006.

## 7. Déficit 2026 y reglas fiscales

Fuente: DIGEPRES, Informe Explicativo del PGE 2027 (Ley 103-26), sección 4 y
Tabla 19. Comparación de las tres leyes de 2026:

| Ley | Fecha | Ingresos totales (RD$M) | Gastos totales (RD$M) | Déficit (RD$M) | % PIB |
|---|---|---:|---:|---:|---:|
| Ley 99-25 (presupuesto inicial) | ago 2025 | 1,342,258.2 | 1,622,833.4 | 280,575.3 | 3.2% |
| Ley 43-26 (primer reformulado) | 27 jul 2026 | 1,383,236.5 | 1,663,811.7 | 280,575.3 | 3.2% |
| Ley 99-26 (segundo reformulado) | 25 nov 2026 | 1,351,943.5 | 1,717,911.7 | 365,968.3 | 4.2% |

- La Ley 99-26 fue aprobada por la Cámara de Diputados el 19 nov 2026 y por
  el Senado el 24 nov 2026; promulgada el 25 nov 2026.
- La segunda reformulación recortó ingresos en RD$31,293.0M y aumentó el
  gasto en RD$54,100.0M (RD$44,000.0M, 81.3%, a subsidios). Financiamiento
  neto: RD$365,968.3M. Total de erogaciones (incluye aplicaciones
  financieras): RD$1,829,378.7M.
- Suspendió de forma excepcional, hasta el 31 dic 2026, la regla fiscal del
  artículo 5 de la Ley 35-24. La suspensión no afecta el resto de la ley y
  obliga a presentar un plan de corrección en el Marco Fiscal de Mediano
  Plazo.
- No se localizó una URL oficial directa del texto de la Ley 99-26; el dato
  se respalda con el informe oficial de DIGEPRES que la describe y tabula.
  El texto de la Ley 30-26 sí está enlazado en `sources` del deck.
- **PIB 2026 usado por DIGEPRES para el 4.2%:** RD$8,723,358.7M
  (revisión del 25 ago 2026, nota 1 de la Tabla 19).

## 8. Contexto macroeconómico

- BCRD, Resultados preliminares enero–septiembre 2026 (nov 2026):
  crecimiento real del PIB de **4.6%** ene–sep 2026 y **4.7%** en jul–sep
  2026; por trimestre: 4.1% ene–mar, 5.0% abr–jun, 4.7% jul–sep.
  Cifras preliminares.

## 9. Contexto pre-2000 (solo deuda externa)

El archivo anual consolidado del BCRD comienza en 2000. Para antes de 2000
solo se dispone de la serie de deuda pública externa global
(`Deuda1961-2004.xls`); por eso no se compara con la consolidada. Con el PIB
de `pib_dolares_2018.xls`:

| Año | Deuda externa (US$M) | PIB (US$M) | Deuda externa / PIB |
|---:|---:|---:|---:|
| 1996 | 3,807.31 | 17,516.84 | 21.74% |
| 1997 | 3,572.18 | 19,822.34 | 18.02% |
| 1998 | 3,545.36 | 21,230.37 | 16.70% |
| 1999 | 3,660.90 | 22,002.72 | 16.64% |

El archivo pre-2000 termina en junio de 2004; para 2004 se usa la serie anual
consolidada (`Deuda_Consolidada_Por_Sector.xls`).

## 10. Crecimiento real del PIB (base 2018)

- **Fuente:** BCRD, `pib_dolares_2018.xls`, hoja `PIB per Cápita`.
  Columna 6: `PIB Referencia 2018 (Índices Encadenados)`, años 1991–2025;
  bloque `Tasas de Crecimiento (%)`, columna 6: variación real anual
  1992–2025. 2023–2025 están marcados `(p)` provisionales.
- **Fórmula:** `(Índice de volumen t / Índice de volumen t−1 − 1) × 100`.
  Se verificó que coincide con la fila publicada de crecimiento para cada año.
- **Serie 2000–2025 usada en la lámina de contraste (% anual):**
  2000 4.65; 2001 2.47; 2002 4.49; 2003 −1.35; 2004 2.59; 2005 9.43;
  2006 9.17; 2007 7.42; 2008 3.27; 2009 1.00; 2010 8.40; 2011 3.19;
  2012 2.78; 2013 4.93; 2014 7.11; 2015 6.99; 2016 6.72; 2017 3.93;
  2018 7.10; 2019 4.90; 2020 −7.64; 2021 13.66; 2022 5.27; 2023 2.16;
  2024 4.77; 2025 2.35.
- **Discrepancias con la tabla de prensa o de terceros:** la tabla recibida
  redondeaba 2020 a −7.9% y 2021 a 14.0%; la serie oficial base 2018 publica
  **−7.64%** y **13.66%**. Para 2024 y 2025 coinciden 4.77% y 2.35%. Las
  cifras pre-2000 de terceros son aproximadas y no se usan para la lámina
  (que empieza en 2000). Se prioriza la serie oficial del BCRD.
- **2026 parcial (no se mezcla con la serie anual):** `infeco_preliminar2026-09.pdf`
  reporta crecimiento de **4.6%** en enero–septiembre 2026: 4.1% ene–mar,
  5.0% abr–jun y 4.7% jul–sep. `pib_2018.xlsx` solo llega a Q2 2026:
  4.0759% (Q1), 4.9463% (Q2) y promedio 4.5122%; es un corte anterior y se
  usa solo como verificación. El pie de la lámina cita 4.6% (ene–sep) y la
  deuda consolidada de T3 2026 (56.61%).
- **Contraste con deuda:** los ratios de deuda se leen de
  `Deuda_Consolidada_Por_Sector.xls` (hoja `Por Sector (% PIB)`), no se
  recalculan con este archivo de PIB. La lámina `sync` usa dos paneles con
  escalas propias y un mismo eje de años; no hay eje dual ni afirmación causal.
  Años: 2000–2025 (26 cierres anuales).

## 11. Redondeo y archivos procesados

- `processed/serie-deuda-2000-2025.csv`: US$M con 2 decimales; ratios con
  2 decimales; PIB con 1 decimal. Reproduce 2000–2025.
- `processed/pib-real-1996-2025.csv`: índice de volumen encadenado con 6
  decimales y variación real con 2 decimales; `estado` indica `preliminar`
  para 2023–2025. Reproduce 1996–2025.
- `processed/deuda-trimestral-2024-2026.csv`: 8 trimestres (dic 2024–sep
  2026) con US$M y ratios a 2 decimales. Incluye BCRD neta calculada.
- `processed/deuda-spnf-mensual-2025-2026.csv`: dic 2025, oct 2026 y nov
  2026; US$M a 2 decimales y ratio a 1 decimal como lo publica DGCP.
- `processed/deuda-spnf-nov-2026-acreedores.csv`: composición por acreedor;
  participación a 2 decimales.
- `processed/deuda-externa-1996-1999.csv`: contexto pre-2000 solo externo.
- Los porcentajes y variaciones del deck pueden redondearse a 1 o 2
  decimales; las cifras grandes se muestran en US$ miles de millones con 1
  decimal. Las sumas pueden diferir en 0.01 por redondeo.
