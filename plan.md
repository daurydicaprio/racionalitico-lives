# Plan de migración — Racionalítico Lives

> Repositorio público: `daurydicaprio/racionalitico-lives`
> Estructura objetivo: `decks/001-...` a `decks/005-...`
> Licencia: MIT (código) + CC BY-NC-SA 4.0 (contenido) + marca reservada.

## Fase 0 — Seguridad

- [ ] Crear `plan.md`.
- [ ] Crear `.gitignore`, `README.md`, `AGENTS.md`, `LICENSE`, `LICENSE-CONTENT`, `NOTICE`.
- [ ] Inicializar git y hacer commit del estado actual sin `.qa/`, PDFs ni `site/`.
- [ ] Guardar copia temporal de PDFs y `.qa/` fuera del repo.

## Fase 1 — Limpieza

- [ ] Borrar los 7 PDFs sueltos de la raíz.
- [ ] Purgar `.qa/` raíz y `.qa/` internos de cada deck.
- [ ] Reorganizar `assets/` en `assets/brand/` y `assets/shared/`.
- [ ] Crear `data/raw/`, `data/processed/` y `data/README.md` por deck.
- [ ] Mover PDFs de datos a `data/raw/` (ignorados por git).
- [ ] Mover CSV/XLSX a `data/processed/` (versionados).

## Fase 2 — Numeración y rutas

- [ ] Renombrar carpetas a `decks/001-sector-electrico` … `decks/005-muertes-accion-policial-rd`.
- [ ] Renombrar `racionalitico-electrico.html` a `racionalitico-sector-electrico.html`.
- [ ] Actualizar `$schema`, scripts, READMEs, skills y referencias.
- [ ] Actualizar `canonicalPath()` y el resolvedor de decks.

## Fase 3 — Metadata y ciclo de vida

- [ ] Añadir `meta.number`, `status`, `version`, `emission`, `history`, `nextReview`.
- [ ] Marcar `001` como `canonical: true`.
- [ ] Generar `README.md` y `HISTORIAL.md` por deck.
- [ ] Implementar `deck-list`, `deck-issue`, `deck-revise`, `deck-all`, `repo-check`.
- [ ] Actualizar `package.json` con todos los comandos.

## Fase 4 — Títulos y datos

- [ ] Crear `docs/titulos.md` y `references/titles.md`.
- [ ] Implementar `title-audit.mjs`.
- [ ] Estandarizar `data/README.md` con procedencia y SHA-256.
- [ ] Añadir `NOTAS.md` donde haya contenido manual que preservar.

## Fase 5 — Documentación y skills

- [ ] Actualizar `SKILL.md` con estructura, ciclo de vida y títulos.
- [ ] Actualizar `references/replication.md`, `deck-spec.md`, `deck.schema.json`.
- [ ] Actualizar `investigacion-fuentes` con las nuevas rutas.
- [ ] Añadir `docs/estructura.md`, `docs/ciclo-de-vida.md`, `docs/publicacion.md`.

## Fase 6 — Online

- [ ] Añadir `.github/workflows/ci.yml`.
- [ ] Añadir `.github/workflows/pages.yml`.
- [ ] Implementar `site:build` con índice de decks.
- [ ] Crear repo público y hacer push.
- [ ] Verificar Pages.

## Fase 7 — Pulido

- [ ] Pasada de títulos por deck, contigo.
- [ ] Revisión de láminas pendientes.
- [ ] Evaluar conversión futura de `001` a `deck.json` completo.

## Criterios de cierre

- [ ] `npm run repo:check` pasa.
- [ ] `npm run deck:all` construye y valida los decks generados.
- [ ] `npm run deck:check -- 001` valida el canónico.
- [ ] `npm run site:build` genera el índice.
- [ ] Los cinco decks abren desde GitHub Pages.
- [ ] No hay PDFs, `.qa/` ni `site/` en el historial de git.
