# Racionalítico — Sector Eléctrico RD (2019–2026)

> Deck 001 · En revisión · v0.9.0 · 47 láminas · 2019–2026
> Emisión por definir · Actualizado 2026-12-03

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
| Estado | En revisión |
| Versión | 0.9.0 |
| Período | 2019–2026 |
| Emisión | Emisión por definir |
| Actualizado | 2026-12-03 |
| Próxima revisión | — |

## Estructura

| Acto | Láminas |
|---|---|
| Apertura y método | 1–9 |
| El giro de 2020 | 10–15 |
| Contexto y decisiones | 16–22 |
| Anatomía del precio | 23–32 |
| Quién paga | 33–39 |
| Decisión y cierre | 40–47 |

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
