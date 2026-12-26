# Datos — Racionalítico — Combustibles RD (2019–2026)

El deck es autocontenido, pero esta carpeta conserva la evidencia y permite
reconstruir cualquier número.

## Estructura

- `raw/` — originales pesados (PDF, XLSX, capturas). **Ignorado por git.**
- `processed/` — CSV y derivados que sí se versionan.
- `notes/` — fórmulas, verificación y límites de los cálculos.

## Procedencia

| Archivo | Qué es | Fuente | Corte / período | Confianza | Láminas | SHA-256 |
|---|---|---|---|---|---|---|
| `processed/serie-anual-2019-2026.csv` | Gasolina regular, WTI, tipo de cambio, spot Gulf Coast, costo del producto, participación y prima refinada | MICM, EIA, BCRD | 2019–2026 | A/B | 7–12 | `c5b4eaf3…` |
| `processed/serie-mundial-2017-2026.csv` | WTI, gasolina refinada por barril equivalente, prima del producto y tipo de cambio | EIA, BCRD | 2017–2026 | A | 10–12 | `7fda4dbd…` |
| `processed/serie-mensual-2026.csv` | WTI y gasolina refinada del Golfo, mes a mes | EIA | ene–oct 2026 | A | 13–14 | `53d66e1a…` |
| `processed/precios-locales-2026.csv` | Precios oficiales de Premium y Regular al inicio de 2026, semana 28 nov–4 dic y diciembre congelado | MICM | 2026 | A | 15–16 | `07231c18…` |
| `processed/premium-mensual-2026.csv` | Serie mensual de Premium usada en la lámina 20; diciembre oficial congelado y cierres reconstruidos de la serie semanal | MICM + estimación propia | ene–dic 2026 | B/C | 20 | `97cc35a8…` |
| `processed/consumo-mensual-2026.csv` | Galones mensuales de hidrocarburos gravados; nov–dic proyectados | DGII | ene–oct observado; nov–dic proyección | A/B | 20 | `eb9fca6a…` |
| `processed/obras-equivalentes.csv` | Costo de cada obra y veces que el subsidio cabe en ella | Cálculo propio sobre costos públicos | 2026 | B | 27–28 | `d81d9abe…` |
| `notes/notas-serie-anual.md` | Fórmulas, verificación y límites de los cálculos anuales | — | — | — | — | — |
| `notes/refidomsa-ampliacion.md` | Capacidad, consumo, costo y tiempo de ampliación de Refidomsa | — | — | — | — | — |
| `processed/gobiernos-2000-2026-aportada.csv` | Comparativa por gobierno y mandato: WTI y USGC nominales y reales, picos mensuales | Material aportado en sesión (EIA, BLS) | 2000–2026 | D | — (exploratorio) | `3b16823d…` |
| `processed/serie-anual-2000-2026-aportada.csv` | Serie anual 2000–2026 de WTI, USGC y precio en bomba RD nominal y real | Material aportado en sesión (EIA, BLS, MICM, BCRD) | 2000–2026 | D | — (exploratorio) | `83b12fbc…` |
| `notes/serie-2000-2026-aportada.md` | Texto original y notas metodológicas de la serie ampliada aportada por el usuario | Material aportado en sesión | 2000–2026 | D | — (exploratorio) | `12f7cd15…` |

## Nota sobre la serie ampliada 2000–2026

Los archivos `*-2000-2026-aportada.*` se recibieron el 26 dic 2026 como material
de trabajo. **No se usan todavía en láminas publicadas**: las fuentes citadas
(EIA, BLS, MICM, BCRD) no tienen URL ni registro en `deck.json → sources`.
Para incorporar cualquier cifra hay que verificar la fuente primaria, anotar
corte y acceso y pasar la revisión de `sources:audit`.

## Reglas

- No edites los originales: documenta la transformación en `notes/`.
- Los PDFs y XLSX no se versionan; se recuperan por URL y hash.
- Toda cifra publicada debe estar en `FUENTES.md` y, si aplica, aquí.
- La tabla mensual se declara con `type: "monthly"`; ver
  `.opencode/skills/dd-presentation-racionalitico/references/monthly-subsidy.md`.
