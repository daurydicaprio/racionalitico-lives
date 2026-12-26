#!/usr/bin/env node
/**
 * repo-check.mjs — valida estructura, metadata y limpieza del repositorio.
 *
 * Uso:
 *   node repo-check.mjs [--strict]
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { listDecks, decksRoot } from './lib/decks.mjs';
import { projectRoot } from './lib/util.mjs';

const STATUSES = new Set(['draft', 'review', 'ready', 'published', 'archived']);
const BRAND_FILES = [
  'logo.png',
  'logo-black.png',
  'logo-white.png',
  'isotipo-dark.png',
  'isotipo-light.png',
  'isotipo-black-and-red.png',
];

function parseArgs(argv) {
  const opts = { strict: false };
  for (const arg of argv) {
    if (arg === '--strict') opts.strict = true;
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
  }
  return opts;
}

function isDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value || '') && !Number.isNaN(Date.parse(value));
}

function trackedFiles() {
  const result = spawnSync('git', ['ls-files'], { cwd: projectRoot, encoding: 'utf8' });
  if (result.status !== 0) return null;
  return result.stdout.split('\n').filter(Boolean);
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const errors = [];
  const warnings = [];
  const decks = listDecks();

  if (decks.length === 0) errors.push('No hay decks en decks/.');
  const numbers = decks.map((d) => d.number);
  const unique = new Set(numbers);
  if (unique.size !== numbers.length) errors.push('Hay números de deck repetidos.');
  const sorted = [...numbers].sort();
  if (sorted.length && sorted[0] !== '000') warnings.push('La numeración no empieza en 000.');
  for (let i = 1; i < sorted.length; i += 1) {
    if (Number(sorted[i]) !== Number(sorted[i - 1]) + 1) {
      warnings.push(`Hay un salto de numeración entre ${sorted[i - 1]} y ${sorted[i]}.`);
    }
  }

  for (const deck of decks) {
    const label = `${deck.number}-${deck.slug}`;
    if (deck.error) {
      errors.push(`${label}: ${deck.error}`);
      continue;
    }
    const spec = deck.spec;
    const meta = spec.meta || {};
    if (spec.slug !== deck.slug) errors.push(`${label}: slug "${spec.slug}" no coincide con la carpeta.`);
    if (String(meta.number) !== deck.number) errors.push(`${label}: meta.number "${meta.number}" no coincide con la carpeta.`);
    if (!STATUSES.has(meta.status)) errors.push(`${label}: meta.status inválido ("${meta.status}").`);
    if (!/^\d+\.\d+\.\d+$/.test(meta.version || '')) errors.push(`${label}: meta.version debe ser semver.`);
    if (!isDate(meta.created)) errors.push(`${label}: meta.created inválido.`);
    if (!isDate(meta.updated)) errors.push(`${label}: meta.updated inválido.`);
    if (!meta.emission || typeof meta.emission !== 'object') errors.push(`${label}: falta meta.emission.`);
    if (!Array.isArray(meta.history)) errors.push(`${label}: falta meta.history.`);

    const built = existsSync(deck.htmlFile);
    if (!built) {
      if (meta.status === 'draft') {
        warnings.push(`${label}: maqueta sin construir (falta ${deck.htmlFile}).`);
      } else {
        errors.push(`${label}: falta ${deck.htmlFile}.`);
      }
    }
    if (!existsSync(join(deck.dir, 'README.md'))) warnings.push(`${label}: falta README.md.`);
    if (!existsSync(join(deck.dir, 'HISTORIAL.md'))) warnings.push(`${label}: falta HISTORIAL.md.`);
    if (!existsSync(join(deck.dir, 'data', 'README.md'))) warnings.push(`${label}: falta data/README.md.`);

    if (spec.canonical) {
      if (!spec.html) errors.push(`${label}: el deck canónico debe declarar "html".`);
      if (!meta.slideCount) warnings.push(`${label}: el deck canónico debería declarar meta.slideCount.`);
    } else {
      if (!Array.isArray(spec.slides) || spec.slides.length === 0) errors.push(`${label}: deck generado sin slides.`);
      if (built && !existsSync(join(deck.dir, 'guion.md'))) warnings.push(`${label}: falta guion.md.`);
      if (built && !existsSync(join(deck.dir, 'FUENTES.md'))) warnings.push(`${label}: falta FUENTES.md.`);
    }
  }

  for (const file of BRAND_FILES) {
    if (!existsSync(join(projectRoot, 'assets', 'brand', file))) {
      errors.push(`Falta assets/brand/${file}.`);
    }
  }

  for (const old of ['sector-electrico', 'combustibles-en-rd', 'costo-estudiante-rd', 'economia-y-deuda-rd', 'muertes-accion-policial-rd']) {
    if (existsSync(join(projectRoot, old))) warnings.push(`Sigue existiendo la carpeta antigua "${old}/".`);
  }

  const pkg = JSON.parse(readFileSync(join(projectRoot, 'package.json'), 'utf8'));
  for (const script of ['decks', 'deck:build', 'deck:check', 'deck:qa', 'deck:issue', 'deck:revise', 'deck:all', 'repo:check', 'title:audit', 'site:build', 'icons:build']) {
    if (!pkg.scripts || !pkg.scripts[script]) errors.push(`package.json: falta el script "${script}".`);
  }

  const iconsManifest = join(projectRoot, 'assets', 'icons', 'icons.json');
  if (existsSync(iconsManifest)) {
    const result = spawnSync(
      process.execPath,
      [join(projectRoot, '.opencode', 'skills', 'dd-presentation-racionalitico', 'scripts', 'build-icons.mjs'), '--check'],
      { cwd: projectRoot, encoding: 'utf8' }
    );
    if (result.status !== 0) {
      const detail = (result.stderr || result.stdout || '').trim().split('\n').filter(Boolean).pop();
      errors.push(`Iconos: ${detail || 'validación fallida'}`);
    }
  }

  const tracked = trackedFiles();
  if (tracked) {
    for (const file of tracked) {
      if (file.endsWith('.pdf')) errors.push(`PDF versionado (no debe estar en git): ${file}`);
      if (file.startsWith('.qa/') || file.includes('/.qa/')) errors.push(`QA versionado: ${file}`);
      if (file.startsWith('public/')) errors.push(`Sitio generado versionado: ${file}`);
      if (file.startsWith('node_modules/')) errors.push(`node_modules versionado: ${file}`);
      if (/^decks\/[^/]+\/data\/raw\//.test(file)) errors.push(`Original pesado versionado: ${file}`);
    }
  } else {
    warnings.push('No se pudo ejecutar git ls-files; omito la revisión de archivos versionados.');
  }

  console.log(`\nDecks: ${decks.length} · ${decks.map((d) => `${d.number}`).join(' ')}`);
  console.log(`Raíz de decks: ${decksRoot}`);

  if (warnings.length) {
    console.log(`\nAdvertencias (${warnings.length})`);
    warnings.forEach((w) => console.log(`  ⚠ ${w}`));
  }
  if (errors.length) {
    console.log(`\nErrores (${errors.length})`);
    errors.forEach((e) => console.log(`  ✗ ${e}`));
  }
  if (!warnings.length && !errors.length) {
    console.log('\n✓ Repositorio consistente.');
  } else if (!errors.length) {
    console.log('\n✓ Sin errores estructurales.');
  }
  console.log('');

  if (errors.length || (opts.strict && warnings.length)) process.exit(1);
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
