/**
 * Resolvedor de decks del repositorio.
 *
 * Un deck vive en `decks/<número>-<slug>/` y su fuente de verdad es
 * `deck.json`. El deck 001 es canónico: su HTML se edita a mano y
 * `deck.json` solo lleva metadata (`canonical: true`).
 */

import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve, basename, dirname } from 'node:path';
import { projectRoot } from './util.mjs';

export const decksRoot = join(projectRoot, 'decks');
const DECK_DIR_RE = /^(\d{3})-([a-z0-9][a-z0-9-]*)$/;

export function listDeckDirs() {
  if (!existsSync(decksRoot)) return [];
  return readdirSync(decksRoot)
    .filter((name) => DECK_DIR_RE.test(name))
    .map((folder) => {
      const match = folder.match(DECK_DIR_RE);
      return {
        folder,
        number: match[1],
        slug: match[2],
        dir: join(decksRoot, folder),
      };
    })
    .sort((a, b) => a.number.localeCompare(b.number));
}

export function readDeckJson(dir) {
  const specFile = join(dir, 'deck.json');
  if (!existsSync(specFile)) return null;
  try {
    return { specFile, spec: JSON.parse(readFileSync(specFile, 'utf8')) };
  } catch (err) {
    return { specFile, spec: null, error: err.message };
  }
}

export function htmlFileFor(dir, spec) {
  if (spec && spec.html) return join(dir, spec.html);
  const slug = spec && spec.slug ? spec.slug : basename(dir).replace(/^\d{3}-/, '');
  return join(dir, `racionalitico-${slug}.html`);
}

export function listDecks() {
  return listDeckDirs().map((entry) => {
    const loaded = readDeckJson(entry.dir);
    const spec = loaded ? loaded.spec : null;
    return {
      ...entry,
      spec,
      specFile: loaded ? loaded.specFile : null,
      error: loaded ? loaded.error : 'Falta deck.json',
      htmlFile: htmlFileFor(entry.dir, spec),
      title: spec ? spec.title || spec.shortTitle || entry.slug : entry.slug,
      canonical: Boolean(spec && spec.canonical),
      meta: (spec && spec.meta) || {},
    };
  });
}

function normalizeTarget(target) {
  return String(target || '').trim().replace(/\/+$/, '');
}

export function resolveDeck(target) {
  const raw = normalizeTarget(target);
  if (!raw) throw new Error('Falta el deck. Usa número (001), slug o ruta.');

  const abs = resolve(raw);
  if (existsSync(abs)) {
    if (statSync(abs).isDirectory()) {
      const loaded = readDeckJson(abs);
      if (loaded && loaded.spec) {
        return {
          dir: abs,
          specFile: loaded.specFile,
          spec: loaded.spec,
          htmlFile: htmlFileFor(abs, loaded.spec),
        };
      }
    } else if (abs.endsWith('.json')) {
      const dir = dirname(abs);
      const loaded = readDeckJson(dir);
      if (loaded && loaded.spec) {
        return {
          dir,
          specFile: abs,
          spec: loaded.spec,
          htmlFile: htmlFileFor(dir, loaded.spec),
        };
      }
    } else if (abs.endsWith('.html')) {
      const dir = dirname(abs);
      const loaded = readDeckJson(dir);
      if (loaded && loaded.spec) {
        return {
          dir,
          specFile: loaded.specFile,
          spec: loaded.spec,
          htmlFile: abs,
        };
      }
    }
  }

  const decks = listDeckDirs();
  const compact = raw.replace(/^decks\//, '');
  const number = compact.match(/^0*(\d{1,3})(?:$|[-/])/);
  const byNumber = number ? decks.find((d) => Number(d.number) === Number(number[1])) : null;
  if (byNumber) {
    const loaded = readDeckJson(byNumber.dir);
    if (loaded && loaded.spec) {
      return {
        ...byNumber,
        specFile: loaded.specFile,
        spec: loaded.spec,
        htmlFile: htmlFileFor(byNumber.dir, loaded.spec),
      };
    }
  }

  const bySlug = decks.find((d) => d.slug === compact || d.folder === compact);
  if (bySlug) {
    const loaded = readDeckJson(bySlug.dir);
    if (loaded && loaded.spec) {
      return {
        ...bySlug,
        specFile: loaded.specFile,
        spec: loaded.spec,
        htmlFile: htmlFileFor(bySlug.dir, loaded.spec),
      };
    }
  }

  const available = decks.map((d) => `${d.number}-${d.slug}`).join(', ');
  throw new Error(`No encuentro el deck "${raw}". Disponibles: ${available || 'ninguno'}.`);
}
