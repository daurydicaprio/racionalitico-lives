# Conciliación de cifras — deck 007

Este deck no suma publicidad con ayudas ni compara el costo total de una obra
con los kilómetros de tren. Las cifras de las láminas salen de cortes, unidades
y alcances distintos. Aquí se explica cada una.

## 1. Las dos series de publicidad

| Serie | Qué mide | Período | Total nominal | Total oct 2026 |
|---|---|---|---|---|
| Cuenta amplia 2.2.2 | Publicidad y propaganda + impresión y encuadernación | 2016–2024 | RD$54,539.3M | RD$69,885.3M |
| Subcuenta 2.2.2.1 | Solo publicidad y propaganda | sep 2020–may 2026 | RD$36,417.0M | No se publica un total ajustado |

**No se suman.** La cuenta amplia incluye impresión y encuadernación; la
subcuenta específica mide solo pauta y comunicación oficial. Además, los
períodos no coinciden: 2016–2024 frente a sep 2020–may 2026. El ajuste anual
está en `processed/publicidad-2016-2024.csv` y
`processed/publicidad-propaganda-2020-2026.csv`.

La suma de los valores ajustados de la subcuenta no se presenta como total
porque cada año usa una base distinta y el total real no es una cifra
publicada. El total nominal sí es el publicado: RD$36,417.0M.

## 2. Publicidad y ayudas no son la misma cosa

| Rubro | Monto nominal | Qué mide |
|---|---|---|
| Publicidad y propaganda | RD$36,417.0M | Pauta y comunicación oficial |
| Ayudas y donaciones | RD$21,837.9M | Transferencias ocasionales a personas y hogares |
| Total combinado | RD$58,254.9M | Contexto; no es una sola categoría de gasto |

El total combinado solo sirve para dimensionar el conjunto. Presentarlo como
“gasto en publicidad” infla la cifra y mezcla dos políticas distintas.

## 3. Ajuste por inflación

Se usa el IPC del Banco Central con corte a **octubre de 2026**: inflación
acumulada 2026 de 3.53% e índice aproximado de 142.04. Los factores aplicados
son:

| Año | Factor | Año | Factor |
|---|---|---|---|
| 2016 | 1.5695 | 2021 | 1.2541 |
| 2017 | 1.5061 | 2022 | 1.1630 |
| 2018 | 1.4888 | 2023 | 1.1229 |
| 2019 | 1.4362 | 2024 | 1.0866 |
| 2020 | 1.3606 | 2025 | 1.0353 |
|  |  | 2026 | 1.0201 |

Es una actualización por IPC, no una liquidación factura por factura. La suma
de filas ajustadas puede diferir en 0.1 por el redondeo de los factores.

## 4. Metro: tres líneas, tres alcances

| Línea | Longitud | Estaciones | Servicio | Reportado | Oct 2026 | Por km |
|---|---|---|---|---|---|---|
| Línea 1 | 14.5 km | 16 | 29 ene 2009 | US$699M (RD$25,164.7M) | RD$51,600M | RD$3,560M |
| Línea 2A | 12.8 km | 14 | 1 abr 2013 | US$830M (RD$34,121M) | RD$56,620M | RD$4,423M |
| Línea 2C | 7.3 km | 5 | 24 feb 2026 | US$506M (US$396M tren + US$110M vial) | RD$32,420M total / RD$25,370M tren | RD$3,476M |

Fórmulas:

- **L1:** US$699M × RD$36.0/US$ = RD$25,164.7M; × 2.0505 (2009–oct 2026) ≈
  RD$51,600M.
- **L2A:** US$830M × RD$41.11/US$ = RD$34,121M; × 1.6593 ≈ RD$56,620M.
- **L2C:** US$396M × RD$55.1/US$ × 1.1630 ≈ RD$25,376M (redondeado a
  RD$25,370M). US$110M × RD$55.1 × 1.1630 ≈ RD$7,049M (redondeado a
  RD$7,050M). Total ≈ RD$32,425M (redondeado a RD$32,420M).

El costo por kilómetro usa **solo el componente ferroviario** y el valor
ajustado: L1 51,600 ÷ 14.5 = 3,559; L2A 56,620 ÷ 12.8 = 4,423; L2C 25,370 ÷
7.3 = 3,475 (la lámina muestra 3,476 por usar el valor sin redondear). La
comparación es orientativa: no corrige túneles, viaductos, estaciones,
expropiaciones ni mezcla de obra subterránea y elevada.

## 5. Línea 2C: cuatro cifras que no se suman

| Registro | Corte | Monto | Base | Qué representa |
|---|---|---|---|---|
| Estimación inicial 2022 | 2022 | RD$32,420M | Oct 2026 | Paquete tren + obras viales ajustado |
| Inversión reportada 2025 | 21 sep 2025 | RD$29,850M | Nominal 2025 | Obra en ejecución, cifra del Gobierno |
| Costo presupuestario 2025 | 31 dic 2025 | RD$38,111.5M | Nominal 2025 | Registro SNIP 14558 de Hacienda |
| Costo total 2026 | 1 sep 2026 | RD$43,403.6M | Nominal 2026 | Costo total citado por Listín |

**No hay una cifra única ni una liquidación auditada.** El registro
presupuestario de Hacienda (RD$38,111.5M) y el costo total citado por Listín
(RD$43,403.6M) no concilian alcance ni fecha. Una diferencia entre registros
no es un sobrecosto hasta que se concilian alcance, ejecución y fecha.

## 6. La Línea 1 también tiene dos cifras

- US$699M: estimación técnica reportada por Diario Libre.
- US$571.6M: declaración del entonces secretario de Hacienda, Vicente Bengoa,
  en 2010.

Las fuentes no concilian el alcance. La advertencia que se aplica a la L2C se
aplica también a la L1: una cifra reportada no es una liquidación.

## 7. Regla editorial

Cada vez que una lámina use una cifra, debe decir qué mide, en qué fecha y en
qué base está. Si una cifra cambia, se actualiza en `deck.json`, se reconstruye
el deck y se revisan todas sus apariciones.
