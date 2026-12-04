# Publicación

## GitHub Pages

El sitio se genera con:

```bash
npm run site:build
```

Salida:

```text
site/
├── index.html
├── .nojekyll
├── assets/brand/
└── decks/00X-.../racionalitico-....html
```

URL:

```text
https://daurydicaprio.github.io/racionalitico-lives/
```

El workflow `.github/workflows/pages.yml` construye y publica en cada push a
`main`. No se versiona `site/`.

## CI

`.github/workflows/ci.yml` ejecuta en cada push y pull request:

1. `npm run repo:check`
2. `npm run deck:all`
3. `git diff --exit-code` para detectar HTML o documentos desactualizados.

## Releases

Cada emisión crea un tag:

```text
deck-001-v1.0.0
```

El workflow `.github/workflows/release.yml` se dispara con tags `deck-*` y crea
un GitHub Release con el HTML del deck adjunto.

## Dominio propio

> **Pendiente (dic 2026):** el sitio se moverá a un subdominio propio (p. ej.
> `lives.racionalitico.com`). La URL de GitHub Pages es la canónica provisional.
> El índice también tiene un rediseño pendiente; ver `plan.md`, Fase 9.

Si más adelante se usa un dominio de Racionalítico:

1. Crear `site/CNAME` con el dominio.
2. Configurar el DNS en GitHub.
3. Mantener `homepage` en `package.json` y el README actualizados.

## Checklist antes de publicar

- [ ] `npm run repo:check` sin errores.
- [ ] `npm run deck:all` sin errores.
- [ ] `npm run title:audit` sin hallazgos.
- [ ] `npm run legibility:audit -- --all --include-svg` en 0.
- [ ] `npm run deck:qa -- <deck> --no-shots` sin overflow en ambos viewports.
- [ ] `npm run site:build` genera el índice.
- [ ] Los cinco decks abren desde Pages.
- [ ] No hay PDFs, `.qa/` ni `site/` en git.
