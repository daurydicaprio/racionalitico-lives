#!/usr/bin/env node
/**
 * build-deck.mjs — deck.json → HTML único + guion.md + FUENTES.md.
 *
 * Uso:
 *   node scripts/build-deck.mjs <slug|deck.json> [opciones]
 *
 * Opciones:
 *   --out <archivo.html>     Salida del HTML (por defecto <carpeta>/racionalitico-<slug>.html)
 *   --canonical <archivo>    Shell canónico alternativo
 *   --assets <carpeta>       Carpeta de logos (por defecto <proyecto>/assets)
 *   --no-docs                No regenera guion.md ni FUENTES.md
 *   --strict                 Falla también con advertencias
 *   --quiet                  Menos salida
 *
 * El HTML conserva CSS, JS, teclado, temas y animaciones del deck canónico.
 * Solo se reemplazan las láminas y el chrome que depende de ellas.
 */

import { resolve, dirname, join, basename } from 'node:path';
import { existsSync } from 'node:fs';
import {
  projectRoot,
  rel,
  assetDataUri,
  writeFile,
  ensureDir,
  canonicalPath,
  pad2,
} from './lib/util.mjs';
import { loadSpec, validateSpec } from './lib/spec.mjs';
import { loadShell, composeDeck } from './lib/shell.mjs';
import { renderSlides } from './lib/renderers.mjs';
import { buildGuion, buildFuentes } from './lib/docs.mjs';

function parseArgs(argv) {
  const opts = { docs: true, strict: false, quiet: false };
  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--no-docs') opts.docs = false;
    else if (arg === '--strict') opts.strict = true;
    else if (arg === '--quiet') opts.quiet = true;
    else if (arg === '--out') opts.out = argv[++i];
    else if (arg === '--canonical') opts.canonical = argv[++i];
    else if (arg === '--assets') opts.assets = argv[++i];
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
    else positional.push(arg);
  }
  return { opts, positional };
}

function resolveSpec(target) {
  if (!target) {
    throw new Error('Uso: node scripts/build-deck.mjs <slug|deck.json> [opciones]');
  }
  const direct = resolve(target);
  if (existsSync(direct) && direct.endsWith('.json')) return direct;
  const bySlug = join(projectRoot, target, 'deck.json');
  if (existsSync(bySlug)) return bySlug;
  throw new Error(`No encuentro el spec: ${target} (busqué ${direct} y ${bySlug})`);
}

function main() {
  let parsed;
  try {
    parsed = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`\n✖ ${err.message}\n`);
    process.exit(2);
  }
  const { opts, positional } = parsed;

  let specFile;
  try {
    specFile = resolveSpec(positional[0]);
  } catch (err) {
    console.error(`\n✖ ${err.message}\n`);
    process.exit(2);
  }

  const { spec } = loadSpec(specFile);
  const deckDir = dirname(specFile);
  const { errors, warnings } = validateSpec(spec);

  if (errors.length) {
    console.error(`\n✖ deck.json inválido (${errors.length} errores)\n`);
    errors.forEach((e) => console.error(`  • ${e}`));
    console.error('');
    process.exit(1);
  }

  const shell = loadShell(opts.canonical ? resolve(opts.canonical) : canonicalPath());
  const assetsDir = opts.assets ? resolve(opts.assets) : join(projectRoot, 'assets');
  const assetCache = new Map();
  const ctx = {
    spec,
    asset(name) {
      if (!assetCache.has(name)) {
        assetCache.set(name, assetDataUri(name, assetsDir));
      }
      return assetCache.get(name);
    },
  };

  const slidesHtml = renderSlides(spec, ctx);
  const html = composeDeck(shell, spec, slidesHtml);

  const outFile = opts.out
    ? resolve(opts.out)
    : join(deckDir, `racionalitico-${spec.slug}.html`);

  ensureDir(dirname(outFile));
  writeFile(outFile, html);

  const generated = [outFile];
  if (opts.docs) {
    const guionFile = join(deckDir, 'guion.md');
    const fuentesFile = join(deckDir, 'FUENTES.md');
    writeFile(guionFile, buildGuion(spec));
    writeFile(fuentesFile, buildFuentes(spec));
    generated.push(guionFile, fuentesFile);
  }

  if (!opts.quiet) {
    console.log(`\n✔ Deck construido: ${rel(outFile)}`);
    for (const file of generated.slice(1)) console.log(`✔ Documento:       ${rel(file)}`);
    console.log(`  Láminas: ${spec.slides.length} · Fuentes: ${spec.sources.length} · Tema: ${spec.theme}`);
    if (warnings.length) {
      console.log(`\nAdvertencias (${warnings.length})`);
      warnings.forEach((w) => console.log(`  ⚠ ${w}`));
    }
    console.log('');
  }

  if (opts.strict && warnings.length) process.exit(1);
}

main();
