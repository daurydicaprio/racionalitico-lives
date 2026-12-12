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

## Fase 11 — Publicar lo que ya existe (en curso)

Objetivo: que el sitio publicado sirva los decks con el shell, el swipe y los
gráficos actuales, no una versión vieja commiteada.

- [ ] Reconstruir 000 y 002–007 desde el 001 canónico (`npm run deck:all`) y
  versionar los HTML generados. `site:build` solo copia lo que ya existe en
  git; sin este paso Cloudflare publica decks sin swipe.
- [ ] Verificar swipe y avance en 002–007 con un gesto sintético.
- [ ] Confirmar que 000 sigue fuera del índice público.
- [ ] Commit único de reconstrucción, sin cambios de copy ni de cifras.

## Fase 12 — Archivo público de fuentes (en curso)

Objetivo: que cada cifra se pueda verificar desde la web, sin abrir el deck y
sin depender de la descripción del video.

- [ ] Generar `/fuentes/` (índice de fuentes por deck) y
  `/fuentes/<deck>/` (detalle) desde `site:build`.
- [ ] El 001 se renderiza desde `FUENTES.md`; 002–007 desde `deck.json →
  sources[]`. Mismo diseño, misma estructura de campos.
- [ ] Cada fuente muestra organización, título, período, corte, acceso,
  unidad, geografía, confianza, fórmula y notas cuando existan.
- [ ] Enlace «Fuentes» en el índice, en el cierre de cada deck y en las
  footnotes que remiten a la fuente.
- [ ] Descarga del JSON de fuentes por deck.
- [ ] Anclas estables por lámina (`slide-12`) y lectura del hash para enlazar
  una fuente con su lámina. Es la base para reaccionar a minutos de video.
- [ ] Revisar privacidad del 001: la serie mensual de facturas del autor se
  publica solo si se decide publicar; si no, se resume sin datos personales.

## Fase 13 — Lectura móvil (en curso)

Objetivo: que un deck se pueda leer en un teléfono sin encoger la tipografía
ni romper la composición de escritorio.

- [ ] Definir el patrón móvil en el shell canónico del 001: una lámina por
  pantalla, scroll vertical, sin dots ni atajos que no existan en táctil,
  piso de 12 px y márgenes simétricos.
- [ ] Mantener intacta la composición de escritorio; el modo lectura solo
  cambia por debajo del punto de quiebre.
- [ ] Swipe horizontal para avanzar entre láminas y scroll para leer las que
  no caben; sin gestos que compitan.
- [ ] Validar a 390×844 y 360×800, claro y oscuro, sin overflow.
- [ ] Documentar el patrón en `references/legibilidad.md` y
  `references/design-system.md` para replicarlo en otros proyectos.

## Fase 14 — Base replicable (en curso)

Racionalítico es la base canónica. Otros proyectos se derivan de este repo y
deciden qué módulos activan.

- [ ] Separar el sistema visual (shell, tipografía, color, gráficos) del
  contenido y de las fuentes.
- [ ] Dejar las fuentes como módulo opcional por proyecto: si el deck no trae
  `FUENTES.md` ni `sources[]`, no se genera `/fuentes/` y el cierre no muestra
  enlace.
- [ ] Ampliar `docs/replicar-indice.md` a una guía de replicación completa:
  qué copiar, qué cambiar, qué se puede omitir y cómo validar.
- [ ] Documentar el patrón móvil como pieza reutilizable, sin fuentes.
- [ ] Entregar después, si se pide, solo el patrón móvil a vibloner. En esta
  fase vibloner no se toca.

## Fase 15 — Pulido y metadatos

- [ ] Corregir «M Mapa» por «M Atajos» en el 001 (la tecla M abre atajos).
- [ ] Resolver la fecha de emisión vencida: emitir, reprogramar o dejar el
  estado en `ready` sin fecha pasada.
- [ ] Actualizar el nombre viejo `racionalitico-electrico.html` en
  `FUENTES.md` y `references/design-system.md`.
- [ ] Limpiar `public/` en `site:build`: borrar `debug.html` y archivos
  huérfanos antes de copiar.
- [ ] Revisar metadatos sociales del índice: `canonical`, Open Graph y
  Twitter Card.
- [ ] Decidir si los decks en `review` se publican visibles o se ocultan
  hasta `ready`.
- [ ] Corregir el `data-title` desalineado de la lámina 07 del 007.
- [ ] Revisar la advertencia de escalas SVG del 001 (`spread 6.38`); no
  bloquea la emisión.

## Criterios de cierre

- [x] `npm run repo:check` pasa.
- [x] `npm run icons:build -- --check` valida los 30 iconos.
- [x] `npm run deck:all` construye y valida los decks generados.
- [x] `npm run deck:check -- 001` valida el canónico.
- [x] `npm run thumbs:build` genera las miniaturas.
- [x] `npm run site:build` genera el índice y copia las miniaturas.
- [x] Los siete decks abren desde Cloudflare Pages.
- [x] No hay PDFs, `.qa/` ni `public/` en el historial de git.
