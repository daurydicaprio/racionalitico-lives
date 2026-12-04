# Auditoría de datos — Muertes por acción policial RD (2000–20 nov 2026)

> Documento de trabajo del deck. No es una lámina. Registra qué se verificó,
> con qué fuente y qué decisión se tomó cuando dos cifras no coincidieron.
>
> **Corte:** 20 de noviembre de 2026. **Acceso:** 2 de diciembre de 2026.
> **Serie:** 27 años (2000–2026), con 2026 parcial.

## 1. Resultado en una línea

La serie anual verificada suma **6,340 muertes**. El acumulado de 6,074 que
traía el brief **no se reproduce** con la serie publicada ni con ningún tramo
documentado. El deck publica 6,340 y dedica la cascada a explicar la diferencia.

## 2. Suma anual, tramo por tramo

| Tramo | Muertes | Comprobación |
|---|---:|---|
| 2000–2004 | 1,361 | 301+300+200+200+360 |
| 2005–2011 | 2,427 | 437+295+345+455+346+260+289 |
| 2012–2019 | 1,380 | 236+169+209+193+168+140+162+103 |
| 2020–2021 | 157 | 80+77 |
| 2022–2024 | 544 | 139+178+227 |
| 2025 | 187 | cierre oficial |
| 2026 (al 20 nov) | 284 | suma mensual |
| **Total** | **6,340** | 1,361+2,427+1,380+157+544+187+284 |

La suma de los 27 valores anuales, uno por uno, también da **6,340**. El CSV
`data/processed/serie-2000-2026.csv` reproduce la operación.

### Suma por bloque de gobierno

Los bloques son de cuatro años calendario y comienzan con el año de toma de
posesión. El año de transición se asigna al gobierno entrante; no es un corte
exacto por fecha de posesión.

| Bloque | Gobierno | Muertes | Comprobación |
|---|---|---:|---|
| 2000–2003 | Mejía | 1,001 | 301+300+200+200 |
| 2004–2007 | Fernández I | 1,437 | 360+437+295+345 |
| 2008–2011 | Fernández II | 1,350 | 455+346+260+289 |
| 2012–2015 | Medina I | 807 | 236+169+209+193 |
| 2016–2019 | Medina II | 573 | 168+140+162+103 |
| 2020–2023 | Abinader I | 474 | 80+77+139+178 |
| 2024–2026 | Abinader II | 698 | 227+187+284 (2026 al 20 nov) |
| **Total** | | **6,340** | |

El CSV `data/processed/gobiernos-2000-2026.csv` reproduce la operación. El bloque
2024–2026 es parcial: no se compara como cuatrienio completo.

### Suma por presidente

La lámina 21 agrupa los bloques por presidente. La suma es la misma: 6,340.

| Presidente | Bloques | Muertes | % del total |
|---|---|---:|---:|
| Leonel Fernández | 2004–2007 + 2008–2011 | 2,787 | 44.0% |
| Danilo Medina | 2012–2015 + 2016–2019 | 1,380 | 21.8% |
| Luis Abinader | 2020–2023 + 2024–2026* | 1,172 | 18.5% |
| Hipólito Mejía | 2000–2003 | 1,001 | 15.8% |
| **Total** | | **6,340** | **100%** |

\* 2024–2026 va al 20 de noviembre. La agrupación no atribuye causalidad
personal: suma las muertes ocurridas durante cada gobierno. El CSV
`data/processed/presidentes-2000-2026.csv` reproduce la operación y los porcentajes.

### La discrepancia de 6,074

- **Diferencia:** 6,340 − 6,074 = **266**.
- **¿Se explica por un cambio de fuente?** No. 266 no coincide con ningún año,
  tramo ni ajuste metodológico documentado.
- **¿Se explica por excluir 2000–2004?** No: sin ese tramo el total sería 4,979.
- **¿Se explica por incluir 1996–1999?** No: 1996–1999 suma 913; el total
  1996–2026 sería 7,253.
- **Decisión:** prevalece la suma año por año, 6,340. El 6,074 se marca como
  “no se reproduce” en la lámina 23 y no se usa en la portada, la curva ni el
  acumulado.

## 3. Suma mensual de 2026

| Mes | Muertes |
|---|---:|
| Enero | 19 |
| Febrero | 17 |
| Marzo | 20 |
| Abril | 25 |
| Mayo | 35 |
| Junio | 26 |
| Julio | 4 |
| Agosto | 11 |
| Septiembre | 55 |
| Octubre | 41 |
| Noviembre (1–20) | 31 |
| **Total** | **284** |

Comprobación: 19+17+20+25+35+26+4+11+55+41+31 = **284**. Coincide con la cifra
oficial de la Policía Nacional citada por Diario Libre el 2 de diciembre de
2026.

## 4. Fronteras metodológicas

| Tramo | Fuente / etiqueta | Qué implica |
|---|---|---|
| 2000–2004 | Compilaciones de prensa, CNDH y CIDH | No es una serie estatal homogénea; se marca con `*`. |
| 2005–2008 | PGR; 2007–2008 «acción legal» | Primera serie oficial continua. |
| 2009–2021 | PGR / MEPyD; «acción policial» | Cambio de denominación en 2009. |
| 2022–2024 | ONE; «acción policial o militar» | Universo más amplio que “intercambio de disparos”. |
| 2025 | Policía Nacional; cierre oficial | 187. |
| 2026 | Policía Nacional; «acción legal» | 284 al 20 nov; año incompleto. |

Amnistía Internacional documenta el cambio de etiqueta: 2005 «intercambio de
disparos»; 2006 «muertes en desempeño de funciones»; 2007–2008 «acción legal»;
desde 2009 «acción policial».

## 5. Discrepancias secundarias (no se ocultan)

| Dato | Fuente A | Fuente B | Diferencia | Decisión |
|---|---|---|---|---|
| 2011 | PGR / MEPyD: 289 | ONE: 283 | 6 | Se usa 289, la cifra de la serie PGR/MEPyD que replica el deck; se anota la variante ONE. |
| 2024 | ONE: 227 | PN: 226 | 1 | Se usa 227 (ONE, Anuario 2024, Cuadro 4.8); se anota la cifra policial. |
| Septiembre 2026 | PN: 55 | Recuento de prensa: 37 | 18 | Se usa 55 (conteo oficial mensual); se advierte que el recuento caso por caso es menor. |
| 2024, «intercambios» | ONE: 227 | Prensa: ≥120 | ≥107 | No se suman: son universos distintos. La lámina 7 y esta auditoría lo explican. |

## 6. Fuentes y comprobación de enlaces

| Fuente | URL | Estado |
|---|---|---|
| Diario Libre, 28 sep 2026 | https://www.diariolibre.com/actualidad/sucesos/2026/09/28/en-que-gobierno-se-ha-matado-mas-gente-en-accion-policial/3672496 | HTTP 200; texto y tabla verificados. |
| Diario Libre, 2 dic 2026 | https://www.diariolibre.com/actualidad/nacional/2026/12/02/estadisticas-de-muertes-por-intercambio-de-disparos-en-el-pais/3737122 | HTTP 200; cifra 284 y desglose mensual verificados. |
| El Día, 29 dic 2025 | https://eldia.com.do/muertos-en-intercambios-de-disparos-suman-187-en-2025/ | HTTP 200; cierre 187 verificado. |
| Amnistía Internacional, 25 oct 2011 | https://www.amnesty.org/es/documents/amr27/006/2011/es/ | HTTP 200; PDF y tabla PGR 2005–2010 verificados. |
| Amnistía Internacional (PDF) | https://www.amnesty.org/es/wp-content/uploads/sites/4/2021/07/amr270062011es.pdf | PDF descargado y leído con `pdftotext`. |
| ONE, Anuario 2024 | https://www.one.gob.do/ | Portal oficial; PDF de referencia en `data/raw/one-anuario-2024.pdf`, Cuadro 4.8. |
| Constitución 2024, art. 37 | https://www.tribunalconstitucional.gob.do/cec/publicaciones/constituci%C3%B3n-de-la-rep%C3%BAblica-dominicana-2024/ | HTTP 200; PDF oficial en `data/raw/constitucion-2024.pdf`; artículo 37 verificado con `pdftotext`. |
| CADSECI, Boletín 2025 | https://cadseci.gob.do/download/boletin-estadistico-de-seguridad-ciudadana-mip-2025-digital/ | PDF oficial en `data/raw/cadseci-2025.pdf`; tabla 3 y figura 6 verificadas con `pdftotext`. |
| CADSECI, Boletín S1 2026 | https://cadseci.gob.do/download/boletin-estadistico-de-seguridad-ciudadana-semestre-1-2026/ | PDF oficial en `data/raw/cadseci-2026-s1.pdf`; 625 generales, 382 intencionales y composición verificados. |
| InSight Crime, 2025 | https://insightcrime.org/news/insight-crime-2025-homicide-round-up/ | HTTP 200; 31 países, mediana 17.6 y RD 8.7 verificados. |
| Banco Mundial, población 2024 | https://api.worldbank.org/v2/country/ARG;SLV;PRI;URY;PRY;HTI;ECU;COL;HND;CRI;MEX;CHL;DOM/indicator/SP.POP.TOTL?date=2024&format=json | API `SP.POP.TOTL`; 13 poblaciones de la lámina 15 verificadas. |
| Banco Mundial / UNODC | https://datos.bancomundial.org/indicador/VC.IHR.PSRC.P5 | Serie `VC.IHR.PSRC.P5` 2018–2023 verificada; sin dato 2024. |
| Policía Nacional / Data Acento | https://acento.com.do/actualidad/la-tasa-de-homicidios-baja-a-7-26-por-cada-100-mil-habitantes-segun-la-policia-9792366.html | HTTP 200; tasa 7.26 acumulada al 6 nov 2026 y serie 2022–2025 verificadas. |

## 7. Cifras derivadas que usa el deck

- 2026 vs. 2025: 284 / 187 − 1 = **+51.9%** (“52% mayor”).
- Sep + oct + 1–20 nov: 55+41+31 = **127**; 127/284 = **44.7%** (“45%”).
- 2026 vs. 2011: 284 < 289; por eso “máximo desde 2011”, no “récord”.
- 2021→2024: 227/77 − 1 = **+194.8%** (“195%”).
- Promedios: 2,427/7 = **347**; 1,144/7 = **163**; 808/5 = **162**.
- Gobiernos: Fernández I = 1,437/6,340 = **22.7%** del total; Abinader II =
  698/6,340 = **11.0%** en menos de tres años; Abinader II vs. Abinader I =
  698/474 − 1 = **+47.3%**.
- Presidentes: Leonel Fernández = 2,787/6,340 = **44.0%**; Danilo Medina =
  1,380/6,340 = **21.8%**; Luis Abinader = 1,172/6,340 = **18.5%**; Hipólito
  Mejía = 1,001/6,340 = **15.8%**.

## 8. Delincuencia 2016–2026: serie, tasas y comparación

Esta sección sostiene el acto “La delincuencia en contexto” (láminas 13–16). No
mide muertes por acción policial: mide homicidios y su tasa para ubicar el
fenómeno. Son universos distintos y no se suman.

### 8.1 Serie anual (CADSECI, tabla 3)

| Año | Homicidios generales | Intencionales | Tasa /100k | Fuente de la tasa |
|---|---:|---:|---:|---|
| 2016 | 1,616 | — | — | Sin serie comparable |
| 2017 | 1,561 | — | — | Sin serie comparable |
| 2018 | 1,389 | 1,068 | 9.9 | UNODC / Banco Mundial |
| 2019 | 1,232 | 1,026 | 9.4 | UNODC / Banco Mundial |
| 2020 | 1,136 | 961 | 8.7 | UNODC / Banco Mundial |
| 2021 | 1,351 | 1,172 | 10.5 | UNODC / Banco Mundial |
| 2022 | 1,628 | 1,389 | 12.4 | UNODC / Banco Mundial |
| 2023 | 1,501 | 1,237 | 10.9 | UNODC / Banco Mundial |
| 2024 | 1,374 | 1,042 | 9.7 | PN / CADSECI (PN: 9.65) |
| 2025 | 1,371 | 951 | 8.7 | PN / CADSECI |
| 2026* | 625 | 382 | 7.0 | CADSECI S1, anualizada |

\* 2026 = primer semestre. La tasa anualizada (382 casos × 365/181) es una
proyección, no el cierre del año. La PN reporta 7.26 acumulada al 6 de noviembre
de 2026.

**Quiebre de 2018.** La PN empieza a separar los homicidios intencionales en
2018. Por eso 2016–2017 solo tienen homicidios generales y su tasa se marca
“—”: presentarlos como intencionales mezclaría dos definiciones. La serie
comparable arranca en 2018.

**Fuente de las tasas.** 2018–2023: indicador `VC.IHR.PSRC.P5` (UNODC/UN-CTS,
vía Banco Mundial). 2024–2025: Policía Nacional / CADSECI. 2026: CADSECI S1
anualizada. Las definiciones y denominadores pueden diferir entre esas fuentes;
por eso la tabla declara la fuente por tramo y la lámina 14 lo repite.

### 8.2 Cifras derivadas

- General 2016→2025: 1,371 / 1,616 − 1 = **−15.2%**.
- Intencionales 2018→2025: 951 / 1,068 − 1 = **−11.0%**.
- Tasa 2018→2025: 9.9 → 8.7 = **−12.1%**.
- Pico comparable: **2022**, con 1,389 intencionales y tasa 12.4.
- Mínimo anual: **2025**, con 951 y tasa 8.7.
- 2024 (PN 9.65) vs. 2025 (PN 8.74): −9.4%.

### 8.3 Composición de los homicidios generales

| Categoría | 2025 | % de 1,371 | S1 2025 | S1 2026 | % de 625 (S1 2026) |
|---|---:|---:|---:|---:|---:|
| Intencionales | 951 | 69.4% | 478 | 382 | 61.1% |
| Intervención legal | 215 | 15.7% | 126 | 144 | 23.0% |
| Otros (preterintencionales, negligentes) | 205 | 15.0% | 91 | 99 | 15.8% |
| **Total general** | **1,371** | **100%** | **695** | **625** | **100%** |

La categoría “intervención legal” son muertes por uso de la fuerza estatal; la
tasa de homicidios intencionales no las incluye. Entre S1 2025 y S1 2026, los
intencionales bajan (478 → 382, −20.1%), mientras la intervención legal sube
(126 → 144, +14.3%) y su peso pasa de 18.1% a 23.0% de los homicidios generales.
Ese es el matiz de la lámina 16: **la tasa baja, pero la intervención legal sube.**

### 8.4 Comparación regional (InSight Crime 2025)

Selección de 13 países latinoamericanos. Tasas 2025 por 100,000 habitantes y
población total 2024 del Banco Mundial:

| País | Tasa 2025 | Población 2024 |
|---|---:|---:|
| Haití | 68.0 | 11,772,557 |
| Ecuador | 50.9 | 18,135,478 |
| Colombia | 25.8 | 52,886,363 |
| Honduras | 23.2 | 10,825,703 |
| Costa Rica | 16.8 | 5,129,910 |
| México | 15.4 | 130,861,007 |
| Puerto Rico | 14.5 | 3,202,521 |
| Uruguay | 10.3 | 3,386,588 |
| **República Dominicana** | **8.7** | **11,427,557** |
| Paraguay | 6.1 | 6,929,153 |
| Chile | 5.4 | 19,764,771 |
| Argentina | 3.7 | 45,696,159 |
| El Salvador | 1.3 | 6,338,193 |

El CSV `data/processed/poblacion-2024.csv` reproduce las 13 poblaciones.

- **Mediana regional:** 17.6 (31 países).
- **RD vs. mediana:** 17.6 − 8.7 = **8.9 puntos por debajo**.
- **Caribe:** RD es la tasa más baja del Caribe en ese informe.
- **Cautela:** no se afirma que RD sea el país más seguro de la región
  (Argentina y El Salvador tienen tasas menores); la comparación es contra la
  mediana. Las definiciones nacionales varían y algunos países excluyen muertes
  por policía, cuerpos en fosas o muertes en prisión. El Salvador es el caso
  extremo: su 1.3 excluye cuerpos en fosas, muertes en prisión y muertes por
  policía, así que no es comparable sin esa advertencia.

## 9. QA del deck

- `build-deck.mjs`: 31 láminas, 16 fuentes, sin errores (actualizado 3 dic 2026:
  cierre constante y fuentes MIT/UNESCO).
- `check-deck.mjs`: sin errores estructurales; solo advertencias conocidas
  (fuentes de sistema y escalas SVG).
- `qa-deck.mjs`: sin overflow en 1366×768 y 1920×1080, light y dark.
- Capturas revisadas a ojo: portada, método, Toy' Jalto, posverdad, cinco
  series, radiografía, barras mensuales, geografía, perfil, transparencia,
  tabla de delincuencia, caída comparable, comparación regional, composición,
  panel, curva, tabla anual, círculos por gobierno, barra por presidente,
  promedios, cascada, timeline, evidencia sobre disuasión, límites, pena de
  muerte, prescripción, cierre, fuentes.

## 10. Evidencia sobre disuasión

La lámina 25 no usa la serie para probar causalidad. Cita tres revisiones
externas y separa disuasión de legalidad:

- **Mummolo (PNAS, 2018):** las unidades militarizadas no reducen el crimen
  local ni aumentan la seguridad de los agentes; se despliegan más en
  comunidades con alta población afroamericana. DOI: 10.1073/pnas.1800475115.
- **Igarapé (2018):** revisión de literatura para América Latina; la mano dura
  rara vez es efectiva, a menudo no reduce el crimen violento y acumula costos
  fiscales, abusos y estigmatización de jóvenes pobres.
- **NASEM (2018):** evidencia fuerte de que el patrullaje en puntos calientes
  reduce el crimen a corto plazo sin desplazarlo; la disuasión focalizada
  también muestra resultados. DOI: 10.17226/24928.

La conclusión de la lámina es sobre disuasión y confianza, no sobre la
legalidad de cada muerte ni sobre la serie dominicana.

## 11. Pena de muerte: hecho y opinión

- **Hecho verificable:** la Constitución de 2024, artículo 37, establece que
  «no podrá establecerse, pronunciarse ni aplicarse, en ningún caso, la pena de
  muerte». Texto comprobado en el PDF oficial.
- **Regla del deck:** ninguna muerte de la serie se califica como ejecución
  extrajudicial; la serie cuenta muertes, no sentencias.
- **Opinión del autor:** para delitos que no tienen remedio, la pena de muerte
  debería aplicarse solo mediante una ley, con debate y debido proceso; nunca
  por ejecución sumaria ni «a diestra y siniestra». Va marcada como opinión en
  la lámina 27 y no se presenta como dato.

## 12. Nota final

El deck no afirma que cada muerte sea una ejecución extrajudicial. Afirma lo
que la serie permite afirmar: **cuántas muertes se contaron, con qué etiqueta,
en qué año y con qué límites**. La investigación caso por caso y la calificación
jurídica no están en la serie; por eso la lámina 26 lo dice explícitamente.
