/**
 * Renderers de láminas.
 *
 * Cada renderer recibe (slide, ctx) y devuelve:
 *   { sectionClasses: string[], body: string }
 *
 * El CSS y el JS viven en el shell canónico. Aquí solo se produce el HTML de
 * las láminas con las clases existentes. Si necesitas un componente nuevo,
 * primero vive en el deck canónico y en design-system.md.
 */

import { esc, rich, richInline, plain, attr } from './util.mjs';
import { WORLD_LAND_PATHS, WORLD_VIEW, projectWorld } from './world-land.mjs';

const d = (n) => (n > 0 ? ` d${Math.min(n, 4)}` : '');

function linesOf(value, fallback = []) {
  if (Array.isArray(value)) return value;
  if (typeof value === 'string') return value.split('\n');
  return fallback;
}

function lineText(line) {
  if (line && typeof line === 'object') return line.text ?? '';
  return line ?? '';
}

function lineClass(line, index, total, accentLast) {
  if (line && typeof line === 'object' && line.tone) {
    return { dim: 'dim', red: 'red', paper: 'paper', ink: 'ink' }[line.tone] || '';
  }
  return accentLast && index === total - 1 ? 'red' : '';
}

/* Paleta de series: el sistema es monocromo + acento rojo.
   Nunca se introducen verdes/azules ajenos a la marca. */
const SERIES_TONES = {
  text: 'var(--text)',
  'text-sec': 'var(--text-sec)',
  muted: 'var(--muted)',
  accent: 'var(--accent)',
  faint: 'var(--border)',
};
const SERIES_ORDER = ['text', 'muted', 'accent', 'faint'];

function toneColor(tone, index = 0) {
  return SERIES_TONES[tone] || SERIES_TONES[SERIES_ORDER[index % SERIES_ORDER.length]];
}

function toneClass(tone, index = 0) {
  const key = SERIES_TONES[tone] ? tone : SERIES_ORDER[index % SERIES_ORDER.length];
  return key === 'text-sec' ? 'text' : key;
}

function n(value) {
  const x = Number(value);
  return Number.isFinite(x) ? x : 0;
}

/* Límites de eje legibles: evita 42.01 / 19.45 en las etiquetas. */
function niceBounds(min, max, ticks = 8) {
  const span = max - min || 1;
  const raw = span / ticks;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
  return {
    min: Math.floor(min / step) * step,
    max: Math.ceil(max / step) * step,
    step,
  };
}


function footnote(slide, extraClass = 'd2') {
  if (!slide.footnote) return '';
  return `        <p class="footnote footnote--airy anim ${extraClass}">${rich(slide.footnote)}</p>\n`;
}

function titleBlock(copy, opts = {}) {
  // Sin kicker/eyebrow: el estilo del autor es minimalista. La jerarquía
  // empieza en el titular; una micro-etiqueta mono sobre él es ruido (AI slop).
  const parts = [];
  const titleStyle = opts.titleStyle ?? copy.titleStyle;
  const subStyle = opts.subStyle ?? copy.subStyle;
  if (copy.title) {
    const style = titleStyle ? ` style="${titleStyle}"` : '';
    parts.push(`        <h2 class="title anim"${style}>${rich(copy.title)}</h2>`);
  }
  if (copy.sub) {
    const style = subStyle ? ` style="${subStyle}"` : '';
    parts.push(`        <p class="sub anim d1"${style}>${rich(copy.sub)}</p>`);
  }
  return parts.length ? parts.join('\n') + '\n' : '';
}

/* ------------------------------------------------------------------ */
/* Portada                                                             */
/* ------------------------------------------------------------------ */

function cover(slide, ctx) {
  const c = slide.copy;
  const headline = c.headline || ctx.spec.shortTitle || ctx.spec.title;
  return {
    body: `      <div class="stage">
        <h1 class="hero anim">${rich(headline)}</h1>
${c.sub ? `        <p class="sub anim d1">${rich(c.sub)}</p>\n` : ''}        <div class="red-rule anim d2"></div>
${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Tesis (texto + isotipo)                                             */
/* ------------------------------------------------------------------ */

function thesis(slide, ctx) {
  const c = slide.copy;
  const lines = linesOf(c.lines, ['EL DATO', 'VENCE AL', '**RELATO.**']);
  const dark = ctx.asset('isotipo-dark.png');
  const light = ctx.asset('isotipo-light.png');
  const copy = lines
    .map((line, i) => `          <div class="hero anim${d(i)}" style="line-height: 1;">${rich(lineText(line))}</div>`)
    .join('\n');

  return {
    body: `      <div class="stage stage--ed">
        <div class="thesis-grid">
          <div class="thesis-copy">
${copy}
          </div>
          <div class="thesis-mark-wrap anim d2">
            <img class="thesis-mark thesis-mark--dark" src="${dark}" alt="" aria-hidden="true" />
            <img class="thesis-mark thesis-mark--light" src="${light}" alt="" aria-hidden="true" />
          </div>
        </div>
${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Statement / panel                                                   */
/* ------------------------------------------------------------------ */

function statementBody(slide, panel) {
  const c = slide.copy;
  const lines = linesOf(c.lines, c.text ? [c.text] : ['']);
  const accentLast = c.accentLast !== false;
  const spans = lines
    .map((line, i) => {
      const cls = lineClass(line, i, lines.length, accentLast);
      return `          <span${cls ? ` class="${cls}"` : ''}>${rich(lineText(line))}</span>`;
    })
    .join('\n');
  const sizeStyle = c.size ? ` style="font-size: ${attr(c.size)};"` : '';
  const metrics = Array.isArray(c.metrics) && c.metrics.length
    ? `        <div class="stmt-metrics anim d1">
${c.metrics.map((m) => `          <div class="stmt-metric"><b>${rich(m.value)}</b><span>${rich(m.label)}</span></div>`).join('\n')}
        </div>
`
    : '';
  const foot = c.footnote || slide.footnote
    ? `        <p class="stmt-foot anim d2">${rich(c.footnote || slide.footnote)}</p>\n`
    : '';

  return `      <div class="stmt${panel ? ' stmt--panel' : ''}">
        <div class="stmt-lines anim"${sizeStyle}>
${spans}
        </div>
${metrics}${foot}      </div>
`;
}

function statement(slide) {
  return { body: statementBody(slide, false) };
}

function panel(slide) {
  return { body: statementBody(slide, true) };
}

/* ------------------------------------------------------------------ */
/* ¿Qué es la verdad?                                                  */
/* ------------------------------------------------------------------ */

// Lámina constante de todas las presentaciones. No es un adorno: recuerda
// que el contexto cambia la lectura de una cifra y que el objetivo es decidir
// con evidencia, no ganar la discusión. El copy canónico se valida en check-deck.mjs.
function truth(slide) {
  const c = slide.copy;
  const title = c.title || slide.title;
  const quote = c.quote || 'Ningún dato habla solo.';
  const body = c.body || '';
  const close = c.close || '';
  const foot = c.footnote || slide.footnote;

  return {
    sectionClasses: ['slide--truth'],
    body: `      <div class="truth">
        <div class="truth-mark anim" aria-hidden="true">“</div>
        <div class="truth-main">
          <h2 class="truth-title anim d1">${rich(title)}</h2>
${body ? `          <p class="truth-body anim d2">${rich(body)}</p>\n` : ''}          <p class="truth-quote anim d2">${rich(quote)}</p>
${close ? `          <p class="truth-close anim d3">${rich(close)}</p>\n` : ''}        </div>
${foot ? `        <p class="truth-foot anim d4">${rich(foot)}</p>\n` : ''}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Métricas (KPI strip)                                                */
/* ------------------------------------------------------------------ */

function metrics(slide) {
  const c = slide.copy;
  const items = Array.isArray(c.items) ? c.items : [];
  const strip = items.length
    ? `        <div class="kpi-strip${c.plain ? ' kpi-strip--plain' : ''}">
${items.map((item, i) => `          <div class="kpi anim${d(i)}${item.accent ? ' kpi--accent' : ''}">
            <div class="kpi-label">${rich(item.label)}</div>
            <div class="kpi-num">${rich(item.value)}${item.unit ? `<span class="unit">${rich(item.unit)}</span>` : ''}</div>
            ${item.sub ? `<div class="kpi-sub">${rich(item.sub)}</div>` : ''}
          </div>`).join('\n')}
        </div>
`
    : '';

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}${strip}${c.note ? `        <p class="sub anim d2" style="margin-top: var(--space-3); font-size: .9rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Tabla                                                               */
/* ------------------------------------------------------------------ */

function table(slide) {
  const c = slide.copy;
  const columns = Array.isArray(c.columns) ? c.columns : [];
  const rows = Array.isArray(c.rows) ? c.rows : [];
  const alignOf = (col) => {
    const value = col && typeof col === 'object' ? col.align : null;
    return ['left', 'center', 'right'].includes(value) ? ` style="text-align: ${value}"` : '';
  };
  const head = columns.length
    ? `          <thead>
            <tr>${columns.map((col) => `<th${alignOf(col)}>${rich(typeof col === 'object' ? col.label : col)}</th>`).join('')}</tr>
          </thead>
`
    : '';
  const body = rows.length
    ? `          <tbody>
${rows.map((row) => {
  const cells = Array.isArray(row) ? row : row.cells || [];
  const cls = !Array.isArray(row) && row.highlight ? ' class="row-hi"' : '';
  return `            <tr${cls}>${cells.map((cell, i) => `<td${alignOf(columns[i])}>${rich(cell)}</td>`).join('')}</tr>`;
}).join('\n')}
          </tbody>
`
    : '';

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <table class="data-table anim d1">
${head}${body}        </table>
${c.note ? `        <p class="sub anim d2" style="margin-top: var(--space-3); font-size: .86rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Tabla mensual (precio, subsidio y volumen)                          */
/* ------------------------------------------------------------------ */

function monthly(slide) {
  const c = slide.copy;
  const groups = Array.isArray(c.groups) ? c.groups : [];
  const months = Array.isArray(c.months) ? c.months : [];
  const columns = groups.flatMap((group) =>
    Array.isArray(group.columns) ? group.columns : []
  );

  const labelOf = (col) => (col && typeof col === 'object' ? col.label : col);
  const keyOf = (col) => (col && typeof col === 'object' ? col.key : col);
  const hiOf = (col) =>
    Boolean(col && typeof col === 'object' && (col.hi === true || col.highlight === true));
  const alignOf = (col) => {
    const value = col && typeof col === 'object' ? col.align : null;
    return ['left', 'center', 'right'].includes(value)
      ? ` style="text-align: ${value}"`
      : '';
  };

  const groupHeads = groups
    .map((group) => {
      const cols = Array.isArray(group.columns) ? group.columns : [];
      // La unidad va en la misma línea del encabezado, a tamaño legible.
      // Antes era un <span> a 0.72em: a 1366 px quedaba en 6.5 px.
      const unit = group.unit ? ` · ${rich(group.unit)}` : '';
      const align = ['left', 'center', 'right'].includes(group.align)
        ? group.align
        : 'center';
      return `<th colspan="${cols.length}" style="text-align:${align};">${rich(
        group.label || ''
      )}${unit}</th>`;
    })
    .join('\n                ');

  const columnHeads = columns
    .map((col) => {
      // Igual que la unidad de grupo: la subetiqueta se lee a tamaño de tabla.
      const sub = col && typeof col === 'object' && col.sub
        ? ` · ${rich(col.sub)}`
        : '';
      const hi = hiOf(col) ? ' class="col-hi"' : '';
      return `<th${hi}${alignOf(col)}>${rich(labelOf(col) || '')}${sub}</th>`;
    })
    .join('\n                ');

  const body = months
    .map((month) => {
      const classes = [];
      if (month.peak) classes.push('is-peak');
      if (month.now) classes.push('is-now');
      if (month.projected) classes.push('is-proj');
      if (month.class) classes.push(month.class);
      const cells = columns
        .map((col) => {
          const key = keyOf(col);
          const value =
            month[key] ?? (month.values && month.values[key]) ?? '—';
          const hi = hiOf(col) ? ' class="col-hi"' : '';
          return `<td${hi}${alignOf(col)}>${rich(String(value))}</td>`;
        })
        .join('');
      const cls = classes.length ? ` class="${classes.join(' ')}"` : '';
      return `          <tr${cls}><td>${rich(month.month || '')}</td>${cells}</tr>`;
    })
    .join('\n');

  const total = c.total && typeof c.total === 'object' ? c.total : null;
  let totalRow = '';
  if (total) {
    const rawValues = total.values;
    const values = Array.isArray(rawValues)
      ? rawValues
      : rawValues && typeof rawValues === 'object'
        ? columns
            .slice(-Object.keys(rawValues).length)
            .map((col) => rawValues[keyOf(col)] ?? '—')
        : [];
    const span = 1 + columns.length - values.length;
    const cells = values
      .map((value, i) => {
        const col = columns[columns.length - values.length + i];
        return `<td${alignOf(col)}>${rich(String(value))}</td>`;
      })
      .join('');
    totalRow = `              <tr class="is-total"><td colspan="${span}" style="text-align:right;">${rich(
      total.label || ''
    )}</td>${cells}</tr>\n`;
  }

  const insight = c.insight
    ? `        <div class="ed-insight ed-insight--plain anim d2"${
        c.insightStyle
          ? ` style="${attr(c.insightStyle)}"`
          : ' style="margin-top: clamp(10px, 1.5vh, 16px);"'
      }><div>${rich(c.insight)}</div></div>\n`
    : '';

  const centered = c.center === true;
  const titleOpts = centered
    ? { titleStyle: c.titleStyle ?? 'max-width: none;', subStyle: c.subStyle ?? 'max-width: none;' }
    : { titleStyle: c.titleStyle, subStyle: c.subStyle };

  return {
    body: `      <div class="stage ${centered ? 'stage--center' : 'stage--data'} fuel-monthly">
${titleBlock(c, titleOpts)}        <div class="fuel-table-wrap anim d1">
          <table class="fuel-table${c.roomy ? ' fuel-table--roomy' : ''}">
            <thead>
              <tr>
                <th rowspan="2">${rich(c.monthLabel || 'Mes')}</th>
                ${groupHeads}
              </tr>
              <tr>
                ${columnHeads}
              </tr>
            </thead>
            <tbody>
${body}
${totalRow}            </tbody>
          </table>
        </div>
${insight}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Barras horizontales (HTML)                                          */
/* ------------------------------------------------------------------ */

function hbars(slide) {
  const c = slide.copy;
  const bars = Array.isArray(c.bars) ? c.bars : [];
  const hasMeta = bars.some((bar) => bar.meta != null) || c.metaLabel != null;
  const compact = c.compact ? ' hbars--compact' : '';
  const rowSize = c.large === true ? ' hbar--lg' : '';
  const max = Number(c.max) > 0 ? Number(c.max) : 100;
  const minWidth = Number(c.minWidth) > 0 ? Number(c.minWidth) : 0;
  const benchmark = c.benchmark != null ? Math.max(0, Math.min(100, (Number(c.benchmark) / max) * 100)) : null;
  const headerMeta = hasMeta ? `\n            <div class="hbar-meta">${rich(c.metaLabel || 'Población')}</div>` : '';
  const header = c.header
    ? `          <div class="hbar hbar--header">
            <div class="hbar-label">${rich(c.labelLabel || 'País')}</div>${headerMeta}
            <div class="hbar-track" aria-hidden="true"></div>
            <div class="hbar-val">${rich(c.valueLabel || 'Tasa')}</div>
          </div>
`
    : '';
  const html = bars.map((bar, i) => {
    const rawWidth = Math.max(0, Math.min(100, (Number(bar.value) / max) * 100));
    const width = rawWidth > 0 ? Math.max(minWidth, rawWidth) : 0;
    const fillClass = bar.accent ? ' hbar-fill--accent' : bar.muted ? ' hbar-fill--muted' : '';
    const loop = bar.loop ? ' loop-glow' : '';
    const delay = bar.delay != null ? bar.delay : 0.05 + i * 0.12;
    const rank = bar.rank != null ? `<span class="hbar-rank">${esc(bar.rank)}</span>` : '';
    const icon = bar.icon ? `<span class="hbar-icon">${esc(bar.icon)}</span>` : '';
    const meta = hasMeta ? `<div class="hbar-meta">${rich(bar.meta ?? '')}</div>` : '';
    const mark = benchmark != null && bar.benchmark !== false
      ? `<span class="hbar-benchmark" style="left: ${benchmark.toFixed(2)}%;"></span>`
      : '';
    return `          <div class="hbar${rowSize}">
            <div class="hbar-label">${rank}${icon}${rich(bar.label)}${bar.sub ? `<small>${rich(bar.sub)}</small>` : ''}</div>
            ${meta}<div class="hbar-track"><div class="hbar-fill${fillClass}${loop}" style="width: ${width.toFixed(2)}%; --d: ${delay}s;${bar.loop ? ' --delay: 1.6s;' : ''}"></div>${mark}</div>
            <div class="hbar-val">${rich(bar.display ?? bar.value)}${bar.delta ? `<span class="delta${bar.up ? ' up' : ''}">${rich(bar.delta)}</span>` : ''}</div>
          </div>`;
  }).join('\n');

  const benchLabel = benchmark != null && c.benchmarkLabel
    ? `        <div class="hbar-benchmark-label anim d2">Referencia: ${rich(c.benchmarkLabel)}</div>\n`
    : '';
  const benchLegend = benchmark != null && c.benchmarkLabel && c.benchmarkPosition === 'top'
    ? `        <div class="hbar-legend anim d1"><span class="hbar-legend__tick"></span>${rich(c.benchmarkLabel)}</div>\n`
    : '';

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}${benchLegend}        <div class="hbars${hasMeta ? ' hbars--meta' : ''}${compact} anim d1">
${header}${html}
        </div>
${c.benchmarkPosition === 'top' ? '' : benchLabel}${c.note ? `        <p class="sub anim d2" style="margin-top: var(--space-3); font-size: .88rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Flujos por cuellos de botella (SVG)                                 */
/* ------------------------------------------------------------------ */

function flows(slide) {
  const c = slide.copy;
  const items = Array.isArray(c.items) ? c.items : [];
  const W = 900;
  const rowH = 76;
  const top = 30;
  const left = 208;
  const right = 116;
  const max = Math.max(...items.map((it) => n(it.value)), 1);
  const maxThick = Number(c.maxThick) > 0 ? Number(c.maxThick) : 26;
  const minThick = Number(c.minThick) > 0 ? Number(c.minThick) : 7;
  const H = top + items.length * rowH + 10;
  const rows = items.map((it, i) => {
    const y = top + i * rowH;
    const thick = minThick + (n(it.value) / max) * (maxThick - minThick);
    const accent = it.accent ? ' flow-row--accent' : '';
    const delay = (0.08 + i * 0.12).toFixed(2);
    const color = it.accent ? 'var(--accent)' : 'var(--text)';
    return `          <g class="flow-row${accent}" style="--d: ${delay}s;">
            <text x="0" y="${y + 7}" fill="${color}" font-size="15" font-weight="800">${esc(it.label)}</text>
            ${it.sub ? `<text x="0" y="${y + 26}" fill="var(--muted)" font-size="11.5">${esc(it.sub)}</text>` : ''}
            <rect x="${left}" y="${(y - thick / 2 - 7).toFixed(1)}" width="${W - left - right}" height="${(thick + 14).toFixed(1)}" rx="${((thick + 14) / 2).toFixed(1)}" fill="var(--surface)"/>
            <line class="flow-line" x1="${left + 14}" y1="${y}" x2="${W - right - 14}" y2="${y}" stroke="${color}" stroke-width="${thick.toFixed(1)}"/>
            <text x="${W - 2}" y="${y + 7}" text-anchor="end" fill="${color}" font-size="20" font-weight="900" class="mono">${esc(it.display ?? it.value)}</text>
            <text x="${W - 2}" y="${y + 25}" text-anchor="end" fill="var(--muted)" font-size="10.5" class="mono">${esc(it.share || c.unit || 'mb/d')}</text>
          </g>`;
  }).join('\n');

  const scale = c.scale
    ? `        <p class="circle-scale anim d2">${rich(c.scale)}</p>\n`
    : '';

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="chart-wrap anim d1" style="margin-top: var(--space-4);">
          <svg viewBox="0 0 ${W} ${H}" width="100%" height="auto" role="img" aria-label="${attr(c.title || slide.title)}">
${rows}
          </svg>
        </div>
${scale}${c.note ? `        <p class="sub anim d3" style="margin-top: var(--space-3); font-size: .88rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Mapa de cuellos de botella (mundo + leyenda)                        */
/* ------------------------------------------------------------------ */

function chokeMap(slide) {
  const c = slide.copy;
  const points = Array.isArray(c.points) ? c.points : [];
  const countries = Array.isArray(c.countries) ? c.countries : [];
  const home = c.home && typeof c.home === 'object' ? c.home : null;
  const view = Array.isArray(c.view) && c.view.length === 4
    ? c.view.map(Number)
    : [0, 0, WORLD_VIEW.width, WORLD_VIEW.height];

  const land = WORLD_LAND_PATHS.map((p) => `            <path d="${p}" />`).join('\n');

  const countryMarks = countries.map((p, i) => {
    const { x, y } = projectWorld(Number(p.lon), Number(p.lat));
    const dx = Number(p.dx) || 0;
    const dy = Number(p.dy) || 0;
    const anchor = ['start', 'middle', 'end'].includes(p.anchor) ? p.anchor : 'start';
    const r = Number(p.r) || 2.2;
    const delay = (0.2 + i * 0.035).toFixed(2);
    const leader = p.leader
      ? `\n              <line class="choke-country__leader" x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + dx).toFixed(1)}" y2="${(y + dy).toFixed(1)}" />`
      : '';
    const lineHeight = Number(p.lineHeight) || 13;
    const label = String(p.label || '')
      .split('\n')
      .map((line, li) => `<tspan x="${(x + dx).toFixed(1)}"${li ? ` dy="${lineHeight}"` : ''}>${esc(line)}</tspan>`)
      .join('');
    return `            <g class="choke-country" style="--d: ${delay}s;">${leader}
              <circle class="choke-country__dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" />
              <text class="choke-country__label" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anchor}">${label}</text>
            </g>`;
  }).join('\n');

  const homeMark = home
    ? (() => {
        const { x, y } = projectWorld(Number(home.lon), Number(home.lat));
        const dx = Number(home.dx) || 0;
        const dy = Number(home.dy) || 0;
        const anchor = ['start', 'middle', 'end'].includes(home.anchor) ? home.anchor : 'start';
        return `            <g class="choke-home" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
              <circle class="choke-home__ring" r="4.6" />
              <circle class="choke-home__dot" r="3.1" />
              <text class="choke-home__label" x="${dx}" y="${dy}" text-anchor="${anchor}">${esc(home.label || 'RD')}</text>
            </g>`;
      })()
    : '';

  const discreet = c.variant === 'discreet';
  const markers = points.map((p, i) => {
    const { x, y } = projectWorld(Number(p.lon), Number(p.lat));
    const accent = p.accent ? ' choke-point--accent' : '';
    const delay = (0.14 + i * 0.09).toFixed(2);
    if (discreet) {
      // Punto pequeño sobre el lugar real, línea fina y número al final.
      // Evita el círculo grande con el número descentrado.
      const dx = Number(p.dx) || 0;
      const dy = Number(p.dy) || 0;
      const anchor = dx > 0 ? 'start' : dx < 0 ? 'end' : 'middle';
      const tx = dx + (dx > 0 ? 4 : dx < 0 ? -4 : 0);
      return `            <g class="choke-point choke-point--discreet${accent}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" style="--d: ${delay}s;">
              <line class="choke-point__leader" x1="0" y1="0" x2="${dx.toFixed(1)}" y2="${dy.toFixed(1)}" />
              <circle class="choke-point__dot" r="2.8" />
              <text class="choke-point__num" x="${tx.toFixed(1)}" y="${(dy + 3.5).toFixed(1)}" text-anchor="${anchor}">${i + 1}</text>
            </g>`;
    }
    const r = Number(p.r) || 13;
    return `            <g class="choke-point${accent}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" style="--d: ${delay}s;">
              <circle class="choke-point__ping" r="${r}" />
              <circle class="choke-point__dot" r="${r}" />
              <text class="choke-point__num" y="0.5">${i + 1}</text>
            </g>`;
  }).join('\n');

  const legend = points.map((p, i) => {
    const accent = p.accent ? ' choke-legend__item--accent' : '';
    return `          <div class="choke-legend__item${accent}">
            <span class="choke-legend__num">${i + 1}</span>
            <div class="choke-legend__body">
              <b>${rich(p.label || '')}${p.detail ? ` <span class="choke-legend__detail">${rich(p.detail)}</span>` : ''}</b>
              <small>${rich(p.share || '')}</small>
              ${p.note ? `<small class="choke-legend__note">${rich(p.note)}</small>` : ''}
            </div>
          </div>`;
  }).join('\n');

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="map-layout anim d1">
          <div class="choke-map">
            <svg viewBox="${view.join(' ')}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${attr(c.title || slide.title)}">
              <g class="choke-map__land">
${land}
              </g>
              <g class="choke-countries">
${countryMarks}
              </g>
              <g class="choke-points">
${markers}
              </g>
${homeMark ? `${homeMark}\n` : ''}            </svg>
          </div>
          <div class="choke-legend anim d2">
${legend}
          </div>
        </div>
        <p class="map-scale anim d3">${rich(c.scale || '')}</p>
${c.note ? `        <p class="sub anim d3" style="margin-top: var(--space-2); font-size: .86rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Barras verticales agrupadas                                         */
/* ------------------------------------------------------------------ */

function bars(slide) {
  const c = slide.copy;
  const items = Array.isArray(c.items) ? c.items : [];
  const series = Array.isArray(c.series) ? c.series : [];
  const W = 800;
  const H = 260;
  const left = 58;
  const right = 28;
  const topY = 34;
  const bottomY = 208;
  const usable = bottomY - topY;
  const values = items.flatMap((it) => (Array.isArray(it.values) ? it.values.map(Number) : [Number(it.value)]));
  const dataMin = Math.min(0, ...values);
  const dataMax = Math.max(0, ...values);
  const min = Number.isFinite(Number(c.min)) ? Number(c.min) : dataMin;
  const max = Number.isFinite(Number(c.max)) ? Number(c.max) : dataMax;
  const span = max - min || 1;
  const baseY = topY + ((max - 0) / span) * usable;
  const groupW = (W - left - right) / Math.max(1, items.length);
  const perGroup = items.length && Array.isArray(items[0].values) ? items[0].values.length : 1;
  const gap = 8;
  const barW = Math.min(38, Math.max(12, (groupW - 26) / Math.max(1, perGroup)));

  const rects = [];
  const labels = [];
  items.forEach((item, gi) => {
    const vals = Array.isArray(item.values) ? item.values.map(Number) : [Number(item.value)];
    const groupStart = left + gi * groupW + (groupW - (vals.length * barW + (vals.length - 1) * gap)) / 2;
    vals.forEach((raw, si) => {
      const val = n(raw);
      const h = Math.max(1.5, (Math.abs(val) / span) * usable);
      const x = groupStart + si * (barW + gap);
      const pos = val >= 0;
      const y = pos ? baseY - h : baseY;
      const tone = item.tone || (item.accent && si === vals.length - 1 ? 'accent' : SERIES_ORDER[si % SERIES_ORDER.length]);
      const fill = toneColor(tone, si);
      const delay = (0.04 + gi * 0.06 + si * 0.05).toFixed(2);
      const loop = item.loop ? ' loop-glow' : '';
      const loopDelay = item.loop ? ' --delay: 1.6s;' : '';
      rects.push(`            <rect class="svg-bar${loop}" style="--d: ${delay}s;${loopDelay}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}"/>`);
      const labelY = pos ? y - 6 : y + h + 13;
      rects.push(`            <text x="${(x + barW / 2).toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" fill="${fill}" font-size="10.5" font-weight="800" class="mono">${esc(formatNum(val))}${c.unit ? esc(c.unit) : ''}</text>`);
    });
    labels.push(`            <text x="${(left + gi * groupW + groupW / 2).toFixed(1)}" y="${H - 22}" text-anchor="middle" fill="var(--text-sec)" font-size="10.5" class="mono">${esc(item.label)}</text>`);
  });

  const grid = [0, 0.5, 1].map((t) => {
    const gv = max - span * t;
    const gy = topY + t * usable;
    return `            <line x1="${left}" y1="${gy.toFixed(1)}" x2="${W - right}" y2="${gy.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 6"/>
            <text x="${left - 10}" y="${(gy + 3).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10.5" class="mono">${esc(formatNum(gv))}</text>`;
  }).join('\n');

  const zeroLabel = c.zeroLabel
    ? `            <text x="${left - 10}" y="${(baseY + 3).toFixed(1)}" text-anchor="end" fill="var(--accent)" font-size="9.5" font-weight="800" class="mono">${esc(c.zeroLabel)}</text>`
    : '';

  const legend = series.length
    ? `        <div class="chart-legend anim d2" style="max-width: 820px;">
${series.map((s, i) => `          <div class="mono" style="font-size: .75rem; font-weight: 800; color: ${toneColor(SERIES_ORDER[i % SERIES_ORDER.length], i)};">${esc(s)}</div>`).join('\n')}
        </div>
`
    : '';

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="chart-wrap anim d1">
          <svg viewBox="0 0 ${W} ${H}" width="100%" height="auto" role="img" aria-label="${attr(c.title || slide.title)}">
${grid}
            <line x1="${left}" y1="${baseY.toFixed(1)}" x2="${W - right}" y2="${baseY.toFixed(1)}" stroke="var(--text)" stroke-width="1.5"/>
${zeroLabel}
${rects.join('\n')}
${labels.join('\n')}
          </svg>
        </div>
${legend}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Barra de participación 100%                                         */
/* ------------------------------------------------------------------ */

function sharebar(slide) {
  const c = slide.copy;
  const segments = Array.isArray(c.segments) ? c.segments : Array.isArray(c.items) ? c.items : [];
  const total = Number(c.total) > 0 ? Number(c.total) : segments.reduce((sum, s) => sum + n(s.value), 0) || 1;

  const track = segments.map((seg, i) => {
    const pct = Math.max(0, Math.min(100, (n(seg.value) / total) * 100));
    const tone = toneClass(seg.tone, i);
    const text = pct >= 8 ? esc(seg.barDisplay ?? seg.display ?? `${formatNum(pct)}%`) : '';
    const loop = seg.loop ? ' loop-glow' : '';
    const loopDelay = seg.loop ? ' --delay: 1.6s;' : '';
    return `          <div class="rc-sharebar-seg rc-sharebar-seg--${tone}${loop}" style="width: ${pct.toFixed(3)}%; --d: ${(0.05 + i * 0.1).toFixed(2)}s;${loopDelay}">${text}</div>`;
  }).join('\n');

  const labels = segments.map((seg, i) => {
    const pct = (n(seg.value) / total) * 100;
    const tone = toneClass(seg.tone, i);
    return `          <div class="rc-sharebar-label${tone === 'accent' ? ' rc-sharebar-label--accent' : ''}">
            <b>${esc(seg.display ?? `${formatNum(pct)}%`)}</b>
            <span>${rich(seg.label || '')}</span>
          </div>`;
  }).join('\n');

  const aligned = c.connectors === true;
  const labelCols = segments.map((seg) => `${((n(seg.value) / total) * 100).toFixed(3)}%`).join(' ');
  const labelStyle = aligned ? ` style="grid-template-columns: ${labelCols};"` : '';
  const labelClass = aligned ? ' rc-sharebar-labels--aligned' : '';

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="rc-chart anim d1">
${c.chartTitle ? `          <div class="rc-chart-head"><div class="rc-chart-title">${rich(c.chartTitle)}</div>${c.chartValue ? `<div class="rc-chart-value">${rich(c.chartValue)}</div>` : ''}</div>\n` : ''}          <div class="rc-sharebar">
            <div class="rc-sharebar-track">
${track}
            </div>
            <div class="rc-sharebar-labels${labelClass}"${labelStyle}>
${labels}
            </div>
          </div>
        </div>
${c.insight ? `        <p class="sub anim d2" style="margin-top: 18px; max-width: 82ch;">${rich(c.insight)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Columnas apiladas con total                                         */
/* ------------------------------------------------------------------ */

function stackbar(slide) {
  const c = slide.copy;
  const columns = Array.isArray(c.columns) ? c.columns : [];
  const totals = columns.map((col) => {
    const segs = Array.isArray(col.segments) ? col.segments : [];
    return n(col.value ?? col.totalValue ?? segs.reduce((sum, s) => sum + n(s.value), 0));
  });
  const max = Number(c.max) > 0 ? Number(c.max) : Math.max(1, ...totals);

  const html = columns.map((col, ci) => {
    const segs = Array.isArray(col.segments) ? col.segments : [];
    const total = totals[ci];
    const stack = segs.map((seg, si) => {
      const h = Math.max(0, Math.min(100, (n(seg.value) / max) * 100));
      const tone = toneClass(seg.tone, si);
      const ghost = seg.dashed || col.dashed ? ' rc-column-seg--ghost' : '';
      const text = h >= 9 ? esc(seg.display ?? formatNum(n(seg.value))) : '';
      return `            <div class="rc-column-seg rc-column-seg--${tone}${ghost}" style="height: ${h.toFixed(2)}%; --d: ${(0.05 + ci * 0.1 + si * 0.06).toFixed(2)}s;">${text}</div>`;
    }).join('\n');
    const totalLabel = col.total ?? col.totalDisplay ?? formatNum(total);
    return `          <div class="rc-column">
            <div class="rc-column-total${col.accent ? ' rc-column-total--accent' : ''}">${esc(totalLabel)}</div>
            <div class="rc-column-stack">
${stack}
            </div>
            <div class="rc-column-label">${rich(col.label || '')}${col.sub ? `<small>${rich(col.sub)}</small>` : ''}</div>
          </div>`;
  }).join('\n');

  const legendSource = Array.isArray(columns[0]?.segments) ? columns[0].segments : [];
  const legend = legendSource.length
    ? `          <div class="rc-legend anim d2" style="justify-content: center; margin-top: 18px;">
${legendSource.map((seg, i) => {
      const tone = toneClass(seg.tone, i);
      return `            <div class="rc-legend-item"><span class="rc-legend-swatch rc-legend-swatch--${tone}"></span>${rich(seg.label)}</div>`;
    }).join('\n')}
          </div>\n`
    : '';

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="rc-chart rc-chart--center anim d1">
${c.chartTitle ? `          <div class="rc-chart-head"><div class="rc-chart-title">${rich(c.chartTitle)}</div>${c.chartValue ? `<div class="rc-chart-value">${rich(c.chartValue)}</div>` : ''}</div>\n` : ''}          <div class="rc-columns">
${html}
          </div>
${legend}        </div>
${c.insight ? `        <p class="sub anim d2" style="margin-top: 18px; max-width: 82ch;">${rich(c.insight)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Cascada                                                             */
/* ------------------------------------------------------------------ */

function waterfall(slide) {
  const c = slide.copy;
  const items = Array.isArray(c.items) ? c.items : [];
  let running = 0;
  const steps = items.map((item) => {
    const value = n(item.value);
    const type = item.type || 'delta';
    let start = running;
    let end = running + value;
    if (type === 'start') {
      start = 0;
      end = value;
    } else if (type === 'total') {
      start = 0;
      end = value;
    }
    running = end;
    return { ...item, start, end, value, type };
  });

  const W = 860;
  const H = 330;
  const left = 64;
  const right = 26;
  const top = 34;
  const bottom = 62;
  const all = steps.flatMap((s) => [s.start, s.end, 0]);
  const rawMin = Math.min(0, ...all);
  const rawMax = Math.max(0, ...all);
  const nice = niceBounds(rawMin, rawMax);
  const min = c.min != null ? n(c.min) : nice.min;
  const max = c.max != null ? n(c.max) : nice.max;
  const span = max - min || 1;
  const y = (v) => top + ((max - v) / span) * (H - top - bottom);
  const zeroY = y(0);
  const groupW = (W - left - right) / Math.max(1, steps.length);
  const barW = Math.min(72, Math.max(26, groupW * 0.52));

  const bars = [];
  const connectors = [];
  const labels = [];
  steps.forEach((step, i) => {
    const x = left + i * groupW + (groupW - barW) / 2;
    const yTop = y(Math.max(step.start, step.end));
    const yBottom = y(Math.min(step.start, step.end));
    const h = Math.max(2, yBottom - yTop);
    const tone = step.tone || (step.type === 'total' ? 'accent' : step.type === 'start' ? 'text' : step.value < 0 ? 'accent' : 'muted');
    const fill = toneColor(tone, i);
    const loop = step.loop ? ' loop-glow' : '';
    const loopDelay = step.loop ? ' --delay: 1.6s;' : '';
    bars.push(`            <rect class="svg-bar${loop}" style="--d: ${(0.05 + i * 0.08).toFixed(2)}s;${loopDelay}" x="${x.toFixed(1)}" y="${yTop.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}"/>`);
    const labelY = step.value >= 0 ? yTop - 7 : yBottom + 15;
    const display = step.display ?? `${step.value > 0 && step.type === 'delta' ? '+' : ''}${formatNum(step.value)}${c.unit || ''}`;
    bars.push(`            <text x="${(x + barW / 2).toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" fill="${fill}" font-size="10.5" font-weight="900" class="mono">${esc(display)}</text>`);
    labels.push(`            <text x="${(x + barW / 2).toFixed(1)}" y="${H - 26}" text-anchor="middle" fill="var(--text-sec)" font-size="10" font-weight="700" class="mono">${esc(step.label || '')}</text>`);
    if (step.detail) {
      labels.push(`            <text x="${(x + barW / 2).toFixed(1)}" y="${H - 12}" text-anchor="middle" fill="var(--muted)" font-size="10.5" class="mono">${esc(step.detail)}</text>`);
    }
    if (i < steps.length - 1) {
      const nextX = left + (i + 1) * groupW + (groupW - barW) / 2;
      const cy = y(step.end);
      connectors.push(`            <line x1="${(x + barW).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${nextX.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 4"/>`);
    }
  });

  const grid = [0, 0.5, 1].map((t) => {
    const gv = max - span * t;
    const gy = top + t * (H - top - bottom);
    return `            <line x1="${left}" y1="${gy.toFixed(1)}" x2="${W - right}" y2="${gy.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 6"/>
            <text x="${left - 10}" y="${(gy + 3).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10.5" class="mono">${esc(formatNum(gv))}</text>`;
  }).join('\n');

  const centered = c.center === true;
  const centeredTitle = centered
    ? { titleStyle: c.titleStyle ?? 'max-width: none;', subStyle: c.subStyle ?? 'max-width: none;' }
    : { titleStyle: c.titleStyle, subStyle: c.subStyle };
  return {
    body: `      <div class="stage ${centered ? 'stage--center' : 'stage--data'}">
${titleBlock(c, centeredTitle)}        <div class="chart-wrap anim d1" style="max-width: 1060px;">
          <svg viewBox="0 0 ${W} ${H}" width="100%" height="auto" role="img" aria-label="${attr(c.title || slide.title)}">
${grid}
${connectors.join('\n')}
${bars.join('\n')}
${labels.join('\n')}
            <line x1="${left}" y1="${zeroY.toFixed(1)}" x2="${W - right}" y2="${zeroY.toFixed(1)}" stroke="var(--text)" stroke-width="1.5"/>
          </svg>
        </div>
${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Matriz de puntos / waffle                                           */
/* ------------------------------------------------------------------ */

function dots(slide) {
  const c = slide.copy;

  if (c.mode === 'waffle') {
    const segments = Array.isArray(c.segments) ? c.segments : [];
    const glyph = c.glyph === 'window' ? ' rc-dot--window' : '';
    const cells = [];
    for (const [i, seg] of segments.entries()) {
      const count = Math.round(n(seg.value));
      for (let k = 0; k < count; k += 1) cells.push({ tone: toneClass(seg.tone, i), label: seg.label });
    }
    while (cells.length < 100) cells.push({ tone: 'faint', label: '' });
    const grid = cells.slice(0, 100).map((cell, i) => {
      const delay = (0.01 * i).toFixed(2);
      return `            <span class="rc-dot rc-dot--${cell.tone}${glyph}" style="--d: ${delay}s;" title="${attr(cell.label)}"></span>`;
    }).join('\n');
    const legend = segments.map((seg, i) => {
      const tone = toneClass(seg.tone, i);
      return `          <div class="rc-legend-item"><span class="rc-legend-swatch rc-legend-swatch--${tone}${glyph ? ' rc-legend-swatch--window' : ''}"></span>${rich(seg.label)} · ${esc(seg.display ?? `${formatNum(n(seg.value))}%`)}</div>`;
    }).join('\n');
    return {
      body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="rc-chart rc-chart--center anim d1">
${c.chartTitle ? `          <div class="rc-chart-head"><div class="rc-chart-title">${rich(c.chartTitle)}</div></div>\n` : ''}          <div class="rc-dots-grid rc-dots-grid--waffle" style="grid-template-columns: repeat(10, auto); justify-content: center;">
${grid}
          </div>
          <div class="rc-legend" style="justify-content: center; margin-top: 18px;">
${legend}
          </div>
        </div>
${c.note ? `        <p class="sub anim d2" style="margin-top: 16px; font-size: .86rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
    };
  }

  const groups = Array.isArray(c.groups) ? c.groups : [];
  const columns = Number(c.columns) > 0 ? Number(c.columns) : 10;
  const globalPerUnit = n(c.perUnit) || 1;
  const filledFor = (group) => Math.max(0, Math.round(n(group.value) / (n(group.perUnit) || globalPerUnit)));
  const maxFilled = Math.max(1, ...groups.map(filledFor));

  const html = groups.map((group, gi) => {
    const filled = filledFor(group);
    const total = c.empty ? Math.max(filled, n(group.max) || maxFilled) : filled;
    const tone = toneClass(group.tone, gi);
    const loop = group.loop ? ' loop-glow' : '';
    const loopDelay = group.loop ? ' --delay: 1.6s;' : '';
    const cells = [];
    for (let i = 0; i < total; i += 1) {
      const isFilled = i < filled;
      cells.push(`            <span class="rc-dot rc-dot--${isFilled ? tone : 'ghost'}${isFilled ? loop : ''}" style="--d: ${(0.01 * i).toFixed(2)}s;${isFilled ? loopDelay : ''}"></span>`);
    }
    return `          <div class="rc-dots-group">
            <div class="rc-dots-head"><b>${esc(group.display ?? formatNum(n(group.value)))}${esc(group.unit || '')}</b><span>${rich(group.label || '')}${group.sub ? ` · ${rich(group.sub)}` : ''}</span></div>
            <div class="rc-dots-grid" style="grid-template-columns: repeat(${columns}, auto);">
${cells.join('\n')}
            </div>
          </div>`;
  }).join('\n');

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="rc-chart anim d1">
${c.chartTitle ? `          <div class="rc-chart-head"><div class="rc-chart-title">${rich(c.chartTitle)}</div>${c.chartValue ? `<div class="rc-chart-value">${rich(c.chartValue)}</div>` : ''}</div>\n` : ''}          <div class="rc-dots">
${html}
          </div>
${c.perUnitLabel ? `          <div class="rc-dots-foot" style="margin-top: 16px;">${rich(c.perUnitLabel)}</div>\n` : ''}        </div>
${c.note ? `        <p class="sub anim d2" style="margin-top: var(--space-3); font-size: .86rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Rangos / gantt / lollipop                                           */
/* ------------------------------------------------------------------ */

function ranges(slide) {
  const c = slide.copy;
  // `rows` es el nombre canónico; `items` se acepta como alias para no dejar
  // el gráfico vacío si el deck usa el nombre de otros renderers.
  const rows = Array.isArray(c.rows) ? c.rows : Array.isArray(c.items) ? c.items : [];
  const all = rows.flatMap((r) => {
    const vals = [r.from, r.to, r.marker, ...(Array.isArray(r.markers) ? r.markers.map((m) => m.value ?? m) : [])];
    return vals.filter((v) => v != null).map(n);
  });
  const min = c.min != null ? n(c.min) : Math.min(...all, 0);
  const max = c.max != null ? n(c.max) : Math.max(...all, 1);
  const span = max - min || 1;
  const pct = (v) => ((n(v) - min) / span) * 100;
  const lollipop = c.mode === 'lollipop';

  const html = rows.map((row, i) => {
    const from = n(row.from);
    const to = n(row.to);
    const left = Math.min(pct(from), pct(to));
    const width = Math.max(0.5, Math.abs(pct(to) - pct(from)));
    const tone = toneClass(row.tone, i);
    const ghost = row.dashed ? ' rc-range-bar--ghost' : '';
    const bar = lollipop
      ? `            <div class="rc-range-bar rc-range-bar--line rc-range-bar--${tone}" style="left: ${left.toFixed(2)}%; width: ${width.toFixed(2)}%; --d: ${(0.05 + i * 0.08).toFixed(2)}s;"></div>
            <span class="rc-range-marker" style="left: ${pct(from).toFixed(2)}%;"></span>
            <span class="rc-range-marker" style="left: ${pct(to).toFixed(2)}%;"></span>`
      : `            <div class="rc-range-bar rc-range-bar--${tone}${ghost}" style="left: ${left.toFixed(2)}%; width: ${width.toFixed(2)}%; --d: ${(0.05 + i * 0.08).toFixed(2)}s;"></div>`;
    const markers = Array.isArray(row.markers)
      ? row.markers.map((m) => {
        const value = n(m.value ?? m);
        return `<span class="rc-range-marker" style="left: ${pct(value).toFixed(2)}%; background: ${toneColor(m.tone || 'accent', 2)};"></span>`;
      }).join('')
      : row.marker != null
        ? `<span class="rc-range-marker" style="left: ${pct(row.marker).toFixed(2)}%;"></span>`
        : '';
    return `          <div class="rc-range">
            <div class="rc-range-label">${rich(row.label || '')}${row.sub ? `<small>${rich(row.sub)}</small>` : ''}</div>
            <div class="rc-range-track">
${bar}${markers}
            </div>
          </div>`;
  }).join('\n');

  const ticks = Array.isArray(c.ticks) && c.ticks.length
    ? c.ticks
    : [min, min + span / 2, max];
  const tickLabels = Array.isArray(c.tickLabels) ? c.tickLabels : [];
  const scale = ticks.map((t, i) => {
    const label = tickLabels[i] != null
      ? tickLabels[i]
      : `${formatNum(t)}${c.unit ? ` ${c.unit}` : ''}`;
    return `<span>${esc(label)}</span>`;
  }).join('');

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="rc-chart anim d1">
${c.chartTitle ? `          <div class="rc-chart-head"><div class="rc-chart-title">${rich(c.chartTitle)}</div>${c.chartValue ? `<div class="rc-chart-value">${rich(c.chartValue)}</div>` : ''}</div>\n` : ''}          <div class="rc-ranges">
${html}
          </div>
          <div class="rc-range-scale">${scale}</div>
        </div>
${c.note ? `        <p class="sub anim d2" style="margin-top: 16px; font-size: .86rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Mapa de calor                                                       */
/* ------------------------------------------------------------------ */

function heatmap(slide) {
  const c = slide.copy;
  const columns = Array.isArray(c.columns) ? c.columns : [];
  const rows = Array.isArray(c.rows) ? c.rows : [];
  const cellValue = (cell) => (cell && typeof cell === 'object' ? n(cell.value) : n(cell));
  const all = rows.flatMap((row) => (Array.isArray(row.cells) ? row.cells.map(cellValue) : []));
  const min = c.min != null ? n(c.min) : Math.min(...all);
  const max = c.max != null ? n(c.max) : Math.max(...all);
  const span = max - min || 1;

  const head = columns.length
    ? `          <thead><tr><th>${esc(c.rowLabel || '')}</th>${columns.map((col) => `<th>${rich(typeof col === 'object' ? col.label : col)}</th>`).join('')}</tr></thead>\n`
    : '';
  const body = rows.map((row) => {
    const cells = Array.isArray(row.cells) ? row.cells : [];
    return `            <tr><td>${rich(row.label || '')}</td>${cells.map((cell) => {
      const value = cellValue(cell);
      const ratio = (value - min) / span;
      const pct = Math.round(14 + ratio * 76);
      const estimate = cell && typeof cell === 'object' && cell.estimate;
      const display = cell && typeof cell === 'object' && cell.display != null ? cell.display : formatNum(value);
      const cls = `${ratio > 0.52 ? ' rc-heat--hi' : ''}${estimate ? ' rc-heat--est' : ''}`;
      return `<td class="${cls.trim()}" style="background: color-mix(in srgb, var(--accent) ${pct}%, var(--surface));">${esc(display)}</td>`;
    }).join('')}</tr>`;
  }).join('\n');

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="anim d1" style="width: 100%; overflow-x: auto;">
          <table class="rc-heatmap">
${head}            <tbody>
${body}
            </tbody>
          </table>
        </div>
${c.note ? `        <p class="sub anim d2" style="margin-top: var(--space-3); font-size: .84rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Pila de capas                                                       */
/* ------------------------------------------------------------------ */

function stack(slide) {
  const c = slide.copy;
  const layers = Array.isArray(c.layers) ? c.layers : [];
  const html = layers.map((layer) => `          <div class="rc-layer${layer.tone === 'base' ? ' rc-layer--base' : layer.tone === 'plain' ? ' rc-layer--plain' : ''}">
            <b>${rich(layer.label || '')}</b>
            ${layer.note ? `<span>${rich(layer.note)}</span>` : ''}
          </div>`).join('\n');

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="rc-chart anim d1">
          <div class="rc-stacklayers">
${html}
          </div>
        </div>
${c.note ? `        <p class="sub anim d2" style="margin-top: 16px; font-size: .86rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Timeline de puntos                                                  */
/* ------------------------------------------------------------------ */

function timelineAxis(slide) {
  const c = slide.copy;
  const events = Array.isArray(c.events) ? c.events : [];
  const from = n(c.from);
  const to = n(c.to) || from + 1;
  const W = 900;
  const left = 60;
  const right = 840;
  const axisY = 220;
  const stemTop = 132;
  const x = (value) => left + ((n(value) - from) / ((to - from) || 1)) * (right - left);
  const ticks = Array.isArray(c.ticks) && c.ticks.length
    ? c.ticks
    : Array.from({ length: 10 }, (_, i) => from + ((to - from) * i) / 9);

  const tickHtml = ticks.map((tick) => {
    const value = tick && typeof tick === 'object' ? tick.value : tick;
    const label = tick && typeof tick === 'object' ? tick.label : tick;
    const tx = x(value).toFixed(1);
    return `            <line x1="${tx}" y1="${axisY}" x2="${tx}" y2="${axisY + 9}" stroke="var(--muted)" stroke-width="1.2"/>
            <text x="${tx}" y="${axisY + 30}" text-anchor="middle" fill="var(--muted)" font-size="12" font-weight="650" class="mono">${esc(String(label))}</text>`;
  }).join('\n');

  const eventHtml = events.map((event, i) => {
    const at = event.at != null ? event.at : event.year != null ? event.year : from;
    const ex = x(at).toFixed(1);
    const accent = event.accent != null ? event.accent : i === events.length - 1;
    const color = accent ? 'var(--accent)' : 'var(--text)';
    const caption = accent ? 'var(--accent-text)' : 'var(--muted)';
    return `            <line class="rc-axis-stem" style="--d: ${(0.3 + i * 0.2).toFixed(2)}s;" pathLength="1"
                  x1="${ex}" y1="${axisY}" x2="${ex}" y2="${stemTop}"
                  stroke="${accent ? 'var(--accent)' : 'var(--text-sec)'}" stroke-width="${accent ? 2 : 1.6}"/>
            <circle class="anim-pop" style="--d: ${(0.45 + i * 0.2).toFixed(2)}s;" cx="${ex}" cy="${axisY}" r="${accent ? 6 : 5}"
                    fill="${accent ? 'var(--accent)' : 'var(--bg)'}" stroke="${accent ? 'var(--accent)' : 'var(--text-sec)'}" stroke-width="2"/>
            <text class="rc-axis-label" style="--d: ${(0.55 + i * 0.2).toFixed(2)}s;" x="${ex}" y="${stemTop - 34}" text-anchor="middle"
                  fill="${color}" font-size="15" font-weight="800">${esc(event.date || '')}</text>
            <text class="rc-axis-label" style="--d: ${(0.6 + i * 0.2).toFixed(2)}s;" x="${ex}" y="${stemTop - 12}" text-anchor="middle"
                  fill="${caption}" font-size="13" font-weight="600">${esc(event.label || '')}</text>`;
  }).join('\n');

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="chart-wrap anim d1">
          <svg viewBox="0 0 ${W} 300" width="100%" height="auto" role="img" aria-label="${attr(c.title || slide.title)}">
            <line x1="${left}" y1="${axisY}" x2="${right}" y2="${axisY}" stroke="var(--border)" stroke-width="1.4"/>
${tickHtml}
${eventHtml}
          </svg>
        </div>
${footnote(slide)}      </div>
`,
  };
}

function timeline(slide) {
  const c = slide.copy;
  if (c.mode === 'axis') return timelineAxis(slide);
  const events = Array.isArray(c.events) ? c.events : [];
  const n = events.length;
  const startX = 76;
  const endX = 724;
  const y = 70;
  const xs = events.map((e, i) => (e.x != null ? Number(e.x) : n === 1 ? 400 : startX + (i * (endX - startX)) / (n - 1)));
  const node = (e, i) => {
    const accent = e.accent != null ? e.accent : i === n - 1;
    const ring = e.ring != null ? e.ring : i === n - 1;
    const color = accent ? 'var(--accent)' : i === 0 ? 'var(--muted)' : 'var(--text)';
    const labelColor = accent ? 'var(--accent)' : 'var(--text)';
    const detailColor = accent ? 'var(--text-sec)' : 'var(--muted)';
    return [
      ring ? `            <circle class="pulse-ring" style="--delay: 1.3s;" cx="${xs[i].toFixed(1)}" cy="${y}" r="10" fill="none" stroke="var(--accent)" stroke-width="1.6"/>` : '',
      `            <circle class="anim-pop" style="--d: ${(0.05 + i * 0.1).toFixed(2)}s;" cx="${xs[i].toFixed(1)}" cy="${y}" r="${accent ? 10 : 8}" fill="${color}"/>`,
      `            <text x="${xs[i].toFixed(1)}" y="42" text-anchor="middle" fill="${color}" font-size="13" font-weight="900" class="mono">${esc(e.date)}</text>`,
      `            <text x="${xs[i].toFixed(1)}" y="106" text-anchor="middle" fill="${labelColor}" font-size="14" font-weight="800">${esc(e.label)}</text>`,
      e.detail ? `            <text x="${xs[i].toFixed(1)}" y="126" text-anchor="middle" fill="${detailColor}" font-size="12">${esc(e.detail)}</text>` : '',
    ].filter(Boolean).join('\n');
  };

  return {
    body: `      <div class="stage ${c.center === true ? 'stage--center' : 'stage--data'}">
${titleBlock(c)}        <div class="chart-wrap anim d1">
          <svg viewBox="0 0 800 165" width="100%" height="auto" role="img" aria-label="${attr(c.title || slide.title)}">
            <line x1="${startX}" y1="${y}" x2="${endX}" y2="${y}" stroke="var(--border)" stroke-width="3"/>
${events.map(node).join('\n')}
          </svg>
        </div>
${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Línea                                                               */
/* ------------------------------------------------------------------ */

function normalizeSeries(c) {
  let labels = Array.isArray(c.labels) ? c.labels : [];
  let series = [];

  if (Array.isArray(c.series)) {
    series = c.series.map((s, i) => ({
      label: s.label || `Serie ${i + 1}`,
      values: (Array.isArray(s.values) ? s.values : []).map(n),
      tone: s.tone || SERIES_ORDER[i % SERIES_ORDER.length],
      dashed: !!s.dashed,
      showValues: s.showValues,
      endLabelDy: s.endLabelDy,
    }));
  } else if (Array.isArray(c.lines)) {
    series = c.lines.map((s, i) => ({
      label: s.label || `Serie ${i + 1}`,
      values: (Array.isArray(s.values) ? s.values : []).map(n),
      tone: s.tone || SERIES_ORDER[i % SERIES_ORDER.length],
      dashed: !!s.dashed,
      showValues: s.showValues,
      endLabelDy: s.endLabelDy,
    }));
  } else if (c.series && typeof c.series === 'object') {
    labels = Array.isArray(c.series.labels) ? c.series.labels : labels;
    series = [{
      label: c.series.label || c.seriesLabel || '',
      values: (Array.isArray(c.series.values) ? c.series.values : []).map(n),
      tone: c.series.tone || 'text',
      dashed: !!c.series.dashed,
      showValues: c.series.showValues,
      endLabelDy: c.series.endLabelDy,
    }];
  } else if (Array.isArray(c.values)) {
    series = [{
      label: c.seriesLabel || '',
      values: c.values.map(n),
      tone: c.tone || 'text',
      showValues: c.showValues,
    }];
  }

  const maxLen = Math.max(1, labels.length, ...series.map((s) => s.values.length));
  if (labels.length < maxLen) {
    labels = Array.from({ length: maxLen }, (_, i) => labels[i] ?? `P${i + 1}`);
  }
  return { labels, series };
}

function chartGeometry(c) {
  const { labels, series } = normalizeSeries(c);
  const maxLen = Math.max(1, labels.length, ...series.map((s) => s.values.length));
  const W = 900;
  const H = 360;
  const left = 70;
  const right = c.endLabels ? 142 : 58;
  const top = 40;
  const bottom = c.events && c.events.length ? 96 : 68;

  const all = series.flatMap((s) => s.values);
  if (c.threshold != null) all.push(n(typeof c.threshold === 'object' ? c.threshold.value : c.threshold));
  if (Array.isArray(c.thresholds)) {
    for (const t of c.thresholds) {
      const value = t && typeof t === 'object' ? t.value : t;
      if (value != null) all.push(n(value));
    }
  }
  if (c.baseline != null) all.push(n(c.baseline));
  if (c.bands) all.push(0);

  let min = c.min != null ? n(c.min) : Math.min(...all);
  let max = c.max != null ? n(c.max) : Math.max(...all);
  if (min === max) {
    min -= 1;
    max += 1;
  }
  if (c.min == null || c.max == null) {
    const pad = (max - min) * 0.05;
    const nice = niceBounds(min - pad, max + pad);
    if (c.min == null) min = nice.min;
    if (c.max == null) max = nice.max;
  }
  if (c.zeroLine) min = Math.min(min, 0);

  const span = max - min || 1;
  const x = (i) => left + (i * (W - left - right)) / Math.max(1, maxLen - 1);
  const y = (v) => top + ((max - v) / span) * (H - top - bottom);
  return { labels, series, maxLen, W, H, left, right, top, bottom, min, max, span, x, y };
}

function axisGrid(g, unit) {
  return [0, 0.5, 1].map((t) => {
    const gv = g.max - g.span * t;
    const gy = g.top + t * (g.H - g.top - g.bottom);
    const unitLabel = t === 0 && unit ? (unit === '%' ? '%' : ` ${unit}`) : '';
    return `            <line x1="${g.left}" y1="${gy.toFixed(1)}" x2="${g.W - g.right}" y2="${gy.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 6"/>
            <text x="${g.left - 10}" y="${(gy + 3).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10.5" class="mono">${esc(formatNum(gv))}${esc(unitLabel)}</text>`;
  }).join('\n');
}

function xAxis(g, c) {
  const every = Math.max(1, Math.ceil(g.labels.length / 8));
  const eventIndexes = new Set(
    (Array.isArray(c.events) ? c.events : []).map((event) => Math.max(0, Math.min(g.maxLen - 1, n(event.index))))
  );
  return g.labels.map((label, i) => {
    if (eventIndexes.has(i)) return '';
    if (i % every !== 0 && i !== g.labels.length - 1) return '';
    return `            <text x="${g.x(i).toFixed(1)}" y="${g.H - (g.bottom > 80 ? 34 : 26)}" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700" class="mono">${esc(label)}</text>`;
  }).filter(Boolean).join('\n');
}

function lineAnnotations(c, g) {
  const parts = [];

  if (Array.isArray(c.bands)) {
    for (const band of c.bands) {
      const from = g.x(Math.max(0, n(band.from)));
      const to = g.x(Math.min(g.maxLen - 1, n(band.to)));
      const x = Math.min(from, to);
      const w = Math.abs(to - from);
      parts.push(`            <rect x="${x.toFixed(1)}" y="${g.top}" width="${Math.max(2, w).toFixed(1)}" height="${(g.H - g.top - g.bottom).toFixed(1)}" fill="var(--accent)" opacity="${band.opacity ?? 0.08}" rx="4"/>`);
      if (band.label) {
        parts.push(`            <text x="${(x + Math.max(2, w) / 2).toFixed(1)}" y="${(g.top + 14).toFixed(1)}" text-anchor="middle" fill="var(--accent)" font-size="10.5" font-weight="800" class="mono">${esc(band.label)}</text>`);
      }
    }
  }

  if (c.threshold != null) {
    const t = typeof c.threshold === 'object' ? c.threshold : { value: c.threshold };
    const ty = g.y(n(t.value));
    parts.push(`            <line x1="${g.left}" y1="${ty.toFixed(1)}" x2="${g.W - g.right}" y2="${ty.toFixed(1)}" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="6 5"/>`);
    if (t.label) {
      parts.push(`            <text x="${(g.left + 4).toFixed(1)}" y="${Math.max(g.top + 11, ty - 7).toFixed(1)}" text-anchor="start" fill="var(--accent)" font-size="10.5" font-weight="800" class="mono">${esc(t.label)}</text>`);
    }
  }

  if (Array.isArray(c.thresholds)) {
    for (const raw of c.thresholds) {
      const t = raw && typeof raw === 'object' ? raw : { value: raw };
      if (t.value == null) continue;
      const ty = g.y(n(t.value));
      parts.push(`            <line x1="${g.left}" y1="${ty.toFixed(1)}" x2="${g.W - g.right}" y2="${ty.toFixed(1)}" stroke="var(--muted)" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 6"/>`);
      if (t.label) {
        parts.push(`            <text x="${(g.left - 10).toFixed(1)}" y="${(ty + 3.5).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10.5" font-weight="700" class="mono" stroke="var(--bg)" stroke-width="3" paint-order="stroke">${esc(t.label)}</text>`);
      }
    }
  }

  if (Array.isArray(c.events)) {
    for (const event of c.events) {
      const ex = g.x(Math.max(0, Math.min(g.maxLen - 1, n(event.index))));
      parts.push(`            <line x1="${ex.toFixed(1)}" y1="${g.top}" x2="${ex.toFixed(1)}" y2="${g.H - g.bottom + 10}" stroke="var(--border)" stroke-width="1" stroke-dasharray="2 4"/>`);
      parts.push(`            <text x="${ex.toFixed(1)}" y="${g.H - 34}" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="900" class="mono">${esc(event.label || '')}</text>`);
      if (event.date) {
        parts.push(`            <text x="${ex.toFixed(1)}" y="${g.H - 18}" text-anchor="middle" fill="var(--muted)" font-size="10.5" class="mono">${esc(event.date)}</text>`);
      }
    }
  }

  return parts.join('\n');
}

function lineCallouts(c, g) {
  if (!Array.isArray(c.callouts)) return '';
  return c.callouts.map((callout) => {
    const si = Math.max(0, Math.min(g.series.length - 1, n(callout.series)));
    const series = g.series[si];
    const i = Math.max(0, Math.min(series.values.length - 1, n(callout.index)));
    const value = series.values[i];
    const cx = g.x(i);
    const cy = g.y(value);
    const dx = callout.dx != null ? n(callout.dx) : 14;
    const dy = callout.dy != null ? n(callout.dy) : -20;
    const anchor = cx > g.W * 0.62 ? 'end' : 'start';
    const tx = cx + (anchor === 'end' ? -Math.abs(dx) : Math.abs(dx));
    const tone = toneColor(callout.tone || 'accent', si);
    return `            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" fill="${tone}" stroke="var(--bg)" stroke-width="2"/>
            <text x="${tx.toFixed(1)}" y="${(cy + dy).toFixed(1)}" text-anchor="${anchor}" fill="${tone}" font-size="15" font-weight="900" class="mono" stroke="var(--bg)" stroke-width="4" paint-order="stroke">${esc(callout.value ?? formatNum(value))}</text>
${callout.label ? `            <text x="${tx.toFixed(1)}" y="${(cy + dy + 14).toFixed(1)}" text-anchor="${anchor}" fill="var(--muted)" font-size="10.5" font-weight="700">${esc(callout.label)}</text>` : ''}`;
  }).join('\n');
}

function line(slide) {
  const c = slide.copy;
  const g = chartGeometry(c);
  const multi = g.series.length > 1;
  const highlight = c.highlight != null ? n(c.highlight) : -1;
  const highlightSeries = c.highlightSeries != null ? n(c.highlightSeries) : g.series.length - 1;
  const calloutKeys = new Set(
    (Array.isArray(c.callouts) ? c.callouts : []).map((callout) => `${n(callout.series)}:${n(callout.index)}`)
  );

  const lines = g.series.map((series, si) => {
    const points = series.values.map((v, i) => `${g.x(i).toFixed(1)},${g.y(v).toFixed(1)}`).join(' ');
    const color = toneColor(series.tone, si);
    const cls = series.dashed ? 'svg-line-dashed' : 'svg-line';
    const dash = '';
    return `            <polyline class="${cls}" fill="none" stroke="${color}" stroke-width="${multi ? 2.6 : 3.2}" stroke-linecap="round" stroke-linejoin="round" points="${points}"${dash}/>`;
  }).join('\n');

  const pulseSeries = multi ? highlightSeries : 0;
  const pulseIndex = highlight >= 0
    ? highlight
    : (g.series[pulseSeries]?.values.length ?? 1) - 1;
  const dots = g.series.map((series, si) => series.values.map((v, i) => {
    const isLast = i === series.values.length - 1;
    const isHi = (highlight >= 0 && i === highlight) || (multi && isLast && si === highlightSeries);
    const color = isHi ? 'var(--accent)' : toneColor(series.tone, si);
    const r = isHi ? 7 : multi ? 3.6 : 4.6;
    const ring = c.pulse === true && si === pulseSeries && i === pulseIndex
      ? `            <circle class="pulse-ring" style="--delay: 1.5s;" cx="${g.x(i).toFixed(1)}" cy="${g.y(v).toFixed(1)}" r="10" fill="none" stroke="var(--accent)" stroke-width="1.6"/>\n`
      : '';
    return `${ring}            <circle${isHi ? ' class="anim-pop" style="--d: .8s;"' : ''} cx="${g.x(i).toFixed(1)}" cy="${g.y(v).toFixed(1)}" r="${r}" fill="${color}"/>`;
  }).join('\n')).join('\n');

  const edgeItems = c.edgeLabels
    ? g.series.map((series, si) => {
      if (!series.values.length) return null;
      const last = series.values.length - 1;
      const accent = si === (multi ? highlightSeries : 0);
      return {
        si,
        start: { x: g.x(0), y: g.y(series.values[0]), value: series.values[0] },
        end: { x: g.x(last), y: g.y(series.values[last]), value: series.values[last] },
        accent,
      };
    }).filter(Boolean)
    : [];

  const edgeLabels = edgeItems.map(({ si, start, end, accent }) => {
    const unit = c.unit ? (c.unit === '%' ? '%' : ` ${c.unit}`) : '';
    const tone = accent ? 'var(--accent)' : 'var(--text)';
    const startBelow = start.y < g.top + 70;
    const startY = startBelow ? start.y + 38 : start.y - 22;
    const endBelow = end.y - 18 < g.top + 24;
    const endY = endBelow ? end.y + 46 : end.y - 18;
    const startCaptionY = startBelow ? startY + 18 : startY + 18;
    const endCaptionY = endBelow ? endY + 18 : endY + 18;
    return `            <circle class="anim-pop" style="--d: 1s;" cx="${end.x.toFixed(1)}" cy="${end.y.toFixed(1)}" r="6" fill="${accent ? 'var(--accent)' : 'var(--text)'}" stroke="var(--bg)" stroke-width="2"/>
            <text class="rc-edge-label" style="--d: 1.1s;" x="${start.x.toFixed(1)}" y="${startY.toFixed(1)}" text-anchor="start"
                  fill="var(--text-sec)" font-size="30" font-weight="900" letter-spacing="-.03em" stroke="var(--bg)" stroke-width="5" paint-order="stroke">${esc(formatNum(start.value))}${esc(unit)}</text>
${c.startCaption ? `            <text class="rc-edge-label" style="--d: 1.2s;" x="${start.x.toFixed(1)}" y="${startCaptionY.toFixed(1)}" text-anchor="start"
                  fill="var(--muted)" font-size="12" font-weight="600">${esc(c.startCaption)}</text>\n` : ''}            <text class="rc-edge-label" style="--d: 1.15s;" x="${end.x.toFixed(1)}" y="${endY.toFixed(1)}" text-anchor="end"
                  fill="${tone}" font-size="34" font-weight="900" letter-spacing="-.03em" stroke="var(--bg)" stroke-width="5" paint-order="stroke">${esc(formatNum(end.value))}${esc(unit)}</text>
${c.endCaption ? `            <text class="rc-edge-label" style="--d: 1.25s;" x="${end.x.toFixed(1)}" y="${endCaptionY.toFixed(1)}" text-anchor="end"
                  fill="var(--muted)" font-size="12" font-weight="600">${esc(c.endCaption)}</text>\n` : ''}`;
  }).join('\n');

  const valueLabels = g.series.map((series, si) => {
    const showAll = series.showValues === true || (!multi && series.showValues !== false);
    return series.values.map((v, i) => {
      const isLast = i === series.values.length - 1;
      if (calloutKeys.has(`${si}:${i}`)) return '';
      if (c.edgeLabels && (i === 0 || isLast)) return '';
      if (c.endLabels && isLast) return '';
      if (!showAll && !(multi && isLast)) return '';
      const isHi = (highlight >= 0 && i === highlight) || (multi && isLast && si === highlightSeries);
      return `            <text x="${g.x(i).toFixed(1)}" y="${(g.y(v) - 12).toFixed(1)}" text-anchor="middle" fill="${isHi ? 'var(--accent)' : 'var(--text)'}" font-size="${isHi ? 12 : 10.5}" font-weight="${isHi ? 900 : 800}" class="mono" stroke="var(--bg)" stroke-width="3" paint-order="stroke">${esc(formatNum(v))}${c.unit ? esc(c.unit) : ''}</text>`;
    }).filter(Boolean).join('\n');
  }).join('\n');

  // Rótulos finales: se separan solos cuando dos series terminan cerca.
  // `endLabelDy` queda como ajuste fino opcional en píxeles del viewBox.
  const endLabelItems = c.endLabels && !c.edgeLabels
    ? g.series.map((series, si) => {
      const i = series.values.length - 1;
      if (calloutKeys.has(`${si}:${i}`)) return null;
      const v = series.values[i];
      return { series, si, v, y: g.y(v), dy: Number(series.endLabelDy) || 0 };
    }).filter(Boolean)
    : [];

  // Cada bloque (rótulo + valor) ocupa ~14 px; 28 px de centro a centro deja aire.
  const MIN_END_GAP = 28;
  const ordered = [...endLabelItems].sort((a, b) => (a.y + a.dy) - (b.y + b.dy));
  for (let k = 1; k < ordered.length; k += 1) {
    const prev = ordered[k - 1];
    const cur = ordered[k];
    const prevCenter = prev.y + prev.dy;
    const curCenter = cur.y + cur.dy;
    if (curCenter - prevCenter < MIN_END_GAP) {
      cur.dy += prevCenter + MIN_END_GAP - curCenter;
    }
  }
  // Si el grupo se sale por abajo, se sube entero.
  const lastEnd = ordered[ordered.length - 1];
  if (lastEnd) {
    const floor = g.H - g.bottom + 4;
    const overflow = lastEnd.y + lastEnd.dy + 10 - floor;
    if (overflow > 0) {
      for (const item of ordered) item.dy -= overflow;
    }
  }

  const endLabels = endLabelItems.map(({ series, si, v, dy }) => {
    const label = series.label
      ? `            <text x="${(g.x(series.values.length - 1) + 10).toFixed(1)}" y="${(g.y(v) - 4 + dy).toFixed(1)}" fill="${toneColor(series.tone, si)}" font-size="11" font-weight="900" class="mono">${esc(series.label)}</text>\n`
      : '';
    const valueY = (series.label ? g.y(v) + 10 : g.y(v) + 4) + dy;
    return `${label}            <text x="${(g.x(series.values.length - 1) + 10).toFixed(1)}" y="${valueY.toFixed(1)}" fill="var(--muted)" font-size="10.5" class="mono">${esc(formatNum(v))}${c.unit ? esc(c.unit) : ''}</text>`;
  }).join('\n');

  const legend = multi
    ? `        <div class="rc-legend anim d2">
${g.series.map((series, si) => `          <div class="rc-legend-item"><span class="rc-legend-swatch" style="background: ${toneColor(series.tone, si)};"></span>${esc(series.label)}</div>`).join('\n')}
        </div>
`
    : '';

  const traceValues = Array.isArray(g.series[0]?.values) ? g.series[0].values : [];
  const traceAttrs = c.trace && traceValues.length
    ? ` data-line-trace="true" data-values="${traceValues.map((v) => n(v)).join(',')}" data-labels="${g.labels.map((l) => esc(l)).join(',')}"`
    : '';
  const traceLayer = c.trace && traceValues.length
    ? '\n          <g class="line-trace-layer" aria-hidden="true"></g>'
    : '';

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="chart-wrap anim d1" style="max-width: 1060px;">
          <svg viewBox="0 0 ${g.W} ${g.H}" width="100%" height="auto" role="img" aria-label="${attr(c.title || slide.title)}"${traceAttrs}>
${axisGrid(g, c.unit)}${lineAnnotations(c, g)}
${lines}
${dots}
${edgeLabels}
${valueLabels}
${endLabels}
${xAxis(g, c)}
${lineCallouts(c, g)}${traceLayer}
          </svg>
        </div>
${legend}${c.note ? `        <p class="sub anim d2" style="margin-top: 12px; font-size: .86rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Dos paneles sincronizados (barras arriba, línea abajo)              */
/* ------------------------------------------------------------------ */

function syncNumber(v, decimals = 2, signed = false, unit = '') {
  const value = n(v);
  const text = Math.abs(value).toFixed(decimals);
  if (value < 0) return `−${text}${unit}`;
  return `${signed && value > 0 ? '+' : ''}${text}${unit}`;
}

function sync(slide) {
  const c = slide.copy;
  const labels = Array.isArray(c.labels) ? c.labels.map((label) => String(label)) : [];
  const panels = Array.isArray(c.panels) ? c.panels.slice(0, 2) : [];
  if (!labels.length || panels.length !== 2) {
    return { body: '      <div class="stage stage--data"><p class="sub">Gráfico sync sin datos.</p></div>\n' };
  }

  const count = labels.length;
  const W = 900;
  const H = 384;
  const left = 64;
  const right = 24;
  const plotW = W - left - right;
  const step = plotW / count;
  const bandW = Math.max(18, step - 4);
  const cx = (i) => left + (i + 0.5) * step;

  const top0 = 68;
  const bottom0 = 188;
  const top1 = 228;
  const bottom1 = 344;
  const bounds = [
    { top: top0, bottom: bottom0, labelY: 56 },
    { top: top1, bottom: bottom1, labelY: 216 },
  ];

  const geo = panels.map((panel, pi) => {
    const values = (Array.isArray(panel.values) ? panel.values : []).map(n);
    const min = panel.min != null ? n(panel.min) : Math.min(...values, 0);
    const max = panel.max != null ? n(panel.max) : Math.max(...values, 1);
    const span = max - min || 1;
    const { top, bottom, labelY } = bounds[pi];
    const y = (value) => top + ((max - value) / span) * (bottom - top);
    const ticks = Array.isArray(panel.ticks) && panel.ticks.length
      ? panel.ticks.map(n)
      : [min, min + span / 2, max];
    return { panel, values, min, max, span, top, bottom, labelY, y, ticks };
  });

  const focus = c.focus != null && Number.isFinite(Number(c.focus))
    ? Math.max(0, Math.min(count - 1, Math.round(Number(c.focus))))
    : count - 1;

  const grid = geo.map((g) => g.ticks.map((tick) => {
    const gy = g.y(tick);
    const isZero = Math.abs(tick) < 1e-9;
    return `            <line x1="${left}" y1="${gy.toFixed(1)}" x2="${W - right}" y2="${gy.toFixed(1)}" stroke="var(--border)" stroke-dasharray="${isZero ? 'none' : '3 6'}" opacity="${isZero ? 1 : 0.65}"/>
            <text x="${left - 10}" y="${(gy + 4).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="12.5" class="mono">${esc(syncNumber(tick, 0))}</text>`;
  }).join('\n')).join('\n');

  let marks = '';
  const yAttrs = [];
  const displayAttrs = [];

  geo.forEach((g, pi) => {
    const color = pi === 1 ? 'var(--accent)' : 'var(--text-sec)';
    const yList = [];
    const displays = [];
    if (g.panel.type === 'bars') {
      const zeroY = g.y(0);
      marks += g.values.map((value, i) => {
        const valueY = g.y(value);
        const y = value >= 0 ? valueY : zeroY;
        const height = Math.max(0.8, Math.abs(valueY - zeroY));
        yList.push(valueY.toFixed(1));
        displays.push(syncNumber(value, g.panel.decimals ?? 2, !!g.panel.signed, g.panel.unit ?? '%'));
        return `            <rect class="sync-bar" x="${(cx(i) - step * 0.29).toFixed(1)}" y="${y.toFixed(1)}" width="${(step * 0.58).toFixed(1)}" height="${height.toFixed(1)}" rx="2" fill="${value < 0 ? 'var(--accent)' : 'var(--text-sec)'}" opacity="${value < 0 ? 1 : 0.9}"/>`;
      }).join('\n');
    } else {
      const points = g.values.map((value, i) => {
        const py = g.y(value);
        yList.push(py.toFixed(1));
        displays.push(syncNumber(value, g.panel.decimals ?? 2, !!g.panel.signed, g.panel.unit ?? '%'));
        return `${cx(i).toFixed(1)},${py.toFixed(1)}`;
      }).join(' ');
      marks += `            <polyline class="svg-line" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" points="${points}"/>\n`;
      marks += g.values.map((value, i) => `            <circle cx="${cx(i).toFixed(1)}" cy="${g.y(value).toFixed(1)}" r="2.6" fill="${color}"/>`).join('\n');
    }
    marks += `\n            <text class="sync-panel-label" x="16" y="${g.labelY}" fill="var(--text-sec)" font-size="13.5" font-weight="800">${esc(g.panel.label || '')}</text>`;
    yAttrs.push(yList);
    displayAttrs.push(displays);
  });

  const xTicks = Array.isArray(c.xTicks) && c.xTicks.length
    ? c.xTicks.map(n)
    : labels.map((_, i) => i).filter((i) => i === 0 || i === count - 1 || i % 5 === 0);
  const xLabels = xTicks.map((i) => {
    const idx = Math.max(0, Math.min(count - 1, Math.round(i)));
    return `            <text x="${cx(idx).toFixed(1)}" y="370" text-anchor="middle" fill="var(--muted)" font-size="12.5" font-weight="700" class="mono">${esc(labels[idx])}</text>`;
  }).join('\n');

  const focusX = cx(focus);
  const focus0 = geo[0].y(geo[0].values[focus]);
  const focus1 = geo[1].y(geo[1].values[focus]);
  const readout = geo.map((g, pi) => {
    const display = displayAttrs[pi][focus];
    const label = g.panel.shortLabel || '';
    const classes = 'sync-readout-value';
    const fill = pi === 1 ? 'var(--accent)' : 'var(--text-sec)';
    return `            <text class="${classes} mono" x="${pi === 0 ? 82 : 256}" y="26" fill="${fill}" font-size="15" font-weight="800">${esc(`${label} ${display}`.trim())}</text>`;
  }).join('\n');

  const dataAttrs = [
    'data-sync="true"',
    `data-x="${labels.map((_, i) => cx(i).toFixed(1)).join(',')}"`,
    `data-y-0="${yAttrs[0].join(',')}"`,
    `data-y-1="${yAttrs[1].join(',')}"`,
    `data-display-0="${attr(displayAttrs[0].join(','))}"`,
    `data-display-1="${attr(displayAttrs[1].join(','))}"`,
    `data-label-0="${attr(geo[0].panel.shortLabel || '')}"`,
    `data-label-1="${attr(geo[1].panel.shortLabel || '')}"`,
    `data-years="${attr(labels.join(','))}"`,
    `data-band-width="${bandW.toFixed(1)}"`,
    `data-focus="${focus}"`,
    `data-step-ms="${Math.max(200, Number(c.stepMs) || 600)}"`,
    `data-hold-ms="${Math.max(0, Number(c.holdMs) || 2200)}"`,
    `data-loop="${c.loop === true ? 'true' : 'false'}"`,
  ].join(' ');

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="chart-wrap anim d1" style="max-width: 1000px;">
          <svg viewBox="0 0 ${W} ${H}" width="100%" height="auto" role="img" aria-label="${attr(plain(c.title || slide.title))}" ${dataAttrs}>
            <g class="sync-grid">
${grid}
            </g>
            <g class="sync-marks">
${marks}
            </g>
            <g class="sync-axis">
${xLabels}
            </g>
            <g class="sync-focus-layer" aria-hidden="true">
              <rect class="sync-band" x="${(focusX - bandW / 2).toFixed(1)}" y="${(top0 - 4).toFixed(1)}" width="${bandW.toFixed(1)}" height="${(bottom1 - top0 + 8).toFixed(1)}" rx="4"/>
              <circle class="sync-focus-dot sync-focus-dot--0" cx="${focusX.toFixed(1)}" cy="${focus0.toFixed(1)}" r="4.4"/>
              <circle class="sync-focus-dot sync-focus-dot--1" cx="${focusX.toFixed(1)}" cy="${focus1.toFixed(1)}" r="5.4"/>
              <text class="sync-readout-year mono" x="16" y="26" fill="var(--accent)" font-size="21" font-weight="900">${esc(labels[focus])}</text>
${readout}
            </g>
          </svg>
        </div>
${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Escalera (step chart)                                               */
/* ------------------------------------------------------------------ */

function step(slide) {
  const c = slide.copy;
  const g = chartGeometry(c);
  const multi = g.series.length > 1;

  const paths = g.series.map((series, si) => {
    const pts = [];
    series.values.forEach((v, i) => {
      const x = g.x(i);
      const y = g.y(v);
      if (i === 0) {
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      } else {
        const prevY = g.y(series.values[i - 1]);
        pts.push(`${x.toFixed(1)},${prevY.toFixed(1)}`);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
    });
    const color = toneColor(series.tone, si);
    return `            <polyline class="svg-line" fill="none" stroke="${color}" stroke-width="${multi ? 2.6 : 3.2}" stroke-linecap="round" stroke-linejoin="round" points="${pts.join(' ')}"/>`;
  }).join('\n');

  const dots = g.series.map((series, si) => series.values.map((v, i) => `            <circle cx="${g.x(i).toFixed(1)}" cy="${g.y(v).toFixed(1)}" r="${multi ? 3.4 : 4.4}" fill="${toneColor(series.tone, si)}"/>`).join('\n')).join('\n');

  const endLabels = g.series.map((series, si) => {
    const i = series.values.length - 1;
    const v = series.values[i];
    const label = series.label
      ? `            <text x="${(g.x(i) + 10).toFixed(1)}" y="${(g.y(v) - 4).toFixed(1)}" fill="${toneColor(series.tone, si)}" font-size="11" font-weight="900" class="mono">${esc(series.label)}</text>\n`
      : '';
    const valueY = series.label ? g.y(v) + 10 : g.y(v) + 4;
    return `${label}            <text x="${(g.x(i) + 10).toFixed(1)}" y="${valueY.toFixed(1)}" fill="var(--muted)" font-size="10.5" class="mono">${esc(formatNum(v))}${c.unit ? esc(c.unit) : ''}</text>`;
  }).join('\n');

  const legend = multi
    ? `        <div class="rc-legend anim d2">
${g.series.map((series, si) => `          <div class="rc-legend-item"><span class="rc-legend-swatch" style="background: ${toneColor(series.tone, si)};"></span>${esc(series.label)}</div>`).join('\n')}
        </div>
`
    : '';

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="chart-wrap anim d1" style="max-width: 1060px;">
          <svg viewBox="0 0 ${g.W} ${g.H}" width="100%" height="auto" role="img" aria-label="${attr(c.title || slide.title)}">
${axisGrid(g, c.unit)}
${paths}
${dots}
${endLabels}
${xAxis(g, c)}
          </svg>
        </div>
${legend}${c.note ? `        <p class="sub anim d2" style="margin-top: 12px; font-size: .86rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

function formatNum(v) {
  const n = Number(v);
  if (Math.abs(n) >= 1000) return n.toLocaleString('en-US', { maximumFractionDigits: 1 });
  return String(Math.round(n * 100) / 100);
}

/* ------------------------------------------------------------------ */
/* Donas                                                               */
/* ------------------------------------------------------------------ */

function donutSvg(item, i) {
  const total = Number(item.total) || 100;
  const value = Number(item.value);
  const pct = item.pct != null ? Number(item.pct) : (value / total) * 100;
  const len = Math.max(0, Math.min(377, (pct / 100) * 377));
  const accent = item.accent !== false;
  const color = accent ? 'var(--accent)' : 'var(--text)';
  const rounded = pct >= 10 ? Math.round(pct) : Math.round(pct * 10) / 10;
  const display = item.display ?? `${rounded}%`;
  return `          <div class="reclamos-card">
            <svg viewBox="0 0 150 150" width="${item.size || 132}" height="${item.size || 132}" role="img" aria-label="${attr(item.label || display)}">
              <circle cx="75" cy="75" r="60" fill="none" stroke="var(--border)" stroke-width="14"/>
              <circle class="donut-seg" style="--len: ${len.toFixed(1)}; --d: ${(0.15 + i * 0.15).toFixed(2)}s;" cx="75" cy="75" r="60" fill="none" stroke="${color}" stroke-width="14" stroke-linecap="round" transform="rotate(-90 75 75)"/>
              <text x="75" y="82" text-anchor="middle" fill="${color}" font-size="26" font-weight="900" class="mono">${esc(display)}</text>
            </svg>
            <div class="reclamos-card__label">${rich(item.label || '')}</div>${item.note ? `
            <div class="reclamos-card__note">${rich(item.note)}</div>` : ''}
          </div>`;
}

function donut(slide) {
  const c = slide.copy;
  const items = Array.isArray(c.items) && c.items.length
    ? c.items
    : [{ value: c.value, total: c.total ?? 100, label: c.label, note: c.note }];
  const single = items.length === 1;
  const grid = single
    ? `        <div class="anim d2" style="margin-top: 18px;">\n${donutSvg(items[0], 0).replace('class="reclamos-card"', 'class="reclamos-card" style="max-width: 320px; margin: 0 auto;"')}\n        </div>`
    : `        <div class="reclamos-donuts anim d2">\n${items.map(donutSvg).join('\n')}\n        </div>`;

  return {
    body: `      <div class="stage ${c.center === true ? 'stage--center' : 'stage--data'}">
${titleBlock(c)}${grid}
${c.insight ? `        <div class="reclamos-insight anim d2"><div style="font-size: clamp(1.2rem, 2vw, 1.6rem); font-weight: 800; line-height: 1.25;">${rich(c.insight)}</div></div>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Círculos con área proporcional                                      */
/* ------------------------------------------------------------------ */

function circles(slide) {
  const c = slide.copy;
  const items = Array.isArray(c.items) ? c.items : [];
  const maxSize = Number(c.maxSize) || 230;
  const minSize = Number(c.minSize) || 70;
  const reference = c.reference && typeof c.reference === 'object' ? c.reference : null;
  const hero = c.hero && typeof c.hero === 'object' ? c.hero : null;

  // Una sola escala para todo: el mayor valor (referencia o ítem) manda.
  // El diámetro crece con la raíz del valor; el área es proporcional al dato.
  const values = [
    ...items.map((it) => Number(it.value) || 0),
    ...(reference ? [Number(reference.value) || 0] : []),
    ...(hero ? [Number(hero.value) || 0] : []),
  ];
  const max = Math.max(1, ...values);
  const sizeOf = (value) => Math.round(maxSize * Math.sqrt((Number(value) || 0) / max));

  const itemHtml = (item, i, forceDisplay = false) => {
    const size = Math.max(reference || hero ? 0 : minSize, sizeOf(item.value));
    const tone = item.ink ? ' circle--ink' : item.accent ? ' circle--accent' : '';
    const loop = item.loop ? ' loop-glow' : '';
    const loopDelay = item.loop ? ' --delay: 1.6s;' : '';
    const display = forceDisplay || size >= 46 ? rich(item.display ?? item.value) : '';
    const tour = c.tour
      ? ` data-tour-value="${n(item.value)}" data-tour-final="${esc(item.display ?? item.value)}"`
      : '';
    return `          <div class="circle-item">
            <div class="circle anim-pop${tone}${loop}" style="--size: ${size}px; --d: ${(i * 0.1).toFixed(2)}s;${loopDelay}"${tour}>${display}</div>
            <div class="circle-label">${rich(item.label || '')}${item.sub ? `<small>${rich(item.sub)}</small>` : ''}</div>
          </div>`;
  };

  // Composición "obras": un círculo grande de referencia a la izquierda y una
  // lista aireada de equivalencias a la derecha. Evita la tira de círculos
  // diminutos y los labels pegados.
  if (c.layout === 'works' && reference && hero) {
    const max = Math.max(1, Number(reference.value) || 0, Number(hero.value) || 0, ...items.map((it) => Number(it.value) || 0));
    const sizeFor = (value) => Math.max(20, Math.round(maxSize * Math.sqrt((Number(value) || 0) / max)));
    const list = items.map((item, i) => `          <div class="works-item">
            <div class="works-item__circle" style="--size: ${sizeFor(item.value)}px; --d: ${(0.12 + i * 0.08).toFixed(2)}s;" aria-hidden="true"></div>
            <div class="works-item__label">
              <b>${rich(item.label || '')}</b>
              <small>${rich(item.cost || item.sub || '')}</small>
              <span class="works-item__times">cabe ${rich(item.times || item.display || '')}</span>
            </div>
          </div>`).join('\n');

    return {
      body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="works-layout anim d1">
          <div class="works-hero">
            <div class="works-hero__stage" style="--size: ${maxSize}px;">
              <div class="works-hero__ref" aria-hidden="true"></div>
              <div class="works-hero__fill">${rich(hero.display ?? '1×')}</div>
            </div>
            <div class="works-hero__caption">
              <span>${rich(reference.label || '')}</span>
              <b>${rich(reference.headline || hero.label || '')}</b>
              <small>${rich(reference.sub || '')}</small>
            </div>
          </div>
          <div class="works-list">
${list}
          </div>
        </div>
        <p class="works-scale anim d3">${rich(c.scale || 'Área proporcional al costo · la cifra indica cuántas veces cabe el subsidio.')}</p>
${c.note ? `        <p class="sub anim d3" style="margin-top: var(--space-2); font-size: .84rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
    };
  }

  // Composición con referencia: un círculo punteado para el total y un círculo
  // lleno para el ancla (casi del mismo tamaño), más una tira a la misma escala.
  if (reference && hero) {
    const heroSize = sizeOf(hero.value);
    const strip = items.map((item, i) => itemHtml(item, i)).join('\n');
    return {
      body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="circle-hero anim d2">
          <div class="circle-hero__stage" style="--size: ${maxSize}px;">
            <div class="circle-hero__ref" aria-hidden="true"></div>
            <div class="circle circle--accent circle--hero anim-pop" style="--size: ${heroSize}px;">${rich(hero.display ?? hero.value)}</div>
          </div>
          <div class="circle-hero__key">
            <div class="circle-key"><span class="circle-key__dot circle-key__dot--ref"></span><div><b>${rich(reference.label || '')}</b><small>${rich(reference.sub || '')}</small></div></div>
            <div class="circle-key"><span class="circle-key__dot circle-key__dot--fill"></span><div><b>${rich(hero.label || '')}</b><small>${rich(hero.sub || '')}</small></div></div>
          </div>
        </div>
        <div class="circle-strip anim d3">
${strip}
        </div>
        <p class="circle-scale anim d3">${rich(c.scale || 'Área proporcional al dato.')}</p>
${c.note ? `        <p class="sub anim d3" style="margin-top: var(--space-3); font-size: .84rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
    };
  }

  const html = items.map((item, i) => itemHtml(item, i, true)).join('\n');
  const tourAttr = c.tour ? ' data-circle-tour="true"' : '';
  return {
    body: `      <div class="stage ${c.center === true ? 'stage--center' : 'stage--data'}">
${titleBlock(c)}        <div class="circle-compare anim d2"${tourAttr}>
${html}
        </div>
${c.scale === false ? '' : `        <p class="circle-scale anim d2">${rich(c.scale || 'Área proporcional al dato.')}</p>\n`}${c.note ? `        <p class="sub anim d2" style="margin-top: var(--space-3); font-size: .86rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Figuras a escala (silueta)                                          */
/* ------------------------------------------------------------------ */

const FIGURE_SHAPES = {
  tower: {
    width: 108,
    path: 'M-50,0 L-50,-34 L-38,-34 L-38,-56 L-24,-56 L-24,-78 L-12,-78 L-12,-88 L-6,-88 L-6,-100 L6,-100 L6,-88 L12,-88 L12,-78 L24,-78 L24,-56 L38,-56 L38,-34 L50,-34 L50,0 Z',
  },
  arch: {
    width: 132,
    path: 'M-50,0 L-50,-54 C-50,-84 -28,-100 0,-100 C28,-100 50,-84 50,-54 L50,0 Z',
  },
  block: {
    width: 100,
    path: 'M-50,0 L-50,-100 L50,-100 L50,0 Z',
  },
};
const FIGURE_ORDER = ['tower', 'arch', 'block'];

function figures(slide) {
  const c = slide.copy;
  const items = Array.isArray(c.items) ? c.items : [];
  const values = items.map((item) => n(item.value));
  const max = Math.max(1, ...values, c.max != null ? n(c.max) : 0);
  const baseY = 332;
  const maxH = 262;
  const colW = 226;
  const startX = 110;
  const width = items.length <= 1 ? 330 : 110 + (items.length - 1) * colW + 160;
  const renderedWidth = Math.round(width * 0.92);

  const drawing = items.map((item, i) => {
    const shape = FIGURE_SHAPES[item.shape] || FIGURE_SHAPES[FIGURE_ORDER[i % FIGURE_ORDER.length]];
    const h = Math.max(12, (values[i] / max) * maxH);
    const cx = startX + i * colW;
    const half = shape.width / 2;
    const accent = item.accent === true;
    const stroke = accent ? 'var(--accent)' : 'var(--text-sec)';
    const numX = cx + half + 18;
    const numY = baseY - h + 44;
    const leader = `M${(numX - 4).toFixed(1)},${(numY + 8).toFixed(1)} L${(cx + half * 0.55).toFixed(1)},${(baseY - h + 52).toFixed(1)}`;
    const facts = Array.isArray(item.facts) ? item.facts.slice(0, 2) : [];
    return `            <g transform="translate(${cx},${baseY}) scale(${(shape.width / 100).toFixed(3)},${(h / 100).toFixed(3)})">
              <g class="rc-figure-rise" style="--d: ${(0.25 + i * 0.13).toFixed(2)}s;">
                <path d="${shape.path}" fill="none" stroke="${stroke}" stroke-width="2.2"
                      stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
              </g>
            </g>
${item.year ? `            <text x="${cx}" y="${baseY - 10}" text-anchor="middle" fill="var(--muted)" font-size="13.5" font-weight="650" class="mono">${esc(item.year)}</text>\n` : ''}            <text class="anim-pop" style="--d: ${(0.7 + i * 0.12).toFixed(2)}s;" x="${numX}" y="${numY}"
                  fill="${accent ? 'var(--accent)' : 'var(--text)'}" font-size="40" font-weight="900" letter-spacing="-.03em">${esc(item.display ?? formatNum(values[i]))}</text>
            <text class="rc-figure-label" style="--d: ${(0.85 + i * 0.12).toFixed(2)}s;" x="${numX + 1}" y="${numY + 20}"
                  fill="var(--muted)" font-size="14.5" font-weight="600">${esc(item.unit || c.unit || '')}</text>
            <path class="rc-figure-trace" style="--d: ${(0.8 + i * 0.12).toFixed(2)}s;" pathLength="1"
                  d="${leader}" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-linecap="round"/>
            <circle class="anim-pop" style="--d: ${(1 + i * 0.12).toFixed(2)}s;" cx="${(cx + half * 0.55).toFixed(1)}" cy="${(baseY - h + 52).toFixed(1)}" r="3"
                    fill="${accent ? 'var(--accent)' : 'var(--text-sec)'}"/>
            <text x="${cx - half}" y="${baseY + 34}" fill="var(--text)" font-size="17" font-weight="800">${esc(item.label || '')}</text>
${facts.map((fact, k) => `            <text x="${cx - half}" y="${baseY + 55 + k * 19}" fill="var(--muted)" font-size="14.5" font-weight="500">${esc(fact)}</text>`).join('\n')}`;
  }).join('\n');

  const aside = c.aside && typeof c.aside === 'object'
    ? `          <aside class="rc-figures__aside anim d2">
            <h3>${rich(c.aside.title || '')}</h3>
            <div class="rc-proof-rows">
${(Array.isArray(c.aside.rows) ? c.aside.rows : []).map((row, i) => `              <div class="rc-proof-row">
                <span class="rc-proof-num">${String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p class="rc-proof-claim">${rich(row.label || '')}</p>
                  ${row.detail ? `<p class="rc-proof-detail">${rich(row.detail)}</p>` : ''}
                </div>
              </div>`).join('\n')}
            </div>
          </aside>`
    : '';

  const aria = items.map((item) => `${item.label || ''}: ${item.display ?? formatNum(n(item.value))} ${item.unit || c.unit || ''}`).join('; ');

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="rc-figures anim d1">
          <div class="rc-figures__graphic" style="--w: ${renderedWidth}px; max-width: ${renderedWidth}px;">
            <svg viewBox="0 0 ${width} 430" width="100%" height="auto" role="img" aria-label="${attr(aria)}">
              <g font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif">
${drawing}
              </g>
            </svg>
          </div>
${aside}
        </div>
${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Escalera de proceso                                                 */
/* ------------------------------------------------------------------ */

function steps(slide) {
  const c = slide.copy;
  const items = Array.isArray(c.steps) ? c.steps : [];
  const count = Math.max(1, items.length);
  const minHeight = 48;

  const html = items.map((step, i) => {
    const height = count === 1 ? 100 : minHeight + ((100 - minHeight) * i) / (count - 1);
    const accent = step.accent != null ? step.accent : i === count - 1 && c.accentLast !== false;
    return `          <article class="rc-step${accent ? ' rc-step--accent' : ''}" style="height: ${height.toFixed(1)}%; --d: ${(0.2 + i * 0.08).toFixed(2)}s;">
            <span class="rc-step-num">${esc(step.num ?? String(i + 1).padStart(2, '0'))}</span>
            <b>${rich(step.label || '')}</b>
            ${(step.value || step.detail) ? `<span class="rc-step-detail">${step.value ? `<span class="rc-step-big">${esc(step.value)}</span>` : ''}${step.detail ? rich(step.detail) : ''}</span>` : ''}
          </article>`;
  }).join('\n');

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="rc-steps anim d1" aria-label="${attr(c.title || slide.title)}">
${html}
        </div>
${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Cono de crecimiento                                                 */
/* ------------------------------------------------------------------ */

function growth(slide) {
  const c = slide.copy;
  const from = c.from && typeof c.from === 'object' ? c.from : {};
  const to = c.to && typeof c.to === 'object' ? c.to : {};
  const v1 = n(from.value);
  const v2 = n(to.value);
  const ratio = v1 > 0 && v2 > 0 ? v2 / v1 : 1;
  const sideMax = 300;
  const sideMin = 20;
  let s1 = 30;
  let s2 = s1 * Math.sqrt(ratio);
  if (s2 > sideMax) {
    s1 *= sideMax / s2;
    s2 = sideMax;
  } else if (s2 < sideMin) {
    s1 *= sideMin / s2;
    s2 = sideMin;
  }
  const bottom = 370;
  const leftX = 100;
  const rightX = 800;
  const bigInside = s2 >= 130;
  const endX = rightX + s2 / 2;
  const endY = bigInside ? bottom - s2 + 50 : bottom - s2 - 26;
  const periodY = bottom - ((s1 + s2) / 2) * 0.55;

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="chart-wrap anim d1">
          <svg viewBox="0 0 1200 400" width="100%" height="auto" role="img" aria-label="${attr(`${c.title || slide.title}: ${from.display ?? formatNum(v1)} a ${to.display ?? formatNum(v2)}`)}">
            <g font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif">
              <polygon class="rc-growth-cone" points="${(leftX + s1).toFixed(1)},${(bottom - s1).toFixed(1)} ${rightX},${(bottom - s2).toFixed(1)} ${rightX},${bottom} ${(leftX + s1).toFixed(1)},${bottom}"
                       fill="color-mix(in srgb, var(--accent) 6%, transparent)"/>

              <rect class="rc-growth-square" style="--d: .25s;" x="${leftX}" y="${(bottom - s1).toFixed(1)}" width="${s1.toFixed(1)}" height="${s1.toFixed(1)}"
                    fill="none" stroke="var(--text-sec)" stroke-width="2"/>

              <rect class="rc-growth-square" style="--d: .45s;" x="${rightX}" y="${(bottom - s2).toFixed(1)}" width="${s2.toFixed(1)}" height="${s2.toFixed(1)}"
                    fill="color-mix(in srgb, var(--accent) 7%, transparent)" stroke="var(--accent)" stroke-width="2.4"/>

              <text class="rc-growth-label mono" style="--d: .9s;" x="${((leftX + s1 + rightX) / 2).toFixed(1)}" y="${periodY.toFixed(1)}" text-anchor="middle"
                    fill="var(--muted)" font-size="16" font-weight="700" letter-spacing=".14em">${esc(c.periodLabel || '')}</text>

              <text class="rc-growth-label" style="--d: .6s;" x="${leftX}" y="${(bottom - s1 - 26).toFixed(1)}"
                    fill="var(--text)" font-size="30" font-weight="900" letter-spacing="-.03em">${esc(from.display ?? formatNum(v1))}</text>
              <text class="rc-growth-label" style="--d: .68s;" x="${leftX + 1}" y="${(bottom - s1 - 8).toFixed(1)}"
                    fill="var(--muted)" font-size="17" font-weight="600">${esc(from.caption || '')}</text>

              <text class="rc-growth-label" style="--d: .8s;" x="${endX.toFixed(1)}" y="${endY.toFixed(1)}" text-anchor="middle"
                    fill="var(--text)" font-size="44" font-weight="900" letter-spacing="-.035em">${esc(to.display ?? formatNum(v2))}</text>
              <text class="rc-growth-label" style="--d: .86s;" x="${endX.toFixed(1)}" y="${(endY + 22).toFixed(1)}" text-anchor="middle"
                    fill="var(--muted)" font-size="17" font-weight="600">${esc(to.caption || '')}</text>
            </g>
          </svg>
        </div>
${c.scale === false ? '' : `        <p class="rc-chart-foot anim d2">${rich(c.scale || `Áreas a escala · ×${formatNum(ratio)}`)}</p>\n`}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Proyección por etapas                                               */
/* ------------------------------------------------------------------ */

function plan(slide) {
  const c = slide.copy;
  const stages = Array.isArray(c.stages) ? c.stages : [];
  const count = Math.max(1, stages.length);

  const bars = stages.map((stage, i) => {
    const height = 46 + (46 * i) / Math.max(1, count - 1);
    const accent = stage.accent != null ? stage.accent : i === count - 1;
    return `          <div class="rc-plan__col">
            <span class="rc-plan__year">${esc(stage.year || '')}</span>
            <div class="rc-plan__bar${accent ? ' rc-plan__bar--accent' : ''}" style="height: ${height.toFixed(1)}%; --d: ${(0.2 + i * 0.08).toFixed(2)}s;">
              <p class="rc-plan__metric">${rich(stage.label || '')}</p>
              ${stage.detail ? `<p class="rc-plan__detail">${rich(stage.detail)}</p>` : ''}
            </div>
          </div>`;
  }).join('\n');

  const alloc = c.allocation && typeof c.allocation === 'object' ? c.allocation : null;
  const segments = alloc && Array.isArray(alloc.segments) ? alloc.segments : [];
  const total = segments.reduce((sum, seg) => sum + n(seg.value), 0) || 1;
  const tones = ['accent', 'muted', 'faint'];
  const allocHtml = segments.length
    ? `        <div class="rc-plan__alloc anim d2">
          <div class="rc-plan__alloc-head">
            <h3>${rich(alloc.label || '')}</h3>
            ${alloc.note ? `<span>${rich(alloc.note)}</span>` : ''}
          </div>
          <div class="rc-plan__alloc-bar">
${segments.map((seg, i) => `            <div class="rc-plan__seg rc-plan__seg--${seg.tone || tones[i % tones.length]}" style="flex: ${((n(seg.value) / total) * 100).toFixed(2)};">
              ${rich(seg.display ?? `${seg.label || ''} ${formatNum(n(seg.value))}%`)}
            </div>`).join('\n')}
          </div>
        </div>
`
    : '';

  return {
    body: `      <div class="stage stage--data">
${titleBlock(c)}        <div class="rc-plan">
          <div class="rc-plan__bars anim d1" aria-label="${attr(c.title || slide.title)}">
${bars}
          </div>
${allocHtml}        </div>
${c.note ? `        <p class="sub anim d2" style="margin-top: var(--space-2); font-size: .84rem;">${rich(c.note)}</p>\n` : ''}${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Cierre de marca                                                     */
/* ------------------------------------------------------------------ */

function closing(slide, ctx) {
  const c = slide.copy;
  // El logo de cierre es el wordmark completo (RACIONALÍTICO con la corbata en
  // la O), no el isotipo cuadrado: el isotipo ya no se usa en el cierre.
  const dark = ctx.asset('logo-white.png');
  const light = ctx.asset('logo-black.png');
  return {
    body: `      <div class="stage">
        <div id="brandLogoSlot" class="brand-closing anim">
          <img class="brand-closing__word brand-closing__word--dark" src="${dark}" alt="Racionalítico" />
          <img class="brand-closing__word brand-closing__word--light" src="${light}" alt="Racionalítico" />
        </div>
        <p class="sub anim d2" style="font-size: 1.4rem;">${rich(c.sub || ctx.spec.footer || 'Donde **el dato vence al relato**.')}</p>
${footnote(slide)}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Fuentes                                                             */
/* ------------------------------------------------------------------ */

function sources(slide, ctx) {
  const c = slide.copy;
  const list = slide.source?.length
    ? ctx.spec.sources.filter((source) => slide.source.includes(source.id))
    : ctx.spec.sources;
  // Con muchas fuentes, más columnas mantienen la lámina dentro del área
  // segura; con pocas, dos columnas leen mejor.
  const forcedCols = Number(c.cols);
  const cols = Number.isFinite(forcedCols) && forcedCols > 0
    ? Math.min(6, Math.max(1, Math.round(forcedCols)))
    : list.length > 28 ? 5 : list.length > 18 ? 3 : 2;
  const per = Math.max(1, Math.ceil(list.length / cols));
  const groups = Array.from({ length: cols }, (_, i) => list.slice(i * per, (i + 1) * per));
  const compact = c.compact === true;
  // `tight` mantiene el piso de 12 px y comprime interlineado y separación
  // cuando la lista supera ~40 fuentes; nunca reduce la letra.
  const tight = c.tight === true && compact;
  const lineHeight = tight ? '1.1' : '1.2';
  const orgStyle = compact ? `font-size: .75rem; line-height: ${lineHeight};` : 'font-size: .78rem;';
  const titleStyle = compact
    ? `margin-top: ${tight ? '0' : '1px'}; font-size: .75rem; line-height: ${lineHeight};`
    : 'margin-top: 2px; font-size: .84rem; line-height: 1.35;';
  const gapY = compact ? (cols >= 4 ? (tight ? 2 : 5) : 8) : (cols >= 5 ? 6 : cols === 4 ? 10 : cols === 3 ? 8 : 11);
  const gapX = compact ? (cols >= 5 ? (tight ? 10 : 16) : cols === 4 ? 20 : 30) : (cols >= 5 ? 18 : cols === 4 ? 22 : cols === 3 ? 30 : 48);
  const marginTop = tight ? 2 : compact ? 10 : 16;
  const col = (items) => items.map((s) => `            <div>
              <div class="mono accent" style="${orgStyle} font-weight: 800;">${esc(s.org || s.id)}${s.period ? ` · ${esc(s.period)}` : ''}</div>
              <div class="sub" style="${titleStyle}">${esc(s.title || s.id)}${s.cut ? ` · corte ${esc(s.cut)}` : ''}</div>
            </div>`).join('\n');

  const grid = groups.map((items, i) => `          <div${i ? ' class="split-line split-line--plain"' : ''} style="display: flex; flex-direction: column; gap: ${gapY}px;">
${col(items)}
          </div>`).join('\n');
  // `tight` reparte las fuentes en columnas CSS balanceadas por altura;
  // evita que una columna con títulos largos estire toda la lámina.
  const tightGrid = list.map((s) => `            <div style="break-inside: avoid; -webkit-column-break-inside: avoid; margin-bottom: ${gapY + 2}px;">
              <div class="mono accent" style="${orgStyle} font-weight: 800;">${esc(s.org || s.id)}${s.period ? ` · ${esc(s.period)}` : ''}</div>
              <div class="sub" style="${titleStyle}">${esc(s.title || s.id)}${s.cut ? ` · corte ${esc(s.cut)}` : ''}</div>
            </div>`).join('\n');

  const archiveFolder = `${ctx.spec.meta?.number || '000'}-${ctx.spec.slug}`;
  const archiveStatus = ctx.spec.meta?.status || 'draft';
  const archiveLink = (ctx.spec.sources || []).length && archiveStatus !== 'draft'
    ? ` · <a href="${attr(`../../fuentes/${archiveFolder}/index.html`)}">Ver el archivo de fuentes</a>`
    : '';

  const columns = tight
    ? `        <div class="split anim d1" style="display: block; text-align: left; max-width: 1180px; margin-top: ${marginTop}px; column-count: ${cols}; column-gap: ${gapX}px;">
${tightGrid}
        </div>`
    : `        <div class="split anim d1" style="text-align: left; max-width: 1180px; margin-top: ${marginTop}px; align-items: start; grid-template-columns: repeat(${cols}, minmax(0, 1fr)); gap: ${gapX}px;">
${grid}
        </div>`;

  return {
    body: `      <div class="stage stage--data">
        <h2 class="title anim">${rich(c.title || 'Fuentes oficiales')}</h2>
${c.sub ? `        <p class="sub anim d1" style="max-width: 92ch;">${rich(c.sub)}</p>\n` : ''}${columns}
${slide.footnote ? `        <p class="footnote anim d2">${rich(slide.footnote)}${archiveLink}</p>\n` : `        <p class="footnote anim d2">${rich(c.footnote || ctx.spec.footer)}${archiveLink}</p>\n`}      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* Toy' Jalto (segmento noir obligatorio)                              */
/* ------------------------------------------------------------------ */

const TOY_X = `        <svg class="noir-sign__x" viewBox="0 0 40 40" aria-hidden="true">
          <path d="M6 6 L34 34 M34 6 L6 34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" />
        </svg>`;

function toy(slide, ctx) {
  const c = slide.copy || {};
  const isoDark = ctx.asset('isotipo-dark.png');
  const isoLight = ctx.asset('isotipo-light.png');
  const lockDark = ctx.asset('toy-jalto-lockup-vertical-white.svg');
  const lockLight = ctx.asset('toy-jalto-lockup-vertical-black.svg');
  const toyLogoDark = ctx.asset('toy-jalto-logo-white.svg');
  const toyLogoLight = ctx.asset('toy-jalto-logo-black.svg');

  const sign = `      <footer class="noir-sign anim d2">
        <div class="noir-sign__rac">
          <img class="brand-mark brand-mark--dark" src="${isoDark}" alt="" aria-hidden="true" />
          <img class="brand-mark brand-mark--light" src="${isoLight}" alt="" aria-hidden="true" />
          <span>RACIONALÍTICO</span>
        </div>
${TOY_X}
        <div class="noir-sign__toy">
          <img class="brand-mark brand-mark--dark" src="${toyLogoDark}" alt="" aria-hidden="true" style="height:100%;width:auto;" />
          <img class="brand-mark brand-mark--light" src="${toyLogoLight}" alt="" aria-hidden="true" style="height:100%;width:auto;" />
        </div>
      </footer>`;

  if (c.variant === 'lie') {
    const steps = (Array.isArray(c.steps) ? c.steps : []).map((s) => `          <div class="noir-step">
            <div class="noir-step__label">${rich(s.label)}</div>
            <p>${rich(s.text)}</p>
          </div>`).join('\n');
    return {
      sectionClasses: ['slide--noir'],
      body: `      <div class="noir-shell">
        <div class="noir-main noir-main--stack">
          <div>
            <h2 class="noir-title anim">${esc(c.title)}<br />${esc(c.titleLead)} <em>${esc(c.titleDim)}</em></h2>
            <p class="noir-sub anim d1">${rich(c.sub)}</p>
          </div>
          <div class="noir-steps anim d2">
${steps}
          </div>
          <div class="noir-close anim d2">${rich(c.close)} <span>${rich(c.closeDim)}</span></div>
        </div>
${sign}
      </div>
`,
    };
  }

  if (c.variant === 'posttruth') {
    const stats = (Array.isArray(c.stats) ? c.stats : []).map((s) => `          <div class="noir-step">
            <div class="noir-step__label" style="font-size: clamp(2.1rem, 3.3vw, 2.9rem); letter-spacing: -.045em; line-height: 1;">${rich(s.value)}</div>
            <p>${rich(s.text)}</p>
          </div>`).join('\n');
    // El titular se compone en dos líneas: la primera junta title + titleLead
    // y la segunda (atenuada) usa titleDim.
    const lead = [c.title, c.titleLead]
      .filter((v) => v != null && String(v).trim() !== '')
      .map((v) => esc(v))
      .join(' ');
    const dim = c.titleDim ? `<br /><em>${esc(c.titleDim)}</em>` : '';
    return {
      sectionClasses: ['slide--noir'],
      body: `      <div class="noir-shell">
        <div class="noir-main noir-main--stack">
          <div>
            <h2 class="noir-title anim">${lead}${dim}</h2>
            <p class="noir-sub anim d1">${rich(c.sub)}</p>
          </div>
          <div class="noir-steps anim d2">
${stats}
          </div>
          <div class="noir-close anim d2">${rich(c.close)} <span>${rich(c.closeDim)}</span></div>
        </div>
${sign}
      </div>
`,
    };
  }

  const lines = (Array.isArray(c.lines) ? c.lines : []).map((l) => `              <span>${rich(l)}</span>`).join('\n');
  return {
    sectionClasses: ['slide--noir'],
    body: `      <div class="noir-shell">
        <div class="noir-main noir-main--close">
          <div>
            <div class="noir-hero anim">${esc(c.hero)}<br /><span class="noir-hero__dim">${esc(c.heroDim)}</span></div>
            <div class="noir-lines anim d2">
${lines}
            </div>
          </div>
          <div class="noir-mark anim d1">
            <img class="brand-mark brand-mark--dark" src="${lockDark}" alt="" aria-hidden="true" style="width:100%;height:100%;" />
            <img class="brand-mark brand-mark--light" src="${lockLight}" alt="" aria-hidden="true" style="width:100%;height:100%;" />
          </div>
        </div>
      </div>
`,
  };
}

/* ------------------------------------------------------------------ */
/* HTML crudo                                                          */
/* ------------------------------------------------------------------ */

function raw(slide) {
  return { body: slide.html || '      <div class="stage"><p class="sub">Lámina raw vacía.</p></div>\n' };
}

/* ------------------------------------------------------------------ */

const RENDERERS = {
  cover,
  thesis,
  statement,
  panel,
  truth,
  metrics,
  table,
  monthly,
  hbars,
  flows,
  map: chokeMap,
  bars,
  timeline,
  line,
  sync,
  step,
  sharebar,
  stackbar,
  waterfall,
  dots,
  ranges,
  heatmap,
  stack,
  donut,
  circles,
  figures,
  steps,
  growth,
  plan,
  toy,
  closing,
  sources,
  raw,
};

export function renderSlide(slide, ctx) {
  const renderer = RENDERERS[slide.type];
  if (!renderer) {
    throw new Error(`Tipo de lámina desconocido: ${slide.type}`);
  }
  const result = renderer(slide, ctx) || {};
  const classes = ['slide', ...slide.classes];
  if (slide.type === 'statement') classes.push('slide--stmt');
  if (slide.type === 'panel') classes.push('slide--stmt', 'slide--panel');
  for (const cls of result.sectionClasses || []) classes.push(cls);
  const unique = [...new Set(classes)];
  return `    <!-- ${String(slide.index).padStart(2, '0')} · ${slide.title} -->
    <section class="${attr(unique.join(' '))}" id="slide-${attr(slide.index)}" data-key="${attr(slide.key)}" data-title="${attr(slide.title)}">
${result.body}    </section>`;
}

export function renderSlides(spec, ctx) {
  return spec.slides.map((slide) => renderSlide(slide, { ...ctx, spec })).join('\n\n');
}
