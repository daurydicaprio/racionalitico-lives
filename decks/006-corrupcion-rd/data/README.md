# Datos — Racionalítico — Corrupción RD (2020–2026)

El deck es autocontenido, pero esta carpeta conserva la evidencia y permite
reconstruir cualquier número. El corte editorial del deck es el **3 de
diciembre de 2026**.

## Estructura

- `raw/` — originales pesados (PDF y HTML). **Ignorado por git.**
- `processed/` — tablas derivadas que sí se versionan.
- `notes/` — notas de cálculo y metodología.

## Originales (`raw/`, no versionados)

| Archivo | Qué es | Fuente | Corte | SHA-256 |
|---|---|---|---|---|
| `raw/pc9-observatorio-corrupcion.pdf` | *Noveno Informe del Observatorio de los Casos de Corrupción Administrativa* (32 págs.) | Participación Ciudadana | 12 jul 2026 | `4a4f9907…` |
| `raw/dl-26000.html` | MP reporta RD$26,000M en bienes decomisados e inmovilizados | Diario Libre | 1 dic 2026 | `dcac5d61…` |
| `raw/presidencia-6500.html` | RD$6,500M recuperados y más de RD$130,000M en casos en curso | Presidencia | 14 jul 2025 | `44dfaad0…` |
| `raw/ndigital-7002.html` | RD$7,002M recuperados en condenas y negociaciones | N Digital | 4 sep 2025 | `6c3ee097…` |
| `raw/acento-antipulpo.html` | Condenados y absueltos de Antipulpo | Acento | 14 ago 2025 | `16bf815d…` |
| `raw/acento-antipulpo-monto.html` | MP atribuye RD$4,796M a la red de Alexis Medina | Acento | 7 feb 2022 | `1d12e378…` |
| `raw/hoy-antipulpo-apelacion.html` | Corte reabre Antipulpo con 9 recursos de apelación | Hoy | 9 sep 2026 | `51f365c1…` |
| `raw/hoy-antipulpo-apelacion-2027.html` | Corte rechaza separar a Genao y aplaza apelación al 12 ene 2027 | Hoy | 24 nov 2026 | `8024c905…` |
| `raw/infobae-coral.html` | 29 condenados en Coral y Coral 5G | Infobae | 16 jun 2026 | `1abfbcea…` |
| `raw/pgr-coral.html` | La red Coral y Coral 5G movió al menos RD$4,500M | PGR | 2021 | `e6de4889…` |
| `raw/ndigital-medusa.html` | Audiencia de Medusa del 23 nov 2026 | N Digital | 23 nov 2026 | `86b20d3e…` |
| `raw/veedor-medusa-imputados.html` | 41 personas y 22 empresas imputadas en Medusa | El Veedor Digital | 2 dic 2023 | `c229e7f8…` |
| `raw/larepublica-medusa-26.html` | 26 imputados admiten culpabilidad en Medusa | La República | 3 abr 2024 | `939e705e…` |
| `raw/eldia-operacion-13.html` | Suprema ratifica condenas de Operación 13 | El Día | feb 2026 | `0266b476…` |
| `raw/pgr-operacion-13.html` | Condenas de Operación 13 quedan firmes | PGR | 10 feb 2026 | `bad507a1…` |
| `raw/pgr-operacion-13-500m.html` | MP atribuye más de RD$500M al fraude de Operación 13 | PGR | 13 feb 2023 | `5b583dd1…` |
| `raw/dl-calamar-41186.html` | Acusados distrajeron más de RD$41,185M | Diario Libre | 15 may 2024 | `411ae1f7…` |
| `raw/pgr-calamar.html` | Apertura a juicio contra 35 de 40 acusados de Calamar | PGR | 2026 | `b4f7daaa…` |
| `raw/dl-incabide.html` | Bienes incautados entregados al INCABIDE | Diario Libre | 21 nov 2024 | `4496059b…` |
| `raw/ensegundos-cobra.html` | Operación Cobra: desfalco de RD$15,921M en SENASA | Ensegundos | 9 dic 2025 | `2f395f63…` |
| `raw/acento-ccrd-senasa.html` | CCRD detecta indicios por RD$20,500M en SENASA | Acento | 2026 | `59bc31bf…` |

Los hashes completos se verifican con `sha256sum raw/*`.

## Derivados (`processed/`, versionados)

| Archivo | Qué es | Fuente | SHA-256 |
|---|---|---|---|
| `processed/casos-2020-2026.csv` | Siete expedientes con período, etapa, cifra clave y fuente | Cálculo sobre las fuentes anteriores | `cea6fac7…` |

## Notas de cálculo

- **No se suman los expedientes.** Cada cifra mide una cosa distinta: monto
  imputado, perjuicio estimado, contrato, bienes decomisados, efectivo
  devuelto o indemnización ordenada.
- **RD$26,000M no es efectivo.** Son RD$12,000M en bienes decomisados
  (sentencias firmes o de primer grado) más RD$14,000M inmovilizados en
  procesos de decomiso.
- **RD$6,500M y RD$7,002M son cortes distintos.** El primero lo anunció la
  Presidencia e incluye RD$3,000M del caso EDES; el segundo es un recuento de
  prensa sobre condenas y negociaciones.
- **Calamar tiene dos cifras.** RD$41,185,964,839.76 es el monto atribuido en
  la investigación; la acusación formal que va a juicio sostiene más de
  RD$19,000M. Es un cambio de etapa, no una resta.
- **SENASA no es corrupción heredada.** Los hechos imputados ocurrieron entre
  2020 y 2025. El MP habla de más de RD$15,921M; la CCRD reporta indicios
  penales por RD$12,289,734,728 y administrativos por RD$8,257,047,970
  (RD$20,546M en total, redondeado a RD$20,500M en el titular).
- **INCABIDE mezcla casos.** La entrega de 169 inmuebles y 238 vehículos
  incluye bienes de Calamar y de otros expedientes, incluso narcotráfico. Solo
  28 de los 169 inmuebles eran de Calamar.
- **Solo Operación 13 tiene sentencia firme.** Antipulpo y Coral son condenas
  de primer grado apelables; Medusa, Calamar e INTRANT siguen en juicio;
  SENASA sigue en investigación.

## Reglas

- Un archivo por fuente cuando sea posible.
- No edites los originales: agrega una nota de transformación en `notes/`.
- Toda cifra publicada debe estar en `FUENTES.md` y, si aplica, aquí.
- Los originales no se versionan; si se borran, se recuperan por URL y hash.
