# Racionalítico — Sector Eléctrico RD (2019–2026)

> Deck 001 · Listo para emitir · v0.9.14 · 46 láminas · 2019–2026
> Emisión planeada 2026-12-07 · Actualizado 2026-12-07

Anatomía del sector eléctrico dominicano: generación, compra, pérdidas, subsidio y decisiones (2019–2026).

## Enlaces

- **Deck:** `racionalitico-sector-electrico.html`
- **Guion:** `guion.md`
- **Fuentes:** `FUENTES.md`
- **Historial:** `HISTORIAL.md`
- **Datos:** `data/README.md`

## Estado

| Campo | Valor |
|---|---|
| Número | 001 |
| Estado | Listo para emitir |
| Versión | 0.9.14 |
| Período | 2019–2026 |
| Emisión | Emisión planeada 2026-12-07 |
| Actualizado | 2026-12-07 |
| Próxima revisión | — |

## Estructura

| Acto | Láminas |
|---|---|
| Apertura y método | 1–10 |
| El giro de 2020 | 11–16 |
| Contexto y decisiones | 17–23 |
| Anatomía del precio | 24–35 |
| Quién paga | 36–39 |
| Decisión y cierre | 40–46 |

## Comandos

```bash
npm run deck:build -- 001
npm run deck:check -- 001
npm run deck:qa -- 001 --shots 1,4
```

## Reglas

- Una idea por lámina; sin líneas decorativas.
- Cada cifra rastreable en `FUENTES.md` o en un footnote.
- Un bucle por lámina como máximo; `A` pausa; reduced motion deja todo quieto.
- El HTML conserva el CSS y el JS del deck canónico; no se bifurcan estilos.
