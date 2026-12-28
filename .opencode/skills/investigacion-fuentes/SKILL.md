---
name: Investigación y verificación de fuentes
description: Research, verify and update figures with reliable primary sources. Use for any fact-checking or data-research task, especially Racionalítico decks and reports: checking a number, resolving conflicting data, finding official statistics, validating dates/units/periods, auditing FUENTES.md, or answering "¿de dónde sale este dato?". Prioritizes official Dominican and international sources and records cutoff, access date, formula and confidence.
---

# Investigación y verificación de fuentes

Skill de **solo investigación**: no diseña láminas, no edita el deck y no
inventa copy. Su salida es una ficha verificable que luego alimenta
`decks/001-sector-electrico/FUENTES.md` y las láminas.

## 0. Regla de oro

**Sin fuente, no hay dato.** Si una cifra no se puede rastrear a una publicación
identificable (organismo, título, fecha, URL o PDF), no se usa. No se completan
vacíos con memoria, con IA ni con “todo el mundo sabe”.

Toda cifra debe poder responder cinco preguntas:

1. ¿Quién la publica?
2. ¿Qué mide exactamente?
3. ¿Qué período cubre y cuál es la fecha de corte?
4. ¿En qué unidad está?
5. ¿Se puede reproducir el cálculo?

## 0.1 Guion del deck (contexto de uso)

El deck canónico tiene un guion narrativo de 47 láminas:

- `decks/001-sector-electrico/guion.md` — fuente de verdad del orden y del mensaje.
- `references/guion-sector-electrico.md` — copia sincronizada de esa fuente.

Úsalo para saber **dónde vive cada cifra** y **qué lámina se ve afectada** antes
de proponer un cambio. La investigación no reescribe el guion ni el copy: entrega
la ficha verificada y señala la lámina o fila que debe actualizarse.

## 1. Cuándo usar

- Verificar una cifra antes de publicarla o corregirla.
- Resolver dos cifras oficiales que no coinciden.
- Buscar la serie más reciente de un indicador.
- Revisar unidades, período, año base o tipo de cambio.
- Auditar `FUENTES.md` o una lámina.
- Actualizar datos cuando sale un informe nuevo.
- Comparar una fuente oficial con prensa o con un agregador.

No usar para: redactar copy, diseñar láminas, animar gráficos ni decidir el
orden narrativo. Para eso, `dd-presentation-racionalitico`.

## 2. Jerarquía de fuentes

| Nivel | Tipo | Ejemplos | Uso |
|---|---|---|---|
| **A** | Primaria oficial RD | MEM, OC-SENI, CNE, SIE, EDE, BCRD, ONE, Hacienda/DIGEPRES, DGII, MICM, Presidencia, OPRET, MOPC, SCJ | Cita principal |
| **B** | Oficial internacional / multilateral | EIA, IEA, OPEC, IMF, World Bank, IDB, WHO, FRED, JAMA | Contraste o serie global |
| **C** | Academia / centro de investigación | INTEC, PUCMM, CEPAL, think tanks con metodología | Contexto o método |
| **D** | Prensa reputada | Listín Diario, Diario Libre, El Día, El Dinero, Acento, Reuters, AP | Solo contexto; no para cifras si existe A/B |
| **E** | Agregadores / blogs / Wikipedia / redes / IA | Datosmacro, Statista, Wikipedia, X, respuestas de IA | Nunca como cita; solo para orientar la búsqueda |

Regla: una cifra del deck se apoya en **A o B**. Si solo existe D, se marca como
“prensa” y se busca la fuente primaria que la nota menciona. Nunca se cita un
agregador como si fuera la fuente.

## 3. Flujo de investigación (7 pasos)

1. **Definir la afirmación.** Métrica, unidad, país, período, nominal/real,
   stock/flujo, año base. Escríbela antes de buscar.
2. **Buscar la fuente primaria.** Portal oficial → publicación → PDF/tabla.
3. **Verificar metadatos.** Organismo, título, fecha de publicación, período
   cubierto, fecha de corte, versión.
4. **Extraer el valor exacto.** Anota tabla, página, fila y columna. Copia la
   cifra tal como aparece; no redondees todavía.
5. **Contrastar.** Segunda fuente independiente o aritmética reproducible
   (suma, % del total, conversión de unidades).
6. **Clasificar confianza.** Alta / Media / Baja, con la razón.
7. **Escribir la ficha y actualizar `FUENTES.md`.** Después de eso, la lámina.

## 4. Reglas de datos que evitan el 90% de los errores

- **Unidad:** MW ≠ MWh ≠ GWh; US$ ≠ RD$; ¢/kWh ≠ RD$/kWh; barril ≠ galón.
- **Período:** año completo ≠ ene–ago ≠ ene–sep ≠ proyección. Escribe siempre
  el corte.
- **Nominal vs real:** no compares pesos de 2019 con pesos de 2026 sin deflactor
  o tipo de cambio explícito.
- **Stock vs flujo:** potencia instalada (MW) ≠ energía generada (GWh) ≠
  demanda (GWh) ≠ energía facturada (GWh).
- **Tipo de cambio:** fuente (BCRD), tipo (compra/venta/promedio) y fecha.
- **Redondeo:** no redondees antes de calcular; redondea al final y conserva la
  cifra sin redondear en la ficha.
- **Proyecciones:** marca `~`, `*` o “proyección”; explica el método.
- **Series distintas:** demanda SENI ≠ generación bruta ≠ consumo EIA ≠ energía
  facturada. No las mezcles.
- **Año base:** si una serie cambia de base, no la empalmes sin nota.
- **Población y cobertura:** no conviertas un % de clientes en un % de personas
  sin el denominador correcto.
- **Perímetro y denominador:** deuda consolidada (SPNF + BCRD bruto −
  intragubernamental) ≠ SPNF ≠ BCRD. Copia el ratio como lo publica la fuente y
  declara el PIB usado; si la fuente cambia la base del PIB, anota ambas cifras.
- **Promedios y ponderación:** promedio diario ≠ promedio simple de promedios
  mensuales; año parcial ≠ año completo. Usa la misma fórmula en numerador y
  denominador y conserva el valor alternativo en la ficha y el footnote.
- **Totales y subconjuntos:** un total de causas incluye todas; no atribuyas el
  total a una subcategoría ni conviertas «sin evidencia de reposición» en «cero
  reposiciones».
- **Estados de una cifra:** imputado ≠ decomisado ≠ inmovilizado ≠ confirmado;
  reportado ≠ liquidación auditada; indemnización al Estado ≠ indemnización a
  víctimas privadas. No sumes perímetros distintos.
- **Fechas procesales:** distingue auto de apertura, inicio de juicio,
  dispositivo, fallo y lectura íntegra; cuando una apelación está pendiente,
  indica la próxima fecha y no des el caso por cerrado.

## 5. Resolución de conflictos

1. Prioriza la fuente primaria sobre la secundaria.
2. Prioriza la publicación más reciente y la que declare metodología.
3. Si dos fuentes oficiales difieren, **no elijas en silencio**: anota ambas,
   explica la diferencia (universo, corte, metodología) y di cuál usa el deck.
4. Registra el conflicto en `FUENTES.md` §16 (Discrepancias y pendientes).
5. Si no se puede resolver, usa un rango y márcalo como tal.

## 6. Formato de ficha

Usa `references/plantilla-ficha.md`. Resumen:

```md
### [Tema] — [dato]
- **Afirmación:** …
- **Valor:** …
- **Unidad:** …
- **Período:** …
- **Corte:** …
- **Fuente:** [Nivel A/B] Organismo, *Título*, fecha, página/tabla.
- **URL:** …
- **Acceso:** 2026-11-28.
- **Cálculo:** fórmula, si es derivado.
- **Contraste:** segunda fuente o verificación aritmética.
- **Confianza:** Alta / Media / Baja — razón.
- **Nota:** caveats, revisiones, conflictos.
```

## 7. Fuentes oficiales

Catálogo con portales, qué publica cada uno y cada cuánto:
`references/fuentes-oficiales-rd.md`.

Incluye MEM, OC-SENI, CNE, SIE, EDE, BCRD, ONE, DIGEPRES, DGII, MICM,
Presidencia, OPRET, MOPC y SCJ, además de EIA, IEA, OPEC, IMF, World Bank, IDB,
WHO y FRED.

## 8. Búsqueda eficaz

- `site:mem.gob.do filetype:pdf "Informe de Desempeño" 2026`
- `site:bancentral.gov.do tipo de cambio 2019 promedio`
- `site:sie.gob.do resolución tarifa 2026`
- `site:eia.gov WTI annual average 2026`
- Busca el **título exacto** del informe, no solo el tema.
- Abre el PDF y lee la nota metodológica y la fecha de corte.
- Guarda la URL directa al PDF, no la portada del portal.
- Si la web oficial no carga, busca el mismo título en el dominio del organismo
  o en su cuenta oficial; no sustituyas por un blog.
- No cites un snippet de búsqueda: abre el documento y verifica la tabla.

### 8.1 Descarga y lectura de PDFs

```bash
mkdir -p /tmp/opencode/fuentes
curl -L --fail -o /tmp/opencode/fuentes/informe.pdf "<URL>"
pdftotext -layout /tmp/opencode/fuentes/informe.pdf - | less
```

- Usa `pdftotext -layout` para conservar columnas de tablas.
- Si el PDF es escaneado, busca la versión HTML o el boletín de datos abiertos.
- Anota la ruta local si la URL puede cambiar.
- Nunca transcribas una cifra de una imagen sin abrir el PDF y confirmar la
  tabla.

## 9. Frescura y actualización

- Antes de citar, verifica si hay una edición más nueva del mismo informe.
- Para 2026, distingue “ene–ago”, “ene–sep”, “ene–nov” y “proyección”.
- Si una serie se revisa, actualiza la ficha, `FUENTES.md` y todas las
  apariciones en el deck.
- Anota siempre la fecha de acceso.
- Guarda una copia local del PDF si la URL es inestable.
- Enlaza la ficha estable del informe (por ejemplo,
  `nationalacademies.org/publications/24928`), no un catálogo heredado que pueda
  desaparecer.
- Ejecuta `npm run sources:audit -- <deck>` después de tocar fuentes y
  `--urls` antes de emitir o una vez al trimestre. El auditor separa enlace
  muerto (404/410), portal que bloquea clientes automáticos (403/429), tiempo de
  espera y redirección a otro dominio.
- Si una URL muere: busca la fuente primaria que respalde la misma cifra,
  anota la diferencia si el valor cambió y actualiza `accessed`. Nunca dejes el
  enlace roto ni inventes una URL.
- Si la fuente es impresa y no tiene URL, declara `format: "print"` en el spec.
- `deck:issue` fija `nextReview` a 90 días de la emisión; `decks:due` y el
  auditor devuelven el deck a revisión al vencer.

## 10. Checklist

- [ ] La afirmación define métrica, unidad, período y geografía.
- [ ] La fuente es A o B; si es D, está justificado.
- [ ] El valor se copió de una tabla/página identificable.
- [ ] El corte está escrito.
- [ ] Hay contraste o cálculo reproducible.
- [ ] La confianza está clasificada.
- [ ] La ficha está en `FUENTES.md` o en `deck.json → sources`.
- [ ] Si el dato cambió, se actualizaron todas las láminas.
- [ ] La URL responde (o está marcada `format: "print"`) y es la ficha estable
      del documento, no un catálogo heredado.
- [ ] `npm run sources:audit -- <deck>` no reporta errores.

## 11. Errores frecuentes en este proyecto

- **12.8% (2019):** es demanda no cubierta / menos horas de luz al día, **no**
  clientes sin servicio.
- **“~70% recibe tarifa subsidiada”:** no hay publicación oficial 2026; la
  referencia más sólida es CDEEE 2016. No usar como dato duro.
- **Metro:** L1 US$762M + L2A US$813M en `FUENTES.md` vs L1 ~US$750M y L2 total
  ~US$2.3B (L2C US$506M) en fuentes recientes. Reconciliar antes de publicar.
- **Gasolina semanal:** hay vacíos feb–abr; no interpolar sin decirlo.
- **Pérdidas:** distingue MEM (energía comprada no facturada) de pérdida total
  (100% − CRI, incluye morosidad).
- **Compras vs generación vs demanda:** no son la misma serie.
- **Año 2026:** es año en curso; no lo presentes como año cerrado.

## 12. Integración con el deck

- Cada cifra publicada debe existir en `decks/001-sector-electrico/FUENTES.md` o
  en `deck.json → sources` de un deck generado.
- El guion (`decks/001-sector-electrico/guion.md`) dice en qué lámina vive cada cifra.
- La lámina final dice: “Todas las fuentes en la descripción.”
- Si una cifra cambia: primero la fuente, luego la lámina, luego el guion y
  todas sus repeticiones (tabla, gráfico, footnote, láminas relacionadas).
- En decks generados, la lámina declara `source`; el archivo público deriva sus
  chips de ahí, sin mantener `slides[]` a mano.
- No edites el deck desde esta skill; entrega la ficha y el cambio propuesto.

### 12.1 Flujo con un deck nuevo

1. La skill `dd-presentation-racionalitico` crea `<slug>/FUENTES.md` desde
   `references/fuentes-template.md`.
2. Investiga y completa una ficha por cifra **antes** de escribir el guion.
3. Cada ficha debe declarar las láminas donde vive la cifra; si la lámina
   cambia, actualiza la ficha.
4. El guion (`guion-template.md`) referencia la ficha (`F01`, `F02`, …) en cada
   fila.
5. Si una cifra no se puede verificar, el deck no la usa: se elimina o se
   marca como proyección con método explícito.

Regla de traspaso: la skill de investigación no escribe copy ni diseño; entrega
fichas verificables y el deck las convierte en láminas.
