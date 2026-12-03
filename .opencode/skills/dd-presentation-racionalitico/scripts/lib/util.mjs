/**
 * Utilidades compartidas por el pipeline de decks Racionalítico.
 * Solo Node estándar. Sin dependencias.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve, join, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

export const scriptDir = dirname(fileURLToPath(import.meta.url));
export const libDir = scriptDir;
export const scriptsDir = resolve(libDir, '..');
export const skillDir = resolve(libDir, '../..');
export const projectRoot = resolve(libDir, '../../../../..');

/** Escapa texto para contenido HTML. */
export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** Escapa texto para un atributo entre comillas dobles. */
export function attr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Texto enriquecido mínimo y seguro:
 *   **texto**  -> <span class="accent">texto</span>   (acento rojo)
 *   ***texto*** -> <span class="big">texto</span>      (dato grande)
 *   \n         -> <br />
 * El resto se escapa. No acepta HTML arbitrario.
 */
export function rich(value) {
  return String(value ?? '')
    .split('\n')
    .map((line) =>
      esc(line)
        .replace(/\*\*\*([^*]+)\*\*\*/g, '<span class="big">$1</span>')
        .replace(/\*\*([^*]+)\*\*/g, '<span class="accent">$1</span>')
    )
    .join('<br />');
}

/** Igual que rich() pero sin convertir saltos de línea. */
export function richInline(value) {
  return esc(value)
    .replace(/\*\*\*([^*]+)\*\*\*/g, '<span class="big">$1</span>')
    .replace(/\*\*([^*]+)\*\*/g, '<span class="accent">$1</span>');
}

/** Texto plano para guion.md y FUENTES.md. */
export function plain(value) {
  if (value == null) return '';
  if (Array.isArray(value)) {
    return value
      .map((v) => (typeof v === 'object' ? v.text ?? v.label ?? '' : v))
      .join(' / ');
  }
  if (typeof value === 'object') return value.text ?? value.label ?? '';
  return String(value).replace(/\*{2,3}/g, '');
}

export function slugify(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}

export function writeFile(file, content) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

export function ensureDir(dir) {
  mkdirSync(dir, { recursive: true });
  return dir;
}

export function exists(file) {
  return existsSync(file);
}

export function canonicalPath() {
  return (
    process.env.RACIONALITICO_CANONICAL ||
    join(
      projectRoot,
      'decks',
      '001-sector-electrico',
      'racionalitico-sector-electrico.html'
    )
  );
}

const MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
};

/**
 * Devuelve un data-URI de un asset del proyecto.
 * `assets/` es la fuente de verdad de logos e isotipos.
 */
export function assetDataUri(name, baseDir = join(projectRoot, 'assets', 'brand')) {
  const file = resolve(baseDir, name);
  if (!existsSync(file)) {
    throw new Error(`No existe el asset: ${file}`);
  }
  const mime = MIME[extname(file).toLowerCase()] || 'application/octet-stream';
  return `data:${mime};base64,${readFileSync(file).toString('base64')}`;
}

export function rel(file) {
  return file.startsWith(projectRoot)
    ? file.slice(projectRoot.length + 1)
    : file;
}

export function pad2(n) {
  return String(n).padStart(2, '0');
}

export function titleCaseKey(key) {
  return key === ' ' ? 'Espacio' : key;
}

export function fileStem(file) {
  return basename(file, extname(file));
}
