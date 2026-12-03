#!/usr/bin/env node
/**
 * deck-list.mjs — tabla de estado de todos los decks.
 *
 * Uso:
 *   node deck-list.mjs [--due] [--json]
 */

import { listDecks } from './lib/decks.mjs';

const STATUS = {
  draft: 'borrador',
  review: 'revisión',
  ready: 'listo',
  published: 'emitido',
  archived: 'archivado',
};

function parseArgs(argv) {
  const opts = { due: false, json: false };
  for (const arg of argv) {
    if (arg === '--due') opts.due = true;
    else if (arg === '--json') opts.json = true;
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
  }
  return opts;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function emission(meta) {
  const e = (meta && meta.emission) || {};
  if (e.published) return e.published;
  if (e.planned) return `plan ${e.planned}`;
  return '—';
}

function isDue(deck) {
  const meta = deck.meta || {};
  if (['draft', 'review'].includes(meta.status)) return true;
  if (meta.nextReview && meta.nextReview <= today()) return true;
  return false;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  let decks = listDecks();
  if (opts.due) decks = decks.filter(isDue);

  if (opts.json) {
    console.log(JSON.stringify(decks.map((d) => ({
      number: d.number,
      slug: d.slug,
      folder: d.folder,
      title: d.title,
      status: d.meta.status || null,
      version: d.meta.version || null,
      emission: d.meta.emission || null,
      updated: d.meta.updated || null,
      nextReview: d.meta.nextReview || null,
      slides: d.meta.slideCount || (d.spec && d.spec.slides ? d.spec.slides.length : null),
      canonical: d.canonical,
    })), null, 2));
    return;
  }

  if (decks.length === 0) {
    console.log('\nNo hay decks que coincidan.\n');
    return;
  }

  const rows = decks.map((d) => {
    const meta = d.meta || {};
    const slides = meta.slideCount || (d.spec && d.spec.slides ? d.spec.slides.length : '—');
    return [
      d.number,
      d.title.replace(/^Racionalítico\s*[—–-]\s*/i, ''),
      STATUS[meta.status] || meta.status || '—',
      meta.version || '—',
      emission(meta),
      meta.updated || '—',
      meta.nextReview || '—',
      String(slides),
      d.canonical ? 'canónico' : '',
    ];
  });

  const headers = ['#', 'Deck', 'Estado', 'Versión', 'Emisión', 'Actualizado', 'Revisión', 'Láminas', 'Modo'];
  const widths = headers.map((h, i) => Math.max(h.length, ...rows.map((r) => String(r[i]).length)));
  const line = (cells) => cells.map((c, i) => String(c).padEnd(widths[i])).join('  ');

  console.log('');
  console.log(line(headers));
  console.log(line(widths.map((w) => '─'.repeat(w))));
  for (const row of rows) console.log(line(row));
  console.log('');
  console.log(`${decks.length} deck(s)${opts.due ? ' pendientes de revisión' : ''}.`);
  console.log('');
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
