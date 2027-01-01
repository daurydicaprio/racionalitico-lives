# Datos — Racionalítico — Combustibles RD (2019–2026)

El deck es autocontenido, pero esta carpeta conserva la evidencia y permite
reconstruir cualquier número.

## Estructura

- `raw/` — originales pesados (PDF, HTML, CSV, capturas). **Ignorado por git.**
- `processed/` — CSV y derivados que sí se versionan.
- `notes/` — fórmulas, verificación y límites de los cálculos.

## Procedencia

| Archivo | Qué es | Fuente | Corte / período | Confianza | Láminas | SHA-256 |
|---|---|---|---|---|---|---|
| `processed/serie-anual-2019-2026.csv` | Gasolina regular y Premium, WTI, tipo de cambio, spot Gulf Coast, costo del producto, participación y prima refinada | MICM, EIA, BCRD | 2019–2026 | A/B | 13, 15, 16, 17 | `c5b4eaf3…` |
| `processed/serie-mundial-2017-2026.csv` | WTI, gasolina refinada por barril equivalente, prima del producto y tipo de cambio | EIA, BCRD | 2017–2026 | A | 16, 17 | `7fda4dbd…` |
| `processed/serie-mensual-2026.csv` | Serie mensual 2026: WTI, gasolina EE.UU., refinada del Golfo, regular y Premium RD, con índices enero 2026 = 100 y marca de diciembre parcial | EIA/FRED, MICM | ene–dic 2026 (dic parcial) | A/B | 8, 9, 10, 16 | `aae05d11…` |
| `processed/precios-locales-2026.csv` | Precios oficiales de Premium y Regular al inicio de 2026, semana 28 nov–4 dic y semana 26 dic–1 ene 2027 | MICM | 2026 | A | 8–9, 11–12, 15, 17, 21, 23 | `edbd20fd…` |
| `processed/premium-mensual-2026.csv` | Serie mensual de Premium y apoyo estimado por galón; diciembre oficial congelado y cierres reconstruidos de la serie semanal | MICM + estimación propia | ene–dic 2026 | B/C | 8–10, 16 | `97cc35a8…` |
| `processed/consumo-mensual-2026.csv` | Galones mensuales de hidrocarburos gravados; nov–dic proyectados | DGII | ene–oct observado; nov–dic proyección | A/B | — (soporte histórico) | `eb9fca6a…` |
| `processed/subsidio-mensual-2026.csv` | Asignación mensual del subsidio a combustibles (todos los combustibles) y cierre observado+anunciado | MICM + cálculo propio | ene–dic 2026 | B | 11, 22, 26, 29, 31–34 | `1cb2c5a1…` |
| `processed/subsidio-combinado-2026.csv` | Electricidad (cierre estimado) + combustibles (observado+anunciado); escenario con proyección separado | Digepres vía Diario Libre; MICM/Diario Libre; Acento | 2026 | B | 26, 29–33, 36 | `e9a9d34d…` |
| `processed/costo-oportunidad-2026.csv` | Subsidio combinado base frente a presupuestos aprobados 2026 de MINERD, Salud y MOPC | PGE 2027, Tabla 40 (Ley 99-25) | 2026 aprobado | A/B | 32, 36 | `545f7ec9…` |
| `processed/metro-constante-2026.csv` | Estimación provisional del costo del Metro en pesos de 2026 por tramo (4 líneas + ampliación L1) | Hacienda, OPRET, prensa y BCRD-IPC | 2005–2026 | B/C | 31 | `8199e27b…` |
| `processed/chile-combustibles-2026-2028.csv` | Efecto fiscal estimado del paquete chileno (MEPCO + Ley 21.857) | Dipres, Informe Financiero Sustitutivo | 2026–2028 | A | 33 | `ebf09be7…` |
| `processed/macro-2026.csv` | Crecimiento, déficit y deuda SPNF para el balance de plazo | BCRD, Ley 99-26, DGCP | nov 2026 / 2026 | A | 36 | `be3ee370…` |
| `processed/precio-crudo-mandatos-2004-2026.csv` | WTI nominal y real en dólares de 2026 por mandato presidencial (16 ago–15 ago; actual parcial al 22 dic) | EIA/FRED `DCOILWTICO`, BLS/FRED `CPIAUCSL` | 2004–2026 | A/B | 20 | `e490ddb8…` |
| `processed/precios-gasolina-internacional-2026.csv` | Gasolina 95 por litro en USD: 14 países, RD y promedio mundial | GlobalPetrolPrices / EIA | 21 dic 2026 | B | 25 | `856ce9bf…` |
| `processed/subsidio-electrico-2020-2026.csv` | Subsidio eléctrico ejecutado 2020–2025 y cierre estimado 2026 | Digepres vía El Nacional; Digepres vía Diario Libre | 2020–2026 | A/B | 27 | `edd88274…` |
| `processed/subsidio-pib-2026.csv` | Subsidio combinado y déficit como % del PIB nominal 2026; ratio subsidio ÷ déficit | PGE 2027, Tabla 19 / Ley 99-26; cálculo propio | 2026 | A/B | 30 | `2a69d7f2…` |
| `processed/crecimiento-2026-chile-rd.csv` | Proyecciones 2026: RD total; Chile total, minería y PIB no minero | BCRD y BCCh, IPoM diciembre 2026 | proyección 2026 | A | 35 | `f949ebce…` |
| `processed/gasolina-regular-2010-2026.csv` | Regular en RD$/gal y US$/gal, WTI equivalente, spot del Golfo y brecha | MICM, BCRD, Banco Mundial, EIA/FRED | 2010–2026 parcial | A/B/C | 21 | `c1f78d97…` |
| `processed/refidomsa-y-comparacion-2026.csv` | Mercado de Refidomsa, factura de importación y contraste eléctrico y tarifario RD–Costa Rica | Refidomsa, DGA/CREES, Low-Carbon Power, MINAE, RECOPE, ARESEP | 2025–2026 | A/B/C | 23, 34 | `61fcb33a…` |
| `notes/notas-serie-anual.md` | Fórmulas, verificación y límites de las series, subsidio, costo de oportunidad, Metro y nuevas series 2026 | — | — | — | — | `106e2eb2…` |
| `notes/subsidio-y-chile-2026.md` | Metodología de subsidios y comparaciones con Chile y Costa Rica | — | — | — | — | `85ab3e34…` |
| `notes/refidomsa-ampliacion.md` | Capacidad, consumo, propiedad y participación de Refidomsa | — | — | — | — | `feb0c94c…` |
| `processed/gobiernos-2000-2026-aportada.csv` | Comparativa por gobierno y mandato: WTI y USGC nominales y reales, picos mensuales | Material aportado en sesión (EIA, BLS) | 2000–2026 | D | — (exploratorio) | `3b16823d…` |
| `processed/serie-anual-2000-2026-aportada.csv` | Serie anual 2000–2026 de WTI, USGC y precio en bomba RD nominal y real | Material aportado en sesión (EIA, BLS, MICM, BCRD) | 2000–2026 | D | — (exploratorio) | `83b12fbc…` |
| `notes/serie-2000-2026-aportada.md` | Texto original y notas metodológicas de la serie ampliada aportada por el usuario | Material aportado en sesión | 2000–2026 | D | — (exploratorio) | `12f7cd15…` |

## Originales descargados (`raw/`, ignorado por git)

| Archivo | Qué es | URL | SHA-256 |
|---|---|---|---|
| `PGE-2027-informe-explicativo.pdf` | Informe explicativo del Proyecto de Ley de PGE 2027 (Tablas 40 y 59) | `https://digepres.gob.do/wp-content/uploads/2026/12/2.1-Informe-Explicativo-Ley-103-26-PGE-2027-VF-1.pdf` | `e78c97e9…` |
| `Chile-Dipres-21857-2026.pdf` | Informe Financiero Sustitutivo del proyecto de Ley 21.857 (Chile) | `http://www.dipres.gob.cl/604/articles-437459_doc_pdf.pdf` | `a993e651…` |
| `Chile-CNE-MEPCO-2026-12-24.pdf` | Informe MEPCO, Decreto Exento 314 | `https://www.cne.cl/wp-content/uploads/2026/12/2026_12_24_MEPCO.pdf` | `62d01db0…` |
| `FRED-DCOILWTICO-2026.csv` | Serie diaria WTI 2026 de FRED/EIA; base del promedio mensual y del diciembre parcial al 22 dic | `https://fred.stlouisfed.org/graph/fredgraph.csv?id=DCOILWTICO` | `152a62af…` |
| `FRED-GASREGW-2026.csv` | Serie semanal de gasolina regular EE.UU. 2026 de FRED/EIA; base del promedio mensual y del diciembre parcial al 21 dic | `https://fred.stlouisfed.org/graph/fredgraph.csv?id=GASREGW` | `427721df…` |
| `hacienda-s1-2026.html` | Página de Hacienda sobre inversión pública del primer semestre 2026 | `https://www.hacienda.gob.do/inversion-publica-alcanza-rd60644-1-millones-durante-el-primer-semestre-de-2026/` | `58a529f4…` |
| `cdn-metro15.html` | Investigación de CDN sobre 15 años del Metro (costos por línea) | `https://cdn.com.do/investigacion/metro-15-anos-despues-sostiene-su-promesa-de-modernidad/` | `3bfed7b1…` |
| `opret-2294.html` | Nota de OPRET sobre la ampliación de la Línea 1 (8 oct 2025) | `https://www.opret.gob.do/Noticias/NoticiaDetalle?Id_Noticia=2294` | `6bddfbec…` |
| `todoenelpunto.html` | Artículo que cita el total invertido de OPRET 2005–2018 | `https://todoenelpunto.com/opret-gobiernos-morados-gastaban-en-un-km-del-metro-us58-millones-ahora-us45/` | `dfd1e944…` |
| `bcrd-nov2026.html` | Página del BCRD con el IPC de noviembre 2026 | `https://www.bancentral.gov.do/` | `c379320e…` |
| `FRED-DCOILWTICO-full.csv` | Serie diaria completa de WTI de FRED/EIA (1986–22 dic 2026); base de promedios por mandato y mensuales | `https://fred.stlouisfed.org/graph/fredgraph.csv?id=DCOILWTICO` | `152a62af…` |
| `FRED-CPIAUCSL-full.csv` | Serie mensual del IPC de EE.UU. (1947–nov 2026); base de la inflación a 2026 | `https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCSL` | `4e5106a7…` |
| `BCRD-IPoM-dic2026.pdf` | Informe de Política Monetaria del BCRD, diciembre 2026 (crecimiento 4.7% en 2026) | `https://www.bancentral.gov.do/a/d/6595-informe-de-politica-monetaria-dic-2026` | `3b847aa7…` |
| `elnacional-subsidio-2026.html` | Artículo de El Nacional con la serie de subsidio eléctrico de Digepres (22 jun 2026) | `https://elnacional.com.do/economia/deficit-electrico-absorbio-medio-billon-pesos-ultimos-seis-anos-rd-547-514-55-millones_574016.html` | `61857bbc…` |
| `aranceles-cronologia.html` | Cronología de la guerra arancelaria de EE.UU. (Swissinfo/EFE, 20 feb 2026) | `https://www.swissinfo.ch/spa/cronolog%C3%ADa-de-la-guerra-arancelaria-desde-que-trump-inici%C3%B3-su-segundo-mandato-presidencial/90975340` | `34030dc9…` |
| `bcrd-ipom-dic2026.html` | Página oficial del IPoM diciembre 2026 del BCRD | `https://www.bancentral.gov.do/a/d/6595-informe-de-politica-monetaria-dic-2026` | `20d13ebe…` |
| `gpp-*-gasoline_prices.html` | Páginas de GlobalPetrolPrices por país y promedio mundial (21 dic 2026); 17 archivos | `https://www.globalpetrolprices.com/gasoline_prices/` | — |
| `micm-precios-2010-2026.csv` | Precios semanales de combustibles | `https://micm.gob.do/transparencias/datos-abiertos/precios-de-combustibles/precios-de-combustibles-2010-2026.csv` | `73fd64331c80aa4d76a8f738cd4835532ac2f814472f5b291b48a25d8db9dfce` |
| `DGASUSGULF.csv` | Spot diario de gasolina regular de la Costa del Golfo, EIA/FRED | `https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGASUSGULF` | `69283a227e616d4134b8ac6096d4938328569a00986a56eb58199f0027d15d8e` |
| `minae-ben-2025.pdf` | Balance Energético Nacional 2025, Costa Rica | `https://minae.go.cr/energia/ben/Informe%20Balance%20Energetico%20Nacional_2025.pdf` | `d87128440a99b53c5e7899deee2c83b4463c2460955c99dfb811f03b8dd517cf` |
| `ice-anual-2025.pdf` | Informe anual de producción y demanda de electricidad | `https://apps.grupoice.com/CenceWeb/documentos/3/3008/28/Informe%20Anual%202025.pdf` | `0262093a38bbc5e40e121b90f271569fdb87fabad3ea2cbc09aa7aef813f4340` |
| `aresep-dec2026.html` | Boletín 58-2026, rebaja en combustibles | `https://aresep.go.cr/noticias/aresep-aprobo-rebaja-en-los-combustibles/` | `6e1476899dc60a2192420d30aa0d46153f49ace09f6558d8a295ab4379429e08` |

También se guardan localmente, sin versionar, las capturas HTML de Diario Libre
(7, 18 y 24 dic 2026), Acento (19 nov 2026), BCRD (nov 2026) y el texto del
informe MEPCO del 24 dic 2026.

## Notas de la edición diciembre 2026

- La cuenta de combustibles separa **observado+anunciado** (~RD$48,323M) de la
  **proyección de cierre** (~RD$50,000M). El cuadro mensual de diciembre usa
  1,655 derivado al 18 dic + 231.7 anunciado + 291.0 anunciado = 2,178*.
- La electricidad usa un **cierre estimado** de RD$121,501.5M (Digepres vía
  prensa); el presupuesto inicial 2026 era RD$92,475.8M (Ley 99-25).
- La base combinada principal es **observado+anunciado**: 121,501.5 + 48,323 =
  169,824.5 (~RD$170,000M). El escenario con proyección de combustibles
  (~RD$50,000M) daría 171,501.5 y se declara aparte en notas y pies.
- La comparación con Chile es solo de combustibles y de instrumento; RD usa la
  base observado+anunciado (~US$803M) y menciona la proyección (~US$830M);
  las cifras de Dipres son estimaciones, no ejecución.
- La comparación con el Metro (lámina 24) es una **estimación provisional en
  pesos de 2026** (RD$200,061M total; RD$185,217M sin la ampliación de L1). No
  es una liquidación auditada; excluye teleféricos y otras extensiones en
  construcción. El subsidio es de un solo año; el costo del Metro se acumuló
  durante varios años. Ver `notes/notas-serie-anual.md` para factores y
  discrepancias entre fuentes.
- La lámina 8 usa un solo eje indexado (enero 2026 = 100) para comparar WTI,
  gasolina EE.UU., regular y Premium RD y anima mes a mes (nivel, variación del
  mes y acumulada, 3.5 s por mes) con color por dirección y pulso breve;
  diciembre es parcial (WTI al 22 dic; gasolina EE.UU. al 21 dic) y se marca
  con asterisco y círculo hueco.
- La lámina 9 muestra los precios y la variación frente a enero en cada fila
  mensual. La lámina 10 explica el congelamiento; su guion conserva el
  detalle semanal de los combustibles.
- La lámina 21 usa `processed/gasolina-regular-real-mandatos-2012-2026.csv`.
  El deflactor es la [serie mensual empalmada oficial del BCRD](https://cdn.bancentral.gov.do/documents/estadisticas/precios/documents/ipc_base_2019-2020.xls),
  descargada el 30 dic 2026, con corte nov 2026. Copia en
  `raw/bcrd-ipc-base-2019-2020.xls`; SHA-256
  `950d728c4ef51d2e11e8a2c4890aae41b98a446ba5f6334b5ade1cf7c48cca87`.
- La edición para live 0.18.0 deja como material de consulta las series de
  presupuestos por institución, crecimiento de RD y Chile, y balance macro
  (`costo-oportunidad-2026.csv`, `crecimiento-2026-chile-rd.csv`, `macro-2026.csv`).
  Las notas con numeración anterior documentan la edición en que se prepararon.
- Se retiró la equivalencia con obras y se eliminó `obras-equivalentes.csv`
  para no dejar cifras atadas al acumulado anterior de RD$46,145M.
- Los presupuestos de MINERD, Salud y MOPC son **aprobados** (Ley 99-25; PGE
  2027, Tabla 40), no ejecutados.
- La edición 0.13.0 llevó el deck a 35 láminas: añade la tabla mensual (9) y
  la tabla breve de cuatro indicadores (10), y renombra las siguientes. Las
  series nuevas de la edición 0.12.0 quedan en crudo real por mandato (20),
  gasolina internacional (22), subsidio eléctrico 2020–2026 (24), subsidio como
  % del PIB (27) y crecimiento RD–Chile 2026 (31). La cronología (19) incorpora
  la guerra arancelaria y EE.UU.–Irán/Hormuz.
- La edición 0.14.0 mantiene 35 láminas: mueve «¿Por qué la gasolina no baja en
  República Dominicana?» de la 16 a la 11 (después de la tabla breve 10) y
  renumera las antiguas 11–15 como 12–16. La lámina 8 añade color por dirección
  y pulso mensual; al recargar, el deck siempre abre en la lámina 01.
- La edición 0.15.0 lleva el deck a 39 láminas: añade la serie de regular en
  pesos y dólares (21), la estructura del subsidio (22), el mercado de
  Refidomsa (23) y la comparación con Costa Rica (34). El cierre remite al
  archivo de fuentes completo.
- WTI por mandato: fechas 16 ago–15 ago; último tramo parcial al 22 dic 2026;
  dólares de 2026 con IPC de EE.UU. de nov 2026 (337.196). Ver
  `processed/precio-crudo-mandatos-2004-2026.csv`.
- Gasolina internacional: GPP al 21 dic 2026; RD Premium 1.57; promedio mundial
  1.29; EE.UU. mid-grade 0.96. No se usa el porcentaje interno inconsistente
  de la página de RD. Ver `processed/precios-gasolina-internacional-2026.csv`.
- Subsidio eléctrico: serie Digepres 2020–2025 vía El Nacional y cierre
  estimado 2026 vía Diario Libre; 3.54× desde 2020. No compara gobiernos
  completos porque empieza en 2020. Ver `processed/subsidio-electrico-2020-2026.csv`.
- Subsidio/PIB: 169,824.5 ÷ 8,723,358.7 = 1.95% del PIB; déficit 4.2% del PIB;
  subsidio ÷ déficit = 46.4%. Ver `processed/subsidio-pib-2026.csv`.
- Crecimiento RD–Chile: proyecciones BCRD (+4.7%) y BCCh (−0.5%; minería −7.5%;
  no minero +0.5%), sin atribución causal al instrumento de combustibles.
- La serie ampliada 2000–2026 sigue fuera de las láminas publicadas.

## Nota sobre la serie ampliada 2000–2026

Los archivos `*-2000-2026-aportada.*` se recibieron el 26 dic 2026 como material
de trabajo. **No se usan todavía en láminas publicadas**: las fuentes citadas
(EIA, BLS, MICM, BCRD) no tienen URL ni registro en `deck.json → sources`.
Para incorporar cualquier cifra hay que verificar la fuente primaria, anotar
corte y acceso y pasar la revisión de `sources:audit`.

## Reglas

- No edites los originales: documenta la transformación en `notes/`.
- Los PDFs, XLSX y HTML pesados no se versionan; se recuperan por URL y hash.
- Toda cifra publicada debe estar en `FUENTES.md` y, si aplica, aquí.
- La tabla mensual se declara con `type: "monthly"`; ver
  `.opencode/skills/dd-presentation-racionalitico/references/monthly-subsidy.md`.
