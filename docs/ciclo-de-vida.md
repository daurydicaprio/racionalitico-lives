# Ciclo de vida de un deck

## Estados

| Estado | Significado |
|---|---|
| `draft` | En construcción; puede faltar contenido. |
| `review` | Contenido completo; pendiente de pulido o verificación. |
| `ready` | Aprobado para emitir; no se toca salvo corrección. |
| `published` | Emitido; tiene fecha, plataforma y URL. |
| `archived` | Retirado o reemplazado. |

## Metadata

```json
"meta": {
  "number": "001",
  "status": "published",
  "version": "1.0.1",
  "created": "2026-11-29",
  "updated": "2026-12-08",
  "emission": {
    "planned": "2026-12-10",
    "published": "2026-12-10",
    "platform": "YouTube",
    "url": "https://..."
  },
  "nextReview": "2027-01-15",
  "history": [
    { "type": "created", "date": "2026-11-29", "version": "0.9.0", "note": "Creación.", "slides": [] },
    { "type": "emission", "date": "2026-12-10", "version": "1.0.0", "note": "Emisión.", "slides": [] },
    { "type": "correction", "date": "2026-12-12", "version": "1.0.1", "note": "Ajuste de cifra.", "slides": ["14"] }
  ]
}
```

## Flujo

1. **Crear:** `npm run deck:new -- <slug> "Título" --period "..." --emission ...`
2. **Construir:** `npm run deck:build -- <número>`.
3. **Revisar:** `npm run deck:check -- <número>`, `npm run title:audit -- <número>`,
   `npm run legibility:audit -- <número> --include-svg` y
   `npm run deck:qa -- <número>`.
4. **Emitir:** `npm run deck:issue -- <número> --date 2026-12-10 --platform YouTube --url ...`.
5. **Corregir:** `npm run deck:revise -- <número> --note "Qué cambió" --slides 14`.
6. **Revisar de nuevo:** `npm run decks:due`.

## Versiones

- `0.x.y`: antes de la primera emisión.
- `1.0.0`: primera emisión.
- `1.x.0`: láminas nuevas o cambio de argumento.
- `1.0.x`: corrección de dato, título o footnote.

## Emisión y release

`deck:issue` actualiza la metadata, reconstruye los documentos y crea un tag
`deck-<NNN>-v<versión>`. Al hacer `git push --tags`, el workflow de GitHub
crea un release con el HTML emitido adjunto.

## Regla de oro

Ninguna edición termina en el HTML. Al cerrar un cambio, pregunta:

1. ¿Cambió una cifra o fuente?
2. ¿Cambió el orden, una tecla o un título?
3. ¿Es una corrección de una emisión?
4. ¿Se va a emitir ahora?
