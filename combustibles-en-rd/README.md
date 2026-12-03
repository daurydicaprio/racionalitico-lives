# Racionalítico — Combustibles RD (2019–2026)

Deck Racionalítico generado desde `deck.json`. El HTML es un solo archivo,
offline y sin build en producción.

## Archivos

- `deck.json` — fuente única de verdad: metadatos, fuentes y láminas.
- `racionalitico-combustibles-en-rd.html` — deck generado. No editar a mano.
- `guion.md` — hoja de rodaje generada desde el spec.
- `FUENTES.md` — ledger de fuentes generado desde el spec.
- `data/` — CSV, XLSX, PDF y notas originales.

## Ruta crítica

1. Escribe la tesis y los actos (ver `references/narrative.md`).
2. Completa `sources` en `deck.json` antes de publicar cifras.
3. Escribe las láminas en `slides` y construye.
4. Revisa `guion.md` y `FUENTES.md` generados.
5. Pasa el checker y el QA visual.

## Comandos

```bash
# Construir HTML + guion + fuentes
node .opencode/skills/dd-presentation-racionalitico/scripts/build-deck.mjs combustibles-en-rd

# Validar estructura
node .opencode/skills/dd-presentation-racionalitico/scripts/check-deck.mjs combustibles-en-rd/racionalitico-combustibles-en-rd.html

# QA de overflow + capturas
node .opencode/skills/dd-presentation-racionalitico/scripts/qa-deck.mjs combustibles-en-rd/racionalitico-combustibles-en-rd.html --shots 1,4 --sizes 1366x768,1920x1080 --themes light,dark
```

## Patrones reutilizables

- La lámina 20 (`u`) usa `type: "monthly"` con `groups`, `months`, `total`,
  `checks` y `validation`. No se edita su HTML: los cambios van en `copy` o en
  las listas de validación de `deck.json`.
- La guía completa del patrón está en
  `.opencode/skills/dd-presentation-racionalitico/references/monthly-subsidy.md`.

## Reglas que no se tocan

- Apertura: tema → tesis → método.
- Una idea por lámina; sin líneas decorativas.
- Cada cifra rastreable; la lámina final remite a las fuentes.
- Un bucle por lámina como máximo; `A` pausa; reduced motion deja todo quieto.
- El HTML conserva el CSS y el JS del deck canónico; no se bifurcan estilos.
