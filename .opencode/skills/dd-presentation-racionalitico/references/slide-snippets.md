# Snippets de láminas

Fragmentos listos para copiar. Reemplaza `{{...}}` y conserva las clases. El CSS
y el JS viven en el shell canónico; no los dupliques dentro de una lámina.

## 0. Esqueleto de una lámina

```html
<!-- {{N}} · {{NOMBRE}} -->
<section class="slide" data-key="{{K}}" data-title="{{TÍTULO_INTERNO}}">
  <div class="stage">
    <h2 class="title anim">{{TITULAR}}</h2>
    <p class="sub anim d1">{{CONTEXTO_EN_UNA_LÍNEA}}</p>
    <!-- componente -->
    <p class="footnote anim d2">{{FUENTE}}.</p>
  </div>
</section>
```

- `data-key`: un carácter único; nunca `t`, `b`, `f`, `m`, `a`.
- `data-title`: nombre corto para el mapa y los dots.
- **Patrón de lectura:** titular → una bajada → datos → fuente. No agregues un
  segundo párrafo (`copy.note` / `copy.insight`) después del gráfico; funde lo
  importante con la bajada y manda el detalle a `FUENTES.md`.
- `.stage--data`: título y contenido comparten eje izquierdo (tablas, barras,
  timelines). `.stage--ed`: variante editorial para láminas densas.
- `.slide--stmt`: lámina de declaración.
- `.slide--panel`: fondo de acento a sangre.

## 1. Portada

```html
<section class="slide" data-key="1" data-title="Portada">
  <div class="stage">
    <h1 class="hero anim">{{TEMA}}<br />{{SUBTEMA}} <span class="accent">{{ACENTO}}</span></h1>
    <p class="sub anim d1">{{PERÍODO}}</p>
    <div class="red-rule anim d2"></div>
  </div>
</section>
```

## 2. Tesis (texto + logo)

```html
<section class="slide" data-key="2" data-title="Tesis">
  <div class="stage stage--ed">
    <div class="thesis-grid">
      <div class="thesis-copy">
        <div class="hero anim" style="line-height: 1;">{{LÍNEA_1}}</div>
        <div class="hero anim d1" style="line-height: 1;">{{LÍNEA_2}}</div>
        <div class="hero anim d2" style="line-height: 1;"><span class="accent">{{LÍNEA_3}}</span></div>
      </div>
      <div class="thesis-mark-wrap anim d2">
        <img class="thesis-mark thesis-mark--dark" src="{{DATA_URI}}" alt="" aria-hidden="true" />
        <img class="thesis-mark thesis-mark--light" src="{{DATA_URI}}" alt="" aria-hidden="true" />
      </div>
    </div>
  </div>
</section>
```

## 3. Método (statement)

```html
<section class="slide slide--stmt" data-key="~" data-title="Método">
  <div class="stmt">
    <div class="stmt-lines anim">
      <span class="dim">{{LÍNEA_1}}</span>
      <span>{{LÍNEA_2}}</span>
      <span class="red">{{LÍNEA_3}}</span>
    </div>
  </div>
</section>
```

Sin `stmt-foot`: la apertura 02–07 no lleva remate ni footline.

## 3a. ¿Qué es la verdad? (fija 04)

Lámina constante de todas las presentaciones. Panel de acento a sangre
completa: rojo con tinta negra en oscuro, negro con tinta blanca en claro. El
copy no se adapta al tema.

```html
<section class="slide slide--truth" data-key="¿" data-title="¿Qué es la verdad?">
  <div class="truth">
    <div class="truth-mark anim" aria-hidden="true">“</div>
    <div class="truth-main">
      <h2 class="truth-title anim d1">¿Qué es la verdad?</h2>
      <p class="truth-quote anim d1">No hay hechos sin mirada.</p>
      <p class="truth-body anim d2">Lo que diría Nietzsche: para él, el “dato” no habla por sí solo. Alguien decidió qué medir, cómo medirlo, qué dejar fuera y cómo presentarlo. Por eso, incluso un dato estadístico ya lleva dentro una interpretación previa. No hay hechos, solo interpretaciones; no es que todo valga igual: es que toda cifra tiene un marco.</p>
      <p class="truth-close anim d3">Verifica, compara y decide.</p>
    </div>
    <p class="truth-foot anim d4">Friedrich Nietzsche, fragmentos póstumos (1886–1888).</p>
  </div>
</section>
```

En `deck.json` es `type: "truth"`. `goTo()` activa `body.on-accent` también
para `.slide--truth`; el chrome y el logo se invierten con el panel. `.truth`
centra el bloque sin `padding-bottom` asimétrico y la comilla arranca debajo
del topbar; el pie se ancla al área segura de 64 px.

## 3b. Toy' Jalto y posverdad (fijas 05–07)

Estas tres láminas se copian del canónico sin cambios de copy ni de layout. En
`deck.json` son `type: "toy"` con `variant: "manifesto"`, `"lie"` y
`"posttruth"`. No llevan rojo, kicker ni footline, y se invierten con el tema.
El copy canónico vive en `decks/001-sector-electrico/racionalitico-sector-electrico.html`
(láminas 05–07) y en `decks/005-muertes-accion-policial-rd/deck.json`; no lo reescribas
por tema.

## 4. Tabla maestra

```html
<section class="slide" data-key="3" data-title="Tabla maestra">
  <div class="stage">
    <h2 class="title anim">{{LECTURA}}</h2>
    <table class="data-table anim d1">
      <thead>
        <tr><th>{{COL_1}}</th><th>{{COL_2}}</th><th>{{COL_3}}</th></tr>
      </thead>
      <tbody>
        <tr><td>{{...}}</td><td>{{...}}</td><td>{{...}}</td></tr>
      </tbody>
    </table>
    <p class="footnote anim d2">{{FUENTE}}.</p>
  </div>
</section>
```

- Para una columna de texto, usa `{ "label": "Evento", "align": "left" }` en
  `columns`; el resto queda a la derecha.
- Serie anual larga: 10 filas, una fila `highlight` para el año de corte y
  `2026*` con el período parcial explicado en el footnote.

## 4b. Mapa de cuellos con países

```html
<div class="choke-map">
  <svg viewBox="0 0 1000 420" preserveAspectRatio="xMidYMid meet">
    <g class="choke-map__land"><path d="…" /></g>
    <g class="choke-countries">
      <g class="choke-country">
        <line class="choke-country__leader" x1="625" y1="177" x2="617" y2="185" />
        <circle class="choke-country__dot" cx="625" cy="177" r="2.2" />
        <text class="choke-country__label" x="617" y="185" text-anchor="end">Arabia Saudita</text>
      </g>
    </g>
    <g class="choke-points">
      <g class="choke-point choke-point--accent" transform="translate(657 170)">
        <circle class="choke-point__ping" r="13" />
        <circle class="choke-point__dot" r="13" />
        <text class="choke-point__num" y="0.5">2</text>
      </g>
    </g>
    <g class="choke-home" transform="translate(306 194)">
      <circle class="choke-home__ring" r="4.6" />
      <circle class="choke-home__dot" r="3.1" />
      <text class="choke-home__label" x="9" y="3">RD</text>
    </g>
  </svg>
</div>
```

- Los países van debajo de los cuellos; `leader` solo si la etiqueta se separa.
- `home` es el único bucle; el ping del cuello acento es de una pasada.

## 4c. Tabla mensual de precio y subsidio

No se escribe HTML: se usa `type: "monthly"`. El renderer produce el `thead` de
dos niveles, las 12 filas, la fila de total y el remate.

```json
{
  "type": "monthly",
  "copy": {
    "title": "La gasolina mes a mes: **lo que costó no pagarla.**",
    "sub": "Precio oficial, precio sin subsidio y subsidio por galón.",
    "groups": [
      {
        "label": "Precio oficial",
        "unit": "RD$/gal",
        "columns": [
          { "key": "officialRegular", "label": "Regular" },
          { "key": "officialPremium", "label": "Premium" }
        ]
      },
      {
        "label": "Cuenta fiscal · todos los combustibles",
        "columns": [
          { "key": "gallons", "label": "Galones", "sub": "millones · DGII" },
          { "key": "monthly", "label": "Subsidio del mes", "sub": "RD$M" }
        ]
      }
    ],
    "months": [
      { "month": "Sep", "officialRegular": "317.50", "officialPremium": "353.10", "gallons": "150.2", "monthly": "5,200" },
      { "month": "Oct", "officialRegular": "317.50", "officialPremium": "358.10", "gallons": "182.5", "monthly": "8,400", "peak": true }
    ],
    "total": { "label": "Total 2026", "values": { "gallons": "1,977.9*", "monthly": "47,895*" } },
    "insight": "Octubre: la regular debía costar ***RD$373.15***."
  },
  "validation": { "vary": ["gallons"] }
}
```

- Cada `key` de columna debe existir en cada mes (o en `month.values`).
- `peak`, `projected` y `now` activan las clases `is-peak`, `is-proj` e `is-now`.
- `checks` y `validation` no se dibujan: los usa `check-deck.mjs` para frenar
  aritmética mala o una columna de volumen que no varía.
- El CSS `.fuel-monthly` / `.fuel-table` vive en el shell canónico.

## 5. Barras horizontales (HTML)

```html
<div class="hbars anim d1">
  <div class="hbar">
    <div class="hbar-label">{{ETIQUETA}}<small>{{SUBTÍTULO}}</small></div>
    <div class="hbar-track">
      <div class="hbar-fill hbar-fill--accent" style="width: {{PCT}}%; --d: .05s;"></div>
    </div>
    <div class="hbar-val">{{VALOR}}<span class="delta">{{DELTA}}</span></div>
  </div>
  <div class="hbar">
    <div class="hbar-label">{{ETIQUETA}}<small>{{SUBTÍTULO}}</small></div>
    <div class="hbar-track">
      <div class="hbar-fill" style="width: {{PCT}}%; --d: .2s;"></div>
    </div>
    <div class="hbar-val">{{VALOR}}</div>
  </div>
</div>
```

- `--d` escala la entrada; no lo pongas en el contenedor.
- El ancho es el dato; el valor siempre va escrito.
- Para un bucle de foco: añade `loop-glow` y `--delay: 1.8s` a **una** barra.

## 6. Barras SVG con stagger

```html
<svg viewBox="0 0 800 260" width="100%" height="auto">
  <rect class="svg-hbar" x="0" y="12" width="{{W}}" height="44" rx="4"
        fill="var(--elevated)" style="--d: .05s;"/>
  <rect class="svg-hbar" x="0" y="72" width="{{W}}" height="44" rx="4"
        fill="var(--accent)" style="--d: .2s;"/>
  <rect class="svg-hbar" x="0" y="132" width="{{W}}" height="44" rx="4"
        fill="var(--text)" style="--d: .35s;"/>
</svg>
```

- `transform-box: fill-box` hace que cada barra crezca desde su propia base.
- No animar el `width`; se anima `scaleX`.

## 7. Timeline de puntos con anillo final

```html
<svg viewBox="0 0 800 165" width="100%" height="auto">
  <line x1="76" y1="70" x2="724" y2="70" stroke="var(--border)" stroke-width="3"/>

  <circle class="anim-pop" style="--d: .05s;" cx="95" cy="70" r="8" fill="var(--muted)"/>
  <text x="95" y="42" text-anchor="middle" fill="var(--muted)" font-size="13" font-weight="800" class="mono">{{FECHA_1}}</text>
  <text x="95" y="106" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700">{{HITO_1}}</text>

  <circle class="anim-pop" style="--d: .15s;" cx="305" cy="70" r="8" fill="var(--text)"/>
  <text x="305" y="42" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="800" class="mono">{{FECHA_2}}</text>
  <text x="305" y="106" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700">{{HITO_2}}</text>

  <circle class="anim-pop" style="--d: .25s;" cx="505" cy="70" r="8" fill="var(--text)"/>
  <text x="505" y="42" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="800" class="mono">{{FECHA_3}}</text>
  <text x="505" y="106" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700">{{HITO_3}}</text>

  <circle class="pulse-ring" style="--delay: 1.3s;" cx="705" cy="70" r="10"
          fill="none" stroke="var(--accent)" stroke-width="1.6"/>
  <circle class="anim-pop" style="--d: .35s;" cx="705" cy="70" r="10" fill="var(--accent)"/>
  <text x="705" y="42" text-anchor="middle" fill="var(--accent)" font-size="13" font-weight="900" class="mono">{{FECHA_FINAL}}</text>
  <text x="705" y="106" text-anchor="middle" fill="var(--accent)" font-size="14" font-weight="800">{{HITO_FINAL}}</text>
</svg>
```

Si dos hitos caen cerca, acorta el hecho («Unidad 1», «Unidad 2») antes que
reducir la letra o apilar etiquetas largas. El detalle va en la fecha, el
`aria-label` o una segunda fila.

## 7b. Comparación de pérdida y choques

```html
<div class="blame-grid">
  <div>
    <div class="blame-label">Pérdida total · 100% − CRI · escala 0–50%</div>
    <div class="loss-row">
      <div class="loss-year">2019<em>PLD</em></div>
      <div class="loss-track"><i style="width: 59.2%; --d: .1s;"></i></div>
      <div class="loss-val">29.6%</div>
    </div>
    <div class="loss-row">
      <div class="loss-year">2020<em>PLD saliente</em></div>
      <div class="loss-track"><i style="width: 73.6%; --d: .2s;"></i></div>
      <div class="loss-val">36.8%</div>
    </div>
    <div class="loss-row">
      <div class="loss-year">2026<em>PRM</em></div>
      <div class="loss-track"><i style="width: 84%; --d: .3s;"></i></div>
      <div class="loss-val">42.0%</div>
    </div>
    <p class="blame-note">{{LECTURA_DE_LA_TENDENCIA}}</p>
  </div>
  <div class="blame-side">
    <div>
      <div class="blame-label">Abastecimiento</div>
      <div class="supply-flow"><span>{{V1}}</span><b>→</b><span>{{V2}}</span><b>→</b><span>{{V3}}</span></div>
      <p class="blame-note">{{CONTRASTE}}</p>
    </div>
    <div>
      <div class="blame-label">Cuatro choques externos</div>
      <ul class="shock-list">
        <li><span>2020</span>{{CHOQUE_1}}</li>
        <li><span>2022</span>{{CHOQUE_2}}</li>
        <li><span>2025</span>{{CHOQUE_3}}</li>
        <li><span>2026</span>{{CHOQUE_4}}</li>
      </ul>
    </div>
  </div>
</div>
```

La barra declara su escala en `.blame-label`; no se mezclan métricas en la
misma barra. El año y el gobierno van en `.loss-year`.

## 8. Línea con trazo y punto final

```html
<svg viewBox="0 0 800 240" width="100%" height="auto">
  <line x1="50" y1="195" x2="750" y2="195" stroke="var(--border)"/>
  <polyline class="svg-line" fill="none" stroke="var(--text)" stroke-width="4"
    stroke-linecap="round" stroke-linejoin="round"
    points="{{X1,Y1 X2,Y2 ...}}"/>

  <circle cx="{{X1}}" cy="{{Y1}}" r="5" fill="var(--text)"/>
  <!-- ... puntos intermedios ... -->

  <circle class="pulse-ring" style="--delay: 1.9s;" cx="{{XN}}" cy="{{YN}}" r="6"
          fill="none" stroke="var(--accent)" stroke-width="1.6"/>
  <circle class="anim-pop" style="--d: 1.05s;" cx="{{XN}}" cy="{{YN}}" r="6" fill="var(--accent)"/>
</svg>
```

- La línea se dibuja con `stroke-dashoffset`; no pongas `stroke-dasharray` inline.
- El punto final aparece al terminar el trazo (delay ~1.05 s).
- El anillo late después (delay ~1.9 s).

## 9. Donas

```html
<svg viewBox="0 0 150 150" width="116" height="116">
  <circle cx="75" cy="75" r="60" fill="none" stroke="var(--elevated)" stroke-width="14"/>
  <circle class="donut-seg" style="--len: {{ARCO}}; --d: .15s;"
    cx="75" cy="75" r="60" fill="none" stroke="var(--accent)" stroke-width="14"
    stroke-dasharray="{{ARCO}} 377" stroke-linecap="round"
    transform="rotate(-90 75 75)"/>
  <text x="75" y="82" text-anchor="middle" fill="var(--accent)"
    font-size="26" font-weight="900" class="mono">{{PCT}}%</text>
</svg>
```

- Circunferencia base: 377 (`2π × 60`).
- `--len` = 377 × porcentaje / 100.
- El arco se dibuja de 0 a `--len`.

## 10. Vaso del abastecimiento

```html
<div class="glass">
  <div class="glass-era">{{ÉPOCA}}</div>
  <div style="width: 100%; max-width: 160px; margin: 10px auto 4px;">
    <svg viewBox="0 0 120 180" width="100%" height="auto" role="img"
         aria-label="{{DESCRIPCIÓN}}">
      <defs>
        <clipPath id="glassClip{{ID}}">
          <path d="M20 14 L100 14 L92 156 Q92 168 80 168 L40 168 Q28 168 28 156 Z"/>
        </clipPath>
      </defs>
      <path d="M20 14 L100 14 L92 156 Q92 168 80 168 L40 168 Q28 168 28 156 Z" fill="var(--elevated)"/>
      <g class="glass-water" style="--d: {{DELAY}}s;">
        <rect x="0" y="{{Y}}" width="120" height="{{H}}" fill="var(--accent)"
              opacity="0.88" clip-path="url(#glassClip{{ID}})"/>
        <line class="glass-surface" style="--delay: {{DELAY_BUCLE}}s;"
              x1="{{X1}}" y1="{{Y}}" x2="{{X2}}" y2="{{Y}}"
              stroke="var(--accent)" stroke-width="2.5" opacity="0.55"/>
      </g>
      <path d="M20 14 L100 14 L92 156 Q92 168 80 168 L40 168 Q28 168 28 156 Z"
            fill="none" stroke="var(--text-sec)" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>
  </div>
  <div class="glass-num">{{PCT}}%</div>
  <div class="glass-gap">{{FALTA}}% sin cubrir</div>
</div>
```

- `Y` y `H` se calculan con el porcentaje: `H = 168 × pct` (aprox.) y
  `Y = 168 − H + 14`; usa los valores del deck canónico como referencia.
- El grupo `.glass-water` sube; la línea `.glass-surface` respira.
- Escalona los vasos `.15 / .35 / .55 s`.

## 11. Panel de acento a sangre (invertible)

```html
<section class="slide slide--stmt slide--panel" data-key="{{K}}" data-title="{{TÍTULO}}">
  <div class="stmt stmt--panel">
    <div class="stmt-lines anim" style="max-width: none; font-size: clamp(2.2rem, 5vw, 4.4rem); white-space: nowrap;">
      <span class="paper">La emergencia duró <span class="ink" style="display: inline;">3 años y 3 meses</span></span>
    </div>
    <p class="panel-sub anim d1">{{BAJADA}}</p>
    <div class="stmt-metrics anim d1">
      <div class="stmt-metric">
        <div class="mono">{{ETIQUETA_1}}</div>
        <b>{{CIFRA_1}}</b>
        <span>{{DETALLE_1}}</span>
      </div>
      <!-- 2 métricas más -->
    </div>
    <p class="stmt-foot anim d2">{{FUENTE}}</p>
  </div>
</section>
```

```css
.slide--panel {
  --panel-ink: #111;
  --panel-soft: rgba(17, 17, 17, 0.72);
  --panel-card: rgba(255, 255, 255, 0.16);
  background: var(--accent);
  color: var(--panel-ink);
}
html[data-theme="light"] .slide--panel {
  --panel-ink: #F9F9F9;
  --panel-soft: rgba(249, 249, 249, 0.74);
  --panel-card: rgba(255, 255, 255, 0.09);
  background: #111;
}
.slide--panel .stmt-metric {
  background: var(--panel-card);
  border-radius: 14px;
  padding: 16px 18px;
}
.slide--panel .stmt-metric b,
.slide--panel .stmt-metric span { color: var(--panel-ink); }
.slide--panel .stmt-metric .mono { color: var(--panel-ink); opacity: .72; }
```

- El fondo lo pinta `.slide--panel`; el `.stmt` debe ser transparente.
- En oscuro: rojo + tinta `#111`. En claro: negro + tinta `#F9F9F9`, y `.ink` en `--accent`. No dejar el panel solo en oscuro.
- `goTo()` añade `body.on-accent` para invertir el chrome: `#111` en oscuro, `#F9F9F9` en claro.
- Las tres métricas comparten el mismo `--panel-card`; no mezclar transparencias ni bordes de colores.
- Para un titular de una sola línea, el `.ink` interior debe ser `display: inline`; si no, `.stmt-lines span { display:block }` lo baja a otra línea.
- No metas una regla roja lateral.

## 12. Cierre de marca

```html
<section class="slide" data-key="-" data-title="Racionalítico">
  <div class="stage">
    <div id="brandLogoSlot" class="brand-closing anim">
      <img class="brand-closing__word brand-closing__word--dark" src="{{LOGO_WHITE}}" alt="Racionalítico" />
      <img class="brand-closing__word brand-closing__word--light" src="{{LOGO_BLACK}}" alt="Racionalítico" />
    </div>
    <p class="sub anim d2" style="font-size: 1.4rem;">
      Donde <span class="accent" style="font-weight: 800;">el dato vence al relato</span>.
    </p>
  </div>
</section>
```

## 12b. Segmento Toy' Jalto + posverdad (noir invertible)

Tres láminas entre la verdad (04) y el contenido. Se invierten con el tema: en
dark, negro con tinta blanca; en light, blanco con tinta negra. Sin rojo, sin
kicker, sin numeritos.

```html
<!-- 05 · Toy' Jalto -->
<section class="slide slide--noir" data-key="¬" data-title="Toy' Jalto">
  <div class="noir-shell">
    <div class="noir-main">
      <div>
        <div class="noir-hero anim">Yo toy'<br /><span class="noir-hero__dim">jalto.</span></div>
        <div class="noir-lines anim d2">
          <span>{{LÍNEA_1}}</span>
          <span>{{LÍNEA_2}}</span>
          <span>{{LÍNEA_3}}</span>
          <span>{{LÍNEA_4}}</span>
        </div>
      </div>
      <div class="noir-mark anim d1"><!-- lockup vertical: badge + wordmark --></div>
    </div>
  </div>
</section>

<!-- 05 · La mentira colectiva -->
<section class="slide slide--noir" data-key="§" data-title="La mentira colectiva">
  <div class="noir-shell">
    <div class="noir-main noir-main--stack">
      <div>
        <h2 class="noir-title anim">{{TITULAR}}</h2>
        <p class="noir-sub anim d1">{{BAJADA}}</p>
      </div>
      <div class="noir-steps anim d2">
        <div class="noir-step">
          <div class="noir-step__label">{{PASO_1}}</div>
          <p>{{DETALLE_1}}</p>
        </div>
        <div class="noir-step">
          <div class="noir-step__label">{{PASO_2}}</div>
          <p>{{DETALLE_2}}</p>
        </div>
        <div class="noir-step">
          <div class="noir-step__label">{{PASO_3}}</div>
          <p>{{DETALLE_3}}</p>
        </div>
      </div>
      <div class="noir-close anim d2">{{CIERRE}} <span>{{REMATE}}</span></div>
    </div>
    <footer class="noir-sign anim d2">
      <div class="noir-sign__rac">
        <img class="brand-mark brand-mark--dark" src="{{DATA_URI}}" alt="Racionalítico" />
        <img class="brand-mark brand-mark--light" src="{{DATA_URI}}" alt="" />
        <span>RACIONALÍTICO</span>
      </div>
      <svg class="noir-sign__x" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M6 6 L34 34 M34 6 L6 34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" />
      </svg>
      <div class="noir-sign__toy"><!-- lockup horizontal Toy' Jalto --></div>
    </footer>
  </div>
</section>

<!-- 06 · La posverdad no miente -->
<section class="slide slide--noir" data-key="j" data-title="La posverdad no miente, te enseña lo que ya crees verdad">
  <div class="noir-shell">
    <div class="noir-main noir-main--stack">
      <div>
        <h2 class="noir-title anim">{{TITULAR}},<br /><em>{{REMATE_TITULAR}}</em></h2>
        <p class="noir-sub anim d1">{{BAJADA}}</p>
      </div>
      <div class="noir-steps anim d2">
        <div class="noir-step">
          <div class="noir-step__label" style="font-size: clamp(2.1rem, 3.3vw, 2.9rem); letter-spacing: -.045em; line-height: 1;">{{CIFRA_1}}</div>
          <p>{{DETALLE_1}}</p>
        </div>
        <div class="noir-step">
          <div class="noir-step__label" style="font-size: clamp(2.1rem, 3.3vw, 2.9rem); letter-spacing: -.045em; line-height: 1;">{{CIFRA_2}}</div>
          <p>{{DETALLE_2}}</p>
        </div>
        <div class="noir-step">
          <div class="noir-step__label" style="font-size: clamp(2.1rem, 3.3vw, 2.9rem); letter-spacing: -.045em; line-height: 1;">{{CIFRA_3}}</div>
          <p>{{DETALLE_3}}</p>
        </div>
      </div>
      <div class="noir-close anim d2">{{CIERRE}} <span>{{REMATE}}</span></div>
    </div>
    <footer class="noir-sign anim d2">
      <div class="noir-sign__rac">
        <img class="brand-mark brand-mark--dark" src="{{DATA_URI}}" alt="Racionalítico" />
        <img class="brand-mark brand-mark--light" src="{{DATA_URI}}" alt="" />
        <span>RACIONALÍTICO</span>
      </div>
      <svg class="noir-sign__x" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M6 6 L34 34 M34 6 L6 34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" />
      </svg>
      <div class="noir-sign__toy"><!-- lockup horizontal Toy' Jalto --></div>
    </footer>
  </div>
</section>
```

- Variables: `--noir-bg`, `--noir-ink`, `--noir-hero-dim`, `--noir-body`,
  `--noir-title-dim`, `--noir-sub`, `--noir-step`, `--noir-rule`. Redefinirlas
  en `html[data-theme="light"]`; nunca fijar `background: #0A0A0A`.
- SVG: tinta en `currentColor`, huecos en `var(--noir-bg)`.
- Chrome: `body.on-noir` + `html[data-theme="light"] body.on-noir`; el isotipo
  del topbar alterna `brand-mark--dark` / `brand-mark--light`.
- El pie Racionalítico usa isotipo + texto; no un PNG de wordmark.

## 13. Fuentes

```html
<section class="slide" data-key="=" data-title="Fuentes">
  <div class="stage">
    <h2 class="title anim">Fuentes oficiales</h2>
    <div class="split anim d1" style="text-align: left; max-width: 980px; margin-top: 18px;">
      <div style="display: flex; flex-direction: column; gap: 13px;">
        <div>
          <div class="mono accent" style="font-size: 0.78rem; font-weight: 800;">{{ORGANISMO}} ({{PERÍODO}})</div>
          <div class="sub" style="margin-top: 2px; font-size: 0.84rem; line-height: 1.35;">{{QUÉ_APORTA}}</div>
        </div>
      </div>
      <div class="split-line split-line--plain" style="display: flex; flex-direction: column; gap: 13px;">
        <!-- segunda columna -->
      </div>
    </div>
    <p class="sub anim d2" style="margin-top: 24px; font-size: 0.98rem; letter-spacing: .02em;">
      Todas las fuentes en la <span class="accent" style="font-weight: 800;">descripción</span>.
    </p>
  </div>
</section>
```

## 14. Gráficos del deck de 54 láminas

Recetas nuevas que ya viven en el canónico. Copiar la estructura; el CSS está
en el shell.

### 14.1 Unidades: grifo (kW) y balde (kWh) — 06

```html
<div class="split unit-split anim d1">
  <div class="unit-panel">
    <div class="unit-label">POTENCIA · kW</div>
    <div class="unit-svg"><!-- SVG grifo + chorro --></div>
    <div class="unit-big">La velocidad con que gastas.</div>
    <div class="unit-eq">1 kW = 1,000 W</div>
  </div>
  <div class="unit-panel">
    <div class="unit-label">ENERGÍA · kWh</div>
    <div class="unit-svg"><!-- SVG balde + agua --></div>
    <div class="unit-big">La cantidad que pagas.</div>
    <div class="unit-eq">1 kWh = 1,000 W × 1 h</div>
  </div>
</div>
```

- El grifo muestra caudal; el balde, volumen acumulado.
- Animación: paneles `anim d1`/`anim d2`; chorro `.loop-dash`; agua
  `.unit-water`; gotas `.unit-drop`; remate en `d3`.
- Remate: `Tu factura cobra kWh, no kW.`

### 14.2 Mini barra de progreso — 08

```html
<div style="display:flex; align-items:center; gap:10px; margin-top:10px;">
  <div style="position:relative; flex:1; height:6px; background:var(--surface); border-radius:3px;">
    <div style="width:{{PCT_2026}}%; height:100%; background:var(--accent); border-radius:3px;"></div>
    <div style="position:absolute; left:{{PCT_2019}}%; top:-3px; width:2px; height:12px; background:var(--text);"></div>
  </div>
  <div class="mono" style="font-size:.68rem; color:var(--muted);">{{PCT_2026}}%</div>
</div>
```

- Relleno = 2026; marca vertical = 2019. Escala 0–100.

### 14.3 Barras verticales agrupadas — 20

```html
<svg viewBox="0 0 800 205" width="100%" height="auto">
  <!-- por fuente: barra 2019 (--muted 55%) y barra 2026 (--text o --accent) -->
  <rect class="svg-bar" x="{{X1}}" y="{{Y1}}" width="30" height="{{H1}}"
        fill="var(--muted)" opacity=".55" style="--d:.05s;"/>
  <rect class="svg-bar" x="{{X2}}" y="{{Y2}}" width="30" height="{{H2}}"
        fill="var(--text)" style="--d:.2s;"/>
  <!-- etiqueta de valor encima y nombre de fuente debajo -->
</svg>
```

- Baseline `y=168`; cinco fuentes × dos años; escala única.

### 14.4 Franja de fórmula — 23

```html
<div class="anim d2" style="display:flex; justify-content:center; gap:9px; flex-wrap:wrap;
     font-family:'JetBrains Mono',ui-monospace,monospace; font-size:clamp(.76rem,1vw,.9rem);
     color:var(--text-sec);">
  <span>{{A}}</span><span class="muted">÷ (1 − {{P}}%)</span><span>=</span>
  <span class="accent" style="font-weight:900;">{{B}}</span><span class="muted">−</span>
  <span>{{C}}</span><span>=</span><span class="accent" style="font-weight:900;">{{D}}</span>
</div>
```

- Sin caja; los resultados en acento y los operadores en `--muted`.

### 14.5 Donut pequeño en factura — 24

```html
<svg viewBox="0 0 100 100" width="76" height="76" role="img" aria-label="{{PCT}}%">
  <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border)" stroke-width="11"/>
  <circle class="donut-seg" style="--len: {{ARCO}}; --d: .2s;"
    cx="50" cy="50" r="40" fill="none" stroke="var(--accent)" stroke-width="11"
    stroke-dasharray="{{ARCO}} 251.3" stroke-linecap="round"
    transform="rotate(-90 50 50)"/>
  <text x="50" y="55" text-anchor="middle" fill="var(--accent)"
        font-size="18" font-weight="900" class="mono">{{PCT}}%</text>
</svg>
```

- Circunferencia r=40 → 251.3; `--len = 251.3 × pct / 100`.
- Para 47.1 %: `118.4`.

### 14.6 Línea indexada 2019 = 100 — 26

```html
<polyline class="svg-line" fill="none" stroke="var(--muted)" stroke-width="3"
  points="{{SERIE_DÓLAR}}"/>
<polyline class="svg-line" style="--d:.2s;" fill="none" stroke="var(--accent)"
  stroke-width="3.5" points="{{SERIE_KWH}}"/>
```

- Misma escala (80–140) para dos magnitudes distintas; etiquetas finales con
  el índice y leyenda de 2 claves.
- No usar ejes duales.

### 14.7 Rejilla de 90 días — retirada (antigua 32)

```html
<div style="display:grid; grid-template-columns:repeat(30, 8px); gap:3px;">
  <span style="width:8px;height:8px;border-radius:2px;background:var(--accent);"></span>
  <!-- repetir 90 -->
</div>
```

- 30 × 3; un punto por día. Sin bucle.

### 14.8 Barra de % del PIB — 32

```html
<div style="display:flex; align-items:center; gap:12px;">
  <div class="mono accent" style="font-size:.82rem; font-weight:800;">1.9% del PIB</div>
  <div style="flex:1; height:10px; background:var(--surface); border-radius:5px; overflow:hidden;">
    <div style="width:1.9%; height:100%; background:var(--accent);"></div>
  </div>
</div>
```

- Escala fija al PIB nominal; la barra muestra solo la porción, no el 100 %.

### 14.9 Equivalencia en obras — 35

```html
<svg viewBox="0 0 800 220" width="100%" height="auto">
  <rect x="273.7" y="16"  width="400"   height="26" rx="4" fill="var(--surface)"/>
  <rect class="svg-hbar" x="273.7" y="16"  width="400"   height="26" rx="4"
        fill="var(--accent)" style="--d:.05s;"/>
  <rect class="svg-hbar" x="273.7" y="86"  width="231.6" height="26" rx="4"
        fill="var(--text)" style="--d:.2s;"/>
  <rect class="svg-hbar" x="273.7" y="156" width="126.3" height="26" rx="4"
        fill="var(--muted)" style="--d:.35s;"/>
</svg>
```

- La longitud codifica **cuántas veces cabe** el subsidio en la obra, no el
  costo. El título y el footnote lo dicen.

### 14.10 Rejilla de 100 iconos — 37

```html
<svg viewBox="0 0 340 340" width="100%" height="auto" style="max-width:350px;">
  <!-- 100 iconos de persona en 10×10 -->
  <!-- 97 en --muted al 40%, 3 en --accent, 1 sólido -->
</svg>
```

- Leyenda de 3 claves; lectura `100 / 3 / 1` a la derecha.

### 14.11 Rejilla de 100 puntos — 40

```html
<div style="display:grid; grid-template-columns:repeat(10, 9px); gap:4px;">
  <span style="width:9px;height:9px;border-radius:50%;background:var(--accent);"></span>
  <!-- 20 en acento, 80 en --border -->
</div>
```

- La rejilla sustituye a las barras; no añadir ejes ni un punto que late.

### 14.12 Dos círculos a escala — 39

```html
<div class="circle-compare anim d2">
  <div class="circle-item">
    <div class="circle anim-pop" style="--size: clamp(160px, 14.6vw, 200px);">{{VALOR_A}}</div>
    <div class="circle-label">{{A}}<small>{{DETALLE_A}}</small></div>
  </div>
  <div class="circle-item">
    <div class="circle anim-pop circle--accent"
         style="--size: clamp(182px, 16.6vw, 228px); --d: .12s;">{{VALOR_B}}</div>
    <div class="circle-label">{{B}}<small>{{DETALLE_B}}</small></div>
  </div>
</div>
```

- Diámetro ∝ √valor: `d = D × sqrt(valor / máximo)`.
- `--size` = diámetro; `--d` = retardo de `.anim-pop` (no los mezcles).
- Una línea de contexto: “Área proporcional al costo”.

### 14.13 Cascada de pérdidas — 28

```html
<svg viewBox="0 0 860 330" width="100%" height="auto"
     role="img" aria-label="Cascada: 2020 RD$32.1B; +RD$3.3B volumen; +RD$19.1B precio; 2026 RD$54.5B">
  <!-- guías: 60 arriba, 30 medio, 0 base -->
  <rect class="svg-bar" x="124.3" y="142.8" width="72" height="125.2" rx="3"
        fill="var(--muted)" style="--d:.05s;"/>
  <rect class="svg-bar" x="316.8" y="129.9" width="72" height="12.9" rx="3"
        fill="var(--text-sec)" style="--d:.18s;"/>
  <rect class="svg-bar" x="509.3" y="55.4" width="72" height="74.5" rx="3"
        fill="var(--accent)" style="--d:.31s;"/>
  <rect class="svg-bar" x="701.8" y="55.4" width="72" height="212.6" rx="3"
        fill="var(--text)" style="--d:.44s;"/>
</svg>
```

- Cuatro barras: inicio, delta volumen, delta precio y total.
- Las líneas punteadas conectan el cierre de una barra con el inicio de la
  siguiente; no son decorativas: muestran que los deltas se acumulan.
- Solo el delta de precio va en acento. Etiquetas de valor encima y detalle
  (`GWh · meses`, `+GWh`, `¢ · tipo de cambio`) debajo.
- La fórmula completa vive en el footnote; el SVG no lleva ejes numéricos
  completos.

### 14.14 Obras: referencia + lista — subsidio

```html
<div class="works-layout anim d1">
  <div class="works-hero">
    <div class="works-hero__stage" style="--size: 250px;">
      <div class="works-hero__ref" aria-hidden="true"></div>
      <div class="works-hero__fill">1×</div>
    </div>
    <div class="works-hero__caption">
      <span>SUBSIDIO 2026</span>
      <b>RD$46,145M = 1 Metro L1</b>
      <small>El Metro costó RD$45,158M; sobran RD$987M.</small>
    </div>
  </div>
  <div class="works-list">
    <div class="works-item">
      <div class="works-item__circle" style="--size: 73px; --d: .12s;" aria-hidden="true"></div>
      <div class="works-item__label">
        <b>Teleférico L1</b><small>RD$3,655M · 2018</small>
        <span class="works-item__times">cabe 12.6×</span>
      </div>
    </div>
  </div>
</div>
<p class="works-scale anim d3">Área ∝ costo · la cifra indica cuántas veces cabe el subsidio.</p>
```

- Anillo punteado + relleno rojo = referencia y ancla, casi del mismo tamaño.
- La lista va en dos columnas con `gap` amplio; círculos a la misma escala.
- La cifra “cabe N×” va en el label, no dentro del círculo pequeño.

### 14.15 Mapa de cuellos de botella — mundo

```html
<div class="map-layout anim d1">
  <div class="choke-map">
    <svg viewBox="0 0 1000 420" preserveAspectRatio="xMidYMid meet" role="img" aria-label="...">
      <g class="choke-map__land">{{WORLD_PATHS}}</g>
      <g class="choke-points">
        <g class="choke-point choke-point--accent" transform="translate(657 170)" style="--d: .23s;">
          <circle class="choke-point__ping" r="13" />
          <circle class="choke-point__dot" r="13" />
          <text class="choke-point__num" y="0.5">2</text>
        </g>
      </g>
    </svg>
  </div>
  <div class="choke-legend anim d2">
    <div class="choke-legend__item choke-legend__item--accent">
      <span class="choke-legend__num">2</span>
      <div class="choke-legend__body">
        <b>Hormuz <span class="choke-legend__detail">39 km</span></b>
        <small>20.9 mb/d · 26%</small>
        <small class="choke-legend__note">2T2026: 4.9 mb/d (−77%)</small>
      </div>
    </div>
  </div>
</div>
<p class="map-scale anim d3">Participación sobre 79.8 mb/d de comercio marítimo.</p>
```

- Los paths salen de `scripts/lib/world-land.mjs`; no se dibujan a mano.
- Puntos numerados + leyenda: evita rótulos amontonados sobre el cluster.
- Movimiento: pulso (`choke-ping`) en el punto acento, no flujo en bucle.

## 15. Animación: referencia rápida

```html
<!-- Entrada de texto -->
<h2 class="title anim">...</h2>
<p class="sub anim d1">...</p>
<p class="footnote anim d2">...</p>

<!-- Stagger de barras -->
<rect class="svg-hbar" style="--d: .05s;" .../>
<rect class="svg-bar"  style="--d: .2s;"  .../>
<div class="hbar-fill" style="width: 42%; --d: .35s;"></div>

<!-- Punto que aparece -->
<circle class="anim-pop" style="--d: .35s;" .../>

<!-- Bucle de anillo -->
<circle class="pulse-ring" style="--delay: 1.5s;" .../>

<!-- Bucle de superficie -->
<line class="glass-surface" style="--delay: 1.5s;" .../>

<!-- Bucle de guiones -->
<g class="loop-dash"> ... </g>

<!-- Bucle de brillo -->
<div class="hbar-fill hbar-fill--accent loop-glow" style="--delay: 1.8s;" ...></div>
```

Regla: `--d` para la entrada; `--delay` para el bucle. No los mezcles.

## 16. Checklist de snippet

- [ ] `data-key` único.
- [ ] `data-title` corto.
- [ ] Una idea.
- [ ] Cifra con unidad y período.
- [ ] Footnote con fuente.
- [ ] Animación solo si ayuda.
- [ ] Sin líneas decorativas.
- [ ] Legible a 1366×768.
