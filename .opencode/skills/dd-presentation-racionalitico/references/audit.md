# Auditoría del deck — Sector Eléctrico RD (2019–2026)

Estado: **45 láminas** en el HTML canónico (snapshot de nov 2026; el deck actual tiene **47**), un archivo, sin dependencias. La
base técnica es sólida; los problemas abiertos se concentran en **legibilidad
en proyector**, **consistencia de escalas SVG**, **navegación táctil** y
**precisión de alcance de algunas cifras**.

Severidad:

- **P0** — rompe lectura, accesibilidad o credibilidad. Corregir antes del live.
- **P1** — confunde o debilita el argumento. Corregir en la siguiente pasada.
- **P2** — pulido, mantenibilidad y extras.

> **Nota de vigencia (dic 2026):** esta auditoría documenta la versión de
> **45 láminas** (nov 2026). El deck actual tiene **47**: se añadieron la
> posverdad (**06 `j`**) y el barrio (**21 `u`**). Las referencias de lámina de
> este documento corresponden a la versión de 45; para el estado actual manda
> `deck-map.md`. Se conservaron las piezas fundamentales: **35 `s` Amortiguar**,
> **37 `,` Equivalencia Obras**, **38 `@` Reclamos** y **39 `&` Analogía
> Restaurante**. El segmento **Toy' Jalto + posverdad** va en **04 `¬`**,
> **05 `§`** y **06 `j`** con `.slide--noir`, y **se invierte con el tema**.

## Estado de resolución

| ID | Estado | Nota |
|---|---|---|
| P0-1 | Resuelto | `--muted` a `#82828B` dark / `#55555B` light; 4.96:1. |
| P0-2 | Resuelto | `--accent-text` para texto pequeño; AA en dark y light. |
| P0-3 | Abierto | Sin navegación táctil; el deck asume teclado. |
| P0-4 | Resuelto | `.svg-line-dashed` para series secundarias. |
| P0-5 | Parcial | Mayoría en viewBox 800; quedan 120 (vasos 10), 640 (mapa 15), 300 (29), 900 (30) y 150 (donuts 36). El checker avisa `spread 2.61`. |
| P0-6 | Abierto | Inter/JetBrains Mono siguen sin cargarse; warning del checker. |
| P0-7 | Resuelto | Footnotes de alcance en 34; `RD$98.1B` = ejecución eléctrica, `RD$118–121B` = cierre eléctrico, `RD$160–170B` = eléctrico + combustibles. |
| P1-1 | Resuelto | Serie de pérdidas con 8 años y eje explícito. |
| P1-2 | Resuelto | La equivalencia de obras se restauró en 37; el Metro vive en 41 con lectura de costo. |
| P1-3 | Resuelto | Serie de importaciones con línea base y footnote. |
| P1-4 | Mitigado | “~70%” ya no se usa como dato duro; queda como pendiente de fuente. |
| P1-5 | Resuelto | Formato `RD$365,968M (+RD$85.4B; +0.96 pp)` en 43. |
| P1-6 | Resuelto | Moneda explícita en big-nums y tablas. |
| P1-7 | Abierto | La tabla maestra (09) sigue densa; es intencional. |
| P1-8 | Resuelto | Énfasis simétrico en las comparaciones. |
| P1-9 | Resuelto | Los donuts de 36 codifican proporciones reales; la analogía de 37 usa una rejilla de 100 iconos. |
| P1-10 | Mitigado | Contador y modal hardcodeados a 45; `check-deck.mjs` los valida. |
| P1-11 | Abierto | Sin fallback si falla JavaScript. |
| P1-12 | Resuelto | Daggers eliminados; footnotes en texto plano. |
| P1-13 | Resuelto | Galones mensuales con serie DGII, no promedio diario fijo; tabla `monthly` parametrizada y con checks de aritmética/variación. |
| P2-7 | Resuelto | `prefers-reduced-motion` deja todo en estado final y elimina los bucles. |
| P2-12 | Resuelto | Stagger con `--d` en barras, hbars, puntos, donas y vasos. |
| P2-24 | Resuelto | Un bucle por lámina, solo en `.slide.active`; `A` pausa/reanuda. |

> **Pasada nov 2026 (reducción 69 → 45):** se eliminaron 22 láminas repetidas y
> se fusionó su dato secundario en las supervivientes; una segunda pasada retiró
> la crisis de combustibles de septiembre (cifras sin fuente) y fusionó los dos
> contrafactuales de precio en la cascada de 28. Se añadieron gráficos
> construidos con cifras reales: mini barras de progreso en 08, barras
> verticales agrupadas en 20, línea de 4 épocas en 22, franja de fórmula en 23,
> donut 47.1 % en 24, línea indexada en 26, barra
> 1.9 % del PIB en 32, hbars en 35 y 42, círculos en 39, rejilla de 100 puntos en 40 y
> rejilla de 100 iconos en 37. Se restauraron 33, 35 y 37. QA visual a
> 1366×768 y 1920×1080, dark y light, en las 18 láminas tocadas. Checker: 45
> láminas, 0 errores estructurales, 2 advertencias (fuentes y spread de
> escalas). Contador `01 / 45`; modal `(45 láminas)` con rangos 1–9, 10–18,
> 19–27, 28–36 y 37–45.

> **Pasada nov 2026 (Toy' Jalto + inversión):** se añadieron las láminas 04
> (`¬`, manifiesto) y 05 (`§`, La mentira colectiva) entre Método y Unidades,
> con `.slide--noir`. La primera versión fijaba fondo negro; se corrigió para
> que **se invierta con el tema** con variables `--noir-*`, SVG en
> `currentColor` / `var(--noir-bg)` y chrome `body.on-noir` redefinido en
> `html[data-theme="light"]`. Se eliminaron kicker, footline y numeritos (AI
> slop) y se cambió “cabreo” por enojo/molestia/indignación. QA a 1366×768 y
> 1920×1080, dark y light: fondo/tinta, isotipo del topbar y logos del pie
> invierten; sin overflow; teclas `¬` → 04, `§` → 05, `z` → 06. El pie de 05
> usa isotipo + texto `RACIONALÍTICO` en el pie (no un PNG de wordmark).
> Checker: 0 errores, 2 advertencias preexistentes (fuentes y
> spread de escalas SVG).

> **Pasada dic 2026 (tabla mensual de combustibles):** la lámina 20 usaba una
> columna de galones calculada con un promedio diario fijo (`142,500 bpd × 42 ×
> días`), por lo que enero y octubre salían casi iguales. Se sustituyó por el
> volumen mensual de hidrocarburos gravados de DGII (ene–oct observados; nov–dic
> proyectados con estacionalidad 2025). Se añadieron el precio sin subsidio y el
> subsidio por galón para regular y premium, y se anclaron septiembre, octubre y
> noviembre a los apoyos publicados por MICM. El patrón se convirtió en el
> renderer `monthly`, con `checks` (oficial + subsidio = sin subsidio) y
> `validation.vary` (el volumen no puede ser constante). QA 1366×768 y
> 1920×1080, light y dark, sin overflow.

---

## P0 — Antes del live

### P0-3 · En táctil no se puede navegar
- **Dónde:** `revealUI()` solo escucha `mousemove`; `.chrome` está en
  `pointer-events: none` cuando está oculto; no hay swipe ni botones visibles.
- **Evidencia:** en tablet/móvil no hay `mousemove` fiable; los dots y botones
  viven dentro del chrome oculto. Solo funciona el teclado.
- **Impacto:** el deck es inutilizable si se presenta desde una tablet o si el
  live se controla desde otro dispositivo.
- **Fix:**
  1. Añadir `pointerdown`/`touchstart` a `revealUI()`.
  2. Swipe horizontal en `.deck` (umbral ~40 px) para anterior/siguiente.
  3. Botones `‹` / `›` visibles en táctil (`@media (hover: none)`).
  4. `@media (hover: none) { body { cursor: default; } }`.
  5. Mantener los dots tocables cuando el chrome está visible.

### P0-5 · El texto de los SVG escala distinto en cada lámina
- **Dónde:** `viewBox` de 120 a 900 con `width="100%"` y `max-width` variable.
- **Evidencia:** el checker reporta `spread 2.61`: 120→160 px (1.33×),
  800→1120 px (1.40×), 640→1400 px (2.19×), 300→1120 px (3.73×),
  900→1120 px (1.24×). Un texto de 12 px se ve a ~17 px en unas láminas y a
  ~12 px en otras.
- **Impacto:** inconsistencia visual al pasar de una línea a una de barras;
  algunas etiquetas quedan demasiado pequeñas.
- **Fix:** estandarizar `viewBox="0 0 800 H"` y contenedor `max-width: 1000px`.
  Recalcular x y anchos con `x' = x * 800 / W`. Excepciones documentadas: mapa
  (ilustración, 640), 29 (mini gráfico 300) y 30 (serie larga 900). Si se
  mantienen, igualar el `max-width` al ancho del `viewBox` para escala 1.0.
- **Nota:** el mapa de 15 es una ilustración, no un gráfico de datos; no
  necesita la misma escala tipográfica. Los donuts de 36 son pequeños por
  diseño.

### P0-6 · Inter y JetBrains Mono no se cargan
- **Dónde:** `font-family` declara `"Inter"` y `"JetBrains Mono"`, pero no hay
  `@font-face`, `<link>` ni fuente embebida.
- **Evidencia:** el navegador cae a `Segoe UI`/`system-ui` y `ui-monospace`.
  Además se piden pesos `850` y `900`, que muchos fallbacks no tienen.
- **Impacto:** la identidad tipográfica no es la diseñada; el render cambia
  entre el laptop de ensayo y el del live.
- **Fix:** decidir una de dos:
  - **Offline estricto:** quedarse con el stack del sistema y normalizar pesos a
    700/800; probar en el equipo real del live.
  - **Fidelidad de marca:** embeber subsets woff2 de Inter y JetBrains Mono en
    base64 (mantiene el archivo único; suma ~50–80 KB).
  No usar Google Fonts: rompe el requisito offline.

---

## P1 — Siguiente pasada

### P1-7 · Carga cognitiva de la tabla maestra (09)
- **Dónde:** 8 filas × 7 columnas, 8 cifras por fila.
- **Impacto:** es la lámina más densa; en 1366×768 se lee con esfuerzo.
- **Fix:** mantenerla como referencia, pero considerar: (a) resaltar solo
  2019/2020/2026 y atenuar el resto; (b) separar “Operación” y “Costos” en dos
  láminas; (c) añadir una leyenda de filas resaltadas (“años bisagra”).

### P1-10 · Contador y modal hardcodeados
- **Dónde:** `<span id="slideCounter">01 / 45</span>` y
  `Atajos del deck (45 láminas)` + rangos de teclas.
- **Estado:** sincronizado a 45 y validado por `scripts/check-deck.mjs`.
- **Problema:** si se agrega/quita una lámina, quedan desincronizados hasta que
  se actualizan a mano.
- **Fix:** generar el texto del modal desde `slides.length` y los rangos desde
  `data-key`; mientras tanto, actualizar ambos y verificarlos con el checker.

### P1-11 · Sin fallback si falla JavaScript
- **Dónde:** `body { cursor: none }`, `.chrome { opacity: 0 }`, navegación solo
  por JS.
- **Impacto:** si el JS falla, no hay cursor, no hay chrome y no se puede pasar
  de la lámina 1.
- **Fix:** `<noscript><style> body{cursor:auto} .chrome{opacity:1;pointer-events:auto} </style></noscript>`
  y un aviso “Activa JavaScript para navegar”.

### P1-13 · Alcance del subsidio en tres cifras
- **Dónde:** 34 (`RD$98.1B` y `RD$118–121B`), 35 y 41 (`RD$160–170B`).
- **Estado:** mitigado con footnotes; el alcance está escrito.
- **Riesgo:** un oponente puede citar `RD$98.1B` contra `RD$160–170B` sin leer
  el footnote. Al hablar, decir siempre “eléctrico” vs “eléctrico +
  combustibles”.
- **Fix:** si se quiere cerrar del todo, añadir un mini-gráfico de composición
  en 34 (eléctrico vs combustibles) sin sumar una lámina.

### P1-14 · Metro: dos series que no cuadran
- **Dónde:** 17 (L2C RD$32.3B) y 41 (L1+L2A US$1,575M ≈ RD$126B hoy).
- **Problema:** `FUENTES.md` usa L1 US$762M + L2A US$813M; fuentes recientes
  citan L1 ~US$750M y L2 total ~US$2.3B (L2C US$506M).
- **Impacto:** la equivalencia “1 año > 8 años de Metro” es robusta, pero las
  cifras exactas pueden discutirse.
- **Fix:** reconciliar la serie en `FUENTES.md` §16 y dejar una sola fuente para
  las dos láminas. Mientras tanto, la 41 advierte el ajuste.

### P1-15 · “~70% recibe tarifa subsidiada”
- **Dónde:** ya no se usa como cifra dura; puede reaparecer en copy de apoyo.
- **Problema:** no hay publicación oficial 2026; la referencia más sólida es
  CDEEE 2016.
- **Fix:** no usarla como dato; si se necesita, decir “la mayoría de los
  clientes residenciales” y no dar porcentaje.

### P1-16 · Serie semanal de gasolina con vacíos
- **Dónde:** 31.
- **Problema:** faltan semanas feb–abr; la línea conecta observaciones
  publicadas sin interpolar.
- **Fix:** mantener la nota; si se quiere una serie continua, usar solo meses
  con dato o marcar los huecos con puntos abiertos.

### P1-17 · Factura de junio 2026 con solape
- **Dónde:** 25.
- **Problema:** el período declarado se solapa con mayo.
- **Fix:** mantener la advertencia en el footnote; no presentar la serie como
  medida perfecta.

### P1-18 · Rangos de consumo por ingreso sin fuente oficial
- **Dónde:** 24.
- **Problema:** 300–500 kWh es una referencia aproximada, no estadística 2026.
- **Fix:** mantener la nota “rangos aproximados de referencia”; si aparece una
  encuesta oficial, actualizar `FUENTES.md` y la lámina.

---

## P2 — Pulido y mantenibilidad

| # | Hallazgo | Fix |
|---|---|---|
| P2-1 | Sin deep-link (`#/7`) | Sincronizar `location.hash` con `goTo` y leerlo al cargar. |
| P2-2 | El tema no persiste | `localStorage.setItem('theme', …)` y aplicarlo antes del primer paint. |
| P2-3 | Sin `Home` / `End` | Añadir atajos a primera/última lámina. |
| P2-4 | Sin swipe | Ver P0-3. |
| P2-5 | Sin print/PDF | `@media print` con una lámina por página, fondo claro, sin chrome. |
| P2-6 | Sin notas del orador ni temporizador | Panel oculto (`N`) con notas por `data-title` y reloj; útil en live. |
| P2-7 | Resuelto: `prefers-reduced-motion` | Deja el estado final sin desplazamiento y elimina los bucles. |
| P2-8 | Semántica a11y | `aria-label` en dots, `role="dialog"` + `aria-modal` en modal, foco visible. |
| P2-9 | `user-select: none` global | Permitir selección en modo edición o con `Shift`. |
| P2-10 | Estilos inline dispersos | Crear `.eyebrow`, `.stat`, `.stat-num`, `.kpi`, `.kpi--accent`. |
| P2-11 | Logo real embebido | Mantener variantes dark/light al cambiar la marca. |
| P2-12 | Resuelto: barras sin stagger | `--d` incremental por barra (.04–.55 s), sin pasar de ~600 ms. |
| P2-13 | Naming interno | “Atajos Deckboard” → “Atajos del deck”; “Fuentes Oficiales” → “Fuentes oficiales”. |
| P2-14 | Cierre sin CTA | Añadir URL/handle/QR en la lámina 44 o 45. |
| P2-15 | CSS muerto | `--accent-deep`, `.step-icon`, `.price-grid` y `.kpi-strip--plain` sin uso; eliminar o documentar. |
| P2-16 | Sin separadores de acto | Opcional: 5–6 láminas-divisor (I–VI) para el live. |
| P2-17 | `#brandLogoSlot` sin uso en JS | Reservado para el logo; documentar o eliminar el id. |
| P2-18 | Unidades duplicadas en tabla | Cabecera `Compra (US¢/kWh)` con valores `12.89`, o cabecera `Compra` con `12.89¢`. |
| P2-19 | “Pérdidas MEM” vs “Pérdida Total” | Unificar singular/plural: “Pérdida MEM” / “Pérdida total”. |
| P2-20 | `SUBSIDIOS (SOLO 2026*)` sin footnote | Añadir `*Proyección anualizada`. |
| P2-21 | Sin `meta description` / OG | Añadir para compartir el enlace. |
| P2-22 | Sin asset de factura | La factura de 24 es una tarjeta de datos, no una imagen/PDF. Si se consigue, embeberla. |
| P2-23 | Bucles no probados en Safari/iPadOS | Probar 06, 10, 11, 15, 25 y 30 en iPad real; si hay jank, reducir el bucle a opacidad o quitarlo. |
| P2-24 | Resuelto: bucles sin pausa | Un bucle por lámina, solo en `.slide.active`; `A` pausa/reanuda y reduced motion los elimina. |

---

## Quick wins (30–45 min)

1. Subir `--muted` a `#8A8A93` y crear `--accent-text` (si aún no está).
2. Revisar prefijos de moneda en 24, 30 y 32.
3. Añadir footnote `†` en 21 si queda algún dagger.
4. Igualar `max-width` de los SVG al ancho de su `viewBox` (fix rápido de P0-5).
5. Ejecutar `node .opencode/skills/dd-presentation-racionalitico/scripts/check-deck.mjs decks/001-sector-electrico/racionalitico-sector-electrico.html` y dejar el reporte en cero errores.
6. Verificar `4` abre 10 (`10 / 45`) y `=` abre 45 (`45 / 45`).

## Preguntas abiertas

1. ¿El live se controla solo desde laptop/teclado o también desde tablet?
   Define la prioridad de P0-3.
2. ¿Se promueve la skill a global ahora o después de afinar el deck?
3. ¿Se conserva el marco político confrontacional en los próximos temas?
4. ¿Se consigue una factura real (imagen/PDF) para reemplazar la tarjeta de 24?
5. ¿Se reconcilia la serie del Metro antes del próximo live?
6. ¿Se mueve la 44 (3 EDE) cerca de 23–24, donde encaja mejor narrativamente?
