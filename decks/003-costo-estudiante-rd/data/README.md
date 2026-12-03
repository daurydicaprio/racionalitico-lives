# Datos — Racionalítico — Costo del estudiante RD (2025–2026)

El deck es autocontenido. Esta carpeta conserva la evidencia y las notas de
cálculo cuando existan.

## Estructura

- `raw/` — originales pesados (PDF, XLSX, capturas). **Ignorado por git.**
- `processed/` — CSV y derivados que sí se versionan.
- `notes/` — fórmulas, metodología y transformaciones.

## Fuentes principales

| Fuente | Qué aporta | Período / corte | Confianza |
|---|---|---|---|
| Ley 99-25, Presupuesto General del Estado 2026 | Presupuesto aprobado del MINERD | 2026 | A |
| DIGEPRES, clasificación por objeto y ejecución octubre 2026 | Gasto corriente, capital y ejecución | ene–oct 2026 | A |
| MINERD, Informe nacional EDN 2025 | Aprendizajes de 3.º de secundaria | 2025 | A |
| PISA 2022 y PISA 2025 | Comparación internacional y gasto inteligente | 2022–2025 | A |
| MINERD, Anuario de Estadísticas Educativas 2024–2025 | Matrícula y plantas docentes | 2024–2025 | A |
| EDUCA, Monitor de Suspensión de Clases | Horas perdidas y costo de los paros | 2025–2026 | B |
| BCRD / Diario Libre, canasta básica | Salario docente en canastas | sep 2025 | B |

El detalle completo, URL, fórmula y láminas está en `../FUENTES.md`.

## Reglas

- No edites los originales: documenta la transformación en `notes/`.
- Los PDFs y XLSX no se versionan; se recuperan por URL y hash.
- Toda cifra publicada debe estar en `FUENTES.md` y, si aplica, aquí.
- Si agregas un archivo, incluye su SHA-256 en esta tabla.
