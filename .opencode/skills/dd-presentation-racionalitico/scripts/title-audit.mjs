#!/usr/bin/env node
/**
 * title-audit.mjs — auditoría de títulos llanos.
 *
 * Uso:
 *   node title-audit.mjs [--strict] [--json] [--only 002]
 *
 * Reglas objetivas:
 *   - Ideal ≤ 60 caracteres; error blando > 75.
 *   - Sin dos puntos.
 *   - Sin doble pregunta (¿…? ¿…?).
 *   - Sin titular completamente en mayúsculas.
 *   - Sin frases de clickbait (“el verdadero”, “la trampa”, “lo que nadie”).
 *   - Sin títulos duplicados en el mismo deck.
 *   - La bajada no debe superar 140 caracteres.
 */

import { readFileSync } from 'node:fs';
import { listDecks } from './lib/decks.mjs';
import { plain } from './lib/util.mjs';

function parseArgs(argv) {
  const opts = { strict: false, json: false, only: null };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--strict') opts.strict = true;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--only') opts.only = argv[++i];
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
  }
  return opts;
}

const CLICKBAIT = [
  /^el verdadero\b/i,
  /^la verdadera\b/i,
  /^la trampa\b/i,
  /^lo que nadie\b/i,
  /^lo que no te\b/i,
  /^esto es lo que\b/i,
  /^así funciona\b/i,
];

function decode(value) {
  return String(value || '')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function visibleTitle(slide) {
  const c = slide.copy || {};
  if (c.headline) return plain(c.headline);
  if (c.title) return plain(c.title);
  // En `statement` y `toy` cada línea se renderiza por separado: se mide la
  // más larga, no la suma. Unirlas inventa un titular que no existe.
  if (c.lines) {
    const lines = [c.lines].flat().map(plain).filter(Boolean);
    return lines.sort((a, b) => b.length - a.length)[0] || '';
  }
  return '';
}

function stripHtml(value) {
  const text = String(value || '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return plain(decode(text));
}

// En las láminas `raw` el texto visible vive en `slide.html`, no en `copy`.
// Si solo se leyera `copy`, la auditoría daría por bueno un HTML desactualizado.
function htmlCopy(slide) {
  const html = String(slide.html || '');
  if (!html) return null;
  const h2 = html.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i);
  const sub = html.match(/<p\b[^>]*class="[^"]*\b(?:sub|ed-context|statement)\b[^"]*"[^>]*>([\s\S]*?)<\/p>/i);
  return {
    title: h2 ? stripHtml(h2[1]) : '',
    sub: sub ? stripHtml(sub[1]) : '',
  };
}

function issuesFor(deck, slideNumber, key, field, title, sub, type = '') {
  const issues = [];
  const text = String(title || '').trim();
  if (!text) return issues;
  if (text.length > 75) issues.push(`titular de ${text.length} caracteres (máx. recomendado 60, duro 75)`);
  else if (text.length > 60) issues.push(`titular de ${text.length} caracteres (ideal ≤ 60)`);
  if (/[:：]/.test(text)) issues.push('usa dos puntos');
  const questions = (text.match(/\?/g) || []).length;
  const opens = (text.match(/¿/g) || []).length;
  if (questions > 1 || opens > 1) issues.push('doble pregunta');
  const letters = text.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, '');
  const display = type === 'cover' || type === 'thesis';
  if (!display && letters.length > 10 && letters === letters.toUpperCase()) {
    issues.push('titular completo en mayúsculas');
  }
  for (const pattern of CLICKBAIT) {
    if (pattern.test(text)) issues.push('frase de clickbait');
  }
  if (sub && plain(sub).length > 140) issues.push(`bajada de ${plain(sub).length} caracteres (máx. 140)`);
  return issues.map((reason) => ({ deck, slide: slideNumber, key, field, title: text, reason }));
}

function attr(tag, name) {
  // Los valores pueden contener `>` (p. ej. data-key=">"). Se leen entre
  // comillas para no cortar la etiqueta a mitad de atributo.
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  if (!match) return '';
  return decode(match[1] ?? match[2] ?? match[3] ?? '');
}

function sections(html) {
  // Recorre las etiquetas <section> respetando comillas: un `>` dentro de un
  // atributo no cierra la etiqueta. El regex anterior perdía la lámina 18
  // (`data-key=">"`) y daba por bueno un título con dos puntos.
  const out = [];
  const re = /<section\b/gi;
  let match;
  while ((match = re.exec(html))) {
    let i = re.lastIndex;
    let quote = null;
    while (i < html.length) {
      const ch = html[i];
      if (quote) {
        if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === '>') {
        break;
      }
      i += 1;
    }
    const tag = html.slice(match.index, i + 1);
    const close = html.indexOf('</section>', i + 1);
    const inner = html.slice(i + 1, close === -1 ? html.length : close);
    out.push({ tag, inner });
    re.lastIndex = close === -1 ? html.length : close + '</section>'.length;
  }
  return out;
}

function visibleFromSection(inner) {
  const h2 = inner.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i);
  let sub = '';
  for (const p of inner.matchAll(/<p\b[^>]*class="([^"]*)"[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = stripHtml(p[2]);
    if (/\b(?:sub|ed-context)\b/.test(p[1]) || (/\bstatement\b/.test(p[1]) && text.length <= 140)) {
      sub = text;
      break;
    }
  }
  return { title: h2 ? stripHtml(h2[1]) : '', sub };
}

function canonicalTitles(deck) {
  const html = readFileSync(deck.htmlFile, 'utf8');
  return sections(html)
    .filter(({ tag }) => attr(tag, 'class').split(/\s+/).includes('slide'))
    .map(({ tag, inner }, i) => {
      const fromHtml = visibleFromSection(inner);
      const key = attr(tag, 'data-key');
      const dataTitle = attr(tag, 'data-title');
      // Se audita lo que se ve. Si no hay <h2> (portada, declaraciones), se
      // omite: `data-title` es una etiqueta interna y puede diferir del copy.
      return { number: i + 1, key, title: fromHtml.title, sub: fromHtml.sub, type: '', dataTitle };
    })
    .filter((row) => row.title);
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const decks = listDecks().filter((d) => !opts.only || d.number === opts.only || d.slug === opts.only);
  const all = [];

  for (const deck of decks) {
    if (deck.canonical) {
      for (const row of canonicalTitles(deck)) {
        all.push(...issuesFor(`${deck.number}-${deck.slug}`, row.number, row.key, 'visible', row.title, row.sub, row.type));
      }
      continue;
    }
    const slides = (deck.spec && deck.spec.slides) || [];
    const seen = new Map();
    for (const slide of slides) {
      const number = slide.index || slides.indexOf(slide) + 1;
      const key = slide.key || '';
      const type = slide.type || '';
      const internal = plain(slide.title || '');
      const fromHtml = type === 'raw' ? htmlCopy(slide) : null;
      const visible = fromHtml ? fromHtml.title : visibleTitle(slide);
      const sub = fromHtml ? fromHtml.sub : slide.copy && slide.copy.sub;
      const hasVisible = Boolean(visible);
      const sameTitle = hasVisible && visible.replace(/\.$/, '') === internal.replace(/\.$/, '');
      all.push(...issuesFor(`${deck.number}-${deck.slug}`, number, key, 'title', internal, sameTitle || !hasVisible ? sub : null, type));
      if (hasVisible && !sameTitle) {
        all.push(...issuesFor(`${deck.number}-${deck.slug}`, number, key, 'visible', visible, sub, type));
      }
      if (internal) {
        if (seen.has(internal)) {
          all.push({
            deck: `${deck.number}-${deck.slug}`,
            slide: number,
            key,
            field: 'title',
            title: internal,
            reason: `título repetido (también en lámina ${seen.get(internal)})`,
          });
        } else {
          seen.set(internal, number);
        }
      }
    }
  }

  if (opts.json) {
    console.log(JSON.stringify(all, null, 2));
  } else if (all.length === 0) {
    console.log('\n✓ Sin hallazgos de títulos.\n');
  } else {
    console.log(`\nHallazgos de títulos (${all.length})\n`);
    for (const item of all) {
      console.log(`${item.deck} · ${String(item.slide).padStart(2, '0')} · ${item.key} · ${item.field}`);
      console.log(`  "${item.title}"`);
      console.log(`  → ${item.reason}\n`);
    }
    const byDeck = new Map();
    for (const item of all) byDeck.set(item.deck, (byDeck.get(item.deck) || 0) + 1);
    console.log('Resumen:');
    for (const [deck, count] of byDeck) console.log(`  ${deck}: ${count}`);
    console.log('');
  }

  if (opts.strict && all.length > 0) process.exit(1);
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
