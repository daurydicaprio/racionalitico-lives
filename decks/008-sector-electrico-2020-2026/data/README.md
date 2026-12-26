# Datos — Sector eléctrico RD 2020 vs 2026

El deck es autocontenido, pero esta carpeta conserva la evidencia y permite
reconstruir cualquier número.

## Estructura

- `raw/` — originales pesados (PDF, XLSX, capturas). **Ignorado por git.**
- `processed/` — CSV y derivados que sí se versionan.
- `notes/` — notas de cálculo, metodología y transformaciones.

## Contenido de la maqueta

| Archivo | Qué contiene |
|---|---|
| `investigacion-inicial.md` | Síntesis del material recibido el 12 dic 2026: matriz renovable, inversión, comparación regional, CEPM y cifras en conflicto. |
| `fuentes-iniciales.md` | Fuentes con URL comprobada, fuentes oficiales por conseguir y reglas para pasar a `sources[]`. |
| `maqueta.md` | Secuencia narrativa propuesta, láminas del 001 candidatas y decisiones pendientes. |
| `processed/datos-clave.csv` | Cifras del material en formato tabular, con fuente provisional y estado de verificación. |
| `notes/escenario-90-renovable.md` | Supuestos, fórmulas y advertencias del escenario 90 % renovable. |
| `processed/perdidas-subsidio-2000-2026-aportada.csv` | Pérdidas de las EDEs, subsidio nominal y real y fuente/tipo por año (2000–2026), con estimaciones marcadas. |
| `processed/resumen-gobiernos-2000-2026-aportada.csv` | Resumen comparativo por gobierno y período del material aportado. |
| `processed/trilema-2000-2026-aportada.csv` | Abastecimiento, pérdidas, subsidio (% del PIB) y choque dominante por año (2000–2026). |
| `notes/perdidas-subsidio-trilema-2000-2026-aportada.md` | Texto original y advertencias metodológicas de las series 2000–2026 aportadas el 26 dic 2026. |

## Procedencia

| Archivo | Qué es | Fuente | URL | Corte | Acceso | Confianza | Láminas | SHA-256 |
|---|---|---|---|---|---|---|---|---|
| `investigacion-inicial.md` | Síntesis de trabajo | Material recibido en sesión | — | 2026 | 12 dic 2026 | D | — | — |
| `fuentes-iniciales.md` | Lista de fuentes | URLs citadas en el material | Ver archivo | 2026 | 12 dic 2026 | C/D | — | — |
| `maqueta.md` | Estructura narrativa | Decisión editorial provisional | — | — | 12 dic 2026 | — | — | — |
| `processed/perdidas-subsidio-2000-2026-aportada.csv` | Serie anual de pérdidas y subsidio (2000–2026) | Material recibido en sesión | — | 2000–2026 | 26 dic 2026 | D | — | `bc1ccbf8…` |
| `processed/resumen-gobiernos-2000-2026-aportada.csv` | Resumen comparativo por gobierno | Material recibido en sesión | — | 2000–2026 | 26 dic 2026 | D | — | `247ab807…` |
| `processed/trilema-2000-2026-aportada.csv` | Abastecimiento, pérdidas y subsidio/PIB por año | Material recibido en sesión | — | 2000–2026 | 26 dic 2026 | D | — | `5844edab…` |
| `notes/perdidas-subsidio-trilema-2000-2026-aportada.md` | Texto original y notas metodológicas 2000–2026 | Material recibido en sesión | — | 2000–2026 | 26 dic 2026 | D | — | `f041c264…` |

## Nota sobre la serie 2000–2026

Los archivos `*-2000-2026-aportada.*` son material de trabajo recibido el 26 dic
2026. Contienen estimaciones y síntesis sin URL directa; se usan en las láminas
solo con marcadores visibles de estimación (`~`, `>`, “sin verificar”,
“proyección”) y están registrados en `deck.json → sources` con confianza `D`.
Siguen pendientes de confirmar con CDEEE/MEM, DIGEPRES, Hacienda, BCRD, SIE o
CREES antes de emitir.

## Reglas

- Un archivo por fuente cuando sea posible.
- No edites los originales: agrega una nota de transformación en `notes/`.
- Toda cifra publicada debe estar en `FUENTES.md` y, si aplica, aquí.
- Los PDFs no se versionan; si se borran, se recuperan por URL y hash.
