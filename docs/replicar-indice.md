# Replicar la base de Racionalítico

Esta guía sirve para llevar la base de Racionalítico a otro proyecto sin
arrastrar los decks ni la historia de este repositorio.

La base tiene cuatro piezas. Elige cuáles activa el destino antes de copiar
nada:

| Pieza | Qué aporta | ¿Obligatoria? |
|---|---|---|
| Índice | Catálogo, hero, método, live, tarjetas y conceptos | Sí |
| Generador de decks | `deck.json` → HTML único, guion y validaciones | Si habrá varios decks |
| Archivo de fuentes | `/fuentes/` público, JSON y anclas por lámina | Opcional |
| Lectura móvil | El deck se lee en teléfono, sin encoger la letra | Incluida en el shell |

Hay dos caminos según lo que copies. Elige uno antes de empezar.

## Camino A — Solo la página (recomendado si el destino es pequeño)

Copia el índice ya construido y sus assets. El destino no necesita Node ni el
generador: es un HTML autocontenido con CSS y JS en línea.

### Qué copiar

```text
index.html                      # public/index.html renombrado
assets/brand/logo-white.png
assets/brand/logo-black.png
assets/thumbs/*.webp            # solo si vas a reutilizar las tarjetas
assets/lives/*.webp             # solo si vas a reutilizar la sección de lives
```

### Qué cambiar

1. **Colores.** En el `<style>` del HTML, bloque `:root` y
   `html[data-theme="light"]`:
   - `--accent` y `--accent-text`: el rojo de marca del proyecto destino.
   - `--nav-red`: rojo oscuro para el pie de las tarjetas de concepto en hover
     claro; no tiñe la barra.
   - `--hero` y `--hero-glow`: la banda del hero y su resplandor.
   - `--bg`, `--surface`, `--text`, `--muted`, `--line`: la paleta base.
   - `--header-h`: el alto real de la barra (74 px escritorio, 64 px móvil).
     Si cambias logo o padding, vuelve a medirlo.
2. **Logo.** Sustituye `assets/brand/logo-white.png` y `logo-black.png` por los
   del proyecto destino, o cambia los `src` del `.brand`.
3. **Copy del hero.** `El <span class="accent">dato</span> vence al relato.` y
   la bajada. La palabra acentuada va en `--accent`; el resto, en `--text`.
   Debajo viven los tres círculos del método (Medir, Comparar, Verificar), sin
   borde y con fondo `color-mix(text 6%)`; el hover solo invierte el círculo.
   Después va el botón centrado «Aprender con datos» (`a.hero-cta`) que baja al
   catálogo (`#decks`).
4. **Sección «Del relato al dato».** El bloque de texto y el SVG. El método ya
   no va aquí: si el proyecto no tiene método, elimina el `<ol class="method">`
   del hero completo; no dejes círculos vacíos.
5. **Sección «Pensamiento crítico».** Título centrado y cuatro conceptos en
   tarjetas (epistemología, sesgos cognitivos, posverdad, educación mediática),
   cada uno con un número, una definición breve y su papel: reglas, falla,
   entorno, defensa. Debajo, un panel sin encabezado con seis términos. Si el
   proyecto no necesita la sección, elimínala entera; no dejes el encabezado
   solo. No añadas copy introductorio, ejemplos ni iconos: el esquema es
   número, definición y función.
6. **Navegación.** La barra lleva solo el enlace **Lives** y el botón circular
   de tema. No repongas «Presentaciones» ni «Fuentes» en la barra: el catálogo
   ya está en la página y el archivo se enlaza desde las tarjetas y el pie. El
   enlace activo usa `aria-current` y una línea inferior roja; al hacer scroll
   la barra se convierte en píldora translúcida con blur.
7. **Tarjetas.** Cada tarjeta enlaza a una URL propia. La destacada muestra
   miniatura, número, título visible con su resumen de una bajada, fecha
   localizada y enlace «Fuentes». Las tarjetas de la rejilla muestran solo
   número, título, fecha y «Fuentes», paginadas de seis en seis con
   `.deck-pagination`; al final queda el enlace discreto «Ver todas las
   fuentes». No repongas insignias de estado, período, láminas, resumen en las
   tarjetas pequeñas, encabezados de grupo ni contadores resumen.
8. **Último live.** La sección `#lives` se arma desde las emisiones publicadas
   con URL (`meta.emission.published` + `meta.emission.url`), ordenadas de más
   reciente a más antigua. La pieza principal es sobria: portada local en
   `assets/lives/<videoId>.webp`, botón de play que inyecta el iframe de
   `youtube-nocookie.com` solo al pulsar, fecha, deck, título, resumen y dos
   enlaces subrayados («Abrir presentación» y «Ver en YouTube»), sin insignia,
   pulso ni botones tipo píldora. Debajo va «Más lives»: si un deck tiene
   `meta.emission.planned` sin publicar, su próxima emisión abre la lista como
   fila estática «Próximo live · <deck> · <día> <fecha>»; luego el resto en
   orden descendente y, si faltan, hasta tres marcadores «Próximamente». Si el
   destino no tiene videos, elimina la sección, el enlace «Lives» de la barra y
   el bloque `VideoObject` del JSON-LD; no dejes un bloque vacío.
9. **Pie.** Enlaces Presentaciones, Fuentes y GitHub, frase de cierre, fecha
   localizada (`23 dic 2026`, no ISO) y licencia. La fecha se escribe a mano en
   el HTML copiado.
10. **Metadatos.** `<title>`, `meta description`, `canonical`, Open Graph, el
    JSON-LD `ItemList` y un `VideoObject` por live con `name`, `description`,
    `thumbnailUrl`, `uploadDate`, `embedUrl` y `url`.
11. **Clave del tema.** `localStorage.getItem('racionalitico-theme')` y
    `setItem`. Cámbiala a `<proyecto>-theme` para no mezclar preferencias si los
    dos sitios comparten dominio.

### Qué no copiar

- `public/` como carpeta: es salida generada.
- `decks/`, `data/`, `node_modules/`, `.qa/`.
- El contador resumen («1 listo · 6 en revisión»): ya no existe y no debe
  volver.

## Camino B — El generador completo (si el destino tendrá varios decks)

Copia la tubería para que el índice se regenere desde `decks/`.

### Qué copiar

```text
package.json                                  # scripts site:build, deck:all, …
.opencode/skills/dd-presentation-racionalitico/scripts/build-site.mjs
.opencode/skills/dd-presentation-racionalitico/scripts/build-deck.mjs
.opencode/skills/dd-presentation-racionalitico/scripts/check-deck.mjs
.opencode/skills/dd-presentation-racionalitico/scripts/lib/     # dependencias (site-ui, sources, util…)
.opencode/skills/dd-presentation-racionalitico/references/      # sistema visual
decks/<número>-<slug>/deck.json               # uno por deck
assets/brand/
assets/thumbs/
assets/lives/                                 # portadas de lives (opcional)
```

El shell canónico (CSS y JS de las láminas) se lee de
`decks/001-sector-electrico/racionalitico-sector-electrico.html`. Si el destino
no conserva ese nombre, ajusta `canonicalPath()` en `lib/util.mjs`. No copies
`public/`: se regenera.

### Qué cambiar

1. `SITE_URL`, `GITHUB_URL` y `YOUTUBE_URL` en `lib/site-ui.mjs` (hoy
   `https://racionalitico.daurydicaprio.com`). `lib/sources.mjs` importa
   `SITE_URL` desde ahí; no lo dupliques.
2. El enlace de GitHub del pie.
3. Los tokens `--accent`, `--accent-text`, `--nav-red`, `--hero`, `--hero-glow`,
   `--bg`, `--header` y `--header-h` de `BASE_CSS` en `lib/site-ui.mjs`.
4. Los textos fijos del hero, el método, el «about», la sección de conceptos y
   el pie.
5. Las rutas de los decks: `build-site.mjs` espera `decks/`, `deck.json`,
   `assets/thumbs/` y, si hay emisiones, `assets/lives/`. Si el destino usa otra
   estructura, ajusta el lector de decks antes de generar. Las miniaturas se
   cargan sin `loading="lazy"` porque el catálogo completo pesa ~92 KB; si el
   destino crece, vuelve a activar la carga diferida solo cuando el peso lo
   justifique.
6. La sección `#lives`: depende de `meta.emission` publicado con URL. Si el
   destino no tiene lives, elimina la sección, el enlace de navegación y el
   `VideoObject` del JSON-LD.
7. La clave de tema en el `<script>`, el `aria-label` del botón y el JSON-LD.
8. El estilo y el script del índice y del archivo comparten
   `lib/site-ui.mjs`; el archivo de fuentes añade su propio CSS documental.

### Verificación

```bash
npm run site:build
npm run repo:check        # si el destino conserva las validaciones
```

Abre `public/index.html` y comprueba:

- [ ] La banda del hero empieza en `y=0`, ocupa el alto del viewport y la
      barra está integrada arriba.
- [ ] Al entrar solo se ve el hero, con el método dentro; el catálogo empieza
      debajo del pliegue.
- [ ] Al hacer scroll la barra se reduce a ~80 % y se vuelve casi
      transparente con blur, **sin rojo y sin resplandor**; logo y navegación
      conservan los colores del tema.
- [ ] La barra muestra solo Lives y el botón de tema; el enlace activo lleva
      línea roja y el botón cambia claro/oscuro y recuerda la preferencia.
- [ ] El círculo del método crece e invierte a rojo con el mouse y con teclado;
      el título no cambia de color.
- [ ] «dato» es lo único en rojo del titular y el botón «Aprender con datos»
      queda centrado bajo el método, sin desbordar el viewport.
- [ ] La sección «Último live» muestra portada local, fecha, deck, título, una
      bajada de hasta tres líneas y dos enlaces discretos; debajo aparecen
      «Más lives», en orden descendente, con marcadores si faltan emisiones. El
      botón de play no carga YouTube hasta el clic; sin emisiones la sección no
      aparece.
- [ ] Las tarjetas muestran número, título visible, fecha localizada y enlace
      «Fuentes»; solo la destacada conserva un resumen breve. Sin insignias de
      estado ni metadatos de período o láminas. La rejilla pagina de seis en
      seis con «Anterior», números y «Siguiente», y al final aparece «Ver todas
      las fuentes». La miniatura se ve siempre, también tras un salto de
      scroll: las tarjetas no usan reveal.
- [ ] La sección «Pensamiento crítico» muestra el título centrado y 4 tarjetas
      con número, definición y papel, más un panel sin encabezado con 6
      términos, sin copy introductorio, iconos ni ejemplos.
- [ ] A 1366×768, 1920×1080 y 390 px no hay overflow ni texto funcional bajo
      12 px.
- [ ] Claro y oscuro conservan contraste.
- [ ] `prefers-reduced-motion` deja todo quieto (hero, reveal, pulso, hover).
- [ ] Cada tarjeta abre su deck y «← INICIO» vuelve a `../../index.html`.
- [ ] Si el destino activa fuentes, cada tarjeta con fuentes muestra
      «Fuentes» en el pie y el enlace abre el documento de la presentación en
      `/fuentes/<carpeta>/index.html`.

## Módulo opcional — Archivo público de fuentes

El archivo es independiente del deck. Si el proyecto destino no lo activa, no
se genera nada y ningún cierre muestra enlace.

### Cómo se activa

Un deck tiene fuentes cuando cumple una de estas dos condiciones:

1. **Deck generado:** `deck.json` incluye un arreglo `sources[]`. Cada fuente
   declara al menos `id`; los campos disponibles son `org`, `title`, `url`,
   `period`, `cut`, `accessed`, `unit`, `geography`, `formula`, `confidence`
   (`A`–`D`), `format` (`print` si no hay URL), `notes` y `slides[]`.
2. **Deck canónico:** existe `FUENTES.md` junto al HTML. El generador lo
   parsea, convierte encabezados `##`, tablas, listas, enlaces y las líneas
   `**Usos en el deck:**` en chips de lámina.

`buildSources()` en `lib/sources.mjs` produce:

```text
public/fuentes/index.html                 # archivo público paginado
public/fuentes/<carpeta>/index.html       # documento de fuentes del deck
public/fuentes/<carpeta>.json             # datos para futuras integraciones
```

Además, `build-site.mjs` añade:

- «Fuentes» en el pie de cada tarjeta del índice y enlace discreto «Ver todas
  las fuentes» al final de la sección de presentaciones;
- «VER FUENTES» en el topbar de cada deck, al lado de «ATAJOS»;
- «Ver el archivo de fuentes» en la lámina de cierre de los decks generados;
- enlace al archivo en el cierre del deck canónico.

Todos los enlaces internos terminan en `index.html` para funcionar también con
`file://`.

### Diseño del archivo

- Comparte tokens, cabecera, pie, botón de tema y animaciones con el home a
  través de `lib/site-ui.mjs`; su CSS documental vive en `lib/sources.mjs`.
- **Tres columnas tipo documentación.** Cada página de fuentes comparte el
  layout `.docs-layout`: barra lateral izquierda fija con «Todas las fuentes» y
  la lista de presentaciones con fuentes (número, título, conteo y estado), un
  cuerpo central de lectura y, en las páginas de presentación, una barra derecha
  «En esta página» con anclas a cada ficha o sección y estado activo al hacer
  scroll. En ≤1160 px se oculta el TOC derecho; en ≤820 px la barra izquierda
  pasa a una fila horizontal desplazable sobre el contenido.
- `/fuentes/` es el archivo público paginado: agrupa las fuentes de todos los
  decks con `sources[]`, deduplicadas por institución, título y URL, ordenadas
  alfabéticamente por institución. Muestra tarjetas compactas en dos columnas
  (una en móvil), con paginación de 12 por página («Anterior», números con
  elipsis y «Siguiente»), contador de rango y buscador que reinicia a la página
  1. `?q=` y `?page=` se sincronizan en la URL; sin JavaScript se ve la lista
  completa. Cada tarjeta enlaza a la ficha del deck en
  `/fuentes/<carpeta>/index.html#src-<id>` y a la presentación donde se usó.
- `/fuentes/<carpeta>/index.html` es el **documento de fuentes de cada
  presentación**: los decks generados muestran sus fichas estructuradas con
  institución, confianza, título, URL, campos (período, corte, acceso, unidad,
  geografía, formato), fórmula y notas; 001 conserva el documento temático
  numerado con tablas. Ambos usan el layout de tres columnas.
- La compatibilidad hacia atrás se conserva: `/fuentes/index.html?deck=<carpeta>`
  redirige por JavaScript a `/fuentes/<carpeta>/index.html`, de modo que los
  enlaces antiguos siguen funcionando.
- El home conserva «Fuentes» por tarjeta (con el conteo en el `aria-label`); la
  fecha usa la emisión publicada, la emisión prevista o, si no hay ninguna,
  `Actualizado <fecha>`, siempre en es-DO corto.

### Cómo se enlaza una fuente con una lámina

Cada lámina tiene `id="slide-N"`, pero el deck no restaura el hash al abrir:
recargar siempre vuelve a la lámina 01. Para citar una lámina concreta, la
ficha de fuente enlaza al deck y el lector navega con el teclado; no se usa
`#slide-N` como enlace permanente.

En decks generados, la ficha pública enlaza a las presentaciones que usan la
fuente, sin chips de lámina. La relación por lámina se deriva de
`slide.source`: si una lámina cita `MICM-PRECIOS-2026`, esa fuente queda
asociada al deck aunque su `slides[]` esté vacío. El arreglo `slides[]` solo
fuerza o añade láminas que no vienen de `slide.source`. Así, al reordenar o
reasignar una fuente, el archivo público se corrige solo en el siguiente
build.

### Mantenimiento

El módulo incluye un auditor sin dependencias:

```bash
npm run sources:audit -- <deck>            # estructura y frescura, sin red
npm run sources:audit -- <deck> --urls     # además comprueba cada URL
npm run sources:audit -- --strict          # avisos cuentan como error
```

Sin `--urls` revisa IDs duplicados, fuentes citadas que no existen, láminas
fuera de rango, campos faltantes, fechas de acceso mayores a `--max-age` (365
días por defecto), fuentes sin uso y `nextReview` vencido. Con `--urls`
comprueba la URL única de cada fuente y clasifica:

- **Error:** 404/410, enlace realmente muerto.
- **Aviso:** 403/429 (portales que bloquean clientes automáticos), tiempo de
  espera, error de red o redirección a otro dominio.

Cuando una URL muere, se reemplaza por la fuente primaria, se anota la
diferencia de cifra si la hay y se actualiza `accessed`. Una fuente impresa sin
URL declara `format: "print"` y no cuenta como faltante. `deck:issue` fija
`nextReview` a 90 días de la emisión para que `decks:due` devuelva el deck a
revisión.

### Qué cambiar en el destino

1. El dominio si el sitio no es `racionalitico.daurydicaprio.com`; aparece en
   `SITE_URL` (`lib/site-ui.mjs`), que importan tanto `build-site.mjs` como
   `lib/sources.mjs`, y en el JSON-LD.
2. Los textos fijos del archivo («El respaldo documental de cada
   presentación», «Archivo de fuentes», pie compartido).
3. La paleta, los logos y el chrome salen de `BASE_CSS`, `siteHeader` y
   `siteFooter` en `lib/site-ui.mjs`. En `PAGE_CSS` de `lib/sources.mjs` solo
   vive la composición documental (cabecera, TOC, fichas, filtro).
4. Si el destino no usa `FUENTES.md`, deja solo `sources[]` y elimina el parser
   Markdown; el resto del módulo sigue igual.

### Verificación del archivo

- [ ] `/fuentes/index.html` agrupa todas las fuentes de forma única, sin
      duplicados entre decks, y cada tarjeta enlaza a la ficha de la
      presentación donde se usó.
- [ ] El buscador filtra por institución, título, URL y campos, reinicia a la
      página 1 y `?q=`/`?page=` se sincronizan; la paginación muestra 12 por
      página con números, elipsis, «Anterior» y «Siguiente».
- [ ] `/fuentes/index.html?deck=<carpeta>` redirige a `<carpeta>/index.html`.
- [ ] Cada página de presentación tiene barra lateral izquierda, cuerpo central
      y TOC derecho «En esta página» con ancla activa; en móvil la barra
      lateral se vuelve una fila horizontal sin overflow del documento.
- [ ] Cada ficha muestra institución, título, período, corte, acceso, unidad,
      geografía, confianza, fórmula y notas cuando existan.
- [ ] La fecha del pie está en es-DO corto y el botón de tema funciona también
      en el archivo.
- [ ] El documento temático de 001 conserva secciones, anclas y tablas con
      scroll horizontal dentro del layout de tres columnas.
- [ ] `npm run sources:audit -- <deck>` termina sin errores y, antes de emitir,
      `--urls` no deja enlaces muertos.
- [ ] El JSON del deck existe y declara `source` y su arreglo de fuentes o
      secciones.
- [ ] Un deck sin `sources[]` ni `FUENTES.md` no genera página ni muestra
      enlace.
- [ ] Todos los enlaces internos terminan en `index.html` y funcionan con
      `file://`.
- [ ] El home enlaza al archivo desde el pie y al final de las presentaciones,
      y cada tarjeta conserva «Fuentes» y su fecha.

## Módulo incluido — Lectura móvil

El modo lectura vive en el shell canónico y se hereda a todos los decks
generados. No hay que copiar nada aparte.

### Comportamiento

- Punto de quiebre: `max-width: 860px`.
- Scroll vertical; cada lámina mide al menos `100svh` y crece si hace falta.
- Topbar fijo con «Inicio» y contador; dots, hint-inline y atajos ocultos.
- Swipe horizontal para avanzar; el scroll manual actualiza la lámina activa.
- Tablas anchas y gráficos anchos hacen scroll horizontal dentro de su
  contenedor; el documento nunca crece a lo ancho.
- Pies absolutos pasan al flujo; el piso de 12 px se mantiene.
- `prefers-reduced-motion` deja todo quieto.

### Qué cambiar en el destino

- Si el proyecto no usa el shell canónico, copia el bloque
  `@media (max-width: 860px)` completo y las funciones `goTo`, `applySlide`,
  `wrapWideTables` y el lector de scroll del JS.
- Ajusta el `860px` solo si la tipografía o el logo del destino lo exigen;
  entonces vuelve a validar todas las láminas.
- Si el destino no tiene tablas ni gráficos anchos, el bloque sigue siendo
  inofensivo: no encuentra nada que envolver.

### Verificación móvil

- [ ] Portada, tesis, método, verdad, noir, tabla, gráfico, regional y cierre a
      500×844, claro y oscuro.
- [ ] `document.documentElement.scrollWidth` no supera el viewport.
- [ ] Una tabla ancha se recorre sin mover la lámina.
- [ ] Un gráfico ancho conserva etiquetas legibles y se recorre.
- [ ] Swipe avanza y retrocede; recargar siempre abre la lámina 01.
- [ ] 390×844 y 360×800 por emulación o dispositivo real.

## Despliegue

### Cloudflare Pages (igual que este repo)

- Build command: `npm run site:build`
- Output directory: `public`
- Cada push a `main` publica.
- El dominio se añade en **Custom domains** y se actualiza `homepage` en
  `package.json`, el README y `docs/publicacion.md`.

### Hosting estático sin build

Sube `index.html` y `assets/` conservando la estructura relativa. El HTML no
necesita servidor: funciona en `file://`, salvo que las tarjetas apunten a
decks que no copiaste.

## Qué no se replica

- Los decks 000–008 y sus fuentes.
- Los datos de `data/raw/`.
- Las decisiones de estilo: si el proyecto destino cambia de paleta, actualiza
  su propio sistema de diseño; no heredes el rojo de Racionalítico por
  inercia.

## Dónde hacerlo

Conviene hacerlo en una **sesión nueva dentro del proyecto destino**. Esa
sesión debe leer:

1. Este repositorio, en particular
   `.opencode/skills/dd-presentation-racionalitico/scripts/build-site.mjs` y
   `scripts/lib/site-ui.mjs` (implementación y chrome compartido) y
   `.opencode/skills/dd-presentation-racionalitico/references/design-system.md`
   §14 (tokens, escala y comportamiento).
2. Esta guía.
3. El `AGENTS.md` del proyecto destino, para respetar sus reglas.

No conviene mezclar dos proyectos en la misma sesión: el agente terminaría
alternando rutas, tokens y assets de dos repositorios. Copia la base, cambia
los tokens y el copy en el destino, y valida allí.
