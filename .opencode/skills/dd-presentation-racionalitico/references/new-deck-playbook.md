# Playbook — crear un deck Racionalítico desde cero

Objetivo: pasar de un tema nuevo a un deck de 40–47 láminas, offline, con la
misma calidad narrativa, visual y de fuentes que el deck de sector eléctrico.

El pipeline es **`deck.json` → HTML + guion + fuentes**. No se copian las
láminas del canónico ni se edita el HTML a mano.

Tiempo realista: 2–4 días de investigación + 1–2 días de guion + 1 día de build
y QA. No empieces por el HTML; empieza por la tesis y las fuentes.

> Los comandos se ejecutan desde la raíz de `racionalitico-lives/`. También
> existen los atajos `npm run deck:new`, `deck:build`, `deck:check` y `deck:qa`.

---

## 0. Resultado esperado

- Carpeta `decks/00X-<slug>/` con:
  - `deck.json` — fuente única de verdad: metadata, fuentes y láminas.
  - `racionalitico-<slug>.html` — deck único, generado.
  - `guion.md` — hoja de rodaje, generada.
  - `FUENTES.md` — ledger de fuentes, generado.
  - `README.md` e `HISTORIAL.md` — ficha y ciclo de vida, generados.
  - `data/raw/`, `data/processed/`, `data/notes/` — evidencia.
- 40–47 láminas, 6 actos, apertura fija 01–06.
- Un archivo, sin red, sin build en producción.
- QA a 1920×1080 y 1366×768, dark/light, sin overflow.
- Animaciones sutiles, un bucle por lámina como máximo, `A` para pausar.
- Fecha de emisión planeada y estado en `meta`, no en las láminas.

---

## 1. Decidir el tema (30 min)

Escribe tres frases antes de tocar nada:

1. **Tema:** “Este deck trata de ______.”
2. **Tesis:** “El dato que vence al relato es ______.”
3. **Promesa:** “Al final, el público debe entender ______ y decidir ______.”

Si la tesis necesita dos oraciones, todavía no está lista.

### Criterios de un buen tema

- Hay una cifra central que se puede verificar.
- Hay un relato público que se puede contrastar con datos.
- Hay un costo de oportunidad (qué se dejó de hacer).
- Hay una decisión o prescripción al final.
- Existen fuentes oficiales con período y unidad.

Si falta cualquiera de los cuatro primeros, el deck será una colección de
láminas, no una presentación.

---

## 2. Escribir la narrativa (2–4 h)

Usa `narrative.md` como molde. Define:

- Audiencia y postura.
- Seis actos:
  1. **Base** — qué es normal o cuál es el punto de partida.
  2. **Quiebre** — qué cambió y cuándo.
  3. **Contexto** — qué presiones externas explican el quiebre.
  4. **Costo** — cuánto costó, en dinero, pérdidas o tiempo.
  5. **Costo de oportunidad** — qué se dejó de hacer con ese dinero.
  6. **Prescripción** — qué haría un racionalista.
- Recursos retóricos: contraste, contrafactual, equivalencia física, timeline.
- Riesgos: monocausalidad, proyecciones como hechos, cifras que no cuadran.
- Cues de animación para las pausas.

Salida: un documento de 1–2 páginas. No escribas láminas todavía.

---

## 3. Construir la base de fuentes (1–2 días)

Antes del guion, reúne las 10–20 cifras que sostienen la tesis. Usa la skill
`investigacion-fuentes` y registra cada ficha directamente en
`deck.json → sources`.

Cada ficha debe incluir: `id`, organización, título, URL, período, corte,
acceso, unidad, geografía, fórmula y confianza (A/B/C/D).

Regla: **una cifra, una ficha**. Si una cifra no tiene fuente, no entra. Si dos
fuentes discrepan, documenta el conflicto en `notes` y elige una con criterio
explícito.

`build-deck.mjs` convierte `sources` en `FUENTES.md` y valida que cada
`slide.source` apunte a un `id` existente.

---

## 4. Escribir el guion dentro del spec (1–2 días)

En el pipeline, el guion **es** `deck.json`. Cada lámina lleva los campos que
antes vivían en la tabla de `guion-template.md`:

- `key` y `title`.
- `objective` en una frase.
- `copy` exacto (titular, subtítulo, líneas, datos del renderer).
- `data` visible con unidad y período.
- `visual` y receta.
- `animation` (entrada + bucle).
- `source` y/o `footnote`.
- `duration` objetivo.

`build-deck.mjs` deriva de ahí `guion.md`; no escribas el Markdown a mano.

### Regla de las 40–47 láminas

No improvises la estructura. Adapta este blueprint al tema:

| Bloque | Láminas | Función |
|---|---|---|
| Apertura fija | 01–06 | tema, tesis, método, Toy' Jalto, mentira, posverdad |
| Base y método | 07–10 | unidades, ejemplo, siglas |
| Quiebre | 11–16 | tabla base, vaso, timeline, dilema, comparación, crecimiento |
| Contexto | 17–23 | isla, complejidad, obra, emergencia, tabla, matriz, corrupción |
| Costo | 24–32 | épocas, precio, factura, consumo, dólar, petróleo, pérdidas, combustibles |
| Costo de oportunidad | 33–39 | presiones, subsidio, amortiguar, PIB, obras, reclamos, analogía |
| Decisión y cierre | 40–47 | reflexión, Metro, focalización, 3 EDE, ley fiscal, CTA, marca, fuentes |

Las láminas 01–06 no se adaptan al tema: se copian del canónico. Solo la 01
cambia de tema y período. El resto del deck sigue el patrón **titular → una
bajada de una línea → datos → footnote**. No intercaldes un segundo párrafo
después del gráfico; si la lectura es esencial, va en la bajada o en el titular.

Si el tema no necesita una lámina, fusiónala; si necesita otra, añádela. Mantén
una idea por lámina y un `key` único (nunca `t`, `b`, `f`, `m`, `a`).

### Renderers disponibles

`cover`, `thesis`, `statement`, `panel`, `metrics`, `table`, `monthly`, `hbars`,
`bars`, `timeline`, `line`, `step`, `sharebar`, `stackbar`, `waterfall`, `dots`,
`ranges`, `heatmap`, `stack`, `donut`, `circles`, `closing`, `sources`, `raw`.

El detalle de campos de cada uno está en `deck-spec.md`; la tabla de decisión
por pregunta, en `chart-library.md`. Si un componente no existe, primero nace en
el canónico, luego se añade como renderer y se documenta en ambos archivos.

---

## 5. Elegir el sistema visual (1 h)

No inventes un sistema nuevo. El build reutiliza el CSS y el JS del deck
canónico; tú solo eliges:

- Tema inicial (`light` o `dark`).
- Composición de cada lámina (qué renderer y qué jerarquía).
- Qué dato merece acento y qué bucle.

Consulta `design-system.md` para tokens, componentes y animación. No escribas
estilos nuevos dentro de `deck.json`.

---

## 6. Construir el deck (1 día)

### 6.1 Crear la carpeta y el spec

```bash
npm run deck:new -- salud "Racionalítico — Salud RD (2019–2026)" \
  --period "2019–2026" --emission 2026-12-17 --status draft
```

Crea `decks/00X-salud/deck.json` con 9 láminas de arranque, metadata de ciclo
de vida (`number`, `status`, `version`, `emission`, `history`), `data/`,
`README.md` y construye un primer HTML. Es un esqueleto: avisa que el deck aún
no está completo.

### 6.2 Completar `deck.json`

Orden recomendado:

1. `meta`: número, estado, versión, fechas, emisión y próxima revisión.
2. `title`, `shortTitle`, `subtitle`, `theme`, `footer`.
3. `acts` con los rangos reales.
4. `sources` con las fichas verificadas.
5. `slides`: apertura, evidencia, cierre.

Para cada lámina:

- Elige el `type` y escribe solo su `copy`.
- Usa `**texto**` para acento rojo, `***texto***` para dato grande y `\n` para
  salto de línea.
- Añade `source` o `footnote` a toda lámina con cifras.
- Para una serie mensual de precio/subsidio/volumen usa `monthly`, no `raw`.
- No pegues HTML salvo en `type: "raw"`.

### 6.3 Reconstruir

```bash
node .opencode/skills/dd-presentation-racionalitico/scripts/build-deck.mjs salud
```

Regenera `racionalitico-salud.html`, `guion.md` y `FUENTES.md`. El contador, el
modal de atajos y los rangos se recalculan desde el spec: no los edites a mano.

### 6.4 Animación

- La entrada estándar viene del shell; no hay que declararla por lámina.
- El bucle se activa con opciones del renderer (`loop` en `hbars`, etc.).
- Si necesitas un movimiento nuevo, documéntalo en `design-system.md` §7.6 y
  añádelo al canónico antes de usarlo.

---

## 7. QA (medio día)

1. `node .opencode/skills/dd-presentation-racionalitico/scripts/check-deck.mjs salud/racionalitico-salud.html`
   — valida contra `deck.json`, teclas, contador, modal, `goTo(0)` y fuentes.
2. `node .opencode/skills/dd-presentation-racionalitico/scripts/qa-deck.mjs salud/racionalitico-salud.html --shots 1,4,last`
   — overflow y capturas en 1366×768 y 1920×1080, dark y light.
3. Revisa las capturas:
   - overflow y recortes;
   - contraste;
   - fondo a sangre;
   - cifras finales;
   - bucle sutil;
   - `A` pausa;
   - reduced motion;
   - teclas;
   - contador y modal;
   - footnotes y fuentes.
4. Abre con `file://` y sin internet.
5. Revisa la consola.

---

## 8. Publicar

- Sirve con `Cache-Control: no-store`.
- Para iPad, usa LAN o Tailscale; no `file://`.
- La lámina final dice: “Todas las fuentes en la descripción.”
- Guarda una copia del PDF de fuentes si la URL es inestable.

---

## 9. Checklist de arranque

- [ ] Tesis en una frase.
- [ ] Audiencia y promesa definidas.
- [ ] 6 actos.
- [ ] Apertura fija 02–06 copiada del canónico, sin footlines.
- [ ] 10–20 fichas en `sources`.
- [ ] 40–47 láminas en `slides`, con `key` única.
- [ ] Blueprint adaptado.
- [ ] Cada bajada en una línea (≤140 caracteres, y que quepa a 1366×768).
- [ ] Sin `copy.note` ni `copy.insight` después del gráfico.
- [ ] Footnotes de una línea (≤110 caracteres), con URL en `FUENTES.md`.
- [ ] Fecha de emisión planeada en `meta.emission.planned`, no en las láminas.
- [ ] `deck:new` ejecutado.
- [ ] `deck.json` completo.
- [ ] `deck:build` sin errores.
- [ ] `guion.md`, `FUENTES.md`, `README.md` e `HISTORIAL.md` revisados.
- [ ] Animación mapeada y un bucle por lámina como máximo.
- [ ] `deck:check` sin errores.
- [ ] `deck:qa` sin overflow.
- [ ] `title:audit` sin hallazgos graves.
- [ ] `file://` sin red.
- [ ] Sin errores de consola.

---

## 10. Errores que arruinan un deck nuevo

1. **Empezar por el HTML.** El diseño no arregla una tesis débil.
2. **Inventar cifras.** Una cifra sin fuente contamina todo el deck.
3. **Copiar las 54 láminas del canónico.** El pipeline genera láminas desde el
   spec; el canónico solo aporta CSS, JS y chrome.
4. **Meter dos ideas por lámina.** El público lee una, no dos.
5. **Animar todo.** El movimiento pierde significado si compite consigo mismo.
6. **Olvidar el footnote.** La trazabilidad es parte del diseño.
7. **Intercalar un segundo párrafo después del gráfico.** Titular → una bajada →
   datos → fuente. La nota que sobra se funde o se elimina.
8. **Poner un footline decorativo en la apertura.** Las láminas 01–06 no llevan
   microcopy; si no informa una cifra, no va.
9. **No probar 1366×768.** La mitad de los proyectores viven ahí.
10. **Dejar un `goTo(N)` de QA.** El deck debe abrir en portada.
11. **No probar reduced motion.** Un bucle infinito sin pausa es un problema de
   accesibilidad.
12. **No actualizar la skill.** Si mejoras algo genérico, vuelve al canónico y al
    renderer correspondiente.
