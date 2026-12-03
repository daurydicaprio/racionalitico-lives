#!/usr/bin/env node
/**
 * deck-revise.mjs — registra una corrección posterior a la emisión.
 *
 * Uso:
 *   node deck-revise.mjs <número|slug> --note "Qué cambió" [--date 2026-12-12]
 *     [--slides 14,22] [--version 1.0.1]
 */

import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveDeck } from './lib/decks.mjs';
import { rel } from './lib/util.mjs';

function parseArgs(argv) {
  const opts = {};
  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--date') opts.date = argv[++i];
    else if (arg === '--note') opts.note = argv[++i];
    else if (arg === '--slides') opts.slides = argv[++i];
    else if (arg === '--version') opts.version = argv[++i];
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
    else positional.push(arg);
  }
  return { opts, positional };
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function validDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value || '') && !Number.isNaN(Date.parse(value));
}

function bumpPatch(current) {
  const match = String(current || '').match(/^(\d+)\.(\d+)\.(\d+)/);
  if (!match) return '1.0.1';
  return `${match[1]}.${match[2]}.${Number(match[3]) + 1}`;
}

function parseSlides(value) {
  if (!value) return [];
  return value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => (/^\d+$/.test(s) ? s.padStart(2, '0') : s));
}

function main() {
  const { opts, positional } = parseArgs(process.argv.slice(2));
  if (!positional[0]) throw new Error('Uso: deck-revise.mjs <número|slug> --note "Qué cambió"');
  if (!opts.note) throw new Error('Falta --note con la descripción de la corrección.');

  const date = opts.date || today();
  if (!validDate(date)) throw new Error('--date debe tener formato YYYY-MM-DD.');

  const deck = resolveDeck(positional[0]);
  const spec = deck.spec;
  const meta = spec.meta || (spec.meta = {});
  const version = opts.version || bumpPatch(meta.version);
  if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error('La versión debe ser semver: 1.0.1.');

  if (!['published', 'archived'].includes(meta.status)) {
    meta.status = 'review';
  }
  meta.version = version;
  meta.updated = date;
  meta.history = Array.isArray(meta.history) ? meta.history : [];
  meta.history.push({
    type: 'correction',
    date,
    version,
    note: opts.note,
    slides: parseSlides(opts.slides),
  });

  writeFileSync(deck.specFile, `${JSON.stringify(spec, null, 2)}\n`);

  const buildScript = resolve(
    fileURLToPath(new URL('.', import.meta.url)),
    'build-deck.mjs'
  );
  const build = spawnSync(process.execPath, [buildScript, deck.specFile], { stdio: 'inherit' });
  if (build.status !== 0) process.exit(build.status || 1);

  console.log(`\n✔ Corrección registrada en ${meta.number || deck.slug}: v${version} (${date}).`);
  console.log(`✔ Historial: ${rel(resolve(deck.dir, 'HISTORIAL.md'))}`);
  console.log('\nSiguiente paso: revisa el diff, haz commit y push.\n');
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
