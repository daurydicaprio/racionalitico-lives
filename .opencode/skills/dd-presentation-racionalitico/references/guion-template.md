# Guion — {{TÍTULO}}

> **Documento derivado.** En el pipeline oficial, `guion.md` se genera desde
> `deck.json` con `build-deck.mjs`; no se edita a mano. Esta plantilla queda como
> referencia de campos y para el deck canónico, que no usa el pipeline.
>
> Plantilla de campos: una fila por lámina. No dejes filas vacías: si una lámina
> no tiene fuente, no está lista.

## Metadatos

| Campo | Valor |
|---|---|
| Tema | {{TEMA}} |
| Tesis | {{TESIS_EN_UNA_FRASE}} |
| Audiencia | {{AUDIENCIA}} |
| Promesa | {{QUÉ_DEBE_ENTENDER_Y_DECIDIR_EL_PÚBLICO}} |
| Duración | {{MINUTOS}} min |
| Láminas | {{N}} (objetivo 40–47) |
| Última actualización | {{AAAA-MM-DD}} |
| Fuentes | `FUENTES.md` |

## Cómo se usa

- **Objetivo:** qué debe entender el público, no qué debe decir el presentador.
- **Copy:** el texto exacto que va en pantalla. Si no cabe, se recorta aquí.
- **Datos:** cifras visibles, unidad, período y marcador (`~`, `*`).
- **Visual:** componente y receta de `design-system.md`.
- **Animación:** entrada + bucle + qué señala. Si no hay bucle, escribe “—”.
- **Fuente:** ficha de `FUENTES.md` o footnote.
- **Duración:** segundos objetivo; suma al final.

## Tabla maestra del blueprint base (45 láminas)

> **Apertura fija:** las láminas 01–06 son la introducción del autor y no
> cambian entre decks: Portada (`1`), Tesis (`2`), Método (`~`), Toy' Jalto
> (`¬`), Mentira colectiva (`§`) y Posverdad (`j`). La tabla siguiente es una
> plantilla de contenido: al replicar, conserva 01–06 tal cual y renumera el
> contenido desde 07.

> El deck canónico usa 47: incluye Toy' Jalto + posverdad (04–06), el ejemplo kW/kWh (08)
> y la cascada de pérdidas (28). Ajusta las teclas y el conteo al replicar.

| # | Tecla | `data-title` | Acto | Objetivo | Copy (titular / statement) | Datos visibles | Visual | Animación | Fuente | s |
|---|---|---|---|---|---|---|---|---|---|---|
| 01 | `1` | Portada | Apertura | Situar tema y período | {{TÍTULO}} / {{PERÍODO}} | — | Hero + marca | `.anim` + `.d1` | — | 20 |
| 02 | `2` | Tesis | Apertura | Fijar la tesis | {{TESIS}} | — | Texto + logo | `.anim` escalonado | — | 30 |
| 03 | `~` | Método | Apertura | Explicar el método | {{FRASE_MÉTODO}} | — | `.slide--stmt` | `.anim` | — | 25 |
| 04 | `z` | Unidades | Base | Definir unidades | {{UNIDADES}} | {{...}} | Tres columnas | `.anim` | {{F}} | 40 |
| 05 | `ñ` | Ejemplo | Base | Hacer cotidiano el dato | {{EJEMPLO}} | {{...}} | Tres columnas | `.anim` | {{F}} | 40 |
| 06 | `+` | Siglas | Base | Despejar siglas | {{SIGLAS}} | — | Tabla/columnas | `.anim` | {{F}} | 30 |
| 07 | `3` | Tabla maestra | Base | Probar el dato | {{LECTURA}} | {{SERIE}} | Tabla densa | fade | {{F}} | 90 |
| 08 | `4` | Metáfora | Base | Ver el dato | {{METÁFORA}} | {{...}} | SVG proporcional | agua + bucle | {{F}} | 45 |
| 09 | `9` | Antes/después | Quiebre | Mostrar el cambio | {{...}} | {{...}} | Barras comparadas | stagger | {{F}} | 45 |
| 10 | `7` | Timeline | Quiebre | Ordenar el quiebre | {{...}} | {{...}} | Timeline de puntos | pop + anillo | {{F}} | 40 |
| 11 | `8` | Dilema | Quiebre | Plantear la decisión | {{...}} | {{...}} | Tarjetas | `.anim` | {{F}} | 40 |
| 12 | `?` | Panel | Contexto | Aislar una idea | {{...}} | {{...}} | Panel rojo | `.anim` | {{F}} | 30 |
| 13 | `w` | Crecimiento | Contexto | Mostrar la tendencia | {{...}} | {{...}} | Barras/línea | stagger | {{F}} | 45 |
| 14 | `y` | Comparación | Contexto | Comparar períodos | {{...}} | {{...}} | Barras | stagger | {{F}} | 45 |
| 15 | `e` | Mapa | Contexto | Situar presiones | {{...}} | {{...}} | Mapa SVG | dots + dash | {{F}} | 45 |
| 16 | `%` | Complejidad | Contexto | Explicar por qué tarda | {{...}} | {{...}} | Columnas | `.anim` | {{F}} | 35 |
| 17 | `>` | Timeline larga | Contexto | Mostrar el costo del tiempo | {{...}} | {{...}} | Timeline | pop + anillo | {{F}} | 40 |
| 18 | `` ` `` | Cifra clave | Contexto | Fijar una cifra | {{...}} | {{...}} | Stat | `.anim` | {{F}} | 30 |
| 19 | `o` | Matriz | Costo | Mostrar composición | {{...}} | {{...}} | KPIs + barras | stagger | {{F}} | 60 |
| 20 | `d` | Épocas | Costo | Mostrar dirección | {{...}} | {{...}} | Cuatro columnas | `.anim` | {{F}} | 45 |
| 21 | `g` | Precios | Costo | Explicar el precio | {{...}} | {{...}} | Línea/barras | draw | {{F}} | 50 |
| 22 | `_` | Panel de costo | Costo | Aislar el costo | {{...}} | {{...}} | Panel rojo | `.anim` | {{F}} | 30 |
| 23 | `'` | Distribuidoras | Costo | Mostrar dispersión | {{...}} | {{...}} | KPIs + hbars | stagger | {{F}} | 60 |
| 24 | `{` | Línea | Costo | Mostrar trayectoria | {{...}} | {{...}} | Línea | draw + anillo | {{F}} | 50 |
| 25 | `}` | Refinación | Costo | Explicar dependencia | {{...}} | {{...}} | Línea | draw | {{F}} | 45 |
| 26 | `[` | Contrafactual | Costo | Comparar precios | {{...}} | {{...}} | Barras | stagger | {{F}} | 50 |
| 27 | `k` | Contrafactual 2 | Costo | Mostrar que 8 meses superan 12 | {{...}} | {{...}} | Barras | stagger | {{F}} | 50 |
| 28 | `l` | Factura vs crudo | Costo | Mostrar que no todo es crudo | {{...}} | {{...}} | Tabla + barras | stagger | {{F}} | 55 |
| 29 | `x` | Precios combustibles | Costo | Mostrar el pico | {{...}} | {{...}} | Tabla/línea | `.anim` | {{F}} | 50 |
| 30 | `$` | Serie local | Costo | Mostrar la brecha | {{...}} | {{...}} | Líneas | draw + anillo | {{F}} | 50 |
| 31 | `c` | Contexto | Costo oportunidad | Explicar el marco | {{...}} | {{...}} | Texto/columnas | `.anim` | {{F}} | 40 |
| 32 | `n` | Presiones | Costo oportunidad | Enumerar presiones | {{...}} | {{...}} | Cuatro bloques | `.anim` | {{F}} | 45 |
| 33 | `\|` | Costo fiscal | Costo oportunidad | Cuantificar el costo | {{...}} | {{...}} | Stat/panel | `.anim` | {{F}} | 45 |
| 34 | `)` | Subsidios vs PIB | Costo oportunidad | Comparar con salud | {{...}} | {{...}} | Hbars | stagger | {{F}} | 55 |
| 35 | `/` | Equivalencia | Costo oportunidad | Hacer física la cifra | {{...}} | {{...}} | Stat/columnas | `.anim` | {{F}} | 40 |
| 36 | `¿` | Tarifas | Costo oportunidad | Explicar tramos | {{...}} | {{...}} | Tarjetas | `.anim` | {{F}} | 50 |
| 37 | `:` | Factura | Costo oportunidad | Aterrizar en el hogar | {{...}} | {{...}} | Factura | `.anim` | {{F}} | 45 |
| 38 | `"` | Consumo y pago | Costo oportunidad | Mostrar correlación | {{...}} | {{...}} | Barras + línea | stagger + pico | {{F}} | 55 |
| 39 | `@` | Reclamos | Prescripción | Mostrar evidencia | {{...}} | {{...}} | Donas | draw | {{F}} | 45 |
| 40 | `;` | Ley | Prescripción | Explicar el marco | {{...}} | {{...}} | Texto/columnas | `.anim` | {{F}} | 40 |
| 41 | `(` | Reflexión | Prescripción | Bajar a decisión | {{...}} | — | Statement | `.anim` | — | 30 |
| 42 | `.` | Focalizar | Prescripción | Proponer salida | {{...}} | {{...}} | KPIs + hbars | stagger + glow | {{F}} | 50 |
| 43 | `<` | Método | Prescripción | Cerrar método | Piensa. Verifica. Decide. | — | Statement | `.anim` | — | 25 |
| 44 | `-` | Marca | Cierre | Cerrar marca | RACIONALÍTICO / {{PROMESA}} | — | Isotipo + texto | `.anim` | — | 20 |
| 45 | `=` | Fuentes | Cierre | Dar trazabilidad | Fuentes oficiales / Todas las fuentes en la descripción | — | Columnas | `.anim` | `FUENTES.md` | 30 |

## Ficha larga (para láminas densas)

Copia este bloque cuando una lámina necesite más detalle que la tabla.

### Lámina {{N}} — {{data-title}}

- **Tecla:** `{{K}}`
- **Acto:** {{ACTO}}
- **Objetivo:** {{QUÉ_DEBE_ENTENDER}}
- **Titular:** {{COPY_EXACTO}}
- **Statement:** {{COPY_EXACTO}}
- **Datos visibles:**
  - {{CIFRA}} {{UNIDAD}} — {{PERÍODO}} — {{MARCADOR}}
- **Visual:** {{COMPONENTE}}; receta `design-system.md` §{{X}}.
- **Animación:**
  - Entrada: {{CLASE}} + `--d` {{...}}
  - Bucle: {{CLASE}} + `--delay` {{...}}; señala {{QUÉ}}
- **Fuente:** {{FICHA}} / footnote.
- **Duración:** {{SEGUNDOS}} s.
- **Riesgo:** {{QUÉ_PODRÍA_MALINTERPRETARSE}}.

## Cierre del guion

- Total de láminas: {{N}}
- Duración estimada: {{MINUTOS}} min
- Láminas con bucle: {{LISTA}}
- Láminas densas (90–120 s): {{LISTA}}
- Láminas de impacto (20–40 s): {{LISTA}}
- Pausas naturales: {{LISTA}}
- Cifras sin fuente: **ninguna**. Si hay alguna, el guion no está listo.
