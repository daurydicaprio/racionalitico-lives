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
 *   - La bajada no debe superar 100 caracteres.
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
  if (c.lines) return [c.lines].flat().map(plain).filter(Boolean).join(' ');
  return '';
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
  if (sub && plain(sub).length > 100) issues.push(`bajada de ${plain(sub).length} caracteres (máx. 100)`);
  return issues.map((reason) => ({ deck, slide: slideNumber, key, field, title: text, reason }));
}

function canonicalTitles(deck) {
  const html = readFileSync(deck.htmlFile, 'utf8');
  return [...html.matchAll(/<section\b[^>]*class="[^"]*\bslide\b[^"]*"[^>]*>/g)].map((match, i) => {
    const tag = match[0];
    const title = decode((tag.match(/\bdata-title="([^"]*)"/) || [])[1]);
    const key = decode((tag.match(/\bdata-key="([^"]*)"/) || [])[1]);
    return { number: i + 1, key, title, sub: '', type: '' };
  });
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const decks = listDecks().filter((d) => !opts.only || d.number === opts.only || d.slug === opts.only);
  const all = [];

  for (const deck of decks) {
    if (deck.canonical) {
      for (const row of canonicalTitles(deck)) {
        all.push(...issuesFor(`${deck.number}-${deck.slug}`, row.number, row.key, 'data-title', row.title, row.sub, row.type));
      }
      continue;
    }
    const slides = (deck.spec && deck.spec.slides) || [];
    const seen = new Map();
    for (const slide of slides) {
      const number = slide.index || slides.indexOf(slide) + 1;
      const key = slide.key || '';
      const visible = visibleTitle(slide);
      const internal = plain(slide.title || '');
      const sub = slide.copy && slide.copy.sub;
      const type = slide.type || '';
      all.push(...issuesFor(`${deck.number}-${deck.slug}`, number, key, 'title', internal, sub, type));
      if (visible && visible !== internal) {
        all.push(...issuesFor(`${deck.number}-${deck.slug}`, number, key, 'visible', visible, null, type));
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
