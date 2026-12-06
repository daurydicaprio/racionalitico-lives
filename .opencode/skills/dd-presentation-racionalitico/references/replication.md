# Guía de replicación — nuevos temas

Objetivo: producir un deck nuevo con la misma calidad, sin bifurcar el sistema.
El deck canónico es `decks/001-sector-electrico/racionalitico-sector-electrico.html`; **no se
edita ni se copia a mano para crear otro tema**. El pipeline extrae su shell
(CSS + JS + chrome) y recompone las láminas desde un `deck.json`.

> Los comandos de esta guía se ejecutan desde la raíz del proyecto
> `racionalitico-lives/`.
>
> **Vigencia (dic 2026):** el deck canónico tiene **54 láminas** y 6 actos. El
> blueprint de §3 es la **base reutilizable**; el canónico añade el segmento
> Toy' Jalto + posverdad (04–06), el ejemplo kW/kWh (08), el balance de gestión
> 2020–2026 (23–25) y las láminas de comparación regional, contrafactual y
> refinería (30, 33, 36–37). Al replicar, usa el blueprint como esqueleto y
> ajusta el conteo en `deck.json`.

## 0. Ruta del pipeline

```
new-deck.mjs   → decks/00X-<slug>/deck.json + data/ + README + primer HTML
      ↓
editar deck.json (meta → acts → sources → slides)
      ↓
build-deck.mjs → HTML único + guion.md + FUENTES.md + README.md + HISTORIAL.md
      ↓
check-deck.mjs (HTML ↔ deck.json)  +  qa-deck.mjs (overflow y capturas)
      ↓
deck:issue (emisión, tag)  ·  deck:revise (corrección, patch)
```

El CSS, el JS, el teclado, los temas y las animaciones **no** se editan por
deck: viven una sola vez en el canónico. Un componente nuevo nace allí y luego
se añade como renderer en `scripts/lib/renderers.mjs`.

## 1. Nomenclatura y carpetas

```
racionalitico-lives/
├── decks/
│   ├── 001-sector-electrico/
│   │   ├── racionalitico-sector-electrico.html   ← canónico (shell)
│   │   ├── deck.json                             ← solo metadata
│   │   ├── guion.md
│   │   └── FUENTES.md
│   ├── 002-combustibles-en-rd/
│   ├── …
│   └── 00X-<slug>/
│       ├── deck.json
│       ├── racionalitico-<slug>.html             ← generado
│       ├── guion.md                              ← generado
│       ├── FUENTES.md                            ← generado
│       ├── README.md                             ← generado
│       ├── HISTORIAL.md                          ← generado
│       └── data/
├── assets/
│   ├── brand/
│   └── shared/
└── docs/
```

- Carpeta: `decks/<NNN>-<slug>/`, tres dígitos y kebab-case.
- Archivo generado: `racionalitico-<slug>.html`.
- Sin espacios ni acentos en rutas.
- El número no se repite en el HTML; vive en la carpeta y en `meta.number`.
- Las versiones viven en `meta.history` y en tags de git (`deck-00X-v1.0.1`).
  No se duplican HTML por versión.

## 2. Proceso en 7 pasos

### Paso 0 · Definir la tesis
Una frase, repetible, que pueda aparecer en la lámina 02 y en el cierre:
> "El dato vence al relato" es la tesis de marca; cada tema necesita además una
> tesis propia (ej. "el costo de no decidir").

Sin tesis, no empezar.

### Paso 1 · Crear el spec y el primer HTML
```bash
npm run deck:new -- sector-<tema> "Racionalítico — <Tema> RD (<período>)" \
  --period "<período>" --emission 2026-12-17 --status draft
```
El scaffolder crea `decks/00X-<slug>/deck.json` con 9 láminas de arranque,
metadata de ciclo de vida, `data/`, `README.md` y construye un primer HTML.
**No** copia las 54 láminas del canónico.

A partir de aquí, el HTML es un artefacto: se regenera, no se edita.

### Paso 2 · Construir la tabla maestra dentro del spec
Antes de escribir láminas, reúne los datos en `data/` y registra cada fuente en
`deck.json → sources`. Luego usa una lámina `table` como tabla maestra: años en
filas, métricas en columnas. **Todas** las cifras del deck deben salir de ahí.
Si un dato no está en la tabla, no va en una lámina.

### Paso 3 · Mapear el blueprint
Usar la tabla de la sección 3. Para cada función, decidir si se conserva, se
fusiona o se elimina, y crear la lámina correspondiente en `slides`.

### Paso 4 · Reescribir el copy
- Título = afirmación, no etiqueta ("2019: menos luz, más apagones", no
  "Datos 2019").
- Una idea acentuada por lámina.
- Cifras con unidad, periodo y fuente.
- Footnotes para todo lo proyectado.
- Si el tema usa unidades técnicas, añade una lámina de ejemplo cotidiano
  (tres formas de llegar al mismo resultado; ver `deck-map.md` §3.14).
- Usa `**texto**` para el acento rojo y `\n` para saltos; no escribas estilos.
  Presupuesto: ~120 palabras visibles por lámina; el resto va al footnote o a
  `FUENTES.md`.
- Elige el renderer correcto: `table`/`hbars`/`bars`/`line`/`timeline` para
  datos, `statement`/`panel` para declaraciones, `metrics` para KPI.
- Si la serie es mensual y mezcla precio, subsidio y volumen, usa `monthly`
  (`monthly-subsidy.md`), no `raw` ni una tabla dibujada a mano.

### Paso 5 · Elegir gráficos del sistema
- Cada tipo de gráfico es un renderer documentado en `deck-spec.md`; la
  decisión por pregunta está en `chart-library.md` §1.
- Etiquetas numéricas siempre; no depender del color.
- Si la idea es “cuánto es esto al lado de aquello”, usa `circles` (área
  proporcional) y dilo una vez: “área proporcional”.
- Los bucles se activan por opciones del renderer; uno como máximo por lámina.
- Si falta un gráfico, primero se implementa en el canónico y en
  `design-system.md`; después se agrega el renderer y se documenta en
  `chart-library.md`.

### Paso 6 · Marca
- Los logos se embeben automáticamente desde `assets/brand/`: no hay que tocar rutas.
- El cierre (`type: closing`) y las fuentes (`type: sources`) se generan.
- Verifica favicon, topbar y cierre en dark y light.

### Paso 7 · Reconstruir y hacer QA
- `npm run deck:build -- 00X`.
- `npm run deck:check -- 00X`.
- `npm run deck:qa -- 00X --shots 1,4,last`.
- `npm run title:audit -- --only 00X`.
- Checklist de `SKILL.md` §10.
- Ensayo real en el equipo del live, dark y light, 1920×1080 y 1366×768.
- Verificar animación final tras 2–3 s, `A` y reduced motion.
- Grabar un pase completo y revisar ritmo.

### Paso 8 · Emitir y mantener vivo
- `npm run deck:issue -- 00X --date 2026-12-17 --platform YouTube --url ...`
  marca `published`, sube a `1.0.0` y crea el tag `deck-00X-v1.0.0`.
- Cada corrección posterior: `npm run deck:revise -- 00X --note "..." --slides 14`
  sube el patch y escribe el evento en `HISTORIAL.md`.
- `npm run decks` y `npm run decks:due` dicen qué toca revisar.

## 3. Blueprint reutilizable (base de 45 láminas)

| # | Acto | Función | En sector eléctrico | En otro tema (ej. salud) |
|---|---|---|---|---|
| 01 | I | Portada | Sector Eléctrico RD | Sector Salud RD |
| 02 | I | Tesis | El dato vence al relato | (tesis del tema) |
| 03 | I | Método | Un relato se repite; un dato se verifica | (método del tema) |
| 04 | I | Unidades | kW vs kWh | Consulta vs ingreso |
| 05 | I | Ejemplo cotidiano | Tres formas de gastar energía | Tres formas de llegar al mismo costo |
| 06 | I | Glosario | MEM, abastecimiento, pérdidas | Siglas del tema |
| 07 | II | Tabla maestra | Operación y costos 2019–2026 | Indicadores y gasto 2019–2026 |
| 08 | II | Metáfora del dato | El vaso del abastecimiento | El vaso de la cobertura |
| 09 | II | Línea base | 2019: menos luz, más apagones | 2019: menos camas, más espera |
| 10 | II | Timeline del quiebre | 2019 → agosto 2020 | Cronología del quiebre |
| 11 | II | Dilema de la ventana | ¿Racionar o cubrir todo? | ¿Racionar o endeudarse? |
| 12 | II | Emergencia | COVID: 3 años | La emergencia del tema |
| 13 | II | Tendencia estructural | Más desarrollo = más compras y costo | Demanda estructural |
| 14 | II | Tabla resumen | 2019 / 2020 / 2026 | Base / herencia / hoy |
| 15 | III | Contexto externo | Isla y choques | Restricción externa |
| 16 | III | Complejidad | Las cosas complejas llevan tiempo | Los problemas estructurales tardan |
| 17 | III | Obra emblemática | Punta Catalina | La obra del sector |
| 18 | III | Justicia / corrupción | Odebrecht | El caso judicial del tema |
| 19 | III | Matriz / estructura | Matriz 2019 vs 2026 | Composición del gasto |
| 20 | IV | Épocas | 4 épocas de precio | 4 épocas de costo |
| 21 | IV | Descomposición | ¿De dónde sale el kWh? | ¿De dónde sale el costo? |
| 22 | IV | Tensión central | Comprar cuesta más, cobrar cubre menos | Ingresos vs costos |
| 23 | IV | Desagregación territorial | 3 EDE | Territorio / prestador |
| 24 | IV | Variable externa 1 | Dólar | Tipo de cambio |
| 25 | IV | Dependencia estructural | Petróleo y refinación | Insumos importados |
| 26 | IV | Contrafactual | 2026 a precios 2019/2020 | Hoy a costos de la base |
| 27 | IV | Contrafactual de pérdidas | Pérdidas 2026 a precios 2020 | Desperdicio a costos de la base |
| 28 | IV | Serie de precios | Petróleo vs gasolina | Insumo vs precio final |
| 29 | IV | Línea base de precios | Combustibles 2019–2026 | Precios de insumos |
| 30 | IV | Comparación internacional | Gasolina RD vs EE.UU. | Precio local vs referencia |
| 31 | V | Presiones estructurales | Pérdidas, tarifa congelada, precio externo | Causas persistentes |
| 32 | V | Costo fiscal diario | RD$331.5M/día; 1.9% PIB | Gasto diario; % PIB |
| 33 | V | Costo de oportunidad | Amortiguar precios | Qué se sacrifica |
| 34 | V | Comparación macro | Subsidio vs salud, obras, educación | Gasto vs sectores |
| 35 | V | Equivalencia física | Metro vs 1 año de subsidios | Obra histórica vs 1 año |
| 36 | V | Tarifas / tramos | Consumo y tramos | Bandas o copagos |
| 37 | V | Caso personal | Factura de 355 kWh | Caso o beneficiario tipo |
| 38 | V | Serie mensual | Consumo y pago 2026 | Seguimiento mensual |
| 39 | V | Percepción | Reclamos ~3% | Quejas / satisfacción |
| 40 | VI | Consecuencia fiscal | Regla fiscal 2026 | Regla / deuda |
| 41 | VI | Reflexión | ¿Qué compra el subsidio? | ¿Qué compra el gasto? |
| 42 | VI | Prescripción | FMI: focalizar | Consenso técnico |
| 43 | VI | CTA | Piensa. Verifica. Decide. | Llamada a la acción |
| 44 | VI | Cierre de marca | Racionalítico | Racionalítico |
| 45 | VI | Fuentes | Fuentes oficiales | Fuentes oficiales |

### Variantes válidas

- **32–36 láminas:** fusionar 08+09, 15+16, 21+22, 28+29, 36+37; retirar una
  capa de contexto. La metáfora física (08) puede caer si el tema no tiene un
  porcentaje central.
- **54 láminas:** deck canónico actual (incluye Toy' Jalto + posverdad 04–06, el
  ejemplo kW/kWh 08 y el balance de gestión 23–25). Es el objetivo de referencia.
- **52–56 láminas:** separar la tabla maestra en dos, abrir la matriz en dos
  láminas y dar una lámina propia a cada combustible.
- **Formato corto (12–15):** conservar 01, 02, 07, 08, 09, 11, 14, 19, 26, 33,
  34, 35, 41, 42, 43, 45.

## 4. Contrato técnico al cambiar el número de láminas

Con el pipeline, casi todo se recalcula solo. Aun así, verifica:

1. `data-key` únicos, de un carácter, evitando `t b f m a` (`validateSpec` falla
   si se repiten o están reservadas).
2. `#slideCounter` y los rangos del modal: `build-deck.mjs` los reescribe desde
   el spec. No los edites en el HTML.
3. `acts` en `deck.json` cubren todas las láminas y no tienen `from > to`.
4. El orden de `slides` y el de las teclas cuentan la misma historia (el mapa de
   teclas es posicional, no semántico).
5. `check-deck.mjs` confirma que HTML y `deck.json` coinciden lámina por lámina.

## 5. Qué conservar y qué cambiar

**Conservar siempre**

- Un archivo de salida, sin red.
- El shell canónico como única fuente de CSS/JS/teclado/temas/animaciones.
- Tokens de marca (rojo, dark/light, tipografía).
- Teclado + dots + progreso + blackout + `A` (pausa de animación).
- `.anim`/`.d1`/`.d2`, animaciones SVG y sistema de bucles con reduced motion.
- Disciplina de footnotes y marcadores de proyección.
- Estructura narrativa base → quiebre → contexto → costo → prescripción →
  fuentes.

**Cambiar según el tema**

- Cifras, años, fuentes, nombres propios: todo dentro de `deck.json`.
- Renderers y jerarquía de cada lámina.
- Nivel de confrontación política.
- Número y orden de láminas, y los `acts`.
- CTA del cierre.

**No hacer**

- Editar el HTML generado a mano (se pierde en el próximo build).
- Copiar las 54 láminas del canónico a un deck nuevo.
- Cargar fuentes/imágenes desde CDN.
- Duplicar CSS por tema.
- Publicar una cifra que no esté en `sources` o en un footnote.
- Meter más de un bucle por lámina o animar todo “porque se puede”.
- Dejar bucles sin pausa (`A`) o sin `prefers-reduced-motion`.

## 6. Promoción de la skill a global

Cuando el sistema esté afinado (desde `/home/daury/projects`):

```bash
cp -R racionalitico-lives/.opencode/skills/dd-presentation-racionalitico \
      ~/.config/opencode/skills/dd-presentation-racionalitico
```

Mantener la copia del proyecto como fuente de verdad y promover solo versiones
estables. No editar ambas a la vez. Si se prefiere una sola copia:

```bash
ln -s /home/daury/projects/racionalitico-lives/.opencode/skills/dd-presentation-racionalitico \
      ~/.config/opencode/skills/dd-presentation-racionalitico
```

OpenCode descubre la skill de proyecto cuando la sesión trabaja dentro de
`racionalitico-lives` (o un subdirectorio). La copia global la hace disponible
en cualquier proyecto.

## 7. Mapa de La Española (lámina 15)

No dibujar la isla a mano. Descargar Natural Earth 10m y regenerar los paths:

```bash
curl -sSL -o ne10.geojson \
  https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson
```

```python
import json, math
d = json.load(open("ne10.geojson"))
geo = {f["properties"]["ADMIN"]: f["geometry"] for f in d["features"]
       if f["properties"]["ADMIN"] in ("Haiti", "Dominican Republic")}

def main_ring(g):
    return (g["coordinates"][0] if g["type"] == "Polygon"
            else max(g["coordinates"], key=lambda p: len(p[0]))[0])

def perp(p, a, b):
    dx, dy = b[0]-a[0], b[1]-a[1]
    t = max(0, min(1, ((p[0]-a[0])*dx + (p[1]-a[1])*dy) / (dx*dx + dy*dy)))
    return math.dist(p, (a[0]+t*dx, a[1]+t*dy))

def dp(pts, eps):
    if len(pts) < 3: return pts
    dmax, idx = 0, 0
    for i in range(1, len(pts)-1):
        dd = perp(pts[i], pts[0], pts[-1])
        if dd > dmax: dmax, idx = dd, i
    return (dp(pts[:idx+1], eps)[:-1] + dp(pts[idx:], eps)) if dmax > eps else [pts[0], pts[-1]]

def simplify(ring, eps=0.005):
    ring = ring[:-1] if ring[0] == ring[-1] else ring
    out = dp(ring + [ring[0]], eps)
    return out[:-1] if out[0] == out[-1] else out

rings = {k: simplify(main_ring(v)) for k, v in geo.items()}
pts = [p for r in rings.values() for p in r]
lon0, lon1 = min(p[0] for p in pts), max(p[0] for p in pts)
lat0, lat1 = min(p[1] for p in pts), max(p[1] for p in pts)
k = math.cos(math.radians((lat0+lat1)/2))
W, H, mx = 640, 360, 22
s = min((W-2*mx)/((lon1-lon0)*k), (H-120)/(lat1-lat0))
ox = mx + ((W-2*mx) - (lon1-lon0)*k*s)/2
oy = H/2 - (lat1-lat0)*s/2

def path(r):
    return "M" + " ".join(f"{ox+(x-lon0)*k*s:.1f} {oy+(lat1-y)*s:.1f}" for x, y in r) + "Z"

print("HTI:", path(rings["Haiti"]))
print("DOM:", path(rings["Dominican Republic"]))
```

Pegar los dos paths en la lámina con `fill="var(--map-neutral)"` (Haití) y
`fill="var(--accent)"` (RD). Si se incluye la isla de la Gonâve, usar el segundo
anillo del `MultiPolygon` de Haití con el mismo `path()`.

**No** añadir `stroke` a la costa ni a la frontera: la separación es el cambio
de relleno. Las tres líneas punteadas de choques van detrás y terminan en un
punto de 3.2 px sobre la costa.

Para el mapa mundial de cuellos de botella no hay que dibujar nada a mano:

```bash
python3 scripts/lib/gen-world-land.py
```

Descarga Natural Earth 110m land, excluye la Antártida, simplifica con
Douglas–Peucker (ε = 0.3°) y escribe `scripts/lib/world-land.mjs` con los paths
proyectados a `1000×420`. El renderer `map` solo recibe `lon`/`lat` por punto.
