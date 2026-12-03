#!/usr/bin/env node
/**
 * deck-all.mjs — construye y valida todos los decks del repositorio.
 *
 * Uso:
 *   node deck-all.mjs [--no-build] [--no-check] [--quiet]
 */

import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listDecks } from './lib/decks.mjs';
import { rel } from './lib/util.mjs';

function parseArgs(argv) {
  const opts = { build: true, check: true, quiet: false };
  for (const arg of argv) {
    if (arg === '--no-build') opts.build = false;
    else if (arg === '--no-check') opts.check = false;
    else if (arg === '--quiet') opts.quiet = true;
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
  }
  return opts;
}

function run(script, target) {
  return spawnSync(process.execPath, [script, target], {
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  });
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const scriptsDir = fileURLToPath(new URL('.', import.meta.url));
  const buildScript = resolve(scriptsDir, 'build-deck.mjs');
  const checkScript = resolve(scriptsDir, 'check-deck.mjs');
  const decks = listDecks();
  if (decks.length === 0) {
    console.log('\nNo hay decks en decks/.\n');
    return;
  }

  const failures = [];
  for (const deck of decks) {
    const label = `${deck.number}-${deck.slug}`;
    if (opts.build) {
      const result = run(buildScript, deck.specFile);
      if (result.status !== 0) {
        failures.push({ label, phase: 'build', output: `${result.stdout || ''}${result.stderr || ''}` });
        if (!opts.quiet) console.log(`✗ build ${label}`);
        continue;
      }
      if (!opts.quiet) console.log(`✓ build ${label}`);
    }
    if (opts.check) {
      const result = run(checkScript, deck.htmlFile);
      if (result.status !== 0) {
        failures.push({ label, phase: 'check', output: `${result.stdout || ''}${result.stderr || ''}` });
        if (!opts.quiet) console.log(`✗ check ${label}`);
      } else if (!opts.quiet) {
        console.log(`✓ check ${label}`);
      }
    }
  }

  if (failures.length) {
    console.log(`\n✖ ${failures.length} fallo(s):\n`);
    for (const failure of failures) {
      console.log(`── ${failure.label} · ${failure.phase} ──`);
      console.log(failure.output.trim().slice(0, 4000));
      console.log('');
    }
    process.exit(1);
  }

  console.log(`\n✓ ${decks.length} deck(s) construidos y validados.\n`);
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
