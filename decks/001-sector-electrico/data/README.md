# Datos — Racionalítico — Sector Eléctrico RD (2019–2026)

Este es el deck canónico. Su HTML se edita a mano y su ledger de fuentes vive
en `../FUENTES.md`; esta carpeta queda reservada para originales y notas.

## Estructura

- `raw/` — originales pesados (PDF, XLSX, capturas). **Ignorado por git.**
- `processed/` — CSV y derivados que sí se versionan.
- `notes/` — fórmulas, metodología y transformaciones.

## Estado

- No hay archivos de datos versionados todavía.
- Las cifras y fichas están en `../FUENTES.md` y en los footnotes del HTML.
- Si agregas un archivo, incluye fuente, corte, acceso y SHA-256.

## Reglas

- No edites los originales: documenta la transformación en `notes/`.
- Los PDFs y XLSX no se versionan; se recuperan por URL y hash.
- Toda cifra publicada debe estar en `FUENTES.md` y, si aplica, aquí.
