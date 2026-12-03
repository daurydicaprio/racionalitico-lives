# Datos — Muertes por acción policial RD (2000–2026)

Originales que respaldan las cifras del deck. El HTML es autocontenido; esta
carpeta conserva la evidencia para reconstruir cualquier número.

## Estructura

- `raw/` — PDFs oficiales y de prensa. **Ignorado por git.**
- `processed/` — series y tablas derivadas que sí se versionan.
- `notes/` — notas metodológicas; la auditoría principal está en
  `../AUDITORIA.md`.

## Originales (`raw/`, no versionados)

| Archivo | Qué es | Fuente | Corte | SHA-256 |
|---|---|---|---|---|
| `raw/amnesty-2011.pdf` | *República Dominicana: Abusos policiales contra los derechos humanos. Datos y cifras* | Amnistía Internacional | 25 oct 2011 | `3fd447b4…` |
| `raw/one-anuario-2024.pdf` | *Anuario de estadísticas de muertes accidentales y violentas 2024*, Cuadro 4.8 | ONE | 2024 | `3c6ae1ef…` |
| `raw/constitucion-2024.pdf` | Constitución de la República Dominicana 2024, artículo 37 | Tribunal Constitucional | 2024 | `0f4da013…` |
| `raw/cadseci-2025.pdf` | *Boletín Estadístico de Seguridad Ciudadana 2025* | CADSECI | 2025 | `6a1e4d98…` |
| `raw/cadseci-2026-s1.pdf` | *Boletín de Seguridad Ciudadana*, enero–junio 2026 | CADSECI | S1 2026 | `15b89b58…` |

## Derivados (`processed/`, versionados)

| Archivo | Qué es | Fuente | SHA-256 |
|---|---|---|---|
| `processed/serie-2000-2026.csv` | Serie anual verificada: año, muertes, tramo, etiqueta y fuente. Suma 6,340 | PGR, MEPyD, ONE, prensa | `42918a10…` |
| `processed/gobiernos-2000-2026.csv` | Totales por bloque de gobierno. Suma 6,340 | Cálculo sobre la serie | `78c1dc99…` |
| `processed/presidentes-2000-2026.csv` | Agrupación por presidente y porcentaje del total | Cálculo sobre la serie | `88f42780…` |
| `processed/poblacion-2024.csv` | Población 2024 de los 13 países de la comparación regional | ONE / bancos multilaterales | `a92ef9ae…` |

## Notas

- No editar los originales. Cualquier transformación se documenta en
  `../AUDITORIA.md`.
- La suma mensual de 2026 (284), la serie anual y los totales por gobierno se
  comprueban en `../AUDITORIA.md`, secciones 2 y 3.
- El acumulado de partida (6,074) no se reproduce; prevalece la suma año por
  año (6,340).
- Los bloques de gobierno son calendario: el año de toma de posesión se asigna
  al gobierno entrante. No son cortes exactos por fecha de posesión.
