# Auditoría del deck — Sector Eléctrico RD (2019–2026)

Estado: **55 láminas** en el HTML canónico (dic 2026), un archivo, sin dependencias. La
base técnica es sólida; los problemas abiertos se concentran en **navegación
táctil**, **fallback sin JavaScript** y **pulido de mantenibilidad**. La
legibilidad y la integridad de las cifras quedaron cerradas en la pasada de
diciembre.

Severidad:

- **P0** — rompe lectura, accesibilidad o credibilidad. Corregir antes del live.
- **P1** — confunde o debilita el argumento. Corregir en la siguiente pasada.
- **P2** — pulido, mantenibilidad y extras.

> **Nota de vigencia (dic 2026):** el deck tiene **55 láminas**. Las secciones
> P0/P1/P2 de abajo conservan el diagnóstico original de la versión de 45
> láminas (nov 2026) como registro histórico; la tabla «Estado actual» manda
> para la versión vigente. Se añadieron la verdad (**04 `¿`**), la posverdad
> (**07 `j`**), el barrio (**22 `u`**), la comparación regional (**31 `5`** y
> **33 `6`**) con su contexto metodológico (**32 `v`**), el contrafactual de
> cobranza (**34 `_`**), la inversión en refinería (**38 `*`**) y tres láminas
> de balance tras la matriz: **24 `q` Punta Catalina**, **25 `r` herencia de
> agosto 2020** y **26 `k` balance 2020–2026**. El segmento **Toy' Jalto +
> posverdad** va en **05 `¬`**, **06 `§`** y **07 `j`** con `.slide--noir`, y
> **se invierte con el tema**.

## Estado actual (dic 2026)

| Área | Estado | Evidencia |
|---|---|---|
| Láminas y teclas | Resuelto | 55 láminas; contador `01 / 55`; modal y rangos sincronizados (1–10, 11–19, 20–28, 29–37, 38–46, 47–55); `check-deck` sin errores estructurales. |
| Títulos | Revisar | `title:audit` marca 1 hallazgo: el titular de la lámina 32 `v` usa dos puntos (“Lo que la tabla no muestra: contexto clave”), por copy explícito del autor. El resto cumple. |
| Legibilidad | Resuelto | `legibility:audit --strict` en 0 a 1366×768; piso de 12 px. |
| Tipografía | Resuelto | Se eliminaron `Inter` y `JetBrains Mono` no cargados; el deck usa el stack del sistema de forma explícita. |
| Integridad de cifras | Resuelto | Serie de pérdidas corregida contra el MEM de agosto 2026: 2019 29.6%, 2020 36.8%, 2025 41.0%, 2026 39.2% energía / 42.0% caja; costo real 26.0¢ y cascada RD$53.2B. Subsidio total ~RD$170B (eléctrico ~RD$121B + combustibles ~RD$50B ≈ 171B); reclamos sobre 3.03M facturados; 19/100 puntos para `<20%`; suma y denominadores consistentes. |
| Comparación regional | Resuelto | Tabla de 355 kWh con 15 países: tarifa efectiva, energía en RD$ y US$, vs. RD contra la factura total, salario medio (OIT/ILOSTAT), PIB pc y PIB país 2026 (FMI); peso recalculado sobre el salario; RD en acento; Venezuela excluida por falta de salario comparable. La lámina 32 `v` añade el contexto metodológico (perfil de consumo, umbral de subsidio, tarifa ≠ servicio). Fuente en `FUENTES.md` §18. |
| Tema y paneles | Resuelto | La lámina 20 invierte fondo y tinta con el tema; la 04 hace lo propio con el panel de la verdad; métricas con un solo fondo translúcido y chrome claro/oscuro coherente. |
| Contrafactual y refinería | Resuelto | Serie de pérdida total 2019/2020/2026 (29.6% / 36.8% / 42.0%); cuatro choques; capex US$3.6–6.0B, demanda +2.1%/año y 7.8 años de subsidio. Fuente en `FUENTES.md` §19–§20. |
| Gráficos | Resuelto | Timelines proporcionales con corte explícito; proyección con leyenda sólido/punteado; composición 79/21 en vez de una línea de WTI irrelevante. La cascada de 39 usa la serie corregida (RD$53.2B). |
| Animación de iconos | Resuelto | La figura final de la 48 `&` entra con opacidad y desplazamiento, sin `scale()`; así no se separan cabeza y cuerpo. |
| Líneas decorativas | Resuelto | `.red-rule` eliminada de 01 y 41; kicker `REFLEXIÓN` eliminado. |
| Navegación táctil | Abierto | P0-3. |
| Fallback sin JS | Abierto | P1-11. |

## Estado de resolución (snapshot 45 láminas)

| ID | Estado | Nota |
|---|---|---|
| P0-1 | Resuelto | `--muted` a `#82828B` dark / `#55555B` light; 4.96:1. |
| P0-2 | Resuelto | `--accent-text` para texto pequeño; AA en dark y light. |
| P0-3 | Abierto | Sin navegación táctil; el deck asume teclado. |
| P0-4 | Resuelto | `.svg-line-dashed` para series secundarias. |
| P0-5 | Mitigado | Mayoría en viewBox 800; excepciones documentadas (120 vasos, 640 mapa, 300 mini gráfico, 860 cascada, 900 serie larga, 150 donuts). `legibility:audit --include-svg` mide el tamaño efectivo y está en 0; el checker mantiene el aviso estático `spread 6.47`. |
| P0-6 | Resuelto | Se eliminaron `Inter` y `JetBrains Mono` no cargados; el stack del sistema es explícito y el checker ya no advierte. |
| P0-7 | Resuelto | Footnotes de alcance en 34; `RD$98,132.8 MM` = ejecución eléctrica, `RD$118,000–121,000 MM` = cierre eléctrico, `~RD$170B` = eléctrico + combustibles. |
| P1-1 | Resuelto | Serie de pérdidas con 8 años y eje explícito. |
| P1-2 | Resuelto | La equivalencia de obras se restauró en 45; el Metro vive en 49 con lectura de costo. |
| P1-3 | Resuelto | Serie de importaciones con línea base y footnote. |
| P1-4 | Mitigado | “~70%” ya no se usa como dato duro; queda como pendiente de fuente. |
| P1-5 | Resuelto | Formato `RD$365,968M (+RD$85.4B; +0.96 pp)` en 44. |
| P1-6 | Resuelto | Moneda explícita en big-nums y tablas. |
| P1-7 | Abierto | La tabla maestra (09) sigue densa; es intencional. |
| P1-8 | Resuelto | Énfasis simétrico en las comparaciones. |
| P1-9 | Resuelto | Los donuts de 46 codifican proporciones reales; la analogía de 47 usa una rejilla de 100 iconos. |
| P1-10 | Resuelto | Contador y modal generados desde `slides.length`; `check-deck.mjs` los valida contra 55. |
| P1-11 | Abierto | Sin fallback si falla JavaScript. |
| P1-12 | Resuelto | Daggers eliminados; footnotes en texto plano. |
| P1-13 | Resuelto | Galones mensuales con serie DGII, no promedio diario fijo; tabla `monthly` parametrizada y con checks de aritmética/variación. |
| P2-7 | Resuelto | `prefers-reduced-motion` deja todo en estado final y elimina los bucles. |
| P2-12 | Resuelto | Stagger con `--d` en barras, hbars, puntos, donas y vasos. |
| P2-24 | Resuelto | Un bucle por lámina, solo en `.slide.active`; `A` pausa/reanuda. |

> **Pasada dic 2026 (54 láminas, pérdidas y balance):** se corrigió la serie de
> pérdidas contra el MEM de agosto de 2026: 2019 29.6%, 2020 36.8%, 2025 41.0%,
> 2026 39.2% energía / 42.0% caja; costo real 26.0¢; cascada RD$53.2B. Se
> insertaron **23 `q` Gracias Danilo por Punta Catalina**, **24 `r` Lo que
> Danilo dejó en agosto de 2020** y **25 `k` Más capacidad, más renovables y más
> subsidio**; el deck pasó de 51 a 54 láminas. Se renumeraron comentarios,
> contador, modal y rangos, y se actualizaron `guion.md`, `deck-map.md`,
> `FUENTES.md` y `deck.json` (0.9.8). QA sin overflow en 1366×768 y 1920×1080,
> light y dark; `legibility:audit` en 0; `title:audit` con el único colon
> intencional de la 31.

> **Pasada dic 2026 (comparación regional, contrafactual y refinería):** se
> añadieron **27 `5` La luz en la región**, **28 `6` Pérdidas y apagones**,
> **29 `_` Contrafactual de cobranza** y **33 `*` Refinar todo el combustible**;
> el deck pasó de 46 a 50 láminas y se actualizaron contador, modal, comentarios
> y rangos. La **26** se simplificó: total en rojo con `count-up`, “costo sin
> subsidio” en gris y barra 52.9/47.1, sin dona ni párrafo explicativo. Se
> unificaron las cifras de refinería de **32** y **33** (145–150k bpd;
> US$3.6–6.0B; 5–7 años). Se corrigieron 8 etiquetas de 0.72 a 0.75 rem y tres
> textos SVG de 10.5 a 12 px; `title:audit` y `legibility:audit --strict` en 0.
> QA visual 1366×768 y 1920×1080, light y dark, en 26, 27, 28, 29 y 33: sin
> overflow. `FUENTES.md` añade §18–§20.

> **Pasada dic 2026 (integridad de cifras y gráficos):** se corrigieron los
> títulos con dos puntos (13, 14, 18, 23, 24, 31, 37, 42, 44) y el auditor de
> títulos pasó a leer el `<h2>` visible con un parser que respeta comillas. Se
> unificó el subsidio total en **~RD$170B** (eléctrico ~RD$121B + combustibles
> ~RD$50B ≈ 171B) en 34, 35, 36, 41, 44 y FUENTES. Se corrigió el promedio
> diario a **RD$331.5 MM** (98,132.8 ÷ 296) y se documentó la discrepancia con
> el titular de prensa. La lámina 38 pasó a **3.03M clientes facturados**, 42 a
> **19/100 puntos** para `<20%`, y 41 se rescaló al nuevo total. Las timelines
> 12 y 18 se reconstruyeron con distancia proporcional y corte explícito; 29
> cambió la línea de WTI por una composición 79/21; 31 añadió leyenda
> sólido/punteado; 08 corrigió la aritmética del aire (625 W × 8 h × 30 ≈ 150
> kWh). Se eliminaron `.red-rule` (01, 40) y el kicker `REFLEXIÓN` (40). QA:
> títulos 0, legibilidad 0 con SVG, checker sin errores; queda solo el aviso
> estático de escalas SVG.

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
  900→1120 px (1.24×). El cálculo del checker es estático y en algunos casos
  sobreestima el ancho real (el mini gráfico de 30 vive en una columna de
  ~300 px, no de 1120).
- **Estado:** mitigado. `legibility:audit --include-svg` mide el tamaño
  efectivo con `getScreenCTM()` y está en **0 hallazgos** a 1366×768. El aviso
  del checker se conserva como señal de consistencia, no como bloqueo.
- **Fix pendiente (P2):** si se quiere silenciar el aviso, igualar el
  `max-width` del contenedor al ancho del `viewBox` o enseñar al checker a leer
  `grid-template-columns`. No bajar `font-size` para “cuadrar” la escala.
- **Nota:** el mapa de 16 es una ilustración, no un gráfico de datos; no
  necesita la misma escala tipográfica. Los donuts de 37 son pequeños por
  diseño.

### P0-6 · Inter y JetBrains Mono no se cargan
- **Dónde:** `font-family` declaraba `"Inter"` y `"JetBrains Mono"`, pero no
  había `@font-face`, `<link>` ni fuente embebida.
- **Estado:** resuelto. Se eliminaron las familias no cargadas y el stack es
  explícito: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` y
  `ui-monospace, "SFMono-Regular", Consolas, monospace`. El archivo sigue
  offline y el checker ya no advierte.
- **Decisión de marca:** si más adelante se quiere fidelidad tipográfica,
  embeber subsets woff2 en base64 (~50–80 KB) y volver a declarar las familias.
  No usar Google Fonts.

---

## P1 — Siguiente pasada

### P1-7 · Carga cognitiva de la tabla maestra (11)
- **Dónde:** 8 filas × 7 columnas, 8 cifras por fila.
- **Impacto:** es la lámina más densa; en 1366×768 se lee con esfuerzo.
- **Fix:** mantenerla como referencia, pero considerar: (a) resaltar solo
  2019/2020/2026 y atenuar el resto; (b) separar “Operación” y “Costos” en dos
  láminas; (c) añadir una leyenda de filas resaltadas (“años bisagra”).

### P1-10 · Contador y modal hardcodeados
- **Dónde:** `<span id="slideCounter">01 / 55</span>` y
  `Atajos del deck (55 láminas)` + rangos de teclas.
- **Estado:** resuelto en la pasada dic 2026: el contador y el modal se generan
  desde `slides.length`; `scripts/check-deck.mjs` los valida contra 55.
- **Problema histórico:** si se agrega/quita una lámina, quedan desincronizados
  hasta que se actualizan a mano.
- **Fix:** mantener la generación desde `slides.length` y los rangos desde
  `data-key`; no volver a escribir los números a mano.

### P1-11 · Sin fallback si falla JavaScript
- **Dónde:** `body { cursor: none }`, `.chrome { opacity: 0 }`, navegación solo
  por JS.
- **Impacto:** si el JS falla, no hay cursor, no hay chrome y no se puede pasar
  de la lámina 1.
- **Fix:** `<noscript><style> body{cursor:auto} .chrome{opacity:1;pointer-events:auto} </style></noscript>`
  y un aviso “Activa JavaScript para navegar”.

### P1-13 · Alcance del subsidio en tres cifras
- **Dónde:** 42 (`RD$98,132.8 MM` y `RD$118,000–121,000 MM`), 43, 44 y 50
  (`~RD$170B`).
- **Estado:** resuelto. El total combinado es `~RD$170B` (eléctrico ~RD$121B +
  combustibles ~RD$50B ≈ RD$171B, redondeado). Todas las láminas usan la misma
  cifra y el footnote muestra la suma.
- **Riesgo residual:** al hablar, decir siempre “eléctrico” vs “eléctrico +
  combustibles”; no mezclar la ejecución parcial (`RD$98,132.8 MM`) con el
  cierre anual (`~RD$121B`).

### P1-14 · Metro: dos series que no cuadran
- **Dónde:** 18 (L2C RD$32.3B) y 49 (L1+L2A US$1,575M ≈ RD$126B hoy).
- **Problema:** `FUENTES.md` usa L1 US$762M + L2A US$813M; fuentes recientes
  citan L1 ~US$750M y L2 total ~US$2.3B (L2C US$506M).
- **Impacto:** la equivalencia “1 año > 8 años de Metro” es robusta, pero las
  cifras exactas pueden discutirse.
- **Fix:** reconciliar la serie en `FUENTES.md` §16 y dejar una sola fuente para
  las dos láminas. Mientras tanto, la 49 advierte el ajuste.

### P1-15 · “~70% recibe tarifa subsidiada”
- **Dónde:** ya no se usa como cifra dura; puede reaparecer en copy de apoyo.
- **Problema:** no hay publicación oficial 2026; la referencia más sólida es
  CDEEE 2016.
- **Fix:** no usarla como dato; si se necesita, decir “la mayoría de los
  clientes residenciales” y no dar porcentaje.

### P1-16 · Serie semanal de gasolina con vacíos
- **Dónde:** 40.
- **Problema:** faltan semanas feb–abr; la línea conecta observaciones
  publicadas sin interpolar.
- **Fix:** mantener la nota; si se quiere una serie continua, usar solo meses
  con dato o marcar los huecos con puntos abiertos.

### P1-17 · Factura de junio 2026 con solape
- **Dónde:** 34.
- **Problema:** el período declarado se solapa con mayo.
- **Fix:** mantener la advertencia en el footnote; no presentar la serie como
  medida perfecta.

### P1-18 · Rangos de consumo por ingreso sin fuente oficial
- **Dónde:** 29.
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
| P2-14 | Cierre sin CTA | Añadir URL/handle/QR en la lámina 52 o 53. |
| P2-15 | CSS muerto | `--accent-deep`, `.step-icon`, `.price-grid` y `.kpi-strip--plain` sin uso; eliminar o documentar. |
| P2-16 | Sin separadores de acto | Opcional: 5–6 láminas-divisor (I–VI) para el live. |
| P2-17 | `#brandLogoSlot` sin uso en JS | Reservado para el logo; documentar o eliminar el id. |
| P2-18 | Unidades duplicadas en tabla | Cabecera `Compra (US¢/kWh)` con valores `12.89`, o cabecera `Compra` con `12.89¢`. |
| P2-19 | “Pérdidas MEM” vs “Pérdida Total” | Unificar singular/plural: “Pérdida MEM” / “Pérdida total”. |
| P2-20 | `SUBSIDIOS (SOLO 2026*)` sin footnote | Añadir `*Proyección anualizada`. |
| P2-21 | Sin `meta description` / OG | Añadir para compartir el enlace. |
| P2-22 | Sin asset de factura | La factura de 29 es una tarjeta de datos, no una imagen/PDF. Si se consigue, embeberla. |
| P2-23 | Bucles no probados en Safari/iPadOS | Probar 07, 11, 12, 16, 27, 33, 34, 39, 45 y 49 en iPad real; si hay jank, reducir el bucle a opacidad o quitarlo. |
| P2-24 | Resuelto: bucles sin pausa | Un bucle por lámina, solo en `.slide.active`; `A` pausa/reanuda y reduced motion los elimina. |

---

## Quick wins (30–45 min)

1. Subir `--muted` a `#8A8A93` y crear `--accent-text` (si aún no está).
2. Revisar prefijos de moneda en 29, 33 y 35.
3. Añadir footnote `†` en 21 si queda algún dagger.
4. Igualar `max-width` de los SVG al ancho de su `viewBox` (fix rápido de P0-5).
5. Ejecutar `node .opencode/skills/dd-presentation-racionalitico/scripts/check-deck.mjs decks/001-sector-electrico/racionalitico-sector-electrico.html` y dejar el reporte en cero errores.
6. Verificar `4` abre 11 (`11 / 54`) y `=` abre 54 (`54 / 54`).

## Preguntas abiertas

1. ¿El live se controla solo desde laptop/teclado o también desde tablet?
   Define la prioridad de P0-3.
2. ¿Se promueve la skill a global ahora o después de afinar el deck?
3. ¿Se conserva el marco político confrontacional en los próximos temas?
4. ¿Se consigue una factura real (imagen/PDF) para reemplazar la tarjeta de 24?
5. ¿Se reconcilia la serie del Metro antes del próximo live?
6. ¿Se mueve la 51 (3 EDE) cerca de 23–26, donde encaja mejor narrativamente?
