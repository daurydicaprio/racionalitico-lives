# Logros de Luis Abinader en el sector eléctrico

> Deck 008 · Borrador · v0.1.0
> Emisión por definir.

## Estado de la maqueta

Este deck está **sin construir**: existe el `deck.json` esqueleto y el dossier de
datos, pero todavía no hay HTML, `guion.md` ni `FUENTES.md`. El material recibido
está en `data/investigacion-inicial.md`, las fuentes en
`data/fuentes-iniciales.md` y la secuencia propuesta en `data/maqueta.md`.
Cuando se decida la narrativa, se ejecuta `npm run deck:build -- 008`.

Deck Racionalítico generado desde `deck.json`. El HTML es un solo archivo,
offline y sin build en producción.

## Archivos

- `deck.json` — fuente única de verdad: metadatos, fuentes y láminas.
- `racionalitico-logros-abinader-electrico.html` — deck generado. No editar a mano.
- `guion.md` — hoja de rodaje generada desde el spec.
- `FUENTES.md` — ledger de fuentes generado desde el spec.
- `HISTORIAL.md` — emisiones y correcciones.
- `data/` — originales, procesados y notas.

## Ruta crítica

1. Escribe la tesis y los actos (ver `references/narrative.md`).
2. Completa `sources` en `deck.json` antes de publicar cifras.
3. Escribe las láminas en `slides` y construye.
4. Revisa `guion.md` y `FUENTES.md` generados.
5. Pasa el checker y el QA visual.

## Comandos

```bash
npm run deck:build -- 008
npm run deck:check -- 008
npm run deck:qa -- 008 --shots 1,4
```

## Reglas que no se tocan

- Apertura: tema → tesis → método.
- Una idea por lámina; sin líneas decorativas.
- Cada cifra rastreable; la lámina final remite a las fuentes.
- Un bucle por lámina como máximo; `A` pausa; reduced motion deja todo quieto.
- El HTML conserva el CSS y el JS del deck canónico; no se bifurcan estilos.
