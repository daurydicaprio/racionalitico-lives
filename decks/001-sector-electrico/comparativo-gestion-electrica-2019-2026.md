# Dossier de fuentes — Gestión eléctrica: Danilo Medina (2012–2020) vs. Luis Abinader (2020–2026)

**Uso:** insumo para las láminas 23–25 del deck `001-sector-electrico`.
**Corte:** 2026 es año en curso. Cada fila indica el corte exacto.
**Regla:** no se mezclan series ni denominadores. Cuando dos fuentes oficiales discrepan, se anota la discrepancia en vez de elegir una en silencio.

## Convenciones

| Confianza | Significado |
|---|---|
| **A** | Documento oficial primario (MEM, CNE, SIE, BCRD, MEPyD, Cámara de Cuentas, Presidencia) con la cifra explícita. |
| **B** | Dato oficial reportado por prensa seria, o cálculo propio a partir de datos A con fórmula declarada. |
| **C** | Prensa, estimación o cifra que depende de la definición elegida. |

**Fórmula de “pérdida total”** usada en la tabla 2:
`pérdida total = 1 − (1 − pérdidas de energía) × índice de cobranza`.
Es una pérdida económica aproximada (energía no facturada + factura no cobrada); no descuenta el subsidio tarifario.

---

## 0. Reconciliación con `FUENTES.md` (leer antes de editar el deck)

Tres cifras del dossier no coincidían con los PDF oficiales del MEM. **Ya se corrigieron `FUENTES.md` y el deck**; esta tabla queda como registro de la reconciliación.

| Dato | Valor anterior | MEM oficial | Estado |
|---|---|---|---|
| Pérdidas 2026 | 40.2 % | **39.2 %** (año móvil, ago 2026) | Corregido en deck y `FUENTES.md`. |
| Pérdida total 2026 | 43.9 % | **42.0 %** (1 − 0.608 × 0.954) | Corregido en deck y `FUENTES.md`. |
| Pérdida total 2019 | 30.6 % | **29.6 %** (1 − 0.730 × 0.965) | Corregido en deck y `FUENTES.md`. |

Además, la tabla 3 del Boletín CNE 10 reporta energía facturada 2019 de **10,163.7 GWh**, pero el MEM implica **≈11,055.8 GWh** (15,144.9 × 0.73). La tabla del CNE usa un universo distinto (probablemente excluye grandes clientes). Para 2020 ambas fuentes coinciden (≈10,484 GWh). **Usar el dato del MEM para pérdidas y no mezclarlo con la tabla 3 del CNE.**

---

## 1. Punta Catalina

| Indicador | Valor | Corte | Fuente | Conf. | Nota metodológica |
|---|---|---|---|---|---|
| Capacidad instalada | 752 MW (2 × 376 MW), carbón | Operación comercial | MEM, *Informe de Desempeño EEE ago 2026* — https://mem.gob.do/wp-content/uploads/2026/11/Informe_Desempeno_EEE_agosto_2026-.pdf | A | Unidades de 376 MW netos. |
| Contrato original | US$1,945 millones | 2013 | Cámara de Cuentas, auditoría CTPC 2013–2021 — https://camaradecuentas.gob.do/index.php/ultimas-auditorias/item/635-informe-de-la-auditoria-practicada-en-el-ministerio-de-energia-y-minas-mem-sobre-el-activo-central-termoelectrica-punta-catalina-ctpc-desde-sus-inicios-en-el-ano-2013-2021 | A | Precio estipulado en el contrato, no costo final. |
| Desembolso total del Estado | **US$3,276 millones** (RD$148,021.2 MM) | 2013–2021 | Cámara de Cuentas, auditoría CTPC, publicada 2 sep 2025 — mismo enlace | A | Incluye RD$21,100.1 MM “no validados” y RD$10,091.0 MM pagados por Hacienda no registrados por la CDEEE. |
| Sobrecosto vs. contrato | **US$1,331 millones (+68.4 %)** | 2013–2021 | Cálculo propio: (3,276 − 1,945) / 1,945 | B | Cifra derivada; la CCRD no publica un único “sobrecosto” en el resumen. |
| Costo por MW | US$4.36 M/MW (vs. US$2.59 M/MW del contrato) | 2013–2021 | Cálculo propio: 3,276 / 752 y 1,945 / 752 | B | Útil para comparar con Manzanillo. |
| Pagos sin soporte documental | RD$21,100.1 millones (≈US$440–470 MM) | 2013–2021 | Cámara de Cuentas / Acento, 8 sep 2025 — https://acento.com.do/actualidad/camara-de-cuentas-detecta-contratos-irregulares-y-pagos-sin-respaldo-en-punta-catalina-en-gestion-de-danilo-medina-9547150.html | B | La conversión a US$ depende del tipo de cambio del período; el informe está en RD$. |
| Pagos de Hacienda no contabilizados | RD$10,091.0 millones | 2013–jul 2020 | Cámara de Cuentas / Acento | B | Intereses, comisiones e ITBIS. |
| Hitos de construcción | Primer palazo dic 2013; U1 comercial 6 jul 2019; U2 sincronizada 11 oct 2019; CDEEE recibe U2 24 abr 2020; inauguración 29 jul 2020 | 2013–2020 | MEM / prensa dominicana | B | Fechas consistentes en varias fuentes; no hay acta única publicada. |
| Generación facturada | 2,757.2 GWh (ene–ago 2026), **−14.8 %** interanual | Ene–ago 2026 | MEM, *Informe ago 2026*, p. 13 | A | 2025 comparable: 3,235.3 GWh. |
| Peso en la generación | **16.6 %** de 16,629.5 GWh inyectados al SENI | Ene–ago 2026 | Cálculo propio con MEM ago 2026 | B | 2,757.2 / 16,629.5. |
| Precio de venta | 13.13 cUSD/kWh | Ene–ago 2026 | MEM, *Informe ago 2026* | A | Por debajo del precio de compra promedio de las EDE (15.82). |
| Sobornos Odebrecht admitidos en RD | US$92 millones | 2016 | DOJ, 21 dic 2016 — https://www.justice.gov/opa/pr/odebrecht-sa-and-braskem-sa-agree-pay-least-35-billion-global-penalties-resolve | A | Cifra admitida por la empresa en el acuerdo global; no desagregada por obra. |
| Pagos vinculados a Punta Catalina | US$39.5 millones | 2013–2014 | ICIJ, *Bribery Division* — https://www.icij.org/investigations/bribery-division/filtracion-revela-millonarios-pagos-asociados-con-el-escandalo-de-odebrecht/ | B | Filtración periodística; no es una cifra judicial. |
| Resultado judicial | 2 condenados en 2021; absueltos por la Suprema el 9 ago 2024 | 2021–2024 | Listín Diario, 9 ago 2024 — https://listindiario.com/la-republica/20240809/suprema-absuelve-diaz-rua-angel-rondon-caso-odebrecht-haberse-probado-acusacion_820758.html | A | Nadie cumplió condena por el caso. |

---

## 2. El sistema eléctrico: 2019 / 2020 vs. 2026

| Indicador | 2019 | 2020 | 2025 | 2026 | Fuente | Conf. | Nota |
|---|---|---|---|---|---|---|---|
| Energía comprada por las EDE (GWh) | 15,144.9 | 15,674.0 | 20,721.6 | 14,259.5 (ene–ago) | MEM, informes dic 2019, dic 2020, dic 2025 y ago 2026 | A | 2026 no es año completo. |
| Precio medio de compra (cUSD/kWh) | 12.88 | 10.97 | 14.98 | 15.82 (ene–ago) | MEM | A | +22.8 % en US$ entre 2019 y 2026. |
| Precio medio de venta (cUSD/kWh) | 15.45 | 14.24 | 16.45 | 17.07 (ene–ago) | MEM | A | +10.5 % en US$ entre 2019 y 2026. |
| Pérdidas de energía (%) | **27.0** | **33.1** | **38.8** | **39.2** (año móvil) | MEM; validado por CNE Boletín 10, tabla de pérdidas | A | Serie comparable; 2026 es año móvil a ago. |
| Índice de cobranza (%) | 96.5 | 94.4 | 96.4 | 95.4 | MEM | A | |
| CRI (%) | 70.5 | 63.2 | 59.0 | 58.0 | MEM | A | Índice de recuperación de ingresos. |
| **Pérdida total (%)** | **29.6** | **36.8** | **41.0** | **42.0** | Cálculo propio | B | `1 − (1−pérdidas)×cobranza`. |
| Energía facturada (GWh) | ≈11,055.8 | 10,486 | 12,691.3 | 8,531.4 (ene–ago) | MEM (derivado) | B | 2019 derivado de pérdidas; CNE reporta 10,163.7 (ver §0). |
| Clientes con contrato activo | 2,679,793 | 2,776,301 | 3,248,464 | 3,312,014 (jun) | CNE Boletín 10, tabla 2 — https://cne.gob.do/wp-content/uploads/2026/10/Boletin-Informativo-CNE-10-20102026.pdf | A | Suma de las 3 EDE. |
| Generación bruta (GWh) | — | — | 26,188.0 | 12,778.1 (1er sem) | CNE Boletín 10 | A | 2018: 16,763.1 GWh → +56.2 % a 2025. |
| Capacidad instalada (MW) | — | — | — | 7,623 (jun) | CNE Boletín 10 | A | 2018: 3,981 MW → +92 %. Mezcla: solar 24 %, ciclo combinado 22 %, vapor 15 %, hidro 8 %, eólica 6 %, turbinas de gas 4 %. |
| Renovables instaladas (MW) | — | — | — | 2,915.62 (jun) | CNE Boletín 10 | A | 38 % de la capacidad instalada; solar y eólica son la mayor parte. |
| Renovables en la matriz (%) | 5.8 | 9.1 | 15.7 | 18.0 (ene–ago) | MEM | A | No convencionales (biomasa, eólica, solar), sin hidro. |
| Hidro en la matriz (%) | 5.9 | 7.0 | 6.1 | 6.0 | MEM | A | |
| Fuel oil en la matriz (%) | 45.3 | 22.9 | 10.1 | 14.3 | MEM | A | 2019 incluye fuel oil #6 y #2. Ver nota de revisión. |
| Gas natural en la matriz (%) | 29.9 | 23.9 | 39.4 | 38.2 | MEM | A | |
| Carbón en la matriz (%) | 12.7 | 37.1 | 28.7 | 23.6 | MEM | A | La entrada de Punta Catalina disparó el carbón en 2020. |
| Deuda corriente con generadores (US$ MM) | 74.68 | 36.92 | 149.65 | 200.28 (ago) | MEM, sección “Deuda corriente con generadores” | A | Compromiso de pago, no deuda financiera total. |
| Aportes del Gobierno a las EDE (US$ MM) | 728.0 | 578.6 | 1,659.3 | 1,284.7 (ene–ago) | MEM, “Aportes del gobierno”, resultados financieros EDE | A | Transferencias para cubrir déficit operacional. |
| Aportes como % del PIB | 0.82 | 0.74 | 1.30 | 1.01 (8 meses; ≈1.51 anualizado) | Cálculo propio con PIB nominal BM | B | PIB: 89,146 / 78,547 / 127,407 millones US$ (Banco Mundial, NY.GDP.MKTP.CD). |
| Tarifa residencial BTS-1, 0–200 kWh (RD$/kWh) | — | **4.44** | — | **6.05 / 5.97 / 6.17** (EDESUR / EDENORTE / EDEESTE) | SIE-017-2020-TF — https://sie.gob.do/document/sie-017-2020-tf/ ; SIE-079-2026-TF — https://sie.gob.do/wp-content/uploads/2026/06/SIE-079-2026-TF.pdf | A | +36.3 % nominal entre 2020 y 2026 (caso EDESUR). |
| Tarifa de referencia vs. aplicada | — | — | — | Referencia 15.29; aplicada 4.59–10.21 según tramo | SIE-079-2026-TF | A | El subsidio cubre ≈40–70 % del costo según tramo. |
| Congelamiento tarifario | — | — | — | Sin cambio entre abr–jun 2022 y jul–sep 2026 | SIE-079-2026-TF (compara ambas columnas) | A | La tarifa vigente se fijó en 2022; el Ejecutivo lo reitera (19 oct 2026). |

**Nota de denominadores (importante):** el CNE reporta 38 % de **capacidad instalada** renovable y 27.66 % de **energía neta** en el 1er semestre 2026 (24.26 % SENI + 3.40 % generación distribuida, e incluye hidro). El MEM reporta 18.0 % de **generación bruta** no convencional (biomasa, eólica y solar, **sin hidro**). Sumando hidro (6.0 %) el total renovable del MEM sería ≈24 %, que coincide con el 24.26 % del CNE; la diferencia restante es la generación distribuida. No son intercambiables: para una lámina, usar una sola y decir cuál es.

**Nota de revisión:** el informe MEM 2020 revisa la matriz 2019: sus variaciones implican fuel oil 39.7 %, gas 32.6 %, carbón 13.9 %, hidro 6.4 % y renovables 7.2 %, distintos de los valores publicados en el informe 2019 (45.3 / 29.9 / 12.7 / 5.9 / 5.8). Se reportan las cifras de cada informe anual tal como se publicaron; **no se empalmó la serie**. Para una comparación 2019 vs. 2026 conviene usar la serie revisada y decirlo.

---

## 3. Acciones de la gestión Abinader (2020–2026)

| Acción | Fecha | Dato | Fuente | Conf. | Nota |
|---|---|---|---|---|---|
| Pacto Nacional para la Reforma del Sector Eléctrico | 25 feb 2021 | Acuerdo 2021–2030, más de 100 medidas | MEM — https://mem.gob.do/wp-content/uploads/2021/03/pactp-electrico.pdf | A | Firmado, pero su implementación es parcial y discutida (ver §5). |
| Licitación Manzanillo | 30 may 2022 | 800 MW (2 × 400 MW) + terminal de GNL; inversión anunciada US$1,700 MM; precios ofertados 8.84 y 5.82 cUSD/kWh | Presidencia — https://presidencia.gob.do/noticias/presidente-abinader-anuncia-la-contratacion-de-800-mw-en-manzanillo-la-mayor-cantidad-en | A | El Estado no aporta capital; compra energía por contrato. |
| Manzanillo Gas & Power (avance) | 2026 | 840 MW (2 × 420 MW); cierre financiero US$1,067 MM | MEM (redes) / prensa | B | **Discrepancia:** 800 MW anunciados vs. 840 MW reportados; explicar que hubo ajuste de capacidad. |
| Autopista eléctrica 345 kV | 2022–2026 | Manzanillo–Guayubín–El Naranjo (Santiago); San Pedro–Guerra; Punta Catalina–Azua en licitación | Presidencia, 30 may 2022 | A | Obra de transmisión, no de generación. |
| Licitación 600 MW renovables con almacenamiento obligatorio | SIE-092-2025-LCE; ofertas económicas 8 abr 2026 | Adjudicación **discrepante**: 325 MW según Ehplus; 605.1 MW en resultados preliminares según Energía Estratégica | CUED — https://cued.gob.do/cued-da-apertura-de-ofertas-economicas-en-licitacion-de-generacion-de-hasta-600-mw-de-energia-renovable/ ; Ehplus — https://ehplus.do/gobierno-adjudica-solo-325-de-los-600-mw-renovables-licitados/ | C | No se localizó resolución oficial de adjudicación. **No usar una cifra sin verificar el acta.** |
| Licitación 900 MW renovables + almacenamiento | SIE-155-2026-LCE, 19 nov 2026 | Hasta 900 MW; ofertas se abren 1 mar 2027 | CNE — https://cne.gob.do/noticia/licitacion-publica-para-nueva-generacion-renovable-por-hasta-900-mw-mediante-contratos-de-largo-plazo-con-las-empresas-distribuidoras/ | A | **En proceso:** no hay MW adjudicados al corte. No presentarlo como obra. |
| Licitación de baterías 200 MW / 800 MWh | Nov 2026 | EDES-GER-SAEB-01-2026 | CNE — https://cne.gob.do/noticia/convocatoria-a-licitacion-edes-ger-saeb-01-2026/ | A | En proceso. |
| Capacidad instalada | 2018–jun 2026 | 3,981 → 7,623 MW (+92 %) | CNE Boletín 10 | A | Incluye renovables y térmicas. |
| Renovables instaladas | Jun 2026 | 2,915.62 MW (38 % de capacidad) | CNE Boletín 10 | A | Solar 24 %, ciclo combinado 22 %, vapor 15 %, hidro 8 %, eólica 6 %, turbinas de gas 4 %. |
| Congelamiento de tarifa | 2022–2026 | Sin alza desde abr 2022 | SIE-079-2026-TF; Presidencia 19 oct 2026 | A | Costo fiscal creciente (§2). |

---

## 4. Contexto económico y social: 2020 vs. 2026

| Indicador | 2019 | 2020 | 2025 | 2026 | Fuente | Conf. | Nota |
|---|---|---|---|---|---|---|---|
| Crecimiento real del PIB (%) | +4.90 | **−7.64** | — | **+4.6** (ene–sep) | BCRD, serie PIB base 2018 — https://cdn.bancentral.gov.do/documents/estadisticas/sector-real/documents/pib_dolares_2018.xls ; BCRD preliminar ene–sep 2026 — https://cdn.bancentral.gov.do/documents/publicaciones-economicas/resultados-preliminares-de-la-economia-dominicana/documents/infeco_preliminar2026-09.pdf | A | 2020: −7.64 % en la serie base 2018 vigente (el Informe 2020 publicó −6.7 %). 2026: Q1 4.1 %, Q2 5.0 %, Q3 4.7 %. |
| PIB nominal (US$ MM) | 89,146 | 78,547 | 127,407 | — | Banco Mundial, NY.GDP.MKTP.CD — https://api.worldbank.org/v2/country/DOM/indicator/NY.GDP.MKTP.CD | A | Se usa como denominador del subsidio. |
| PIB per cápita (US$) | 8,183 | 7,135 | 11,059 | — | Banco Mundial, NY.GDP.PCAP.CD | A | Precios corrientes. |
| Inflación anual (%) | 3.66 | **5.55** | 4.95 | 5.12 (sep, interanual) | BCRD 2020; BCRD preliminar 2026 | A | 2020: serie empalmada; con canasta nueva, 4.63 %. |
| Pobreza monetaria general (%) | **21.0** | **23.4** | **17.3** | **14.58** (1er sem, preliminar) | MEPyD — https://mepyd.gob.do/publicaciones/boletin-pobreza-monetaria-a6-no8 ; prensa oct 2026 | A / B | 2026 es promedio semestral, no anual. No confundir con la línea internacional del BM (30.4 % en 2020). |
| Desempleo abierto (%) | — | 5.87 (anual) | 5.03 | 5.3 (abr–jun) | BCRD ENCFT — https://www.bancentral.gov.do/a/d/6666-bcrd-informa-que-el-total-de-ocupados-alcanzo-5271005-en-abriljunio-del-2026-para-una-expansion-de-147456-nuevos-ocupados-netos | B | SU1. 2020 es promedio anual reportado por la ENCFT; el BM modela 6.13 % para ese año. |
| Remesas (US$ MM) | — | — | — | 9,489.8 (ene–sep, +6.5 %) | BCRD preliminar 2026 | A | |
| Ingresos turísticos (US$ MM) | — | — | — | 9,694.1 (ene–sep, +13.3 %) | BCRD preliminar 2026 | A | 7,143,739 llegadas aéreas. |
| Salario mínimo sector no sectorizado (RD$/mes) | — | **no verificado** | 27,988.80 (desde abr 2025) | **29,988** (desde 1 feb 2026) | MITRAB | A (2025–2026) / C (2020) | Falta la base 2020 comparable; ver §7. |
| Inversión pública (% del PIB) | — | no verificado | — | 2.5 (RD$215,284.7 MM) | Presupuesto 2026 / MMP | B | No hay serie comparable 2020 en el mismo documento. |
| Deuda pública (% del PIB) | — | 56.86 (SPNF) / 69.40 (consolidada) | 48.14 (SPNF) / 57.93 (consolidada) | — | BCRD, *Deuda Consolidada por Sector* (serie anual) — https://cdn.bancentral.gov.do/documents/estadisticas/sector-externo/documents/Deuda_Consolidada_Por_Sector.xls | A | **Dos perímetros distintos**; no mezclar. 2020: PIB del archivo anual US$78,481.4M; con PIB base 2018 (US$78,686.5M) la consolidada sería 69.22%. Ver §7. |

---

## 5. Escándalos y continuidades

| Hecho | Dato | Fecha | Fuente | Conf. | Lectura |
|---|---|---|---|---|---|
| Auditoría Punta Catalina | US$3,276 MM desembolsados vs. US$1,945 MM de contrato; 17 irregularidades; RD$21,100 MM no validados; RD$10,091 MM fuera de contabilidad | Publicada 2 sep 2025 | Cámara de Cuentas — enlace en §1 | A | Señala la gestión 2013–2021 (Danilo y el primer año de Abinader). Recomendó investigar al Ministerio Público. |
| Caso Odebrecht | 14 acusados; 2 condenados en 2021; ratificados en 2023; **absueltos por la Suprema el 9 ago 2024** | 2017–2024 | Listín Diario, 9 ago 2024 | A | Cero condenas firmes pese a US$92 MM de sobornos admitidos. |
| Tarifa congelada | Sin alza desde 2022; subsidio récord | 2022–2026 | SIE-079-2026-TF; Presidencia 19 oct 2026 | A | Continuidad de la política de no trasladar el costo al usuario. |
| Pérdidas de energía | 27.0 % (2019) → 39.2 % (ago 2026) | 2019–2026 | MEM | A | El problema de fondo no se resolvió; empeoró. |
| Deuda con generadores | US$74.7 MM (2019) → US$200.3 MM (ago 2026) | 2019–2026 | MEM | A | La cadena de pagos sigue frágil. |
| Subsidio eléctrico | US$728.0 MM (2019) → US$1,659.3 MM (2025); US$1,284.7 MM en 8 meses de 2026 | 2019–2026 | MEM; DIGEPRES vía Revista Mercado | A / B | DIGEPRES: RD$98,132.8 MM transferidos al 23 oct 2026, con presupuesto de RD$103,984.4 MM. |
| Carbón | 12.7 % de la matriz (2019) → **37.1 % (2020)** → 28.7 % (2025) → 23.6 % (ene–ago 2026) | 2019–2026 | MEM | A | Punta Catalina multiplicó por tres el peso del carbón en su primer año completo. |
| Pacto Eléctrico | Firmado 2021; implementación parcial | 2021–2026 | MEM; FMI | B | El FMI ha instado a implementarlo para reducir riesgos fiscales. |
| Manzanillo | 800 MW anunciados; 840 MW reportados en 2026 | 2022–2026 | Presidencia; MEM | A / B | Ajuste de capacidad entre anuncio y ejecución. |
| Licitación 600 MW | Adjudicación no confirmada: 325 MW (Ehplus) vs. 605.1 MW preliminares (Energía Estratégica) | 2026 | Prensa especializada | C | Ver §7: falta acta oficial. |
| Licitación 900 MW | En proceso; ofertas 1 mar 2027 | 2026 | CNE / SIE | A | No es obra terminada. |

---

## 6. Hallazgos (una frase cada uno)

**Datos duros**

1. El Estado dominicano desembolsó **US$3,276 millones** por Punta Catalina frente a un contrato de **US$1,945 millones**, según la auditoría de la Cámara de Cuentas publicada en septiembre de 2025.
2. Las pérdidas de energía de las EDE pasaron de **27.0 % en 2019 a 39.2 % en agosto de 2026**, y la pérdida total (energía + cobranza) de **29.6 % a 42.0 %**.
3. El subsidio transferido a las EDE subió de **US$728.0 millones en 2019 a US$1,659.3 millones en 2025**, y ya sumaba **US$1,284.7 millones entre enero y agosto de 2026**.
4. La capacidad instalada creció **92 % entre 2018 y junio de 2026** (3,981 → 7,623 MW) y las renovables llegaron a **2,915.62 MW (38 % de la capacidad)**, aunque solo aportaron **18.0 % de la generación bruta** en enero–agosto de 2026.
5. La deuda corriente con generadores pasó de **US$74.7 millones en 2019 a US$200.3 millones en agosto de 2026**.

**Interpretación (no dato)**

- La gestión Abinader expandió la oferta y diversificó la matriz, pero **no corrigió la economía de la distribución**: se vende más energía, se pierde más y se subsidia más.
- Punta Catalina no abarató el sistema: **elevó el peso del carbón** (12.7 % en 2019 → 37.1 % en 2020 → 23.6 % en 2026) y su costo por MW (US$4.36 M/MW) es **68 % mayor** que el del contrato original.
- La tarifa residencial subió **entre 34.5 % y 39.0 % entre 2020 y 2026 según distribuidora** (36.3 % en EDESUR), pero quedó congelada desde 2022; el ajuste lo absorbió el fisco, no el usuario.
- El caso Odebrecht terminó **sin condenas firmes**, pese a los US$92 millones de sobornos admitidos por la empresa.

---

## 7. Datos que NO se pudieron verificar

1. **SAIDI / SAIFI numéricos.** El Boletín CNE 10 los publica solo como gráficos sin tabla de valores. No hay serie numérica oficial descargable al corte.
2. **Salario mínimo 2020 comparable.** No se localizó la resolución del CNS 2020 con el monto del sector no sectorizado en la misma base que 2025–2026.
3. **Inversión pública 2020.** No hay una cifra comparable en el mismo documento que la de 2026 (2.5 % del PIB).
4. **Deuda pública con una sola definición.** SPNF y consolidada difieren en 10–20 pp; los boletines cambian de mes a mes. No usar una cifra única sin decir cuál.
5. **Costo final “real” de Punta Catalina.** Conviven tres cifras: US$1,945 MM (contrato), US$3,276 MM (desembolso auditado) y US$2,340 MM (estimaciones de prensa). La CCRD no publica un “costo de cierre” único.
6. **Reparto FETE vs. transferencias corrientes en 2019–2020.** El MEM reporta “aportes del gobierno” agregados; no se pudo separar el componente FETE en esos años.
7. **Fecha exacta de inicio del congelamiento.** Las fuentes dicen “2021” o “2022”. Lo verificable es que la tarifa de abr–jun 2022 es idéntica a la de jul–sep 2026 (SIE-079-2026-TF).
8. **Generación de Punta Catalina en 2020.** El informe MEM 2020 no tiene sección EGEPC (la CDEEE aún concentraba la información).
9. **Pobreza 2026 anual.** Solo existe el dato semestral preliminar (14.58 %); no cerrar el año.
10. **Peso de renovables con un solo denominador.** 38 % (capacidad), 27.66 % (energía neta, CNE) y 18.0 % (generación bruta no convencional, MEM) miden cosas distintas.
11. **MW adjudicados en la licitación de 600 MW.** La prensa reporta 325 MW y 605.1 MW preliminares; no se localizó el acta o resolución oficial de adjudicación.

---

## 8. Láminas posibles (sugerencia editorial ya incorporada)

**Lámina A — “La luz no bajó; la pagamos entre todos”**
- Dato central: subsidio US$728 MM (2019) → US$1,659 MM (2025); US$1,285 MM en 8 meses de 2026.
- Apoyo: pérdidas 27.0 % → 39.2 %; deuda con generadores US$74.7 → US$200.3 MM.
- Fuente: MEM, informes dic 2019 / dic 2025 / ago 2026.

**Lámina B — “Punta Catalina costó US$3,276 millones”**
- Dato central: US$1,945 MM de contrato vs. US$3,276 MM desembolsados (CCRD, 2025).
- Apoyo: carbón 12.7 % (2019) → 37.1 % (2020) → 23.6 % (2026); cero condenas firmes por Odebrecht.
- Fuente: Cámara de Cuentas; MEM ago 2026; Listín Diario 9 ago 2024.

**Lámina C — “Más capacidad, más renovables y más subsidio”**
- Dato central: capacidad 3,981 MW (2018) → 7,623 MW (jun 2026), +92 %; renovables 2,915.62 MW (38 % de la capacidad).
- Contrapeso: pérdida total 36.8 % → 42.0 %; aportes a las EDE US$578.6M (2020) → US$1,659.3M (2025).
- Fuente: CNE Boletín 10; MEM 2020 y ago 2026.

---

*Documento de investigación. No sustituye `FUENTES.md` ni `deck.json`. Si se incorpora una cifra al deck, debe migrarse a `FUENTES.md` con su ficha y actualizarse todas sus apariciones.*
