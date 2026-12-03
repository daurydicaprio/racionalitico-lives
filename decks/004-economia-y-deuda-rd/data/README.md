# Datos — Racionalítico — Economía y Deuda RD (2000–2026)

El deck es autocontenido. Esta carpeta conserva la evidencia y las notas de
cálculo cuando existan.

## Estructura

- `raw/` — originales pesados (PDF, XLSX, capturas). **Ignorado por git.**
- `processed/` — CSV y derivados que sí se versionan.
- `notes/` — fórmulas, metodología y transformaciones.

## Fuentes principales

| Fuente | Qué aporta | Período / corte | Confianza |
|---|---|---|---|
| DGCP, deuda del SPNF al 31 oct 2026 | Saldo, composición y % del PIB | 2000–oct 2026 | A |
| BCRD, deuda del Banco Central y deuda consolidada | Origen del rescate bancario y consolidado | 2000–2026 | A |
| DIGEPRES, segundo presupuesto reformulado 2026 | Gasto, déficit y financiamiento | nov 2026 | A |
| Ley 35-24 de Responsabilidad Fiscal | Regla fiscal y presión de gasto | jul 2024–nov 2026 | A |
| Ley 30-26 de simplificación fiscal | Medidas pro-crecimiento y mitigación | jun–dic 2026 | A |
| Serie histórica consolidada DGCP/BCRD | Deuda por gestión presidencial | 2000–oct 2026 | A |

El detalle completo, URL, fórmula y láminas está en `../FUENTES.md`.

## Reglas

- No edites los originales: documenta la transformación en `notes/`.
- Los PDFs y XLSX no se versionan; se recuperan por URL y hash.
- Toda cifra publicada debe estar en `FUENTES.md` y, si aplica, aquí.
- Si agregas un archivo, incluye su SHA-256 en esta tabla.
