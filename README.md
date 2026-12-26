# Racionalítico Lives

Decks de **Racionalítico**: un solo archivo HTML por deck, offline, en español
es-DO, con teclado, temas claro/oscuro y gráficos SVG animados. Cada cifra es
rastreable y cada deck tiene ciclo de vida, historial y emisión.

> **El dato vence al relato.**

- **Sitio:** https://racionalitico.daurydicaprio.com/
- **Repositorio:** https://github.com/daurydicaprio/racionalitico-lives
- **Contacto:** Daury DiCaprio

## Decks

| # | Deck | Estado | Láminas | Período |
|---|---|---|---|---|
| 001 | [Sector Eléctrico RD](decks/001-sector-electrico/) | Emitido | 47 | 2019–2026 |
| 002 | [Combustibles RD](decks/002-combustibles-en-rd/) | En revisión | 33 | 2019–2026 |
| 003 | [El costo real del estudiante público](decks/003-costo-estudiante-rd/) | En revisión | 40 | 2025–2026 |
| 004 | [Economía y Deuda RD](decks/004-economia-y-deuda-rd/) | En revisión | 27 | 2000–2026 |
| 005 | [Muertes por acción policial RD](decks/005-muertes-accion-policial-rd/) | En revisión | 32 | 2000–20 nov 2026 |
| 006 | [Corrupción RD](decks/006-corrupcion-rd/) | En revisión | 35 | 2020–3 dic 2026 |
| 007 | [Publicidad estatal y Metro RD](decks/007-publicidad-y-metro-rd/) | En revisión | 31 | 2016–2026 |
| 008 | [Logros de Luis Abinader en el sector eléctrico](decks/008-logros-abinader-electrico/) | Borrador (maqueta) | 13 | 2020–2026 |

Cada deck vive en `decks/<NNN>-<slug>/`. La fuente de verdad de un deck
generado es `deck.json`; el HTML, `guion.md`, `FUENTES.md`, `README.md` e
`HISTORIAL.md` se regeneran. La única excepción es `001-sector-electrico`, que
es canónico: su HTML se edita a mano y su `deck.json` solo lleva metadata.

## El HTML es el producto

El archivo `racionalitico-<slug>.html` es autocontenido: se abre sin servidor,
sin red y sin dependencias. Para presentarlo o compartirlo **no hace falta
npm**. Los comandos de abajo son el taller: construyen el HTML desde `deck.json`
y lo validan antes de publicar. En los decks generados no se edita el HTML; en
`001` (canónico) sí.

## Estructura

```text
racionalitico-lives/
├── decks/                 # un directorio por deck, numerado
├── assets/
│   ├── brand/             # logos, isotipos, wordmarks
│   ├── charts/            # plantillas SVG de gráficos
│   ├── icons/             # 30 iconos SVG 24×24 (comida, energía, economía)
│   ├── shared/            # mapas y recursos reutilizables
│   ├── thumbs/            # miniaturas del índice (WebP versionado)
│   └── lives/             # portadas de lives publicados (WebP versionado)
├── docs/                  # estructura, ciclo de vida, títulos, publicación
├── .opencode/skills/      # skills del proyecto
├── AGENTS.md              # reglas para agentes
├── public/                # sitio generado para Cloudflare Pages (ignorado)
└── package.json           # comandos del pipeline
```

## Comandos

Requiere Node.js 20 o superior. No hay dependencias externas.

```bash
npm run decks                 # estado de todos los decks
npm run decks:due             # decks que tocan revisión
npm run deck:new -- 006-slug "Título" --period "2026–2027"
npm run deck:build -- 002
npm run deck:check -- 002
npm run deck:qa -- 002 --shots 1,4
npm run deck:context -- 001 --slides 14,31
npm run deck:find -- 001 "subsidio"
npm run title:audit -- 002
npm run legibility:audit -- 002 --include-svg
npm run deck:issue -- 002 --date 2026-12-10 --platform YouTube
npm run deck:revise -- 002 --note "Ajuste de cifra" --slides 14
npm run deck:all
npm run repo:check
npm run title:audit
npm run icons:build               # valida y regenera sprite + catálogo
npm run thumbs:build -- --force   # regenera miniaturas (requiere Chromium)
npm run site:build
```

## Documentación

- [`docs/estructura.md`](docs/estructura.md) — árbol, nombres y archivos.
- [`docs/ciclo-de-vida.md`](docs/ciclo-de-vida.md) — estados, versiones y emisión.
- [`docs/titulos.md`](docs/titulos.md) — voz y títulos llanos.
- [`docs/publicacion.md`](docs/publicacion.md) — Cloudflare Pages y releases.
- [`docs/replicar-indice.md`](docs/replicar-indice.md) — replicar la base completa: índice, decks, fuentes opcionales y lectura móvil.
- [`AGENTS.md`](AGENTS.md) — reglas no negociables para agentes.
- [`.opencode/skills/dd-presentation-racionalitico/SKILL.md`](.opencode/skills/dd-presentation-racionalitico/SKILL.md) — sistema visual y pipeline.

## Licencia

- **Código y scripts:** MIT. Ver [`LICENSE`](LICENSE).
- **Contenido editorial** (textos, guiones, presentaciones, gráficos y datos
  derivados): CC BY-NC-SA 4.0. Ver [`LICENSE-CONTENT`](LICENSE-CONTENT).
- **Marca, logos e identidad visual:** todos los derechos reservados. Ver
  [`NOTICE`](NOTICE).

Las opiniones editoriales pertenecen a su autor y no constituyen asesoría
legal, financiera ni política.
