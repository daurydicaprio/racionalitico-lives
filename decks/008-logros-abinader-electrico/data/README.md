# Datos — Logros de Luis Abinader en el sector eléctrico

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

## Procedencia

| Archivo | Qué es | Fuente | URL | Corte | Acceso | Confianza | Láminas | SHA-256 |
|---|---|---|---|---|---|---|---|---|
| `investigacion-inicial.md` | Síntesis de trabajo | Material recibido en sesión | — | 2026 | 12 dic 2026 | D | — | — |
| `fuentes-iniciales.md` | Lista de fuentes | URLs citadas en el material | Ver archivo | 2026 | 12 dic 2026 | C/D | — | — |
| `maqueta.md` | Estructura narrativa | Decisión editorial provisional | — | — | 12 dic 2026 | — | — | — |

## Reglas

- Un archivo por fuente cuando sea posible.
- No edites los originales: agrega una nota de transformación en `notes/`.
- Toda cifra publicada debe estar en `FUENTES.md` y, si aplica, aquí.
- Los PDFs no se versionan; si se borran, se recuperan por URL y hash.
