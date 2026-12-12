#!/usr/bin/env node
/**
 * deck-issue.mjs — marca un deck como emitido y registra la fecha real.
 *
 * Uso:
 *   node deck-issue.mjs <número|slug> --date 2026-12-10 [--platform YouTube]
 *     [--url https://...] [--version 1.0.0] [--next-review 2027-03-10]
 *     [--note "..."] [--no-tag]
 *
 * `nextReview` se fija 90 días después de la emisión si no se indica.
 */

import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveDeck } from './lib/decks.mjs';
import { rel } from './lib/util.mjs';

function parseArgs(argv) {
  const opts = { tag: true };
  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--date') opts.date = argv[++i];
    else if (arg === '--platform') opts.platform = argv[++i];
    else if (arg === '--url') opts.url = argv[++i];
    else if (arg === '--version') opts.version = argv[++i];
    else if (arg === '--next-review') opts.nextReview = argv[++i];
    else if (arg === '--note') opts.note = argv[++i];
    else if (arg === '--no-tag') opts.tag = false;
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

function emissionVersion(current) {
  if (!current || /^0\./.test(current)) return '1.0.0';
  return current;
}

/** Próxima revisión por defecto: 90 días después de la emisión. */
function addDays(date, days) {
  const [year, month, day] = date.split('-').map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days));
  return next.toISOString().slice(0, 10);
}

function main() {
  const { opts, positional } = parseArgs(process.argv.slice(2));
  if (!positional[0]) throw new Error('Uso: deck-issue.mjs <número|slug> --date YYYY-MM-DD');
  if (!validDate(opts.date)) throw new Error('Falta --date con formato YYYY-MM-DD.');
  if (opts.nextReview && !validDate(opts.nextReview)) {
    throw new Error('--next-review necesita formato YYYY-MM-DD.');
  }

  const deck = resolveDeck(positional[0]);
  const spec = deck.spec;
  const meta = spec.meta || (spec.meta = {});
  const date = opts.date;
  const version = opts.version || emissionVersion(meta.version);
  if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error('La versión debe ser semver: 1.0.0.');

  meta.status = 'published';
  meta.version = version;
  meta.updated = date;
  meta.nextReview = opts.nextReview || addDays(date, 90);
  meta.emission = {
    ...(meta.emission || {}),
    published: date,
    platform: opts.platform || (meta.emission && meta.emission.platform) || null,
    url: opts.url || (meta.emission && meta.emission.url) || null,
  };
  meta.history = Array.isArray(meta.history) ? meta.history : [];
  meta.history.push({
    type: 'emission',
    date,
    version,
    note: opts.note || 'Emisión publicada.',
    platform: opts.platform || null,
    url: opts.url || null,
    slides: [],
  });

  writeFileSync(deck.specFile, `${JSON.stringify(spec, null, 2)}\n`);

  const buildScript = resolve(
    fileURLToPath(new URL('.', import.meta.url)),
    'build-deck.mjs'
  );
  const build = spawnSync(process.execPath, [buildScript, deck.specFile], { stdio: 'inherit' });
  if (build.status !== 0) process.exit(build.status || 1);

  console.log(`\n✔ Deck ${meta.number || deck.slug} marcado como emitido el ${date} (v${version}).`);
  console.log(`✔ Historial: ${rel(resolve(deck.dir, 'HISTORIAL.md'))}`);

  if (opts.tag) {
    const tag = `deck-${meta.number || deck.slug}-v${version}`;
    const exists = spawnSync('git', ['rev-parse', '-q', '--verify', `refs/tags/${tag}`]);
    if (exists.status === 0) {
      console.log(`\n⚠ El tag ${tag} ya existe; no se creó otro.`);
    } else {
      const tagged = spawnSync('git', ['tag', '-a', tag, '-m', `Emisión ${meta.number || deck.slug} v${version} (${date})`], { stdio: 'inherit' });
      if (tagged.status === 0) {
        console.log(`✔ Tag creado: ${tag}`);
        console.log('  Para archivarlo en GitHub: git push --tags');
      } else {
        console.log(`\n⚠ No se pudo crear el tag ${tag}. Créalo a mano cuando el commit esté listo.`);
      }
    }
  }

  console.log('\nSiguiente paso: revisa el diff, haz commit y push. El workflow de tags crea el release.\n');
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
