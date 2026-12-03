/**
 * Genera guion.md y FUENTES.md desde deck.json.
 * Son documentos derivados: la fuente de verdad es deck.json.
 */

import { plain, pad2 } from './util.mjs';

function md(value) {
  return plain(value).replace(/\|/g, '\\|').replace(/\n/g, '<br>');
}

const STATUS_LABEL = {
  draft: 'Borrador',
  review: 'En revisión',
  ready: 'Listo para emitir',
  published: 'Emitido',
  archived: 'Archivado',
};

function statusLabel(status) {
  return STATUS_LABEL[status] || status || 'Sin estado';
}

function emissionLabel(meta) {
  const emission = (meta && meta.emission) || {};
  if (emission.published) return `Emitido ${emission.published}${emission.platform ? ` · ${emission.platform}` : ''}`;
  if (emission.planned) return `Emisión planeada ${emission.planned}`;
  return 'Emisión por definir';
}

function lifecycleLines(spec) {
  const meta = spec.meta || {};
  const number = meta.number ? `Deck ${meta.number}` : 'Deck';
  const version = meta.version ? `v${meta.version}` : 'v0.0.0';
  const slideCount = meta.slideCount || spec.slides.length;
  const lines = [
    `- **${number}** · **${statusLabel(meta.status)}** · **${version}** · ${slideCount} láminas`,
    `- **Período:** ${meta.period || '—'} · **Actualizado:** ${meta.updated || '—'}`,
    `- **${emissionLabel(meta)}**`,
  ];
  if (meta.nextReview) lines.push(`- **Próxima revisión:** ${meta.nextReview}`);
  return lines;
}

function historyRows(meta) {
  const history = Array.isArray(meta.history) ? meta.history : [];
  return history.map((event) => {
    const slides = Array.isArray(event.slides) ? event.slides.join(', ') : '';
    const detail = [event.note, event.platform, event.url].filter(Boolean).join(' · ');
    return `| ${md(event.date || '—')} | ${md(event.type || '—')} | ${md(event.version || '—')} | ${md(detail || '—')} | ${md(slides || '—')} |`;
  });
}

function copyDetail(slide) {
  const c = slide.copy || {};
  const lines = [];
  if (c.headline) lines.push(`**Titular:** ${md(c.headline)}`);
  if (c.title) lines.push(`**Titular:** ${md(c.title)}`);
  if (c.sub) lines.push(`**Contexto:** ${md(c.sub)}`);
  if (c.lines) lines.push(`**Líneas:** ${[c.lines].flat().map((l) => md(typeof l === 'object' ? l.text : l)).join(' / ')}`);
  if (c.text) lines.push(`**Texto:** ${md(c.text)}`);
  if (Array.isArray(c.metrics)) {
    lines.push(`**Métricas:** ${c.metrics.map((m) => `${md(m.value)} (${md(m.label)})`).join(' · ')}`);
  }
  if (Array.isArray(c.items)) {
    if (slide.type === 'donut') {
      lines.push(`**Donas:** ${c.items.map((i) => `${md(i.label)} ${md(i.display ?? i.value)}`).join(' · ')}`);
    } else if (slide.type === 'circles') {
      lines.push(`**Círculos:** ${c.items.map((i) => `${md(i.label)} ${md(i.display ?? i.value)}`).join(' · ')}`);
    } else if (slide.type === 'bars') {
      lines.push(`**Series:** ${c.items.map((i) => `${md(i.label)} ${[i.values ?? i.value].flat().map(md).join('/')}`).join(' · ')}`);
    } else {
      lines.push(`**Datos:** ${c.items.map((i) => `${md(i.label)}: ${md(i.value)}${i.unit || ''}`).join(' · ')}`);
    }
  }
  if (Array.isArray(c.bars)) {
    lines.push(`**Barras:** ${c.bars.map((b) => `${md(b.label)} ${md(b.display ?? b.value)}`).join(' · ')}`);
  }
  if (Array.isArray(c.events)) {
    lines.push(`**Hitos:** ${c.events.map((e) => `${md(e.date)} ${md(e.label)}`).join(' · ')}`);
  }
  if (c.series && Array.isArray(c.series.labels)) {
    lines.push(`**Serie:** ${c.series.labels.map((l, i) => `${md(l)} ${md(c.series.values?.[i])}`).join(' · ')}`);
  }
  if (c.insight) lines.push(`**Remate:** ${md(c.insight)}`);
  if (c.scale) lines.push(`**Escala:** ${md(c.scale)}`);
  if (Array.isArray(c.columns)) lines.push(`**Columnas:** ${c.columns.map(md).join(' · ')}`);
  if (Array.isArray(c.rows)) {
    lines.push(`**Filas:** ${c.rows.length}`);
  }
  if (slide.type === 'monthly' && Array.isArray(c.groups)) {
    lines.push(`**Bloques:** ${c.groups.map((g) => md(g.label)).join(' · ')}`);
  }
  if (slide.type === 'monthly' && Array.isArray(c.months)) {
    lines.push(`**Meses:** ${c.months.map((m) => md(m.month)).join(' · ')}`);
    if (c.total && c.total.label) lines.push(`**Total:** ${md(c.total.label)}`);
  }
  if (c.note) lines.push(`**Nota:** ${md(c.note)}`);
  return lines.length ? lines.map((line) => `- ${line}`).join('\n') : '- —';
}

function duration(spec) {
  const total = spec.slides.reduce((sum, s) => sum + (Number(s.duration) || 45), 0);
  const min = Math.round(total / 60);
  return `${Math.floor(min / 60)} h ${min % 60} min (${total} s)`.replace(/^0 h /, '');
}

export function buildGuion(spec) {
  const out = [];
  out.push(`# Guion — ${spec.title}`);
  out.push('');
  out.push('> Generado por `build-deck.mjs` desde `deck.json`. No editar a mano:');
  out.push('> cambia el spec y vuelve a construir.');
  out.push('');
  out.push(...lifecycleLines(spec));
  out.push(`- **Slug:** \`${spec.slug}\``);
  out.push(`- **Láminas:** ${spec.slides.length}`);
  out.push(`- **Tema por defecto:** ${spec.theme}`);
  out.push(`- **Duración estimada:** ${duration(spec)}`);
  out.push(`- **Fuentes:** ${spec.sources.length}`);
  out.push('');
  out.push('## Mapa de teclas');
  out.push('');
  out.push('| # | Tecla | `data-title` | Tipo | Acto | s |');
  out.push('|---:|---|---|---|---|---:|');
  for (const s of spec.slides) {
    out.push(
      `| ${pad2(s.index)} | \`${s.key}\` | ${md(s.title)} | ${s.type} | ${md(s.act || '—')} | ${s.duration} |`
    );
  }
  out.push('');

  let lastAct = null;
  for (const s of spec.slides) {
    if (s.act && s.act !== lastAct) {
      out.push(`## Acto · ${s.act}`);
      out.push('');
      lastAct = s.act;
    }
    out.push(`### ${pad2(s.index)} · ${s.title}`);
    out.push('');
    out.push(`- **Tecla:** \`${s.key}\` · **Tipo:** \`${s.type}\` · **Duración:** ${s.duration} s`);
    out.push(`- **Objetivo:** ${s.objective || '—'}`);
    out.push(copyDetail(s));
    out.push(`- **Datos:** ${s.data || '—'}`);
    out.push(`- **Visual:** ${s.visual || '—'}`);
    out.push(`- **Animación:** ${s.animation || '—'}`);
    out.push(`- **Fuente:** ${s.source.length ? s.source.map((id) => `\`${id}\``).join(', ') : '—'}`);
    if (s.footnote) out.push(`- **Footnote:** ${md(s.footnote)}`);
    if (s.notes) out.push(`- **Notas:** ${md(s.notes)}`);
    out.push('');
  }

  out.push('## Reglas de presentación');
  out.push('');
  out.push('- Una idea por lámina; si no se lee de pie, no va.');
  out.push('- Cada cifra se rastrea a `FUENTES.md` o a un footnote.');
  out.push('- Abre en la portada; `A` pausa los bucles; `prefers-reduced-motion` deja todo quieto.');
  out.push('- Las láminas de datos comparten eje izquierdo (`.stage--data`).');
  out.push('');
  return out.join('\n');
}

export function buildFuentes(spec) {
  const out = [];
  out.push(`# Fuentes — ${spec.title}`);
  out.push('');
  out.push('> Generado por `build-deck.mjs` desde `deck.json` → `sources`.');
  out.push('> Cada cifra publicada debe tener ficha aquí o footnote en su lámina.');
  out.push('');
  out.push(...lifecycleLines(spec));
  out.push('');
  out.push('## Cobertura');
  out.push('');
  const withSource = spec.slides.filter((s) => s.source.length > 0 || s.footnote).length;
  const without = spec.slides.filter((s) => s.source.length === 0 && !s.footnote);
  out.push(`- **Láminas:** ${spec.slides.length}`);
  out.push(`- **Con fuente o footnote:** ${withSource} / ${spec.slides.length}`);
  out.push(`- **Sin fuente:** ${without.length}`);
  if (without.length) {
    out.push('');
    out.push('| # | Lámina | Estado |');
    out.push('|---:|---|---|');
    for (const s of without) out.push(`| ${pad2(s.index)} | ${md(s.title)} | Falta fuente o footnote |`);
  }
  out.push('');

  out.push('## Tabla de fuentes');
  out.push('');
  if (spec.sources.length === 0) {
    out.push('_Todavía no hay fuentes. Agrega objetos en `deck.json` → `sources`._');
    out.push('');
    out.push('```json');
    out.push('{');
    out.push('  "id": "MEM-2024",');
    out.push('  "org": "MEM",');
    out.push('  "title": "Informe de desempeño del sector eléctrico 2024",');
    out.push('  "url": "https://...",');
    out.push('  "period": "2024",');
    out.push('  "cut": "31 dic 2024",');
    out.push('  "accessed": "30 nov 2026",');
    out.push('  "unit": "GWh",');
    out.push('  "geography": "República Dominicana",');
    out.push('  "formula": "Suma de compras del MEM",');
    out.push('  "confidence": "A",');
    out.push('  "notes": "..."');
    out.push('}');
    out.push('```');
    out.push('');
  } else {
    out.push('| ID | Organización | Fuente | Período | Corte | Acceso | Conf. | Láminas |');
    out.push('|---|---|---|---|---|---|---|---|');
    for (const s of spec.sources) {
      const slides = spec.slides
        .filter((sl) => sl.source.includes(s.id))
        .map((sl) => pad2(sl.index))
        .join(', ');
      out.push(
        `| \`${s.id}\` | ${md(s.org || '—')} | ${md(s.title || '—')} | ${md(s.period || '—')} | ${md(s.cut || '—')} | ${md(s.accessed || '—')} | ${md(s.confidence || '—')} | ${slides || '—'} |`
      );
    }
    out.push('');
  }

  out.push('## Fichas');
  out.push('');
  if (spec.sources.length === 0) {
    out.push('_Sin fichas todavía._');
    out.push('');
  } else {
    for (const s of spec.sources) {
      const slides = spec.slides.filter((sl) => sl.source.includes(s.id));
      out.push(`### ${s.id} · ${s.org || 'Sin organización'}`);
      out.push('');
      out.push(`- **Qué mide:** ${md(s.title || '—')}`);
      if (s.url) out.push(`- **URL:** ${s.url}`);
      out.push(`- **Período:** ${md(s.period || '—')}`);
      out.push(`- **Corte:** ${md(s.cut || '—')}`);
      out.push(`- **Acceso:** ${md(s.accessed || '—')}`);
      out.push(`- **Unidad:** ${md(s.unit || '—')}`);
      out.push(`- **Geografía:** ${md(s.geography || '—')}`);
      out.push(`- **Fórmula / tabla:** ${md(s.formula || '—')}`);
      out.push(`- **Confianza:** ${md(s.confidence || '—')} (A = oficial verificable; B = oficial parcial; C = prensa seria; D = estimación)`);
      out.push(`- **Láminas:** ${slides.length ? slides.map((sl) => `${pad2(sl.index)} · ${md(sl.title)}`).join('; ') : '—'}`);
      if (s.notes) out.push(`- **Notas:** ${md(s.notes)}`);
      out.push('');
    }
  }

  out.push('## Reglas');
  out.push('');
  out.push('1. Sin fuente identificable no hay dato.');
  out.push('2. No se completan vacíos con memoria ni con IA.');
  out.push('3. Las proyecciones se marcan (`~`, `*`) y se explican.');
  out.push('4. Si una cifra cambia, se actualizan todas sus apariciones y esta ficha.');
  out.push('5. La última lámina dice: “Todas las fuentes en la descripción.”');
  out.push('');
  return out.join('\n');
}

export function buildReadme(spec) {
  const meta = spec.meta || {};
  const number = meta.number || '—';
  const version = meta.version || '0.0.0';
  const slug = spec.slug;
  const slideCount = meta.slideCount || spec.slides.length;
  const out = [];
  out.push(`# ${spec.title}`);
  out.push('');
  out.push(`> Deck ${number} · ${statusLabel(meta.status)} · v${version} · ${slideCount} láminas · ${meta.period || 'período por definir'}`);
  out.push(`> ${emissionLabel(meta)} · Actualizado ${meta.updated || '—'}`);
  out.push('');
  if (meta.summary) {
    out.push(meta.summary);
    out.push('');
  } else if (spec.subtitle) {
    out.push(spec.subtitle);
    out.push('');
  }
  out.push('## Enlaces');
  out.push('');
  out.push(`- **Deck:** \`racionalitico-${slug}.html\``);
  out.push('- **Guion:** `guion.md`');
  out.push('- **Fuentes:** `FUENTES.md`');
  out.push('- **Historial:** `HISTORIAL.md`');
  out.push('- **Datos:** `data/README.md`');
  if (meta.status === 'published' && meta.emission && meta.emission.url) {
    out.push(`- **Emisión:** ${meta.emission.url}`);
  }
  out.push('');
  out.push('## Estado');
  out.push('');
  out.push('| Campo | Valor |');
  out.push('|---|---|');
  out.push(`| Número | ${number} |`);
  out.push(`| Estado | ${statusLabel(meta.status)} |`);
  out.push(`| Versión | ${version} |`);
  out.push(`| Período | ${meta.period || '—'} |`);
  out.push(`| Emisión | ${emissionLabel(meta)} |`);
  out.push(`| Actualizado | ${meta.updated || '—'} |`);
  out.push(`| Próxima revisión | ${meta.nextReview || '—'} |`);
  out.push('');
  if (Array.isArray(spec.acts) && spec.acts.length) {
    out.push('## Estructura');
    out.push('');
    out.push('| Acto | Láminas |');
    out.push('|---|---|');
    for (const act of spec.acts) {
      out.push(`| ${md(act.name)} | ${act.from}–${act.to} |`);
    }
    out.push('');
  }
  out.push('## Comandos');
  out.push('');
  out.push('```bash');
  out.push(`npm run deck:build -- ${number}`);
  out.push(`npm run deck:check -- ${number}`);
  out.push(`npm run deck:qa -- ${number} --shots 1,4`);
  out.push('```');
  out.push('');
  out.push('## Reglas');
  out.push('');
  out.push('- Una idea por lámina; sin líneas decorativas.');
  out.push('- Cada cifra rastreable en `FUENTES.md` o en un footnote.');
  out.push('- Un bucle por lámina como máximo; `A` pausa; reduced motion deja todo quieto.');
  out.push('- El HTML conserva el CSS y el JS del deck canónico; no se bifurcan estilos.');
  out.push('');
  return out.join('\n');
}

export function buildHistorial(spec) {
  const meta = spec.meta || {};
  const out = [];
  out.push(`# Historial — ${spec.title}`);
  out.push('');
  out.push('> Generado desde `deck.json` → `meta.history`. No editar a mano:');
  out.push('> usa `npm run deck:issue` o `npm run deck:revise`.');
  out.push('');
  out.push(`- **Deck:** ${meta.number || '—'}`);
  out.push(`- **Estado:** ${statusLabel(meta.status)}`);
  out.push(`- **Versión:** ${meta.version || '0.0.0'}`);
  out.push(`- **Emisión:** ${emissionLabel(meta)}`);
  out.push('');
  out.push('| Fecha | Tipo | Versión | Detalle | Láminas |');
  out.push('|---|---|---|---|---|');
  const rows = historyRows(meta);
  if (rows.length === 0) {
    out.push('| — | — | — | Sin eventos registrados | — |');
  } else {
    out.push(...rows);
  }
  out.push('');
  out.push('## Convención de versiones');
  out.push('');
  out.push('- **Major:** rediseño o reestructuración profunda.');
  out.push('- **Minor:** láminas nuevas o cambios de argumento.');
  out.push('- **Patch:** corrección de dato, título o footnote.');
  out.push('');
  return out.join('\n');
}
