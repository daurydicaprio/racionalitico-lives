# Publicación

## Cloudflare Pages

El sitio se genera con:

```bash
npm run site:build
```

Salida:

```text
public/
├── index.html
├── assets/brand/
├── assets/thumbs/
├── decks/00X-.../racionalitico-....html
└── fuentes/
    ├── index.html              # archivo público de fuentes
    ├── <carpeta>/index.html    # detalle por deck
    └── <carpeta>.json          # datos de fuentes
```

El archivo de fuentes es opcional por proyecto: solo se genera para decks con
`deck.json → sources[]` o `FUENTES.md`. Si ningún deck trae fuentes, `site:build`
no crea `public/fuentes/` y los cierres no muestran enlace.

URL canónica:

```text
https://racionalitico.daurydicaprio.com/
```

Cloudflare Pages publica el contenido de `public/` en cada push a `main` mediante
la integración Git del proyecto. Es el único destino de publicación; GitHub solo
ejecuta CI y releases.

### Configuración del proyecto en Cloudflare Pages

| Ajuste | Valor |
|---|---|
| Repositorio | `daurydicaprio/racionalitico-lives` |
| Rama de producción | `main` |
| Framework preset | None |
| Build command | `npm run site:build` |
| Build output directory | `public` |
| Root directory | `/` |
| Variable de entorno | `NODE_VERSION=20` |

No hay dependencias externas que instalar: el build solo usa Node.js 20 o
superior. Todo se configura en el panel de Cloudflare Pages; no hace falta
Wrangler ni ningún archivo de configuración local.

### Dominio

El dominio provisional es `racionalitico.daurydicaprio.com` y se configura en
**Cloudflare Pages → Custom domains**. Cloudflare emite el certificado TLS y
gestiona el DNS; no se crea un archivo `CNAME` dentro de `public/`.

Si más adelante cambia el dominio:

1. Añadirlo en **Custom domains** del proyecto.
2. Actualizar `homepage` en `package.json`, el README, este documento y la URL
   de los releases.
3. Mantener la redirección del dominio anterior si se quiere conservar enlaces.

## Navegación del índice

Cada tarjeta abre el deck en una pestaña nueva (`target="_blank" rel="noopener"`),
de modo que el índice queda disponible para abrir otra presentación. El chrome
de cada deck muestra «← INICIO», que vuelve a `../../index.html` (la raíz del
sitio). Así funciona también en local, donde abrir `../../` mostraría el
directorio. El
enlace se edita en el shell canónico `decks/001-sector-electrico` y los decks
generados lo heredan al reconstruirse con `npm run deck:all`.

## Miniaturas del índice

Cada tarjeta del índice usa la primera lámina del deck como miniatura. Los WebP
viven versionados en `assets/thumbs/` y se generan en local:

```bash
npm run thumbs:build -- 001 --force
npm run thumbs:build -- --force
```

Requiere Chromium y ImageMagick. El script captura a 1600×900, reduce a
1200×675 y guarda WebP con calidad 82. Usa el tema de `deck.json`.

- Si cambia la portada de un deck, regenera su miniatura y haz commit del WebP.
- No se generan en CI: Cloudflare Pages no tiene Chromium.
- `npm run site:build` copia las miniaturas existentes a
  `public/assets/thumbs/`.
- Si falta una, el índice muestra un fallback tipográfico con el número.

## CI

`.github/workflows/ci.yml` ejecuta en cada push y pull request:

1. `npm run repo:check`
2. `npm run deck:all`
3. `git diff --exit-code` para detectar HTML o documentos desactualizados.

`public/` está ignorado por git; CI valida las fuentes, no el sitio generado.

## Releases

Cada emisión crea un tag:

```text
deck-001-v1.0.0
```

El workflow `.github/workflows/release.yml` se dispara con tags `deck-*` y crea
un GitHub Release con el HTML del deck adjunto. Los releases siguen viviendo en
GitHub; Cloudflare Pages solo publica el sitio navegable.

## Checklist antes de publicar

- [ ] `npm run repo:check` sin errores.
- [ ] `npm run deck:all` sin errores.
- [ ] `npm run title:audit` sin hallazgos.
- [ ] `npm run legibility:audit -- --all --include-svg` en 0.
- [ ] `npm run sources:audit -- --strict` sin errores ni avisos; con `--urls`,
      sin enlaces muertos.
- [ ] `npm run deck:qa -- <deck> --no-shots` sin overflow en ambos viewports.
- [ ] `npm run thumbs:build -- <deck> --force` si cambió la portada o el deck es nuevo.
- [ ] `npm run site:build` se ejecutó tras la última edición y la tarjeta del deck
      en `public/index.html` muestra la fecha, las fuentes y el enlace correctos.
- [ ] Cada deck con fuentes abre `/fuentes/<carpeta>/index.html` y el JSON descarga.
- [ ] Los enlaces internos a páginas terminan en `index.html` y funcionan con `file://`.
- [ ] Los chips «Lámina N» abren el deck en la lámina correcta.
- [ ] El deck se lee a 500×844 sin scroll horizontal de página.
- [ ] Los decks abren desde Cloudflare Pages en pestaña nueva.
- [ ] «← INICIO» vuelve al índice desde cualquier lámina.
- [ ] No hay PDFs, `.qa/` ni `public/` en git.
