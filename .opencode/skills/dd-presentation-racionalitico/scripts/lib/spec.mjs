/**
 * Normalización y validación de deck.json.
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { plain } from './util.mjs';

export const RESERVED_KEYS = new Set(['t', 'b', 'f', 'm', 'a']);
export const DEFAULT_FOOTER = 'Todas las fuentes en la descripción.';

export const SLIDE_TYPES = [
  'cover',
  'thesis',
  'statement',
  'panel',
  'truth',
  'metrics',
  'table',
  'monthly',
  'hbars',
  'flows',
  'map',
  'bars',
  'timeline',
  'line',
  'sync',
  'step',
  'sharebar',
  'stackbar',
  'waterfall',
  'dots',
  'ranges',
  'heatmap',
  'stack',
  'donut',
  'circles',
  'figures',
  'steps',
  'growth',
  'plan',
  'toy',
  'closing',
  'sources',
  'raw',
];

export function loadSpec(file) {
  const abs = resolve(file);
  let raw;
  try {
    raw = JSON.parse(readFileSync(abs, 'utf8'));
  } catch (err) {
    throw new Error(`No se pudo leer ${abs}: ${err.message}`);
  }
  return { spec: normalizeSpec(raw, abs), file: abs };
}

export function normalizeSpec(raw, file = null) {
  const spec = {
    $schema: raw.$schema,
    slug: raw.slug || '',
    title: raw.title || raw.shortTitle || 'Racionalítico',
    shortTitle: raw.shortTitle || raw.title || 'Racionalítico',
    subtitle: raw.subtitle || '',
    lang: raw.lang || 'es',
    theme: raw.theme === 'light' ? 'light' : 'dark',
    footer: raw.footer || DEFAULT_FOOTER,
    canonical: Boolean(raw.canonical),
    html: raw.html || '',
    meta: raw.meta || {},
    acts: Array.isArray(raw.acts) ? raw.acts : [],
    sources: Array.isArray(raw.sources) ? raw.sources : [],
    slides: Array.isArray(raw.slides)
      ? raw.slides.map((s, i) => normalizeSlide(s, i, raw))
      : [],
    file,
  };

  if (spec.acts.length === 0) {
    spec.acts = autoActs(spec.slides);
  }

  return spec;
}

function normalizeSlide(slide, index, raw) {
  const copy = slide.copy && typeof slide.copy === 'object' ? { ...slide.copy } : {};
  const sources = slide.source == null
    ? []
    : Array.isArray(slide.source)
      ? slide.source
      : [slide.source];

  return {
    ...slide,
    index: index + 1,
    key: String(slide.key ?? ''),
    title: String(slide.title ?? ''),
    type: slide.type || 'statement',
    act: slide.act || '',
    objective: slide.objective || '',
    data: slide.data || '',
    visual: slide.visual || '',
    animation: slide.animation || '',
    duration: Number(slide.duration) || 45,
    source: sources.map(String),
    footnote: slide.footnote || '',
    notes: slide.notes || '',
    copy,
    html: slide.html || '',
    classes: Array.isArray(slide.classes) ? slide.classes : [],
    deckTitle: raw.title || '',
  };
}

function autoActs(slides) {
  const acts = [];
  const chunk = 9;
  for (let i = 0; i < slides.length; i += chunk) {
    acts.push({
      name: `Bloque ${acts.length + 1}`,
      from: i + 1,
      to: Math.min(i + chunk, slides.length),
    });
  }
  return acts;
}

export function validateSpec(spec) {
  const errors = [];
  const warnings = [];

  if (!spec.slug) errors.push('Falta "slug".');
  else if (!/^[a-z0-9][a-z0-9-]*$/.test(spec.slug)) {
    errors.push('"slug" debe ser minúsculo: letras, números y guiones.');
  }

  if (!spec.title) errors.push('Falta "title".');
  if (!['light', 'dark'].includes(spec.theme)) {
    errors.push('"theme" debe ser "light" o "dark".');
  }
  if (!Array.isArray(spec.slides) || spec.slides.length === 0) {
    errors.push('"slides" debe tener al menos una lámina.');
  }

  const sourceIds = new Set();
  for (const [i, source] of spec.sources.entries()) {
    const id = source?.id;
    if (!id) {
      errors.push(`Fuente #${i + 1}: falta "id".`);
      continue;
    }
    if (sourceIds.has(id)) errors.push(`Fuente duplicada: "${id}".`);
    sourceIds.add(id);
    if (!source.org) warnings.push(`Fuente "${id}": falta "org".`);
    if (!source.title) warnings.push(`Fuente "${id}": falta "title".`);
  }

  const keys = new Map();
  for (const slide of spec.slides) {
    const label = `Lámina ${String(slide.index).padStart(2, '0')}`;

    if (!slide.title) errors.push(`${label}: falta "title".`);
    if (!slide.key) errors.push(`${label}: falta "key".`);
    else {
      if ([...slide.key].length !== 1) {
        errors.push(`${label}: "key" debe ser un solo carácter.`);
      }
      if (RESERVED_KEYS.has(slide.key.toLowerCase())) {
        errors.push(`${label}: key "${slide.key}" está reservada (T/B/F/M/A).`);
      }
      if (slide.key === ' ') {
        errors.push(`${label}: la barra espaciadora navega; no puede ser key.`);
      }
      const k = slide.key.toLowerCase();
      if (keys.has(k)) {
        errors.push(`${label}: key "${slide.key}" repetida (también en ${keys.get(k)}).`);
      } else {
        keys.set(k, label);
      }
    }

    if (!SLIDE_TYPES.includes(slide.type)) {
      errors.push(`${label}: tipo "${slide.type}" no existe. Usa: ${SLIDE_TYPES.join(', ')}.`);
    }

    for (const id of slide.source) {
      if (!sourceIds.has(id)) {
        errors.push(`${label}: referencia a fuente inexistente "${id}".`);
      }
    }

    const sinDato = ['closing', 'sources', 'cover'].includes(slide.type);
    if (slide.source.length === 0 && !slide.footnote && !sinDato && slide.index > 6) {
      warnings.push(`${label}: sin fuente ni footnote.`);
    }
    if (slide.index >= 2 && slide.index <= 7 && slide.type !== 'truth' && slide.footnote) {
      warnings.push(`${label}: la apertura 02–07 no lleva footline ni microcopy.`);
    }
    if (!slide.objective) warnings.push(`${label}: falta "objective" (guion).`);
    if (!slide.visual) warnings.push(`${label}: falta "visual" (guion).`);
    if (!slide.animation) warnings.push(`${label}: falta "animation" (guion).`);

    const copy = slide.copy || {};
    const sub = typeof copy.sub === 'string' ? copy.sub : '';
    const note = typeof copy.note === 'string' ? copy.note : '';
    if (slide.index > 6 && sub.length > 140) {
      warnings.push(`${label}: subtítulo de ${sub.length} caracteres; debe caber en una línea (máx. 140).`);
    }
    if (slide.index > 6 && note && sub && slide.type !== 'raw') {
      warnings.push(`${label}: "note" después de los datos; fusiónalo con el subtítulo o elimínalo.`);
    }
    if (slide.type === 'ranges' && !Array.isArray(copy.rows) && !Array.isArray(copy.items)) {
      errors.push(`${label}: "ranges" sin "rows"; el gráfico saldría vacío.`);
    }
    if (slide.type === 'sync') {
      const labels = Array.isArray(copy.labels) ? copy.labels : [];
      const panels = Array.isArray(copy.panels) ? copy.panels : [];
      if (labels.length < 2) errors.push(`${label}: "sync" necesita "labels" con al menos 2 años.`);
      if (panels.length !== 2) errors.push(`${label}: "sync" necesita exactamente 2 "panels" alineados.`);
      panels.forEach((panel, pi) => {
        const values = Array.isArray(panel?.values) ? panel.values : [];
        if (!['bars', 'line'].includes(panel?.type)) errors.push(`${label}: panel ${pi + 1} de "sync" debe ser "bars" o "line".`);
        if (labels.length && values.length !== labels.length) errors.push(`${label}: panel ${pi + 1} de "sync" tiene ${values.length} valores y hay ${labels.length} años.`);
        if (!Number.isFinite(Number(panel?.min)) || !Number.isFinite(Number(panel?.max)) || Number(panel.max) <= Number(panel.min)) {
          errors.push(`${label}: panel ${pi + 1} de "sync" necesita "min" y "max" válidos (escalas propias, sin eje dual).`);
        }
      });
    }
    if (slide.footnote && slide.footnote.length > 110) {
      warnings.push(`${label}: footnote de ${slide.footnote.length} caracteres; resume la cita a una línea (máx. 110).`);
    }

    const words = countWords(slide.copy) + countWords(slide.footnote);
    if (words > 120) {
      warnings.push(`${label}: ~${words} palabras visibles; mueve detalle al footnote o a FUENTES.md.`);
    }
  }

  const introKeys = ['1', '2', '~', '¿', '¬', '§', 'j'];
  const actualKeys = spec.slides.slice(0, 7).map((s) => s.key);
  if (actualKeys.join('|') !== introKeys.join('|')) {
    warnings.push(
      `La apertura 01–07 debe usar las teclas ${introKeys.join(' ')} (Portada, Tesis, Método, Verdad, Toy' Jalto, Mentira, Posverdad); ahora usa ${actualKeys.join(' ')}.`
    );
  }

  for (const act of spec.acts) {
    if (!act.name) warnings.push('Un acto no tiene "name".');
    if (Number(act.from) > Number(act.to)) {
      errors.push(`Acto "${act.name || '?'}": "from" mayor que "to".`);
    }
  }

  if (spec.slides.length < 40) {
    warnings.push(
      `El deck tiene ${spec.slides.length} láminas. El canónico usa 55; un deck completo suele tener 40–55.`
    );
  }

  return { errors, warnings };
}

function countWords(value) {
  const text = plain(value);
  if (!text) return 0;
  return text
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

/** Texto visible resumido para guion.md. */
export function copySummary(slide) {
  const c = slide.copy || {};
  switch (slide.type) {
    case 'cover':
      return [c.headline, c.sub].filter(Boolean).join(' · ');
    case 'thesis':
      return [c.lines].flat().map(plain).filter(Boolean).join(' / ');
    case 'statement':
    case 'panel':
      return [c.lines].flat().map(plain).filter(Boolean).join(' / ');
    case 'metrics':
      return [
        c.kicker,
        c.title,
        ...(Array.isArray(c.items)
          ? c.items.map((i) => `${plain(i.label)}: ${plain(i.value)}${i.unit || ''}`)
          : []),
      ].filter(Boolean).join(' · ');
    case 'table':
      return [c.title, c.sub].filter(Boolean).join(' · ');
    case 'monthly':
      return [
        c.title,
        c.sub,
        ...(Array.isArray(c.months)
          ? c.months.map((m) => `${plain(m.month)}${m.peak ? ' (pico)' : ''}${m.projected ? ' (proy.)' : ''}`)
          : []),
      ].filter(Boolean).join(' · ');
    case 'hbars':
      return [
        c.title,
        ...(Array.isArray(c.bars)
          ? c.bars.map((b) => `${plain(b.label)}: ${plain(b.display ?? b.value)}`)
          : []),
      ].filter(Boolean).join(' · ');
    case 'bars':
    case 'flows':
    case 'map':
    case 'line':
    case 'step':
    case 'timeline':
    case 'sharebar':
    case 'stackbar':
    case 'waterfall':
    case 'dots':
    case 'ranges':
    case 'heatmap':
    case 'stack':
    case 'donut':
    case 'circles':
    case 'figures':
    case 'steps':
    case 'growth':
    case 'plan':
      return [c.title, c.sub].filter(Boolean).join(' · ');
    case 'closing':
      return [c.sub, specFooterFallback(c)].filter(Boolean).join(' · ');
    case 'sources':
      return c.title || 'Fuentes';
    case 'raw':
      return slide.title;
    default:
      return slide.title;
  }
}

function specFooterFallback(c) {
  return c.sub || '';
}
