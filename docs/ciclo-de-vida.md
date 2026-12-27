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
   `npm run legibility:audit -- <número> --include-svg`,
   `npm run sources:audit -- <número>` y `npm run deck:qa -- <número>`.
4. **Refrescar el índice:** `npm run site:build` tras cualquier edición —nueva o
   existente— y verificar la tarjeta del deck en `public/index.html` (fecha,
   fuentes y enlace), salvo indicación contraria del autor. Si cambió la portada
   o el deck es nuevo, regenerar antes la miniatura con
   `npm run thumbs:build -- <número> --force`.
5. **Emitir:** `npm run deck:issue -- <número> --date 2026-12-10 --platform YouTube --url ...`.
6. **Corregir:** `npm run deck:revise -- <número> --note "Qué cambió" --slides 14`.
7. **Revisar de nuevo:** `npm run decks:due`.

## Mantenimiento de fuentes y URL

La fuente se mantiene igual que la lámina: si cambia una cifra, cambian la ficha,
la fecha de corte, la fecha de acceso y sus apariciones. El archivo público se
regenera en `site:build`, así que no se edita a mano.

- **Cada edición:** `npm run sources:audit -- <deck>` (sin red). Revisa IDs,
  láminas fuera de rango, campos faltantes, fechas de acceso viejas, fuentes sin
  uso y `nextReview` vencido.
- **Antes de emitir o una vez al trimestre:** `npm run sources:audit -- <deck>
  --urls`. Comprueba cada URL única; distingue enlace muerto (404/410, error),
  portal que bloquea clientes automáticos (403/429, aviso), tiempo de espera y
  redirección a otro dominio.
- **URL muerta:** se sustituye por la fuente primaria que respalde la misma
  cifra, se anota la diferencia si el valor cambió y se actualiza `accessed`.
  Nunca se deja un enlace muerto ni se inventa una URL.
- **URL canónica:** un informe se enlaza a su ficha estable (por ejemplo,
  `nationalacademies.org/publications/24928`), no a un catálogo heredado que
  pueda desaparecer.
- **Fuente impresa:** si no existe URL, declara `format: "print"` en el spec; el
  auditor no la marca como faltante.
- **Chips de lámina:** en decks generados se derivan de `slide.source`. Si una
  lámina cambia de fuente, el chip se actualiza al reconstruir; `slides[]` solo
  fuerza o añade láminas.
- **Frescura:** `deck:issue` fija `nextReview` 90 días después de la emisión
  (se puede cambiar con `--next-review`). `npm run decks:due` y el auditor usan
  esa fecha para devolver el deck a revisión.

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
