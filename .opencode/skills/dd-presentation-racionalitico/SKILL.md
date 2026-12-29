---
name: Racionalítico — Presentaciones
description: Build, edit, audit and replicate Racionalítico live decks — single-file HTML presentations with keyboard navigation, dark theme by default (light optional), full-bleed accent panels, inline SVG charts, subtle chart animation, Spanish (es-DO) political-economy narrative and Racionalítico branding. Use for any work on racionalitico-lives decks, the sector eléctrico deck, new topic decks, slide copy, charts, animations, logo integration, source-traceable figures or presentation polish.
---

# Racionalítico — Sistema de presentaciones

Sistema de presentaciones "live" de Racionalítico: **un solo archivo HTML**, sin
dependencias, sin build en producción, sin red, pensado para proyectarse en vivo
y para replicarse en otros temas (sector eléctrico, salud, economía, etc.).

La skill no es solo un catálogo de estilos: es un **método de producción** con
cinco piezas que siempre viajan juntas:

1. **Narrativa** — qué se argumenta y en qué orden.
2. **Guion** — qué dice y qué muestra cada lámina.
3. **Fuentes** — de dónde sale cada cifra y con qué corte.
4. **Diseño** — cómo se ve, se lee y se anima.
5. **Réplica** — cómo se clona todo para un tema nuevo sin rehacer el sistema.

## 0. Pipeline oficial (deck.json → HTML)

Un deck nuevo **no se copia a mano**. Se genera desde un `deck.json`:

```bash
# 1. Crear carpeta numerada, spec, data/ y primer HTML
npm run deck:new -- sector-salud "Racionalítico — Salud RD (2019–2026)" \
  --period "2019–2026" --emission 2026-12-17 --status draft

# 2. Editar decks/00X-sector-salud/deck.json y reconstruir
npm run deck:build -- 006

# 3. Validar estructura + spec
npm run deck:check -- 006

# 4. QA visual (overflow, dark/light, 1366×768 y 1920×1080)
npm run deck:qa -- 006 --shots 1,4,last

# 4b. Piso de legibilidad: 0 textos funcionales <12 px
npm run legibility:audit -- 006

# 4c. Fuentes: estructura, frescura y URL
npm run sources:audit -- 006
npm run sources:audit -- 006 --urls

# 4d. Refrescar el índice local y verificar la tarjeta del deck
# Obligatorio al cerrar cualquier edición, salvo que el autor diga lo contrario.
npm run site:build

# 5. Emitir y registrar correcciones
npm run deck:issue -- 006 --date 2026-12-17 --platform YouTube --url ...
npm run deck:revise -- 006 --note "Ajuste de cifra" --slides 14
```

El build **extrae el CSS, el JS, el teclado, los temas y las animaciones del deck
canónico** y los recompone con las láminas del spec. No hay dos copias del
sistema visual. El resultado sigue siendo un solo HTML offline.

Archivos por deck:

```
decks/00X-<slug>/
├── deck.json                    ← fuente única de verdad (metadata + láminas)
├── racionalitico-<slug>.html    ← generado
├── guion.md                     ← generado
├── FUENTES.md                   ← generado
├── README.md                    ← generado
├── HISTORIAL.md                 ← generado
├── NOTAS.md                     ← manual, opcional
├── AUDITORIA.md                 ← manual, opcional
└── data/
    ├── README.md                ← procedencia y SHA-256
    ├── raw/                     ← originales, ignorados por git
    ├── processed/               ← CSV versionados
    └── notes/                   ← fórmulas y metodología
```

El catálogo de campos y renderers está en `references/deck-spec.md`; el esquema
formal, en `references/deck.schema.json`; la decisión de qué gráfico usar por
lámina, en `references/chart-library.md`.

### 0.1 Ahorro de contexto

El HTML del canónico pesa ~450 KB y ronda las 6,700 líneas. Para una corrección
puntual **no se lee completo**:

1. Lee primero `guion.md`, `deck-map.md` y `audit.md`.
2. Localiza la lámina con `npm run deck:find -- 001 "subsidio"`.
3. Abre solo lo necesario con
   `npm run deck:context -- 001 --slides 14,31`.
4. En decks generados, edita `deck.json`; `deck:context` imprime la spec y el
   HTML de cada lámina seleccionada.
5. Para CSS o clases concretas, usa `rg` sobre el archivo, no una lectura
   completa.
6. Si una corrección afecta una cifra, actualiza todas sus apariciones y
   `FUENTES.md`; el ahorro de contexto no justifica dejar datos desincronizados.

## 1. Deck canónico

- Ruta (desde esta skill): `../../../decks/001-sector-electrico/racionalitico-sector-electrico.html`
- Ruta absoluta: `/home/daury/projects/racionalitico-lives/decks/001-sector-electrico/racionalitico-sector-electrico.html`
- 54 láminas · 6 actos · un archivo · offline · español es-DO.
- Título: `Racionalítico — Sector Eléctrico RD (2019–2026)`.
- Guion: `decks/001-sector-electrico/guion.md` (copia en `references/guion.md`).
- Fuentes: `decks/001-sector-electrico/FUENTES.md`.

Este deck es la **referencia viva**. La skill describe su estado actual y sus
deudas conocidas; si el deck cambia, actualiza las referencias y el guion.

## 2. Mapa de archivos

| Archivo | Para qué sirve | Cuándo leerlo |
|---|---|---|
| `references/deck-spec.md` | Contrato de `deck.json`: campos, texto enriquecido, catálogo de renderers y comandos. | Antes de escribir o cambiar un spec. |
| `references/deck.schema.json` | Esquema JSON formal de `deck.json` (tipos, enums, reservadas). | Para validar o autocompletar el spec. |
| `references/chart-library.md` | Biblioteca de arquetipos de gráfico, tabla de decisión por pregunta, aproximaciones y QA. | Antes de elegir el gráfico de una lámina o cuando el usuario pide otro. |
| `references/visual-library.md` | Catálogo único de estilos: colores, márgenes, figuras, gráficos, animaciones y assets reutilizables con su receta copiable. | Antes de inventar un componente o al pedir «el mismo estilo que…». |
| `references/monthly-subsidy.md` | Guía de la lámina `monthly`: modelo de datos, fuentes DGII/MICM, reglas de proyección y aritmética declarada. | Al construir una serie mensual de precio, subsidio o volumen. |
| `references/guion.md` | Las 46 láminas del canónico en orden: mensaje, datos, visual, footnote y duración. | Antes de editar copy o reordenar el canónico. |
| `references/deck-map.md` | Tecla, `data-title`, componentes, rangos del modal, inventario SVG y contrato de animación. | Antes de tocar estructura o teclado. |
| `references/narrative.md` | Tesis, audiencia, arco de 6 actos, recursos retóricos, riesgos y cues de animación. | Antes de cambiar el argumento. |
| `references/design-system.md` | Tokens, tipografía, componentes, recetas de gráficos, sistema de animación, chrome y teclado. | Antes de crear o rediseñar una lámina. |
| `references/legibilidad.md` | Piso de 12 px, excepciones, tablas, gráficos y cómo medir con `legibility:audit`. | Antes de aprobar una lámina con texto pequeño o una tabla densa. |
| `references/bitacora-estilo.md` | Decisiones visuales y su motivo: qué cambió, en qué deck y qué regla actualizó. | Al cerrar una corrección de estilo o antes de repetir una discusión. |
| `references/audit.md` | Bugs, inconsistencias, decisiones y backlog priorizado. | Antes de publicar o heredar el deck. |
| `references/replication.md` | Proceso para replicar el sistema en otro tema: ruta `deck.json → build`, QA y criterios de cierre. | Al empezar un deck nuevo. |
| `references/new-deck-playbook.md` | Guía operativa de cero a deck: tema, tesis, acts, fuentes, spec, build y QA. | Al empezar un deck nuevo. |
| `references/guion-template.md` | Plantilla de guion por lámina. | Como referencia de campos; el guion real se genera del spec. |
| `references/fuentes-template.md` | Plantilla de ficha de fuente y de `FUENTES.md`. | Como referencia de campos; el ledger real se genera del spec. |
| `references/slide-snippets.md` | Fragmentos HTML de los componentes existentes (portada, tesis, tabla, barras, timeline, donas, cierre…). | Para el renderer `raw` o para extender el canónico. |
| `scripts/new-deck.mjs` | Crea `decks/00X-<slug>/deck.json`, `data/`, metadata y primer HTML. | Al iniciar un deck nuevo. |
| `scripts/build-deck.mjs` | `deck.json` → HTML único + `guion.md` + `FUENTES.md` + `README.md` + `HISTORIAL.md`, reutilizando el shell canónico. | En cada cambio de contenido. |
| `scripts/check-deck.mjs` | Validador estructural y cross-check HTML ↔ `deck.json`: teclas, contador, modal, `goTo(0)`, fuentes, SVG. | Después de cada build. |
| `scripts/qa-deck.mjs` | Overflow y capturas con Chromium headless en 1366×768 y 1920×1080, light y dark. | Antes de publicar. |
| `scripts/deck-list.mjs` | Tabla de estado, emisión y revisión de todos los decks. | Para saber qué falta o qué toca revisar. |
| `scripts/deck-issue.mjs` | Marca emisión, sube versión, crea tag y reconstruye documentos. | Al publicar un deck. |
| `scripts/deck-revise.mjs` | Registra una corrección con fecha, versión y láminas. | Después de emitir. |
| `scripts/deck-all.mjs` | Build + check de todos los decks. | Antes de commit o push. |
| `scripts/repo-check.mjs` | Valida estructura, metadata, assets y limpieza de git. | Antes de publicar el repo. |
| `scripts/title-audit.mjs` | Auditoría de títulos llanos. | Antes de emitir o al pulir copy. |
| `scripts/legibility-audit.mjs` | Mide el texto renderizado a 1366×768 y marca lo que baja de 12 px. | Antes de emitir o al tocar tablas, leyendas y anotaciones. |
| `scripts/build-site.mjs` | Genera el índice editorial de Cloudflare Pages y copia los decks y las miniaturas. | En CI o al publicar. |
| `scripts/build-thumbs.mjs` | Captura la primera lámina de cada deck y genera `assets/thumbs/<deck>.webp`. | Al crear un deck o cambiar su portada. |
| `scripts/build-icons.mjs` | Valida `assets/icons/` y genera el sprite y el catálogo. | Al añadir un icono o antes de embeberlo en un deck. |
| `scripts/deck-context.mjs` | Imprime el mapa del deck o solo las láminas pedidas, con spec y HTML. | Antes de editar una lámina. |
| `scripts/deck-find.mjs` | Busca texto o regex en las láminas y devuelve número, líneas y snippet. | Para localizar una cifra o un copy sin abrir todo el HTML. |
| `scripts/lib/*.mjs` | Librería del pipeline: `util`, `decks`, `spec`, `renderers`, `shell`, `docs`. | Al extender el pipeline. |
| `references/titles.md` | Reglas de voz y títulos llanos. | Antes de escribir o corregir un titular. |
| `assets/shared/map-la-espanola.svg` | Mapa base reutilizable de La Española (640×360), sin flechas. | Lámina de contexto geográfico. |
| `assets/shared/map-la-espanola-choques.svg` | Capa opcional de choques externos (4 flechas + etiquetas) sobre el mapa base. | Solo cuando las flechas explican el argumento (001, lámina 12). |
| `assets/charts/` | Plantillas SVG de barras, línea, dona, timeline, cascada, siluetas y cono con tokens y clases de animación. | Para una figura `raw` que no justifica un renderer nuevo. |
| `assets/icons/` | 30 iconos de línea 24×24 con manifiesto, sprite y preview. | Para acompañar etiquetas, datos y tarjetas sin ilustraciones. |
| `assets/thumbs/` | Miniaturas WebP de la primera lámina de cada deck. | Alimentan las tarjetas del índice. Se versionan. |
| `package.json` (raíz) | Atajos `npm run decks/deck:*/repo:check/title:audit/icons:build/thumbs:build/site:build`. | Para ejecutar el pipeline. |
| Skill `investigacion-fuentes` | Verificación y fichas de cifras. | Antes de publicar cualquier dato nuevo. |

## 3. Preferencias del autor (no negociables)

Estas reglas vienen del autor y mandan sobre cualquier receta genérica:

1. **Una idea por lámina, texto grande, copy breve.** Titular + una línea de
   contexto + 1–3 datos. Nada de párrafos, notas kilométricas ni letras menores
   a 14 px en proyección. Si no se lee de pie, no va.
2. **Sin líneas.** No usar `border-left`, reglas rojas, subrayados ni separadores
   de línea en las láminas rediseñadas. La jerarquía se construye con tamaño,
   peso, color y espacio. Las variantes `--plain` existen para quitar líneas.
   Esto incluye las tiras de KPI: **nada de `border-top`, `border-bottom` ni
   divisores verticales**; separa las columnas con `column-gap` y `--space-*`.
   Las tablas de datos sí pueden conservar sus reglas horizontales: son lectura,
   no decoración.
3. **Fondo de color a sangre completa.** Si una lámina cambia el fondo (p. ej.
   rojo), el color llega a los cuatro bordes del viewport, no es un recuadro.
   Usar `.slide--panel` en la `<section>`, `.stmt--panel` transparente y
   `body.on-accent` para invertir el chrome. La lámina «¿Qué es la verdad?»
   usa el mismo mecanismo con `.slide--truth`; ver `design-system.md` §5.20b.
4. **La lámina 10 (tabla maestra MEM) se queda tal cual.** Es la prueba
   verificable del deck; no rediseñarla ni cambiar su composición.
5. **El 12.8% de 2019 significa demanda no cubierta / menos horas de luz al
   día.** No significa clientes sin servicio. No volver a introducir esa
   lectura.
6. **Cada cifra es rastreable.** Toda cifra publicada debe existir en
   `decks/001-sector-electrico/FUENTES.md` o en un footnote de la lámina. La lámina final
   dice: “Todas las fuentes en la descripción.”
7. **Marca:** usar las 5 imágenes de `assets/` embebidas como data-URI. No
   duplicar paths SVG a mano.
8. **Jerarquía:** una línea secundaria no se convierte en un bloque gigante
   centrado. Lección de la lámina 10: “Te invito a comprobarlo.” va pequeño y
   en gris debajo del statement; no como remate enorme.
9. **Apertura fija, en este orden y en todos los decks:** tema (01) → slogan
   del proyecto (02: “El dato vence al relato.”) → frase del método (03: “Un
   relato se repite. Un dato se verifica. El dato vence al relato.”) → ¿Qué es
   la verdad? (04: `¿`) → Toy' Jalto (05: `¬`) → mentira colectiva (06: `§`) →
   posverdad (07: `j`). Solo la 01 cambia de tema y período; **02–07 se copian
   verbatim**. La 02 mantiene **texto a la izquierda y logo a la derecha**; la
   03 usa el mismo tratamiento (`.slide--stmt`). La 02–07 no lleva footline,
   remate, kicker ni microcopy decorativo. `check-deck.mjs` verifica las teclas
   `1 2 ~ ¿ ¬ § j` y exige el copy canónico de la verdad. La 03 es idéntica en
   los cinco decks: **primera línea atenuada (`tone: "dim"`), segunda en tinta
   y última en rojo**. Toy' Jalto lleva exactamente cuatro líneas
   (`manipulación`, `datos sesgados`, `mentiras viles`, `ignorancia colectiva`)
   y la posverdad no lleva footnote visible: sus fuentes (MIT 2018, UNESCO
   2023) se declaran en `sources` y se citan dentro de la lámina.
   **La verdad es constante y no se reescribe:** titular `¿Qué es la verdad?`,
   explicación `Una cifra cambia de sentido según qué se mide, con qué se
   compara y qué se deja fuera. El contexto importa.`, línea de cierre
   `Ningún dato habla solo.` / remate `Verifica, compara y decide.` y pie
   `Friedrich Nietzsche, fragmentos póstumos (1886–1888).` Su objetivo es
   recordar que no se tiene la verdad absoluta: invita a investigar, analizar y
   decidir, no a ganar la discusión. La jerarquía es titular → explicación →
   línea de cierre → remate; el cuerpo va en tinta plena y la línea de cierre
   usa el acento (`#FFF6EE` en oscuro, `#F04A47` en claro).
10. **Estilos aprobados que se repiten:** 08 ejemplo cotidiano kW vs kWh
    (tres columnas, sin tarjetas); 12 vaso del abastecimiento (tres SVG
    proporcionales); 15 barras comparativas 2019/2020; 13 y 18 timeline de
    puntos; 14 tarjetas de decisión; 19 panel rojo a sangre con métricas; 29
    cascada de pérdidas (volumen vs precio); 17 mapa de La Española; 26 factura
    de 355 kWh + barra 52.9/47.1; 30 consumo y pago con barras de verano en
    rojo; 40 llamada a la reflexión en versión clara; 44 cierre de método.
    **Cada dato vive en una sola lámina.** Si dos láminas repiten la misma cifra
    o la misma idea, se conserva la de mejor gráfico y el dato secundario pasa
    al footnote o a una tarjeta; no se suman dos gráficos para justificar la
    permanencia.
11. **QA visual obligatorio:** 1920×1080 y 1366×768, dark y light. Revisar
    overflow, contraste, chrome, fondo a sangre, animación final y pausa.
12. **No renombrar ni reordenar `data-key`** sin actualizar contador, modal y
    rangos de teclas. El deck abre en `goTo(0)`; no dejar un `goTo(N)` de QA.
13. **La animación explica, no decora.** Máximo un bucle por lámina, sobre el
    dato que el presentador señala. Si no comunica nada, se quita. `A` pausa
    los bucles; `prefers-reduced-motion` deja todo en estado final.
14. **El texto respira.** Usa los tokens `--fs-*`, `--measure-*` y `--space-*`
    de `design-system.md` §2.1; no inventes tamaños ni márgenes. El área segura
    vertical es simétrica (`clamp(64px, 8vh, 96px)`): el topbar y los dots viven
    dentro de ese margen y el contenido no lo invade. Si una lámina densa no
    cabe, se compacta la tabla o el interlineado; nunca el margen ni la letra.
    Si una lámina necesita más de ~120 palabras visibles, mueve el detalle al
    footnote o a `FUENTES.md`: la lámina es para mirar, no para leer.
15. **Alinea el eje, con centrado selectivo.** Las láminas con tabla, muchas
    series o columnas densas usan `.stage--data` / `.stage--ed` (título y
    contenido a la izquierda). Cuando el gráfico es el protagonista —una dona,
    una barra única, una equivalencia visual— centra titular, bajada, gráfico y
    leyenda con `.stage--center` y `.title--wide`. No mezcles un titular
    centrado con una tabla pegada al borde izquierdo. Modelos: lámina 30
    (datos a la izquierda) y lámina 41 (gráfico centrado).
16. **Compara con área cuando el tamaño sea la idea.** Usa `.circle-compare`
    (dos círculos, diámetro ∝ √valor) y di una vez “área proporcional”. Para
    “cuántas veces cabe”, barras; para “cuánto es esto al lado de aquello”,
    círculos.
17. **Las láminas noir se invierten con el tema.** El segmento Toy' Jalto + posverdad
    (05–07) no es un fondo negro fijo: en dark es negro con tinta blanca; en
    light es blanco con tinta negra, incluido el chrome y los logos. La verdad
    (04) no es noir: es un panel de acento a sangre con su propio chrome. Se usan
    variables `--noir-*`, SVG con `currentColor` / `var(--noir-bg)` y el estado
    `body.on-noir`; nunca colores literales dentro de la lámina. Sin rojo y sin
    letras mono pequeñas de relleno (kicker, footline, numeritos).
18. **El gráfico se elige por la pregunta, no por la forma.** Consulta
    `chart-library.md` §1 antes de escribir una lámina de datos. Una idea por
    gráfico; una sola serie o barra en acento; nada de paletas ajenas. Si el
    usuario pide otro gráfico, se cambia el `type` y el `copy` en `deck.json`,
    no el CSS.
19. **Sin kickers, eyebrows ni micro-etiquetas antes del titular.** Es AI slop
    y no es parte del estilo: la lámina empieza en el titular. No uses
    `copy.kicker` ni `copy.eyebrow`; `titleBlock()` los ignora y `docs.mjs` ya
    no los escribe. Tampoco van footlines, remates ni letras pequeñas
    decorativas dentro del área del título (01–06 incluidos). Las únicas
    etiquetas pequeñas permitidas son las que identifican un dato dentro de un
    gráfico o una tabla (p. ej. el nombre de una serie), nunca un adorno encima
    o debajo del título.
20. **Titular → una bajada → datos → fuente.** Una línea de contexto, no dos.
    La bajada apunta a **≤100 caracteres** y una sola línea a 1366×768; 140 es
    el máximo absoluto y solo si aporta unidad, corte o advertencia esencial.
    Si una lámina acumula mucha información, acorta la bajada y mueve el
    detalle a la leyenda del gráfico o al footnote: no omitas el dato, cámbialo
    de sitio. **No se pone un segundo párrafo después del gráfico**: `copy.note`
    y `copy.insight` se funden con la bajada, con el titular o se eliminan.
    La fuente también va en una línea (≤110 caracteres): cita mínima en la
    lámina, metodología y URL en `FUENTES.md`. Modelo: lámina 14 de muertes en
    acción policial. `build-deck.mjs` advierte si se rompe cualquiera de estas
    medidas.
21. **Minimalismo con aire.** Un titular, una línea de contexto y 1–3 datos.
    Los bloques de datos (`.kpi-strip`, `.hbars`, tablas, gráficos) llevan
    `margin-top: var(--space-5)` respecto al subtítulo. Si una lámina se ve
    apretada, sube el espacio entre filas (`gap`) antes de añadir una línea,
    una caja o una etiqueta nueva. Los datos no van pegados.
22. **Serie mensual: dato observado, no promedio fijo.** Si una columna dice
    “galones”, “consumo” o “volumen”, usa la serie mensual publicada (DGII para
    hidrocarburos) y deja que varíe. No la rellenes con `bpd × 42 × días` ni con
    un promedio anual repartido: enero y octubre saldrían casi iguales y la
    tabla perdería credibilidad. Si faltan meses, proyéctalos con la
    estacionalidad del año anterior y márcalos con `*`.
23. **La tabla mensual se declara, no se dibuja a mano.** Usa `type: "monthly"`
    con `groups`, `months`, `total`, `checks` y `validation` (ver
    `monthly-subsidy.md` y `deck-spec.md` §3.6b). El renderer produce el
    encabezado de dos niveles y el validador frena aritmética mala o una columna
    de volumen que no varía. No vuelvas a `raw` para este patrón.
24. **Piso de legibilidad: 12 px a 1366×768.** Ningún texto funcional —títulos,
    bajadas, etiquetas, tablas, leyendas, notas de método o números dentro de
    barras— puede renderizar por debajo de 12 px. El ideal es 14 px. Las únicas
    excepciones son las fuentes al pie y el chrome de navegación. Si no cabe,
    se acorta la etiqueta, se elimina una columna o se cambia el gráfico; nunca
    se reduce la letra. Mide con `npm run legibility:audit -- <deck>` y lee
    `references/legibilidad.md`. En lectura móvil el piso se mantiene: tablas y
    gráficos anchos se recorren en horizontal, no se encogen (`design-system.md`
    §15).
25. **La skill evoluciona con cada corrección.** Ninguna edición termina en el
    HTML: si el cambio enseña una regla nueva (un tamaño, una etiqueta que
    sobra, un patrón de tabla, un gráfico que no funciona), actualiza
    `SKILL.md`, `design-system.md` o `legibilidad.md`, y registra la decisión
    con fecha y motivo en `references/bitacora-estilo.md`. La meta no es solo
    dejar el deck correcto: es que la próxima edición no repita el error.
26. **Una cifra no se repite en dos láminas.** Si dos láminas seguidas usan el
    mismo 565 / 28.6 / 0.66, elige la que mejor responde la pregunta y elimina
    o reescribe la otra. Repetir el mismo número con otro diseño no refuerza:
    parece que no hay más que decir.
27. **La etiqueta nombra la magnitud que muestra.** Si el número es un costo
    importado, la etiqueta dice «costo importado», no «producto refinado». Si
    el valor está en US$/galón pero la referencia está en US$/barril, escribe
    la conversión (`140.32/bbl ÷ 42 gal`) o muestra la unidad junto al número.
    Un encabezado como «Costo/regular» se sustituye por «Costo imp. ÷ regular»
    y se explica en la bajada.
28. **Los rótulos finales de una línea no se pisan.** El renderer de `line`
    separa solo los bloques (nombre + valor) cuando dos series terminan cerca;
    no ajustes píxeles a mano. `endLabelDy` queda para un empujón fino. Si ni
    así caben, apaga `endLabels` y deja que la leyenda nombre las series. Un
    rótulo encima de otro, o de su propio valor, se lee como error de dibujo.
29. **Comparar gestiones exige la misma unidad de tiempo.** Si una gestión duró
    8 años y otra 4, comparar puntos totales castiga la duración y repite la
    tabla anterior. Divide entre los años y rotula «pts/año». El total puede
    quedar en la tabla; el gráfico comparativo va por año.
30. **El pie es una cita, no una conclusión.** Después de los datos no va un
    segundo párrafo que explique lo que ya se ve. Si la idea hace falta, se
    funde con la bajada; si es una fuente, se queda como footnote. Un pie de
    conclusión tapa la cita y deja la cifra sin respaldo visible.
31. **Las láminas `raw` también cumplen el piso.** Su texto no lo toca el
    renderer: vive en `slide.html`. Ajusta el `font-size` del SVG en
    `deck.json` y mide el tamaño efectivo con `--include-svg`; no edites el
    HTML generado. Un `9.5` en un `viewBox` que se dibuja a 1.2× mide 11.4 px,
    no 9.5.
32. **El mapa se dimensiona en el shell.** Las etiquetas de países, los números
    y «RD» usan CSS del deck canónico, no el renderer. Si el audit las marca,
    sube el `font-size` en el shell y revisa que no se pisen: el `viewBox` no
    basta para calcular el tamaño final.
33. **Tema oscuro por defecto.** Todo deck —actual y futuro— abre en
    `data-theme="dark"`. `deck.json → theme` se omite o dice `"dark"`;
    `new-deck.mjs` y `spec.mjs` ya usan dark como *default*. El light sigue
    existiendo con paridad real y se alterna con `T`; no se persiste. Un deck
    solo puede abrir en light si el autor lo pide explícitamente (`theme:
    "light"`).
34. **Toda presentación entra al índice con su primera lámina y toda edición
    se refleja en él.** El índice de Cloudflare Pages se genera desde `decks/`
    en `public/`: un deck aparece solo cuando existe su carpeta con `deck.json`
    y su HTML construido. Después de reconstruir **cualquier** deck —nuevo o
    existente— ejecuta `npm run site:build` antes de cerrar, salvo que el autor
    pida explícitamente no actualizar el índice, y verifica en
    `public/index.html` que la tarjeta tenga la fecha, el número de fuentes y el
    enlace correctos. Si cambió la portada o el deck es nuevo, genera antes su
    miniatura con `npm run thumbs:build -- <deck> --force`. No se edita
    `public/index.html` a mano. Las miniaturas se versionan en
    `assets/thumbs/` y las portadas de lives en
    `assets/lives/<videoId>.webp`; no se generan en CI. La URL
    canónica es `https://racionalitico.daurydicaprio.com/`. Cada tarjeta abre
    el deck en pestaña nueva (`target="_blank" rel="noopener"`) y el chrome del
    deck incluye «← INICIO» hacia `../../index.html`; el enlace vive en el shell
    canónico (001), así que los decks generados lo heredan. El tema del índice
    no se propaga al deck: cada presentación abre en oscuro por la regla 33. El
    índice es un catálogo limpio con micro-animaciones ambientales. El hero
    ocupa el viewport y contiene el titular, la bajada, el método en tres
    círculos —Medir, Comparar, Verificar— y el botón centrado «Aprender con
    datos» (`a.hero-cta`) que baja a `#decks`. Debajo va «Último live» cuando
    hay una emisión publicada con URL (`meta.emission.published` + `url` +
    título opcional en `meta.emission.title`): portada local, botón de play que
    inyecta `youtube-nocookie.com` solo al clic, fecha, deck, título, resumen de
    hasta tres líneas y dos enlaces discretos («Abrir presentación» y «Ver en
    YouTube»), sin insignia ni pulso. Debajo va «Más lives»: la próxima emisión
    planeada (`meta.emission.planned` sin `published`) abre la lista como fila
    estática «Próximo live · <deck> · <día> <fecha>», siguen los lives
    publicados adicionales en orden descendente y, si faltan, tres marcadores
    «Próximamente». Siguen las presentaciones: la tarjeta destacada a ancho
    completo y el resto en rejilla de tres columnas paginada de seis en seis
    con `.deck-pagination`. La destacada muestra número, título visible, una
    bajada, fecha localizada y «Fuentes»; las tarjetas pequeñas muestran solo
    número, título, fecha y «Fuentes», sin insignias de estado ni metadatos de
    período o láminas. Al final de la sección queda «Ver todas las fuentes».
    Las tarjetas de deck y el live no usan `[data-reveal]`: se pintan siempre
    visibles para que ninguna miniatura quede en opacidad 0 tras un salto de
    scroll. El título no se oculta con `sr-only`; sigue en el `alt` y en el
    JSON-LD `ItemList`. El 000 no se publica ni entra al índice: es material
    interno de sistema. Después van «Del relato al dato.» y «Pensamiento
    crítico» con sus cuatro tarjetas y seis términos. La cabecera y el pie
    viven en `scripts/lib/site-ui.mjs` y los comparten el índice y el archivo
    de fuentes: barra flotante de 1080 px, transparente en el tope, píldora
    translúcida al bajar (80 %, tope 850 px), navegación con **solo Lives** y
    botón de tema claro/oscuro persistente. `/fuentes/` usa un layout de
    documentación en tres columnas (barra lateral de presentaciones, cuerpo
    central, TOC «En esta página» en las páginas de presentación). El archivo
    global es paginado (12 por página) con buscador, `?q=`/`?page=` y tarjetas
    deduplicadas por institución, título y URL que enlazan a la ficha en
    `/fuentes/<carpeta>/index.html#src-<id>`. Cada presentación tiene su
    documento de fuentes en `/fuentes/<carpeta>/index.html`; 001 conserva ahí
    su documento temático. `?deck=<carpeta>` redirige a la página del deck. La fecha se escribe en es-DO
    corto (`23 dic 2026`), nunca en ISO. La interfaz del sitio no usa glifos de
    flecha. El movimiento se apaga con `prefers-reduced-motion`. El ritmo
    vertical y los componentes del índice se documentan en
    `references/design-system.md` §14.
35. **El cierre también es constante.** Después del contenido van siempre tres
    láminas, en este orden: (1) `statement` «Piensa. Verifica. Decide.» con la
    última línea en rojo y el pie `Racionalítico · <shortTitle> <período>. Cada
    cifra de este deck se puede rastrear en FUENTES.md.`; (2) `closing` con el
    wordmark `RACIONALÍTICO` y «Donde el dato vence al relato.»; (3) `sources`
    «Fuentes oficiales» como última lámina. `check-deck.mjs` exige el orden;
    no se inserta nada después de las fuentes.
36. **El titular no se parte solo.** A 1366×768 usa el ancho útil completo
    (`title--wide`, `max-width: none` o ≥48ch). Dos líneas se aceptan solo si
    el titular es largo y la segunda completa la idea; nunca dejes una palabra
    huérfana ni fuerces un salto con `white-space` cuando el texto crece. Si el
    gráfico ocupa mucho alto, prioriza un titular de una línea y mueve el
    detalle a la bajada.
37. **Una idea, una cifra, un remate.** No repitas la misma cifra en titular,
    bajada, tarjeta, remate y footnote. El titular enuncia; la bajada
    contextualiza; el dato aparece una vez en el gráfico o la tarjeta; el
    remate interpreta sin repetir el número; el footnote cita y calcula. Si una
    línea no aporta nada nuevo, se elimina.
38. **La leyenda es para el presentador, no para el público.** Los datos de
    apoyo (fechas de corte, conversiones, fórmulas cortas) van en la leyenda o
    en el footnote, no en un párrafo visible. La lámina se mira; el pie se
    consulta.
39. **Un dato observado no se disfraza de hipótesis.** Si el dato existe
    (pérdida 2019/2020/2026), se compara en barras o tabla con su escala
    declarada. Las tarjetas de escenario se reservan para contrafactuales
    explícitos; no mezcles en la misma fila una cifra observada, un conteo de
    choques y una hipótesis.
40. **Ninguna etiqueta pequeña repite lo que ya se lee.** Si el titular, la
    bajada, el remate, la leyenda o el footnote ya dicen qué es el dato, no
    agregues un caption diminuto bajo el gráfico, un rótulo sobre la columna ni
    un subtítulo que lo parafrasee. La etiqueta solo se queda si aporta una
    unidad, una escala, un corte o una lectura que no está en otra parte. Si
    sobra, se mueve al footnote y se borra del área visible. Esta regla es
    recurrente: ante la duda, quita la letra pequeña y comprueba si la lámina
    sigue entendiéndose.
41. **Lo observado, lo anunciado y lo proyectado no se mezclan.** Cuando una
    cifra de cierre no está ejecutada, etiqueta cada tramo: observado (con
    fecha de corte), anunciado (semanas, decretos o leyes aprobadas) y
    proyección (fuente y fecha). Si una suma combina partidas con distinto
    corte, fuente o perímetro —cierre estimado de electricidad más proyección
    de combustibles, por ejemplo—, dilo en la bajada y en el footnote; no lo
    presentes como una sola ejecución contable. Al retirar una lámina, retira o
    marca como retirado su CSV o su nota para no dejar cifras huérfanas.
42. **Dos escalas distintas se separan en dos paneles, nunca en un eje dual.**
    Si dos series tienen unidades o magnitudes incomparables en el mismo
    período, usa `sync`: paneles alineados con escalas propias y un mismo eje
    de años, una banda y un punto que marcan el mismo año. El recorrido es una
    sola pasada prudente (600 ms/año), `A` pausa y reanuda en el año actual, y
    `prefers-reduced-motion` deja el foco estático. El pie declara base, corte y
    perímetro; el copy contrasta sin afirmar causalidad y deja la conclusión al
    espectador. `sync` no compite con bucles ni con `trace`/`tour` en la misma
    lámina, y todo su texto SVG debe medir ≥12 px efectivos con
    `legibility:audit --include-svg`. Si solo se compara la **evolución
    relativa** de tres o cuatro series con unidades distintas, se indexan a una
    base común (p. ej. enero 2026 = 100) en un solo eje, con la base declarada
    en el gráfico y en el pie; el nivel absoluto va en tarjetas o etiquetas.
43. **La misma ponderación y el mismo corte en ambos lados de una comparación.**
    No mezcles promedio diario de una serie con promedio simple mensual de otra,
    ni año parcial con año completo, ni una base posterior al choque. Si el año
    está en curso, declara los meses usados (ene–oct) y aplica la misma fórmula
    a todas las series; el footnote explica la convención y la ficha de fuente
    conserva el valor alternativo con su método. Lo reportado por un ejecutor no
    es una liquidación auditada: etiqueta «costo reportado» y cita aparte el
    registro oficial. Un total de causas no se atribuye a una sola subcategoría.
    Un flujo de un solo año frente al costo acumulado de una obra de varios
    años exige declarar ambos horizontes en la lámina y tratar la cifra
    acumulada como estimación provisional, no como equivalencia de construcción.

44. **Un año de transición no pertenece a un solo gobierno.** Si una serie anual
    empieza o cambia de administración a mitad de año (2020 en RD: Danilo Medina
    hasta el 15 de agosto, Luis Abinader desde el 16), dilo en el footnote y no
    la uses para comparar gobiernos completos. Si faltan datos previos, elige
    otra serie que sí cubra mandatos (por ejemplo, crudo real por mandato) en
    vez de extrapolar. Las comparaciones entre países o períodos se presentan
    como resultado macro, no como causalidad de un instrumento de precios.

45. **Una animación de datos dice el número; si no, es decoración.** Si un
    recorrido mueve un cursor o un punto sobre una serie temporal, debe avanzar
    lo bastante lento para leerse (≥3 s por paso en una serie mensual) y
    actualizar en cada paso el valor visible y su variación (mes y acumulada),
    no solo la posición del cursor. Cada cambio de paso se acompaña con un
    color distintivo según la dirección (sube, baja o congelado) y un pulso
    breve, para que el presentador pueda comentarlo en vivo. El HTML por
    defecto deja el corte final para captura, impresión y
    `prefers-reduced-motion`; `A` pausa y reanuda sin perder el paso. El
    detalle exacto de la serie va en una tabla inmediata con la columna que el
    autor quiera destacar marcada en acento (`col.hi`) y el resto en tinta
    neutra. Recargar la presentación siempre abre la lámina 01; no se restaura
    el hash de la última visita.

### 3.1 Esqueleto obligatorio de todo deck

Ningún deck se considera completo si falta una de estas piezas. `new-deck.mjs`
las crea y `check-deck.mjs` las exige. El deck abre siempre en **tema oscuro**:

| # | Tipo | Pieza | Regla |
|---|---|---|---|
| 01 | `cover` | Portada | Tema + período. Única pieza variable de la apertura. |
| 02 | `thesis` | Tesis | Texto a la izquierda, logo a la derecha. Sin footline. |
| 03 | `statement` / `panel` | Método | Cierra la apertura. Primera línea atenuada, última en rojo. Sin footline. |
| 04 | `truth` | ¿Qué es la verdad? | `¿`: panel de acento a sangre, titular grande, explicación, `Ningún dato habla solo.` y cita a Nietzsche al pie. Copy constante. |
| 05 | `toy` (`manifesto`) | Toy' Jalto | `¬`: “Yo toy' jalto.” + cuatro líneas + lockup. |
| 06 | `toy` (`lie`) | La mentira colectiva | `§`: tres pasos + pie Racionalítico × Toy' Jalto. |
| 07 | `toy` (`posttruth`) | La posverdad no miente | `j`: titular en dos líneas + sesgo de confirmación + tres cifras + cierre. Sin footnote visible. |
| … | — | Contenido | Actos del tema. |
| n−2 | `statement` | Prescripción | «Piensa. Verifica. Decide.» + pie de trazabilidad. Última línea en rojo. |
| n−1 | `closing` | Cierre con logo | Wordmark `RACIONALÍTICO` + slogan. |
| n | `sources` | Fuentes | Última lámina, siempre. |

La verdad va en 04 y Toy' Jalto en 05–06; la posverdad en 07 (después del
método, antes del contenido). La verdad es un panel de acento; las noir no
tienen rojo, kicker ni footline, y se invierten con el tema. El
cierre usa el wordmark completo `logo-white.png` / `logo-black.png`
(RACIONALÍTICO con la corbata en la O); no el isotipo cuadrado ni texto HTML
duplicado. El orden del cierre es fijo: prescripción → logo → fuentes; no se
inserta nada después de las fuentes.

## 4. Contrato técnico

- **Un solo archivo HTML autocontenido.** Sin CDN, sin build, sin red. Logos y
  fuentes embebidos (inline SVG, base64 o stack del sistema).
- **Español es-DO**, tono directo y probatorio: *"el dato vence al relato"*.
- **Escenario 16:9**, `.stage` con `max-width: 1120px` (excepciones justificadas,
  como el mapa de la lámina 16 a 1400 px).
- **Dark y light con paridad real.** `T` alterna `data-theme` en `<html>`; todo
  deck abre en dark (`data-theme="dark"`, `theme: "dark"`) y el estado no
  persiste. El light es una variante completa, no el default.
- **Teclado primero**: flechas, espacio, PageUp/PageDown, Backspace, tecla por
  lámina, `T` tema, `A` pausa de animación, `B` blackout, `F` fullscreen,
  `M` ayuda, `Esc` cierra.
- **Animación por capas**: `.anim` + `.d1`/`.d2`; barras, líneas, donas, vasos y
  puntos animan al activar la lámina. Un bucle ambiental como máximo, pausable.
- **Cada cifra es rastreable** a la tabla base, a un footnote o a la lámina de
  fuentes. Proyecciones marcadas (`*`, `~`).
- **Tema y noir:** `data-theme` en `<html>` alterna dark/light; `goTo()` añade
  `body.on-accent` o `body.on-noir` según la lámina. Las variables `--noir-*` y
  `--chrome-*` se redefinen en `html[data-theme="light"]`, de modo que el
  segmento Toy' Jalto invierte fondo, texto, reglas, isotipos y chrome.

## 5. Definiciones de trabajo

### 5.1 Narrativa

Es la **argumentación** antes del copy: tesis, audiencia, postura, arco de seis
actos y riesgos. Vive en `narrative.md`. Una narrativa bien definida permite
escribir o reescribir 54 láminas sin perder el hilo.

- Tesis en una línea.
- Audiencia y qué debe creer/pensar/hacer al final.
- Seis actos: base → quiebre → contexto → costo → costo de oportunidad →
  prescripción.
- Recursos retóricos permitidos y riesgos (monocausalidad, datos que no
  cuadran, proyecciones como hechos).
- Cues de animación: qué movimiento acompaña cada pausa.

### 5.2 Guion

Es la **hoja de rodaje lámina por lámina**. En el canónico vive en
`decks/001-sector-electrico/guion.md` y en `references/guion.md` (copia). En un deck nuevo
lo genera `build-deck.mjs` desde `deck.json`: **no se edita a mano**. Cada fila
responde:

| Campo | Contenido |
|---|---|
| `#` / tecla | Número y `data-key`. |
| `data-title` | Título interno corto. |
| Objetivo | Qué debe entender el público en 20–90 s. |
| Copy | Titular, subtítulo y statement exactos. |
| Datos | Cifras visibles, unidad, período y marcador (`~`, `*`). |
| Visual | Componente y receta (`design-system.md`). |
| Animación | Entrada + bucle (si aplica) y qué señala. |
| Fuente | Ficha de `FUENTES.md` o footnote. |
| Duración | Segundos objetivo. |

Regla: si una lámina no se puede explicar en una frase, sobra o falta contexto.

### 5.3 Fuentes

Es la **trazabilidad**. En el canónico vive en `decks/001-sector-electrico/FUENTES.md`; en
un deck nuevo lo genera `build-deck.mjs` desde `deck.json → sources`. La skill
`investigacion-fuentes` produce las fichas que entran al spec. Cada cifra debe
responder:

1. ¿Quién la publica?
2. ¿Qué mide exactamente?
3. ¿En qué unidad?
4. ¿Qué período y geografía?
5. ¿Cuál es la fecha de corte y de acceso?
6. ¿Qué fórmula o tabla la produce?
7. ¿Qué confianza merece (A/B/C/D)?
8. ¿En qué láminas aparece?

Sin fuente identificable no hay dato. No se completan vacíos con memoria ni con
IA. Las proyecciones se marcan y se explican.

La fuente se mantiene viva, no solo citada:

- **Al cambiar una cifra:** actualiza el valor, el corte, el acceso y todas sus
  apariciones; después reconstruye (`npm run deck:build -- <deck>`).
- **Chips de lámina:** en decks generados se derivan de `slide.source`; no hay
  que mantener `slides[]` a mano salvo para forzar una lámina. El JSON público
  los recalcula en `site:build`.
- **Auditoría:** `npm run sources:audit -- <deck>` revisa estructura, fechas y
  láminas sin red. Antes de emitir o una vez al trimestre, añade `--urls` para
  detectar enlaces muertos, bloqueos y redirecciones.
- **URL muerta:** sustitúyela por la fuente primaria, anota la diferencia si la
  cifra cambió y actualiza `accessed`. Nunca dejes el enlace roto ni inventes
  una URL.
- **URL canónica:** enlaza informes a su ficha estable, no a un catálogo
  heredado. Si la fuente es impresa, declara `format: "print"`.
- **Frescura:** `deck:issue` fija `nextReview` a 90 días (`--next-review` para
  cambiarlo); `decks:due` y el auditor devuelven el deck a revisión cuando vence.

### 5.4 Diseño

Es el **sistema visual y de movimiento**: tokens, tipografía, layout,
componentes, recetas de gráficos, animación, chrome y teclado. Vive en
`design-system.md`; la selección de arquetipo por pregunta vive en
`chart-library.md`. El diseño no se bifurca por deck: se mejora aquí y se
backportea al canónico.

### 5.5 Réplica

Es el **proceso de clonar el sistema para otro tema** sin rehacer CSS, JS ni
animaciones. Vive en `replication.md` y `new-deck-playbook.md`. El pipeline
extrae el shell del canónico y recompone las láminas desde `deck.json`; nunca se
copian las 46 láminas a mano. El spec nuevo define acts, fuentes y láminas; las
mejoras genéricas vuelven al deck canónico y al `design-system.md`.

### 5.6 Mejora continua (regla de cada interacción)

Ninguna edición termina en el HTML. Al cerrar cualquier cambio —una cifra, una
lámina, un gráfico, una animación o un ajuste de copy— haz tres preguntas y
actúa según la respuesta:

1. **¿La skill `investigacion-fuentes` necesita algo?** Si apareció un dato, un
   corte, una unidad, una fórmula o una fuente nueva, actualiza `FUENTES.md` y
   las fichas/guiones de esa skill. Si el dato vino de una verificación,
   registra fecha de acceso y confianza. Si cambió o murió una URL, sustitúyela
   por la fuente primaria y ejecuta `npm run sources:audit -- <deck>`; antes de
   emitir, añade `--urls`. Si el deck pasa a `published`, confirma que
   `nextReview` quedó fijado.
2. **¿La skill `dd-presentation-racionalitico` necesita algo?** Si cambió el
   orden, una tecla, un `data-title`, un contador o el modal, actualiza
   `deck-map.md` y `guion.md`. Si cambió una receta visual, actualiza
   `design-system.md` o `chart-library.md`. Si cambió el patrón mensual
   (fuentes, proyección, checks), actualiza `monthly-subsidy.md`.
3. **¿Algún componente o renderer necesita algo?** Si el cambio se repite o
   resuelve un patrón, llévalo al CSS/JS canónico y, si aplica, al renderer de
   `scripts/lib/renderers.mjs` y al esquema de `deck.json`. Un componente nuevo
   nace en el canónico; no se deja solo en una lámina.
4. **¿La regla de estilo cambió?** Si el ajuste enseña un piso de tamaño, una
   etiqueta que sobra, una tabla que se lee mal o un gráfico que confunde,
   actualiza `design-system.md` o `legibilidad.md` y registra la decisión con
   fecha y motivo en `bitacora-estilo.md`.

Si la respuesta a las cuatro es “no”, dilo explícitamente al cerrar el trabajo.
La meta no es solo dejar el deck correcto: es que la próxima edición sea más
rápida y consistente.

## 6. Flujos de trabajo

### A. Editar una lámina existente

1. Localiza la lámina en `references/deck-map.md`.
2. Edita solo su `<section>`; conserva clases, `data-key`, `data-title` y la
   coreografía de animación.
3. Si cambia una cifra, verifica la fuente con la skill `investigacion-fuentes`
   y actualiza **todas** sus apariciones (tabla, gráfico, footnote y láminas
   relacionadas).
4. Verifica con la checklist de la sección 10.
5. Cierra con la regla §5.6: revisa si `investigacion-fuentes`,
   `dd-presentation-racionalitico` o un componente/renderer deben actualizarse.

### B. Añadir, quitar o reordenar láminas

- Reasigna `data-key` a un carácter único; **nunca uses** `t`, `b`, `f`, `m`,
  `a` (reservadas a controles).
- Actualiza: texto inicial de `#slideCounter`, `<h3>` del modal (`N láminas`) y
  los rangos de teclas del modal.
- Los dots se generan solos desde el DOM.
- Si insertas una lámina, deja el init en `goTo(0)` y revisa los índices del
  modal. Nunca dejes un `goTo(N)` de QA en el archivo canónico.
- Verifica las teclas nuevas en un navegador real: `>`, `"`, `ñ`, `¿` y `|` son
  válidas porque `e.key` las entrega como carácter único; no las sustituyas por
  combinaciones.
- Si la lámina nueva necesita animación, añádela al mapa de
  `design-system.md` §7.6 y a `deck-map.md` §6. Si no, usa la entrada estándar.
- Antes de cerrar, aplica la regla §5.6 (fuentes, skill, componentes).

### C. Crear un deck de otro tema

1. Ejecuta `npm run deck:new -- <slug> "Racionalítico — <Tema>" --period "…" --emission AAAA-MM-DD`.
   Crea `decks/00X-<slug>/deck.json` con metadata de ciclo de vida, `data/`,
   `README.md` y el primer HTML de 12 láminas, ya con la apertura, Toy' Jalto,
   la posverdad, el cierre con logo y las fuentes.
2. Escribe la narrativa (tesis, audiencia, acts) con `narrative.md` como guía.
3. Completa `deck.json` **antes** de pelear con el HTML:
   - `meta` (número, estado, versión, fechas, emisión, revisión) y `acts`;
   - `sources`;
   - luego `slides`, cada una con `objective`, `data`, `visual`, `animation`,
     `source`/`footnote` y su `copy`.
   El catálogo está en `deck-spec.md`; el esquema, en `deck.schema.json`; la
   elección de gráfico, en `chart-library.md` §1.
   Para una serie mensual de precio/subsidio/volumen usa `type: "monthly"` y
   sigue `monthly-subsidy.md`; declara `checks` y `validation` en la lámina.
4. Reconstruye con `npm run deck:build -- 00X`. Esto regenera HTML, `guion.md`,
   `FUENTES.md`, `README.md` e `HISTORIAL.md` sin tocar el CSS ni el JS del
   canónico.
5. Reutiliza `investigacion-fuentes` para toda cifra nueva y actualízala en
   `sources`.
6. Apunta a 40–47 láminas y conserva el esqueleto obligatorio: portada → tesis
   → método → ¿Qué es la verdad? → Toy' Jalto + posverdad (04–07) → contenido
   → prescripción → cierre con logo → fuentes. Ajusta el arco de `replication.md`, no lo improvises lámina a lámina.
7. El deck abre en **dark** (`theme: "dark"` o sin `theme`); el light es la
   variante que se alterna con `T`.
8. **Inclúyelo en el índice:** `npm run thumbs:build -- <deck> --force`,
   `npm run site:build` y verifica que aparezca en `public/index.html` con su
   miniatura, número, título, fecha y enlace «Fuentes». El índice se genera
   solo desde `decks/`; no se edita a mano. En ediciones posteriores al mismo
   deck, repite `npm run site:build` y verifica la tarjeta actualizada.
9. Pasa `npm run deck:check -- 00X`, `npm run title:audit -- --only 00X` y el QA
   visual completo (`npm run deck:qa -- 00X`).
10. Al emitir: `npm run deck:issue -- 00X --date AAAA-MM-DD --platform ... --url ...`.
    Cada corrección posterior: `npm run deck:revise -- 00X --note "..." --slides 14`.

Nunca copies a mano las 46 láminas del canónico ni bifurques el CSS. Si un
componente nuevo hace falta, nace en el canónico y se convierte en renderer.

### D. Auditar / afinar

- Reconstruye antes de validar: `npm run deck:build -- 00X`.
- Ejecuta `npm run deck:check -- 00X`.
- Ejecuta `npm run title:audit -- --only 00X` y corrige los hallazgos graves.
- Corrige primero los P0 de `references/audit.md`.
- Ejecuta `npm run deck:qa -- 00X --shots 1,4,last` y revisa overflow,
  capturas y contraste en 1920×1080 y 1366×768, dark y light.
- Prueba `A` (pausa), `prefers-reduced-motion` y el estado final tras 2–3 s.
- Si es una corrección de una emisión publicada, registra el cambio con
  `npm run deck:revise` y revisa `HISTORIAL.md`.
- Al cerrar cualquier edición, ejecuta `npm run site:build` y verifica la
  tarjeta del deck en `public/index.html` (fecha, fuentes y enlace), salvo que
  el autor pida no actualizar el índice.

### E. Ciclo de vida y emisión

Estados: `draft → review → ready → published → archived`.

| Comando | Qué hace |
|---|---|
| `npm run decks` | Tabla de estado, versión, emisión y próxima revisión. |
| `npm run decks:due` | Filtra los que están en borrador/revisión o vencidos. |
| `npm run deck:issue -- 00X --date …` | Marca emisión, fija `published`, sube a `1.0.0`, crea tag. |
| `npm run deck:revise -- 00X --note "…" --slides 14` | Sube patch, registra corrección y láminas. |
| `npm run repo:check` | Valida estructura, metadata, assets y limpieza de git. |
| `npm run deck:find -- <deck> "texto"` | Localiza láminas por texto, clave o clase. |
| `npm run deck:context -- <deck> --slides 14,31` | Imprime solo esas láminas y su spec. |
| `npm run icons:build` | Valida y regenera el sprite y el catálogo de iconos. |
| `npm run thumbs:build -- <deck> --force` | Genera la miniatura WebP de la primera lámina. |
| `npm run site:build` | Genera el índice y copia decks y miniaturas. |

Reglas de versión: `0.x` antes de emitir; `1.0.0` en la primera emisión;
`1.x.0` para láminas nuevas o cambio de argumento; `1.0.x` para corregir un
dato, título o footnote. Detalle en `docs/ciclo-de-vida.md`.

### 6.1 Contraste de dos series con `sync`

Cuando el deck necesite contrastar dos magnitudes de distinta unidad en el
mismo período (por ejemplo, crecimiento real del PIB y deuda como % del PIB), no
las superpongas en un eje dual. Usa el renderer `sync` (`deck-spec.md` §3.28):
dos paneles apilados, escalas propias rotuladas, mismo eje de años y una sola
pasada anual con `A` para pausar. El estado estático (`copy.focus`) debe
entenderse sin animación y el footnote debe declarar base, corte y perímetro.

## 7. Animación (resumen operativo)

Detalle completo en `design-system.md` §7.

- **Entrada:** `.anim`/`.d1`/`.d2` para texto; `.svg-bar`, `.svg-hbar`,
  `.svg-line`, `.hbar-fill`, `.anim-pop`, `.donut-seg`, `.glass-water` para
  gráficos.
- **Stagger:** `--d` en la marca, 80–120 ms, máximo ~600 ms acumulados.
- **Bucle:** uno por lámina, solo bajo `.slide.active`, con `--delay` ≥ 1.3 s.
  Clases: `.pulse-ring`, `.glass-surface`, `.loop-dash`, `.loop-glow`.
- **Pausa:** `A` alterna `body.motion-paused`; congela solo los bucles. El
  selector debe incluir `.slide.active` para ganar especificidad.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` deja todo en
  estado final y elimina los bucles.
- **Criterio:** si el movimiento no ayuda a entender el dato, no va. Una lámina
  con bucle debe seguir siendo legible en una captura estática.

## 8. Integración de logo (resuelta)

Puntos de marca en el deck:

| Punto | Selector | Tamaño | Estado |
|---|---|---|---|
| Topbar | `.brand-mark--dark` / `.brand-mark--light` | 22 px de alto | Isotipo monocromo según tema |
| Cierre | `.brand-closing__word` | clamp(52px, 8vw, 92px) | Wordmark `RACIONALÍTICO` según tema |
| Pie noir (06) | `.noir-sign__rac` + `.noir-sign__toy` | clamp | Isotipo + texto y lockup Toy' Jalto, invertidos con el tema |
| Favicon | `<link rel="icon">` | 64×64 | Isotipo a color embebido |

Regla: los PNG de `assets/brand/` se embeben como data-URI para mantener el archivo
único. El topbar usa `isotipo-dark.png` en dark e `isotipo-light.png` en light.
El cierre usa `logo-white.png` en dark y `logo-black.png` en light: es el
wordmark completo, sin isotipo ni texto HTML adicional. El pie de la 06 usa
isotipo + texto junto al lockup Toy' Jalto. El favicon sale de
`isotipo-black-and-red.png`. No dupliques paths SVG a mano.

El mapa vive en dos assets reutilizables, igual que los logos: una **base
limpia** y una **capa opcional** que se superpone.

| Asset | Contenido | Cuándo usarlo |
|---|---|---|
| `assets/shared/map-la-espanola.svg` | Isla completa, Haití + RD, etiquetas. Sin flechas. | Siempre que la lámina necesite el mapa. |
| `assets/shared/map-la-espanola-choques.svg` | 4 flechas punteadas + etiquetas de choques externos. | Solo si las flechas explican el argumento (001, lámina 12). |

Se copia el bloque SVG en la lámina; no se redibuja. En `001` van base +
overlay porque el choque explica la factura; en `004` va solo la base con otra
explicación. La geometría sigue teniendo deuda conocida (Samaná, punta este,
costas); ver `plan.md`, Fase 9.

## 9. QA visual y distribución

- **QA automático:** `npm run deck:qa -- 00X [--shots 1,4,last]`.
  Mide overflow en 1366×768 y 1920×1080, light y dark, y guarda capturas y
  reporte en `.qa/<slug>/`. No necesita Playwright.
- **Solo medir:** añade `--no-shots`. **Todos los tamaños de lámina:**
  `--shots all`. **Solo un tema:** `--themes light`.
- Revisar a ojo las capturas: fondo a sangre, chrome legible, contraste, estado
  final de cada gráfico, bucle sutil, `A` y reduced motion.
- Servir en vivo con `Cache-Control: no-store`; para iPad usar LAN/Tailscale,
  no `file://`.
- **Swipe:** un dedo, ≤ 900 ms, ≥ 48 px horizontales y dominancia 1.4 sobre el
  vertical. Avanza o retrocede una lámina, no revela el chrome y se ignora con
  el modal abierto. Un tap sí revela el chrome.
- Checker del canónico: `npm run deck:check -- 001`.

## 10. Checklist de verificación

- [ ] `npm run deck:build -- 00X` reconstruye sin errores.
- [ ] `npm run deck:check -- 00X` sin errores.
- [ ] `npm run title:audit -- --only 00X` en 0 (lee el `<h2>` visible).
- [ ] `npm run legibility:audit -- 00X --strict` en 0 (incluye SVG).
- [ ] `npm run deck:qa -- 00X` sin overflow a 1366×768 y 1920×1080, light y dark.
- [ ] Las láminas se alcanzan con flechas **y** con su tecla, sin usar `T/B/F/M/A`.
- [ ] El swipe cambia una lámina por gesto en táctil, sin revelar el chrome, y
      un tap sí lo revela.
- [ ] Contador correcto en la primera y la última (`01 / NN`, `NN / NN`).
- [ ] Esqueleto obligatorio: portada, tesis, método, Toy' Jalto (`¬` y `§`),
      posverdad (`j`), prescripción, cierre con el wordmark `RACIONALÍTICO`, y
      fuentes como última lámina.
- [ ] El deck abre en dark; `theme` es `"dark"` o se omite.
- [ ] La 03 es idéntica en todos los decks: primera línea atenuada, última en
      rojo; Toy' Jalto tiene cuatro líneas; la posverdad no tiene footnote.
- [ ] El cierre respeta el orden: Piensa/Verifica/Decide → logo → fuentes.
- [ ] El deck aparece en el índice con su primera lámina y la tarjeta refleja
      la última edición (fecha, fuentes y enlace); `npm run site:build` se
      ejecutó tras el último cambio y, si cambió la portada o el deck es nuevo,
      se regeneró la miniatura con `npm run thumbs:build -- <deck> --force`.
- [ ] Las láminas noir (04–06) invierten fondo, texto, chrome y logos en dark y
      light; sin rojo ni letras mono de relleno.
- [ ] Dark y light legibles.
- [ ] Fondos de color a sangre completa; chrome invertido donde toca.
- [ ] Sin líneas laterales ni reglas rojas en láminas rediseñadas.
- [ ] Tiras de KPI sin `border-top`, `border-bottom` ni divisores verticales.
- [ ] Sin kickers, eyebrows ni micro-etiquetas encima del titular.
- [ ] Los bloques de datos tienen aire (`--space-5` arriba, `--space-3` en notas).
- [ ] Los gráficos animan y terminan en los valores correctos (06: agua y chorro).
- [ ] Cada gráfico responde una sola pregunta de `chart-library.md` §1.
- [ ] La distancia o el área es proporcional al dato; las timelines desiguales
      llevan `CORTE` y duración rotulada.
- [ ] El título usa el mismo denominador y la misma base que la tasa; las
      partes suman el total o el footnote explica el redondeo.
- [ ] Los puntos, barras y círculos no contradicen el signo de la cifra
      (`<20%` = máximo 19/100).
- [ ] Las proyecciones llevan leyenda sólido/punteado, no solo asterisco.
- [ ] Una sola unidad por bloque (`MM` o `B`), sin mezclar.
- [ ] Los gráficos nuevos (`step`, `sharebar`, `stackbar`, `waterfall`, `dots`,
      `ranges`, `heatmap`, `stack`) caben y se leen en ambos tamaños.
- [ ] La lámina `monthly` pasa sus `checks` (oficial + subsidio = sin subsidio),
      su `validation.vary` (el volumen no es un promedio fijo) y su total anual.
- [ ] Toda animación temporal muestra el número y el porcentaje de cada paso; la tabla mensual inmediata destaca una sola columna en acento y el resumen breve no supera 4–5 filas.
- [ ] Títulos y contenido de datos comparten eje (`.stage--data`).
- [ ] Ninguna lámina supera ~120 palabras visibles; el detalle vive en el footnote.
- [ ] Cada bucle es único, sutil y señala el dato correcto.
- [ ] `A` pausa/reanuda los bucles; el hint cambia a “Reanudar”.
- [ ] `prefers-reduced-motion` deja todo visible y quieto.
- [ ] Footnotes visibles y con fuente.
- [ ] Logo en topbar y cierre.
- [ ] Sin errores de consola.
- [ ] Funciona abriendo el archivo con `file://` y sin internet.

## 11. Deuda conocida (resumen)

Detalle y fixes en `references/audit.md`.

- En táctil la UI se revela con un tap y el swipe cambia de lámina; los botones
  siguen ocultos mientras el chrome está oculto.
- Inter / JetBrains Mono no se cargan (solo fallback del sistema).
- Sin hash/deep-link, `localStorage`, print/PDF ni notas del orador.
- Conciliar alcance de `~RD$160–170B` vs `RD$98.1B` / `RD$118–121B`
  (láminas de subsidio).
- Metro: `FUENTES.md` usa L1 US$762M + L2A US$813M = US$1,575M; fuentes
  recientes citan L1 ~US$750M y L2 total ~US$2.3B (L2C US$506M). Reconciliar
  antes de publicar.
- “~70% recibe tarifa subsidiada”: no hay publicación oficial 2026; la
  referencia más sólida es CDEEE 2016. No usar como dato duro.
- Serie semanal de gasolina RD: vacíos feb–abr; no interpolar sin advertirlo.
- La tabla maestra (10) ya tiene 7 columnas; vigilar densidad a 1366×768.
- Factura de junio 2026 (438 kWh): el período declarado se solapa con mayo; la
  lámina 26 lo advierte en el footnote. No presentar la serie como medida
  perfecta.
- El Niño 2026 es contexto del pico de verano, no una relación causal medida en
  la factura. La fuente es NOAA CPC (12 nov 2026).

## 12. Promoción a global (cuando se apruebe)

Copiar esta carpeta a `~/.config/opencode/skills/dd-presentation-racionalitico/`
y mantener la copia del proyecto como fuente de verdad, o symlinkear. No
mantener dos copias divergentes: primero se afina aquí, luego se promueve.
