# Plan de migración — Racionalítico Lives

> Repositorio público: `daurydicaprio/racionalitico-lives`
> Estructura objetivo: `decks/001-...` a `decks/005-...`
> Licencia: MIT (código) + CC BY-NC-SA 4.0 (contenido) + marca reservada.

## Fase 0 — Seguridad

- [x] Crear `plan.md`.
- [x] Crear `.gitignore`, `README.md`, `AGENTS.md`, `LICENSE`, `LICENSE-CONTENT`, `NOTICE`.
- [x] Inicializar git y hacer commit del estado actual sin `.qa/`, PDFs ni `public/`.
- [x] Guardar copia temporal de PDFs y `.qa/` fuera del repo.

## Fase 1 — Limpieza

- [x] Borrar los 7 PDFs sueltos de la raíz.
- [x] Purgar `.qa/` raíz y `.qa/` internos de cada deck.
- [x] Reorganizar `assets/` en `assets/brand/` y `assets/shared/`.
- [x] Crear `data/raw/`, `data/processed/` y `data/README.md` por deck.
- [x] Mover PDFs de datos a `data/raw/` (ignorados por git).
- [x] Mover CSV/XLSX a `data/processed/` (versionados).

## Fase 2 — Numeración y rutas

- [x] Renombrar carpetas a `decks/001-sector-electrico` … `decks/005-muertes-accion-policial-rd`.
- [x] Renombrar `racionalitico-electrico.html` a `racionalitico-sector-electrico.html`.
- [x] Actualizar `$schema`, scripts, READMEs, skills y referencias.
- [x] Actualizar `canonicalPath()` y el resolvedor de decks.

## Fase 3 — Metadata y ciclo de vida

- [x] Añadir `meta.number`, `status`, `version`, `emission`, `history`, `nextReview`.
- [x] Marcar `001` como `canonical: true`.
- [x] Generar `README.md` y `HISTORIAL.md` por deck.
- [x] Implementar `deck-list`, `deck-issue`, `deck-revise`, `deck-all`, `repo-check`.
- [x] Actualizar `package.json` con todos los comandos.

## Fase 4 — Títulos y datos

- [x] Crear `docs/titulos.md` y `references/titles.md`.
- [x] Implementar `title-audit.mjs`.
- [x] Estandarizar `data/README.md` con procedencia y SHA-256.
- [x] Añadir `NOTAS.md` donde haya contenido manual que preservar.

## Fase 5 — Documentación y skills

- [x] Actualizar `SKILL.md` con estructura, ciclo de vida y títulos.
- [x] Actualizar `references/replication.md`, `deck-spec.md`, `deck.schema.json`.
- [x] Actualizar `investigacion-fuentes` con las nuevas rutas.
- [x] Añadir `docs/estructura.md`, `docs/ciclo-de-vida.md`, `docs/publicacion.md`.

## Fase 6 — Online

- [x] Añadir `.github/workflows/ci.yml`.
- [x] Conectar Cloudflare Pages al repositorio (build: `npm run site:build`, salida: `public/`).
- [x] Implementar `site:build` con índice de decks.
- [x] Crear repo público y hacer push.
- [x] Verificar Cloudflare Pages en `https://racionalitico.daurydicaprio.com/`.
- [x] Desactivar GitHub Pages y retirar su workflow: un solo destino.

## Fase 7 — Pulido

- [x] Pasada de títulos por deck, contigo (001–005).
  - 001: sin hallazgos.
  - 002–004: 2 avisos suaves cada uno (03 y 04: líneas cortas sumadas).
  - 005: 2 avisos suaves (03 y 26: líneas cortas sumadas).
- [x] Revisión de láminas: portadas sin footnote, kickers fuera y piso de
  legibilidad de 12 px en 001–005.
- [x] Evaluar conversión futura de `001` a `deck.json` completo: se mantiene
  canónico por ahora (ver Fase 8).

## Fase 8 — Legibilidad y evolución del estilo

- [x] Crear `legibility-audit.mjs` y `npm run legibility:audit`.
- [x] Fijar el piso: 12 px a 1366×768 para texto funcional; fuentes al pie y
  chrome exceptuados.
- [x] Corregir 001–005: tablas, leyendas, anotaciones, números dentro de barras
  y micro-etiquetas. Resultado: 0 hallazgos <12 px en los cinco decks.
- [x] Documentar `references/legibilidad.md` y `references/bitacora-estilo.md`.
- [x] Actualizar `SKILL.md`, `AGENTS.md`, `deck-spec.md` y `design-system.md`
  con el piso de 12 px, la prohibición de kickers y la regla de evolución.
- [x] Decisión sobre `001`: sigue canónico. Es la fuente del shell y sus 54
  láminas tienen composiciones a mano que el renderer aún no cubre (grifo/balde,
  mapa, matriz de puntos, cascada, factura). Se convertirá cuando esas cinco
  composiciones tengan renderer estable y el build reproduzca el HTML sin
  pérdida visual.
- [ ] Próxima pasada, deck por deck: datos, gráficos y elementos que sobran.

## Fase 9 — Futuro (pendiente)

- [x] **Rediseñar el índice del sitio** (`public/index.html`, `build-site.mjs`).
  Índice editorial en oscuro/claro con tarjetas, miniatura de la primera lámina,
  número, período, estado y navegación mínima. Las miniaturas se versionan en
  `assets/thumbs/` y se generan con `npm run thumbs:build`.
- [x] **Publicar en Cloudflare Pages** con dominio provisional
  `racionalitico.daurydicaprio.com`; build `npm run site:build`, salida
  `public/`. GitHub Pages quedó desactivado; GitHub solo ejecuta CI y
  releases.
- [ ] **Mover el sitio a un dominio propio definitivo** (p. ej.
  `lives.racionalitico.com`): añadirlo como Custom domain en Cloudflare y
  actualizar `homepage`, README, releases y URLs canónicas.
- [x] **Separar el mapa en base y capa de choques.** `assets/shared/` ya tiene
  `map-la-espanola.svg` (base limpia) y `map-la-espanola-choques.svg` (flechas
  opcionales). 004 usa solo la base; 001 conserva la capa porque explica el
  choque y la factura.
- [ ] **Corregir la geometría y unificar la fuente.** El mapa sigue copiado
  inline en 001 (lámina 12) y 004 (lámina 17). Tiene defectos en Samaná, punta
  este, costas y penínsulas. Debe regenerarse desde Natural Earth y consumirse
  desde `assets/shared/` sin duplicar paths.

## Fase 10 — Sistema (en curso)

- [x] Índice editorial con miniaturas de la primera lámina.
- [ ] **Deck 000 — Sistema.** Presentación pública y breve que explica el
  método, los gráficos, los componentes, el color y la réplica en otro proyecto.
- [x] **Biblioteca de iconos SVG.** 30 iconos de línea 24×24 en comida,
  energía y economía; `currentColor`, manifiesto, sprite, preview y
  `npm run icons:build`. Los iconos se inyectan en el deck como símbolos.
- [x] **Herramientas de contexto.** `deck:context` y `deck:find` para editar
  una lámina sin releer el HTML completo. `CONTEXT.md` queda como resumen
  opcional por deck.
- [ ] **Migrar 002–007 a la base del 001.** Misma estructura, mismos patrones,
  mismos criterios de QA.

## Criterios de cierre

- [x] `npm run repo:check` pasa.
- [x] `npm run icons:build -- --check` valida los 30 iconos.
- [x] `npm run deck:all` construye y valida los decks generados.
- [x] `npm run deck:check -- 001` valida el canónico.
- [x] `npm run thumbs:build` genera las miniaturas.
- [x] `npm run site:build` genera el índice y copia las miniaturas.
- [x] Los siete decks abren desde Cloudflare Pages.
- [x] No hay PDFs, `.qa/` ni `public/` en el historial de git.
