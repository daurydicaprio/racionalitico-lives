#!/usr/bin/env node
/**
 * check-deck.mjs — valida invariantes estructurales de un deck Racionalítico.
 *
 * Uso:
 *   node scripts/check-deck.mjs <deck.html> [--spec deck.json]
 *
 * Si existe un deck.json junto al HTML, lo usa para verificar que el HTML
 * generado sigue siendo fiel al spec (láminas, teclas, títulos y fuentes).
 *
 * Solo usa Node estándar. No modifica archivos.
 */

import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname, join, basename } from 'node:path';
import { resolveDeck } from './lib/decks.mjs';

function parseArgs(argv) {
  const opts = {};
  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--spec') opts.spec = argv[++i];
    else if (argv[i].startsWith('--')) throw new Error(`Opción desconocida: ${argv[i]}`);
    else positional.push(argv[i]);
  }
  return { opts, positional };
}

let parsed;
try {
  parsed = parseArgs(process.argv.slice(2));
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}

let file = parsed.positional[0];
if (!file) {
  console.error('Uso: node check-deck.mjs <deck.html|número|slug> [--spec deck.json]');
  process.exit(2);
}

if (!file.endsWith('.html')) {
  try {
    file = resolveDeck(file).htmlFile;
  } catch (err) {
    console.error(`\n✖ ${err.message}\n`);
    process.exit(2);
  }
}

let html;
try {
  html = readFileSync(resolve(file), 'utf8');
} catch (err) {
  console.error(`No se pudo leer ${file}: ${err.message}`);
  process.exit(2);
}

const errors = [];
const warnings = [];
const info = [];

const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\b${name}="([^"]*)"`));
  return m ? decode(m[1]) : null;
};

// ---------- Láminas ----------
const sectionTags = [...html.matchAll(/<section\b(?:"[^"]*"|'[^']*'|[^>])*>/g)]
  .map((m) => m[0])
  .filter((tag) => /class="[^"]*\bslide\b[^"]*"/.test(tag));

const slides = sectionTags.map((tag, i) => ({
  index: i + 1,
  key: attr(tag, 'data-key'),
  title: attr(tag, 'data-title'),
  tag,
}));

// La apertura 01–07 es fija en todos los decks: Portada, Tesis, Método,
// ¿Qué es la verdad?, Toy' Jalto, Mentira colectiva y Posverdad.
const introKeys = ['1', '2', '~', '¿', '¬', '§', 'j'];
const actualIntro = slides.slice(0, 7).map((s) => s.key);
if (actualIntro.join('|') !== introKeys.join('|')) {
  warnings.push(
    `La apertura 01–07 debe usar las teclas ${introKeys.join(' ')}; ahora usa ${actualIntro.join(' ')}.`
  );
}
const sectionBodies = [
  ...html.matchAll(/<section\b(?:"[^"]*"|'[^']*'|[^>])*>[\s\S]*?<\/section>/g),
].map((m) => m[0]);
const truthIndex = sectionBodies.findIndex((body) =>
  /class="[^"]*\bslide--truth\b[^"]*"/.test(body)
);
if (truthIndex !== 3) {
  errors.push(
    'La lámina 04 debe ser la constante "¿Qué es la verdad?" (type "truth", clase .slide--truth), después de Método y antes de Toy\' Jalto.'
  );
}
for (let i = 1; i < Math.min(7, sectionBodies.length); i += 1) {
  if (/class="(?:footnote|stmt-foot)\b/.test(sectionBodies[i])) {
    warnings.push(
      `Lámina ${String(i + 1).padStart(2, '0')}: la apertura 02–06 no lleva footline ni microcopy decorativo.`
    );
  }
}
if (sectionBodies[0] && /class="footnote\b/.test(sectionBodies[0])) {
  warnings.push(
    'La portada no lleva footnote: deja el tema y el período; si el dato importa, va en el subtítulo o en una lámina de datos.'
  );
}
const kickerSlides = [];
sectionBodies.forEach((body, index) => {
  if (/class="[^"]*kicker\b/.test(body)) kickerSlides.push(index + 1);
});
if (kickerSlides.length > 0) {
  warnings.push(
    `Micro-etiquetas (kicker) en lámina(s) ${kickerSlides.join(', ')}; el estilo pide que el titular arranque solo.`
  );
}

if (slides.length === 0) {
  errors.push('No se encontró ninguna <section class="slide">.');
}

const reserved = new Set(['t', 'b', 'f', 'm', 'a']);
const seen = new Map();
const titles = new Map();

for (const s of slides) {
  const label = `Lámina ${String(s.index).padStart(2, '0')}`;

  if (!s.title) errors.push(`${label}: falta data-title (tooltip del dot).`);
  if (!s.key) {
    errors.push(`${label}: falta data-key.`);
    continue;
  }
  if ([...s.key].length !== 1) {
    errors.push(`${label}: data-key "${s.key}" debe ser un solo carácter.`);
  }
  const k = s.key.toLowerCase();
  if (reserved.has(k)) {
    errors.push(`${label}: data-key "${s.key}" usa una tecla reservada (T/B/F/M/A).`);
  }
  if (seen.has(k)) {
    errors.push(`${label}: data-key "${s.key}" duplicada (también en lámina ${seen.get(k)}).`);
  } else {
    seen.set(k, s.index);
  }
  if (s.title) {
    if (titles.has(s.title)) {
      warnings.push(`${label}: data-title "${s.title}" repetido (también en ${titles.get(s.title)}).`);
    } else {
      titles.set(s.title, s.index);
    }
  }
}

// ---------- Contador ----------
const pad = (n) => String(n).padStart(2, '0');
const counterMatch = html.match(/id="slideCounter"[^>]*>([^<]*)</);
if (!counterMatch) {
  errors.push('No se encontró #slideCounter.');
} else {
  const actual = counterMatch[1].trim();
  const expected = `${pad(1)} / ${pad(slides.length)}`;
  if (actual !== expected) {
    errors.push(`#slideCounter dice "${actual}" y debería decir "${expected}".`);
  }
}

// ---------- Modal ----------
const modalCount = html.match(/\((\d+)\s+láminas\)/i);
if (!modalCount) {
  warnings.push('No se encontró "(N láminas)" en el modal de atajos.');
} else if (Number(modalCount[1]) !== slides.length) {
  errors.push(`El modal dice ${modalCount[1]} láminas y el DOM tiene ${slides.length}.`);
}

// ---------- Arranque ----------
const gotos = [...html.matchAll(/goTo\(\s*(\d+)\s*\)/g)].map((m) => Number(m[1]));
if (gotos.length && gotos[gotos.length - 1] !== 0) {
  errors.push(`El último goTo() del archivo es ${gotos[gotos.length - 1]}; el deck debe abrir en goTo(0).`);
}

// ---------- Línea punteada sobrescrita ----------
for (const m of html.matchAll(/<(?:polyline|path|line)\b[^>]*>/g)) {
  const tag = m[0];
  if (/svg-line/.test(tag) && /stroke-dasharray="(?!1400")/.test(tag)) {
    warnings.push(
      'Hay una línea con class="svg-line" y stroke-dasharray propio: CSS lo sobrescribe con 1400 y pierde el punteado (ver audit P0-4).'
    );
  }
}

// ---------- Fuentes ----------
const families = [...html.matchAll(/font-family:\s*([^;]+);/g)]
  .map((m) => m[1])
  .join(' ');
const fontLoaded =
  /@font-face/i.test(html) ||
  /fonts\.googleapis|fonts\.gstatic/i.test(html) ||
  /data:font/i.test(html);
if (/Inter|JetBrains Mono/i.test(families) && !fontLoaded) {
  warnings.push(
    'Se declaran Inter/JetBrains Mono pero no se cargan (@font-face, link o data-URI). El render depende del sistema (ver audit P0-6).'
  );
}

// ---------- Escala de SVG ----------
const scales = [];
for (const m of html.matchAll(/<svg\b[^>]*>/g)) {
  const tag = m[0];
  if (!/viewBox="/.test(tag)) {
    if (!/width="0"/.test(tag)) {
      warnings.push(`SVG sin viewBox cerca del carácter ${m.index}.`);
    }
    continue;
  }
  if (!/width="100%"/.test(tag)) continue;

  const vb = tag.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb) continue;

  const before = html.slice(Math.max(0, m.index - 400), m.index);
  const maxWidths = [...before.matchAll(/max-width:\s*(\d+)px/g)];

  let containerW;
  if (maxWidths.length > 0) {
    containerW = Number(maxWidths[maxWidths.length - 1][1]);
  } else if (/class="split\b/.test(before)) {
    containerW = Math.round((1120 - 48) / 2);
  } else {
    containerW = 1120;
  }

  const scale = containerW / Number(vb[1]);
  scales.push({ index: m.index, vbW: Number(vb[1]), maxW: containerW, scale });
}

if (scales.length > 1) {
  const values = scales.map((s) => s.scale);
  const spread = Math.max(...values) - Math.min(...values);
  if (spread > 0.2) {
    const detail = scales
      .map((s) => `${s.vbW}→${s.maxW}px (${s.scale.toFixed(2)}×)`)
      .join(', ');
    warnings.push(
      `Escalas de SVG dispares (spread ${spread.toFixed(2)}): ${detail}. El texto se verá de distinto tamaño (ver audit P0-5).`
    );
  }
}

// ---------- CSS muerto ----------
for (const token of ['step-icon', 'accent-deep']) {
  const count = (html.match(new RegExp(token, 'g')) || []).length;
  if (count === 1) {
    warnings.push(`"${token}" aparece una sola vez: probable CSS/token muerto.`);
  }
}

// ---------- Validación de tablas mensuales ----------
// El renderer `monthly` acepta grupos/columnas y filas por mes. Estas checks
// viven en el spec (slide.checks y slide.validation) para que cualquier deck
// declare su propia aritmética sin tocar el validador.
const num = (value) => {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value !== 'string') return null;
  const cleaned = value.replace(/[^\d.-]/g, '');
  if (!cleaned || cleaned === '-' || cleaned === '.') return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
};

function validateMonthly(slide, label) {
  const c = slide.copy || {};
  const groups = Array.isArray(c.groups) ? c.groups : [];
  const months = Array.isArray(c.months) ? c.months : [];
  const valueOf = (month, key) =>
    month[key] !== undefined ? month[key] : month.values ? month.values[key] : undefined;
  if (groups.length === 0) errors.push(`${label}: type "monthly" sin copy.groups.`);
  if (months.length === 0) errors.push(`${label}: type "monthly" sin copy.months.`);

  const columns = groups.flatMap((group) =>
    Array.isArray(group.columns) ? group.columns : []
  );
  if (columns.length === 0) errors.push(`${label}: monthly sin columnas.`);

  for (const [i, month] of months.entries()) {
    const name = month.month || `#${i + 1}`;
    if (!month.month) errors.push(`${label}: mes ${name} sin "month".`);
    for (const col of columns) {
      const key = col && typeof col === 'object' ? col.key : col;
      if (!key) continue;
      const present = key in month || (month.values && key in month.values);
      if (!present) warnings.push(`${label}: ${name} no tiene "${key}".`);
    }
  }

  const checks = Array.isArray(slide.checks) ? slide.checks : [];
  for (const check of checks) {
    const left = Array.isArray(check.left) ? check.left : [check.left].filter(Boolean);
    const right = check.right || check.equals;
    if (left.length === 0 || !right) {
      warnings.push(`${label}: un check monthly no tiene "left"/"right".`);
      continue;
    }
    const tolerance = Number(check.tolerance) > 0 ? Number(check.tolerance) : 0.02;
    for (const month of months) {
      const values = left.map((key) => num(valueOf(month, key)));
      const expected = num(valueOf(month, right));
      if (values.some((v) => v === null) || expected === null) continue;
      const sum = values.reduce((acc, v) => acc + v, 0);
      if (Math.abs(sum - expected) > tolerance) {
        errors.push(
          `${label}: ${month.month || '?'}: ${left.join(' + ')} = ${sum.toFixed(2)} ≠ ${right} = ${expected.toFixed(2)}.`
        );
      }
    }
  }

  const validation = slide.validation && typeof slide.validation === 'object'
    ? slide.validation
    : {};
  const vary = Array.isArray(validation.vary) ? validation.vary : [];
  for (const key of vary) {
    const values = months.map((month) => num(valueOf(month, key))).filter((v) => v !== null);
    if (values.length > 1 && new Set(values).size === 1) {
      errors.push(
        `${label}: "${key}" no varía entre meses; revisa que no sea un promedio diario fijo.`
      );
    }
  }

  if (validation.total && Array.isArray(validation.total.columns)) {
    const total = c.total && typeof c.total === 'object' ? c.total : {};
    const totalValues = total.values && !Array.isArray(total.values)
      ? total.values
      : {};
    const tolerance = Number(validation.total.tolerance) > 0
      ? Number(validation.total.tolerance)
      : 0.2;
    for (const key of validation.total.columns) {
      const values = months.map((month) => num(valueOf(month, key))).filter((v) => v !== null);
      const expected = num(totalValues[key]);
      if (values.length === 0 || expected === null) continue;
      const sum = values.reduce((acc, v) => acc + v, 0);
      if (Math.abs(sum - expected) > tolerance) {
        errors.push(
          `${label}: suma de "${key}" = ${sum.toFixed(2)} ≠ total ${expected.toFixed(2)}.`
        );
      }
    }
  }
}

// ---------- Cross-check con deck.json ----------
const htmlPath = resolve(file);
const specFile = parsed.opts.spec
  ? resolve(parsed.opts.spec)
  : join(dirname(htmlPath), 'deck.json');

if (existsSync(specFile)) {
  let spec;
  try {
    spec = JSON.parse(readFileSync(specFile, 'utf8'));
  } catch (err) {
    errors.push(`deck.json no se pudo leer: ${err.message}`);
  }
  if (spec) {
    info.push(`Spec: ${specFile}`);
    const canonical = Boolean(spec.canonical);
    if (canonical) {
      info.push('Modo canónico: deck.json solo lleva metadata; no se cruza con las láminas.');
    }

    if (!canonical && Array.isArray(spec.slides)) {
      if (spec.slides.length !== slides.length) {
        errors.push(`deck.json tiene ${spec.slides.length} láminas y el HTML tiene ${slides.length}. Reconstruye.`);
      }
      const n = Math.min(spec.slides.length, slides.length);
      for (let i = 0; i < n; i += 1) {
        const s = spec.slides[i];
        if (String(s.key) !== slides[i].key) {
          errors.push(`Lámina ${pad(i + 1)}: key "${slides[i].key}" en HTML vs "${s.key}" en deck.json.`);
        }
        if (String(s.title || '') !== slides[i].title) {
          errors.push(`Lámina ${pad(i + 1)}: title "${slides[i].title}" en HTML vs "${s.title}" en deck.json.`);
        }
      }

      for (const [i, s] of spec.slides.entries()) {
        if (s.type === 'monthly') validateMonthly(s, `Lámina ${pad(i + 1)}`);
      }

      const sourceIds = new Set((spec.sources || []).map((s) => s.id).filter(Boolean));
      let uncovered = 0;
      for (const [i, s] of (spec.slides || []).entries()) {
        const refs = s.source == null ? [] : Array.isArray(s.source) ? s.source : [s.source];
        for (const id of refs) {
          if (!sourceIds.has(id)) {
            errors.push(`Lámina ${pad(i + 1)}: fuente "${id}" no existe en deck.json → sources.`);
          }
        }
        // Cierre, fuentes y portada no llevan dato propio: el cierre remata y
        // la lámina de fuentes es la fuente. Solo se exige cita desde la 07.
        const sinDato = ['closing', 'sources', 'cover'].includes(s.type);
        if (refs.length === 0 && !s.footnote && !sinDato && i >= 6) uncovered += 1;
      }
      if (uncovered > 0) {
        warnings.push(`${uncovered} lámina(s) sin fuente ni footnote en deck.json.`);
      }

      // ---------- Esqueleto obligatorio ----------
      // Todo deck Racionalítico lleva: portada → tesis → método → verdad →
      // Toy' Jalto (manifiesto y mentira) → ... → cierre con logo → fuentes.
      const types = spec.slides.map((s) => s.type);
      const isToy = (s, variant) => s.type === 'toy' && (variant === 'lie'
        ? s.copy && s.copy.variant === 'lie'
        : !(s.copy && s.copy.variant === 'lie'));

      if (types[0] !== 'cover') {
        errors.push('Falta la portada obligatoria: la primera lámina debe ser type "cover".');
      }
      if (types[1] !== 'thesis') {
        errors.push('Falta la tesis obligatoria: la segunda lámina debe ser type "thesis".');
      }
      if (!['statement', 'panel'].includes(types[2])) {
        errors.push('Falta el método obligatorio: la tercera lámina debe ser type "statement" o "panel".');
      }
      if (types[3] !== 'truth') {
        errors.push('Falta "¿Qué es la verdad?": la cuarta lámina debe ser type "truth", después de Método.');
      }
      if (!spec.slides.some((s) => isToy(s))) {
        errors.push('Falta Toy\' Jalto: agrega una lámina type "toy" con copy.variant "manifesto".');
      }
      if (!spec.slides.some((s) => isToy(s, 'lie'))) {
        errors.push('Falta Toy\' Jalto: agrega una lámina type "toy" con copy.variant "lie".');
      }
      if (!spec.slides.some((s) =>
        s.type === 'toy' && s.copy && s.copy.variant === 'posttruth'
      )) {
        errors.push('Falta la posverdad: agrega una lámina type "toy" con copy.variant "posttruth" después de Toy\' Jalto.');
      }
      if (!types.includes('closing')) {
        errors.push('Falta el cierre con logo: agrega una lámina type "closing".');
      }
      if (types[types.length - 1] !== 'sources') {
        errors.push('La última lámina debe ser type "sources".');
      }

      // El método y Toy' Jalto son constantes: mismo texto en todos los decks.
      const methodLines = (spec.slides[2]?.copy?.lines || [])
        .map((line) => (line && typeof line === 'object' ? line.text : line));
      const METHOD = ['Un relato se repite.', 'Un dato se verifica.', 'El dato vence al relato.'];
      if (JSON.stringify(methodLines) !== JSON.stringify(METHOD)) {
        errors.push('La lámina 03 (Método) debe decir exactamente: "Un relato se repite." / "Un dato se verifica." / "El dato vence al relato.".');
      }

      const manifesto = spec.slides.find((s) => isToy(s));
      const toyLines = (manifesto?.copy?.lines || [])
        .map((line) => (line && typeof line === 'object' ? line.text : line))
        .map((line) => String(line).replace(/\*\*/g, ''));
      const TOY = [
        'De la manipulación.',
        'De los datos sesgados.',
        'De las mentiras viles.',
        'De la ignorancia colectiva.',
      ];
      if (JSON.stringify(toyLines) !== JSON.stringify(TOY)) {
        errors.push('Toy\' Jalto (04) debe llevar exactamente las cuatro líneas canónicas: manipulación, datos sesgados, mentiras viles e ignorancia colectiva.');
      }

      // La verdad es constante: mismo titular, misma línea, mismo remate.
      const truthSlide = spec.slides[3];
      const TRUTH = {
        quote: 'No hay hechos sin mirada.',
        body: 'Lo que diría Nietzsche: para él, el “dato” no habla por sí solo. Alguien decidió qué medir, cómo medirlo, qué dejar fuera y cómo presentarlo. Por eso, incluso un dato estadístico ya lleva dentro una interpretación previa. No hay hechos, solo interpretaciones; no es que todo valga igual: es que toda cifra tiene un marco.',
        close: 'Verifica, compara y decide.',
      };
      if (truthSlide && truthSlide.type === 'truth') {
        for (const [field, expected] of Object.entries(TRUTH)) {
          const actual = truthSlide.copy && truthSlide.copy[field];
          if (String(actual || '').replace(/\*\*/g, '') !== expected) {
            errors.push(
              `La lámina 04 (¿Qué es la verdad?) debe llevar copy.${field} exacto: "${expected}".`
            );
          }
        }
        const truthFoot = (truthSlide.copy && truthSlide.copy.footnote) || truthSlide.footnote || '';
        if (!/Nietzsche/i.test(truthFoot)) {
          errors.push('La lámina 04 (¿Qué es la verdad?) debe citar a Nietzsche en el pie.');
        }
      }

      const posttruth = spec.slides.find((s) =>
        s.type === 'toy' && s.copy && s.copy.variant === 'posttruth'
      );
      if (posttruth && posttruth.footnote) {
        errors.push('La posverdad (07) no lleva footnote visible: declara MIT y UNESCO en sources.');
      }

      // Cierre constante: prescripción → logo → fuentes.
      const closingIndex = types.indexOf('closing');
      if (closingIndex >= 0) {
        if (closingIndex !== types.length - 2) {
          errors.push('El cierre con logo debe ir justo antes de la lámina de fuentes.');
        }
        const prescription = spec.slides[closingIndex - 1];
        const prescriptionLines = (prescription?.copy?.lines || [])
          .map((line) => (line && typeof line === 'object' ? line.text : line))
          .map((line) => String(line).replace(/\*\*/g, ''));
        if (!prescription || prescription.type !== 'statement' || prescriptionLines[0] !== 'Piensa.') {
          errors.push('Antes del cierre debe ir la lámina "Piensa. Verifica. Decide." como statement.');
        }
      }

      const manifestoIndex = spec.slides.findIndex((s) => isToy(s));
      const lieIndex = spec.slides.findIndex((s) => isToy(s, 'lie'));
      const posttruthIndex = spec.slides.findIndex((s) =>
        s.type === 'toy' && s.copy && s.copy.variant === 'posttruth'
      );
      if (manifestoIndex >= 0 && lieIndex >= 0 && !(manifestoIndex === 4 && lieIndex === 5)) {
        warnings.push(
          `Toy' Jalto está en las láminas ${manifestoIndex + 1} y ${lieIndex + 1}; el canónico lo fija en 05 y 06.`
        );
      }
      if (posttruthIndex >= 0 && posttruthIndex !== 6) {
        warnings.push(
          `La posverdad está en la lámina ${posttruthIndex + 1}; el canónico la fija en 07, después de Toy' Jalto.`
        );
      }
      if (!/id="brandLogoSlot"/.test(html) || !/brand-closing__word/.test(html)) {
        errors.push('La lámina de cierre no incluye el wordmark (.brand-closing__word) en #brandLogoSlot.');
      }
    }

    if (spec.slug && basename(htmlPath) !== `racionalitico-${spec.slug}.html` && !process.env.RACIONALITICO_ALLOW_NAME) {
      warnings.push(`El archivo se llama "${basename(htmlPath)}" y el slug es "${spec.slug}".`);
    }

    for (const doc of ['guion.md', 'FUENTES.md']) {
      if (!existsSync(join(dirname(htmlPath), doc))) {
        warnings.push(`Falta ${doc} junto al deck (se regenera con build-deck.mjs).`);
      }
    }
  }
} else if (parsed.opts.spec) {
  errors.push(`No existe el spec indicado: ${specFile}`);
}

// ---------- Reporte ----------
console.log(`\nDeck: ${htmlPath}`);
console.log(`Láminas: ${slides.length} · Teclas: ${[...seen.keys()].join(' ')}`);

if (info.length) {
  console.log('\nInfo');
  info.forEach((i) => console.log(`  · ${i}`));
}

if (warnings.length) {
  console.log(`\nAdvertencias (${warnings.length})`);
  warnings.forEach((w) => console.log(`  ⚠ ${w}`));
}

if (errors.length) {
  console.log(`\nErrores (${errors.length})`);
  errors.forEach((e) => console.log(`  ✗ ${e}`));
}

if (errors.length === 0 && warnings.length === 0) {
  console.log('\n✓ Sin errores ni advertencias.');
} else if (errors.length === 0) {
  console.log('\n✓ Sin errores estructurales.');
}

console.log('');
process.exit(errors.length > 0 ? 1 : 0);
