# Datos — Racionalítico — El costo de la propaganda y el Metro

El deck es autocontenido, pero esta carpeta conserva la evidencia y permite
reconstruir cualquier número. El corte editorial es **4 de diciembre de 2026**.

## Estructura

- `raw/` — originales pesados (HTML y PDF). **Ignorado por git.**
- `processed/` — CSV y derivados que sí se versionan.
- `notes/` — notas de cálculo, metodología y transformaciones.

## Originales (`raw/`, no versionados)

| Archivo | Qué es | Fuente | Corte | Acceso | Conf. | Láminas | SHA-256 |
|---|---|---|---|---|---|---|---|
| `raw/acento-2026.html` | Gobierno destinó más de RD$58 mil millones a propaganda y ayudas directas | Acento | may 2026 | 4 dic 2026 | B | 1, 8, 12–17, 26, 27 | `450b8b1e94012ad889388843d195feaf3c14db6b588e9c2a84d9bd5541749e3b` |
| `raw/mit-falsedad-2018.html` | Las noticias falsas viajan más rápido que las verdaderas | MIT / Science | 8 mar 2018 | 4 dic 2026 | A | 6 | `d12f7f246b4b004ecae8a61c52df9ff38295c0e055157ddbef8122b7b2a1eda5` |
| `raw/unesco-desinformacion-2023.html` | Encuesta sobre desinformación y discurso de odio en línea | UNESCO / Ipsos | nov 2023 | 4 dic 2026 | A | 6 | `a587c29aacbde1704db9c57b4f0b4215c3080f5d9640872c88138bf91c119063` |
| `raw/presidencia-l2c-2026.html` | Presidente Abinader pone en marcha la Línea 2C | Presidencia | 24 feb 2026 | 4 dic 2026 | A | 1, 18, 19 | `be306d7e6241f28145cd929073c965354a284c5fb6c997900a3214e747d3d7e8` |
| `raw/digepres-nota.html` | Nota aclaratoria sobre el gasto devengado en contrataciones | DIGEPRES / Presidencia | 2 may 2024 | 4 dic 2026 | A | 8, 11 | `86fee5537fb483f15f8bb8f0efbb2a6dd90e76e98236fcb8305994f1c68c9b50` |
| `raw/digepres-informes.html` | Informes de ejecución presupuestaria 2016–2024 | DIGEPRES | 31 dic 2024 | 4 dic 2026 | B | 9, 10, 27 | `b6ce6ef529011624210cb4cc36a1630caf8b5adcb25a2211e51db91f75c8b9ad` |
| `raw/bcrd-ipc.html` | Índice de Precios al Consumidor, octubre 2026 | Banco Central | oct 2026 | 4 dic 2026 | A | 8–10, 12, 20, 22–24, 26 | `c79cafa07ee8e589832846a4b3cedf70ef74dd3a54cae5f4a3ff70cf0a07c339` |
| `raw/dl-l1-2016.html` | Hoy se cumplen ocho años del Metro de Santo Domingo | Diario Libre | 27 feb 2016 | 4 dic 2026 | B | 19–22 | `e6d2d3e578931c9b0a453aee808532d57bb7a60a816387c1753913ddc96937f6` |
| `raw/dl-bengoa-2010.html` | Bengoa dice que el Metro costó US$571.6 millones | Diario Libre | 2010 | 4 dic 2026 | C | 21 | `37690f1d22ffaa2946305a0659cdfe577ecef494025d0a1f5aac3061ed563cae` |
| `raw/dl-l2a-2013.html` | La segunda línea del Metro inicia sus operaciones | Diario Libre | 1 abr 2013 | 4 dic 2026 | B | 19, 20, 22 | `5cd13ccd19986890db64cb22acb4c24e8ece2194f6b0d56d35dbd016a7ff3b32` |
| `raw/dl-l2a-tiempo-2025.html` | Tiempo de construcción y distancias de las líneas del Metro | Diario Libre | 22 feb 2025 | 4 dic 2026 | B | 19 | `12d27602f6e71fccf391785f4b9883ffe63c5c50ef9bfbde255992a6a1926ae0` |
| `raw/presidencia-l2c-2022.html` | Primer picazo de la extensión del Metro hasta Los Alcarrizos | Presidencia | 8 feb 2022 | 4 dic 2026 | A | 20, 22–24, 26 | `c1b561b9a31e54e3ed1456628f6c7a7883f24883f9194a82c1eedd4aed239a4e` |
| `raw/dl-l2c-29850-2025.html` | Línea 2C se ilumina durante prueba dinámica | Diario Libre | 21 sep 2025 | 4 dic 2026 | B | 24 | `6f63fc43c9c9884a9d87fc5fd8ec6ea11248c78305daf45d6028608aa9259ee1` |
| `raw/listin-hacienda-2026.html` | Obras de transporte llevaron mayor volumen financiero | Listín / Hacienda | 1 sep 2026 | 4 dic 2026 | B | 18, 24, 25 | `8cfafade1436b5cccdff32bd8b68e4a2e04c832095e9dc8fdb74f1852293ef05` |
| `raw/hacienda-2025.pdf` | Informe anual de ejecución de proyectos de inversión pública 2025 | Ministerio de Hacienda | 31 dic 2025 | 4 dic 2026 | A | 24, 25, 27 | `b7b8a31bd934a6329394b8ef59a6a9d87d8543983bcb294902baa9b56271277e` |

Los hashes completos se verifican con `sha256sum raw/*`. Si un original se
borra, se recupera por URL y se comprueba el hash.

## Derivados (`processed/`, versionados)

| Archivo | Qué es | Fuente | SHA-256 |
|---|---|---|---|
| `processed/publicidad-2016-2024.csv` | Cuenta amplia 2.2.2, nominal y ajustada a oct 2026 | DIGEPRES / BCRD | `9e6ea2872001abd0416ab8cb7e08fd1b754d75be85945d787dfd4aa11e7cc997` |
| `processed/publicidad-propaganda-2020-2026.csv` | Subcuenta 2.2.2.1, nominal y ajustada a oct 2026 | Acento / BCRD | `9f254794fcdee7184e85c966a94c6b94c4d587fdbc0699f9318f0680f5444d56` |
| `processed/metro-lineas.csv` | Longitud, estaciones, costo reportado, ajustado y por km | Diario Libre / Presidencia / BCRD | `e24568ed5446af02fbdea8af0ea40f8372fa8ef6158c4cd6f18ab86a78b5ccce` |
| `processed/l2c-cifras.csv` | Las cuatro cifras de la L2C con corte y alcance | Presidencia / Diario Libre / Hacienda / Listín | `233104d70bfcd5237effd91f6d1b446bc557c8210a2f5e57e1f7aec758fa6394` |

## Notas de cálculo

- **No se suma la cuenta amplia con la subcuenta específica.** La primera
  incluye impresión y encuadernación; la segunda es solo publicidad y
  propaganda. Los períodos tampoco coinciden (2016–2024 frente a sep 2020–may
  2026).
- **No se suma publicidad con ayudas.** RD$36,417.0M de publicidad y
  RD$21,837.9M de ayudas dan RD$58,254.9M, pero el combinado es contexto, no
  una sola categoría de gasto.
- **El ajuste por IPC no es una liquidación.** Se actualizan valores nominales
  a pesos de octubre de 2026 con los factores del Banco Central. La suma de
  filas ajustadas puede diferir 0.1 por redondeo.
- **La L2C tiene cuatro cifras.** RD$32,420M (estimación 2022 ajustada),
  RD$29,850M (inversión reportada 2025), RD$38,111.5M (costo presupuestario
  2025) y RD$43,403.6M (costo total 2026). Ninguna es una liquidación auditada.
- **El costo por kilómetro de la L2C usa solo el tren.** Se excluyen US$110M de
  obras viales. Comparar el total del paquete con 7.3 km de tren infla el
  costo por km.
- **La L1 también tiene dos cifras.** US$699M en la estimación técnica y
  US$571.6M en la declaración de Hacienda en 2010. No concilian alcance.

La conciliación completa está en `notes/conciliacion-cifras.md`.

## Reglas

- Un archivo por fuente cuando sea posible.
- No edites los originales: agrega una nota de transformación en `notes/`.
- Toda cifra publicada debe estar en `FUENTES.md` y, si aplica, aquí.
- Los originales no se versionan; si se borran, se recuperan por URL y hash.
