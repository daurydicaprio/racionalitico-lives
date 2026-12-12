# Fuentes — plantilla y convenciones

> **Documento derivado.** En el pipeline oficial, `FUENTES.md` se genera desde
> `deck.json → sources` con `build-deck.mjs`; no se edita a mano. Esta plantilla
> queda como referencia de campos y para el deck canónico, que no usa el
> pipeline.
>
> La regla es simple: **sin fuente, no hay dato**. Una cifra, una ficha.

## 0. Regla de oro

Toda cifra publicada debe poder responder:

1. ¿Quién la publica?
2. ¿Qué mide exactamente?
3. ¿En qué unidad?
4. ¿Qué período y geografía?
5. ¿Cuál es la fecha de corte y de acceso?
6. ¿Qué fórmula o tabla la produce?
7. ¿Qué confianza merece?
8. ¿En qué láminas aparece?

Si falta una respuesta, la cifra no entra al deck.

## 1. Estructura de `FUENTES.md`

```markdown
# FUENTES — {{TÍTULO}}

## Metadatos
- Última actualización: {{AAAA-MM-DD}}
- Moneda: {{RD$/US$}}
- Tipo de cambio: {{VALOR}} ({{FUENTE}}, {{FECHA}})
- Período base: {{...}}
- Convenciones: `~` aproximado; `*` proyectado; `pp` puntos porcentuales.

## Índice de fichas
| # | Tema | Dato | Láminas |
|---|---|---|---|
| F01 | {{TEMA}} | {{DATO}} | {{N}} |
...

## Fichas
### F01 — {{TEMA}} · {{DATO}}

| Campo | Valor |
|---|---|
| Métrica | {{QUÉ_MIDE}} |
| Valor | {{VALOR}} |
| Unidad | {{UNIDAD}} |
| Período | {{PERÍODO}} |
| Geografía | {{PAÍS/REGIÓN}} |
| Fuente | {{ORGANISMO}}, {{TÍTULO}} |
| Tipo | A / B / C / D |
| Corte | {{FECHA_CORTE}} |
| Acceso | {{FECHA_ACCESO}} |
| URL / archivo | {{URL_O_RUTA}} |
| Fórmula | {{CÁLCULO_REPRODUCIBLE}} |
| Confianza | Alta / Media / Baja |
| Láminas | {{N, N}} |
| Nota | {{ADVERTENCIA}} |
```

## 2. Ficha completa (ejemplo)

### F01 — Abastecimiento · 2019

| Campo | Valor |
|---|---|
| Métrica | % de la demanda cubierta por el sistema |
| Valor | 87.2% |
| Unidad | % |
| Período | 2019, año completo |
| Geografía | República Dominicana, SENI |
| Fuente | MEM, *Informe de Desempeño de las Empresas Eléctricas Estatales* |
| Tipo | A |
| Corte | 2019 |
| Acceso | 2026-11-25 |
| URL / archivo | `{{URL}}` |
| Fórmula | 100% − 12.8% de demanda no cubierta |
| Confianza | Alta |
| Láminas | 08, 09, 14 |
| Nota | 12.8% = demanda no cubierta / menos horas de luz, **no** clientes sin servicio. |

## 2b. Fichas para una serie mensual

Cuando la lámina es `monthly` (precio, subsidio, volumen), separa las fuentes:

| Ficha | Qué respalda | Campos críticos |
|---|---|---|
| Volumen mensual | Galones por mes | Organismo (DGII), archivo/año, unidad, meses observados vs proyectados, fórmula de proyección, confianza. |
| Precios oficiales | Precio de surtidor por octanaje | MICM, aviso semanal, semana de referencia elegida, vigencia, precio regular/premium. |
| Apoyo por galón | Subsidio unitario | MICM, nota o aviso, semana, monto regular/premium, si es publicado o estimado. |
| Cuenta fiscal | Subsidio total y acumulado | MICM, acumulados, asignación mensual estimada, reconciliación, alcance “todos los combustibles”. |

Regla: la ficha de volumen no respalda el subsidio, y la de subsidio no respalda
los galones. Si la tabla multiplica o divide dos fuentes, la fórmula va en la
ficha y en el `footnote`.

## 3. Escala de confianza

| Tipo | Definición | Uso |
|---|---|---|
| A | Organismo oficial, dato primario, tabla identificable. | Dato duro. |
| B | Organismo oficial con agregación o cálculo propio reproducible. | Dato duro con footnote. |
| C | Prensa seria que cita fuente oficial; secundario. | Contexto, no tesis. |
| D | Estimación, proyección o fuente no verificable. | Solo con marcador y advertencia. |

Regla: la tesis no puede descansar en C o D.

## 4. Conflictos

Cuando dos fuentes discrepan:

1. No promedies sin decirlo.
2. Escribe ambas cifras y la diferencia.
3. Elige la de mayor jerarquía (A > B > C > D).
4. Si el conflicto es material, deja una nota en el deck y en `audit.md`.
5. Nunca presentes una proyección como dato observado.

Formato:

```markdown
> **Conflicto:** Metro L1/L2. `FUENTES.md` usa L1 US$762M + L2A US$813M =
> US$1,575M; prensa reciente cita L1 ~US$750M y L2 total ~US$2.3B (L2C
> US$506M). Pendiente reconciliar antes de publicar.
```

## 5. Proyecciones y marcadores

- `~` aproximado o redondeado.
- `*` proyectado; explicar el método en el footnote.
- `pp` puntos porcentuales, no porcentaje.
- `M` millones; `B` miles de millones (mil millones).
- Escribir el período exacto: “ene–ago 2026”, no “2026”.

## 6. Trazabilidad en el deck

- Cada lámina con cifras lleva footnote.
- La lámina final dice: “Todas las fuentes en la descripción.”
- El guion indica la ficha (`F01`) de cada cifra.
- Si una cifra cambia: primero la fuente, luego la lámina, luego el guion y
  todas sus repeticiones.
- En decks generados, el archivo público deriva los chips de `slide.source`; no
  hay que mantener `slides[]` a mano salvo para forzar una lámina.

## 6b. Mantenimiento de la fuente y su URL

```bash
npm run sources:audit -- <deck>          # estructura y frescura, sin red
npm run sources:audit -- <deck> --urls   # comprueba cada URL única
```

El auditor revisa IDs duplicados, fuentes citadas que no existen, láminas fuera
de rango, campos faltantes, accesos mayores a `--max-age` (365 días), fuentes sin
uso y `nextReview` vencido. Con `--urls` distingue enlace muerto (404/410),
portal que bloquea clientes automáticos (403/429), tiempo de espera y
redirección a otro dominio.

Reglas:

- Una URL muerta se sustituye por la fuente primaria; si la cifra cambió, se
  anota la diferencia y se actualiza `accessed`.
- Se enlaza la ficha estable del informe, no un catálogo heredado.
- Una fuente impresa sin URL declara `format: "print"` y no cuenta como
  faltante.
- `deck:issue` fija `nextReview` a 90 días (`--next-review` para cambiarlo).

## 7. Checklist de fuentes

- [ ] Cada cifra visible tiene ficha.
- [ ] Cada ficha tiene métrica, unidad, período y geografía.
- [ ] Cada ficha tiene corte y acceso.
- [ ] Cada ficha tiene URL o archivo local; si es impresa, `format: "print"`.
- [ ] La URL es la ficha estable del documento y responde.
- [ ] Las fórmulas son reproducibles.
- [ ] Las proyecciones están marcadas.
- [ ] Los conflictos están documentados.
- [ ] Las láminas citadas existen y coinciden con `slide.source`.
- [ ] No hay cifras “de memoria”.
- [ ] La tesis no depende de fuentes C/D.
- [ ] `sources:audit` no reporta errores.

## 8. Errores frecuentes

- **Unidad equivocada:** kWh vs GWh vs MW; RD$ vs US$; % vs pp.
- **Período equivocado:** año completo vs ene–ago; cierre vs promedio.
- **Geografía equivocada:** país vs región vs sistema interconectado.
- **Doble conteo:** compras vs generación vs demanda.
- **Proyección como hecho:** 2026 en curso no es año cerrado.
- **Redondeo inconsistente:** una lámina dice 98,132.8M y otra 98B sin avisar.
- **Fuente secundaria como primaria:** prensa citando informe vs informe.
- **Cifra sin corte:** “hoy” no es una fecha.
