#!/usr/bin/env node
/**
 * sources-audit.mjs — vigila que las fuentes sigan completas, frescas y vivas.
 *
 * Uso:
 *   node scripts/sources-audit.mjs [deck] [--urls] [--strict] [--max-age 365]
 *
 * Sin `--urls` no toca la red: revisa estructura, rangos de lámina, fechas de
 * acceso y próxima revisión. Con `--urls` comprueba cada URL única y reporta
 * enlaces muertos, bloqueos y redirecciones a otro dominio.
 *
 * Salida: 0 sin errores; 1 con errores (o avisos si `--strict`); 2 fallo del
 * propio auditor.
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { listDecks } from './lib/decks.mjs';

const MONTHS = {
  ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5,
  jul: 6, ago: 7, sep: 8, set: 8, oct: 9, nov: 10, dic: 11,
};
const DAY = 86_400_000;

function parseArgs(argv) {
  const opts = { urls: false, strict: false, maxAge: 365, deck: null };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--urls') opts.urls = true;
    else if (arg === '--strict') opts.strict = true;
    else if (arg === '--max-age') {
      const value = Number(argv[++i]);
      if (!Number.isFinite(value) || value <= 0) throw new Error('--max-age necesita un número de días.');
      opts.maxAge = value;
    } else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
    else if (opts.deck) throw new Error(`Sobra un argumento: ${arg}`);
    else opts.deck = arg;
  }
  return opts;
}

function parseDate(value) {
  const raw = String(value || '').trim();
  if (!raw) return null;
  let match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (match) return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  match = /^(\d{1,2})\s+(?:de\s+)?([a-záéíóú]+)\.?\s+(?:de\s+)?(\d{4})$/i.exec(raw);
  if (match) {
    const month = MONTHS[match[2].toLowerCase().slice(0, 3)];
    if (month != null) return new Date(Date.UTC(Number(match[3]), month, Number(match[1])));
  }
  return null;
}

function daysSince(date) {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.floor((today - date.getTime()) / DAY);
}

function slideCount(deck) {
  if (Number(deck.meta && deck.meta.slideCount)) return Number(deck.meta.slideCount);
  if (Array.isArray(deck.spec && deck.spec.slides) && deck.spec.slides.length) {
    return deck.spec.slides.length;
  }
  if (deck.htmlFile && existsSync(deck.htmlFile)) {
    const html = readFileSync(deck.htmlFile, 'utf8');
    return new Set([...html.matchAll(/id="slide-(\d+)"/g)].map((m) => Number(m[1]))).size;
  }
  return 0;
}

/** URLs de una línea: `<https://…>` y `[texto](https://…con (paréntesis))`. */
function extractUrls(line) {
  const found = [];
  for (const match of line.matchAll(/<((?:https?:\/\/)[^>\s]+)>/g)) found.push(match[1]);

  let index = 0;
  while ((index = line.indexOf('](', index)) !== -1) {
    const start = index + 2;
    if (!/^https?:\/\//.test(line.slice(start, start + 8))) {
      index = start;
      continue;
    }
    let depth = 1;
    let cursor = start;
    for (; cursor < line.length; cursor += 1) {
      if (line[cursor] === '(') depth += 1;
      else if (line[cursor] === ')') {
        depth -= 1;
        if (depth === 0) break;
      }
    }
    if (depth !== 0) break;
    found.push(line.slice(start, cursor));
    index = cursor;
  }
  return found;
}

function auditStructured(deck, count, options, errors, warnings) {
  const sources = Array.isArray(deck.spec.sources) ? deck.spec.sources : [];
  if (!sources.length) return 0;

  const cited = new Set();
  const slides = Array.isArray(deck.spec.slides) ? deck.spec.slides : [];
  slides.forEach((slide) => {
    const refs = Array.isArray(slide.source) ? slide.source : slide.source ? [slide.source] : [];
    refs.forEach((id) => cited.add(id));
  });

  const ids = new Set();
  const urls = new Map();

  sources.forEach((source, index) => {
    const label = source.id || `#${index + 1}`;
    if (!source.id) errors.push(`${label}: falta id`);
    else if (ids.has(source.id)) errors.push(`${label}: id duplicado`);
    ids.add(source.id);

    if (!source.org) warnings.push(`${label}: sin organismo`);
    if (!source.title) warnings.push(`${label}: sin título`);
    if (!source.cut) warnings.push(`${label}: sin fecha de corte`);
    if (!source.confidence) warnings.push(`${label}: sin confianza (A–D)`);
    else if (!['A', 'B', 'C', 'D'].includes(source.confidence)) {
      warnings.push(`${label}: confianza inválida (${source.confidence})`);
    }

    if (!source.url) {
      if (source.format !== 'print') warnings.push(`${label}: sin URL`);
    } else if (!/^https?:\/\//i.test(source.url)) warnings.push(`${label}: URL no absoluta`);
    else {
      const key = source.url.replace(/#.*$/, '');
      // Varias fuentes pueden citar documentos distintos del mismo portal; solo
      // es sospechoso repetir la URL exacta de un documento.
      let path = '/';
      try {
        path = new URL(key).pathname;
      } catch (err) {
        /* la URL ya se validó arriba */
      }
      if (path !== '/' && urls.has(key)) warnings.push(`${label}: URL repetida con ${urls.get(key)}`);
      else if (path !== '/') urls.set(key, label);
    }

    if (!source.accessed) warnings.push(`${label}: sin fecha de acceso`);
    else {
      const accessed = parseDate(source.accessed);
      if (!accessed) warnings.push(`${label}: acceso no reconocido (${source.accessed})`);
      else {
        const age = daysSince(accessed);
        if (age > options.maxAge) {
          warnings.push(`${label}: acceso hace ${age} días (${source.accessed}); revisar vigencia`);
        }
      }
    }

    for (const value of source.slides || []) {
      const number = Number(value);
      if (!Number.isInteger(number) || number < 1 || (count && number > count)) {
        errors.push(`${label}: lámina fuera de rango (${value}${count ? ` de ${count}` : ''})`);
      }
    }
  });

  cited.forEach((id) => {
    if (!ids.has(id)) errors.push(`Una lámina cita una fuente inexistente: ${id}`);
  });

  if (!['draft'].includes(deck.meta.status)) {
    sources.forEach((source) => {
      const explicit = Array.isArray(source.slides) ? source.slides.length : 0;
      if (!cited.has(source.id) && !explicit) {
        warnings.push(`${source.id || '?'}: no aparece en ninguna lámina`);
      }
    });
  }

  return sources.length;
}

function auditMarkdown(deck, count, errors, warnings) {
  const file = join(deck.dir, 'FUENTES.md');
  const lines = readFileSync(file, 'utf8').replace(/\r\n/g, '\n').split('\n');
  const sections = [];
  let current = null;

  for (const line of lines) {
    const heading = /^##\s+(.+)$/.exec(line);
    if (heading) {
      current = { title: heading[1].trim(), slides: [], urls: new Set(), table: false };
      sections.push(current);
      continue;
    }
    if (!current) continue;

    const uses = /^\*\*Usos? en el deck:\*\*\s*(.+)$/.exec(line);
    if (uses) {
      const cleaned = uses[1].replace(/\([^)]*\)/g, ' ');
      current.slides = (cleaned.match(/\d+/g) || []).map(Number);
    }
    if (/^\s*\|/.test(line) && !/^\s*\|?[\s:|-]+\|?\s*$/.test(line)) current.table = true;
    if (/§\s*\d/.test(line)) current.internal = true;
    extractUrls(line).forEach((url) => current.urls.add(url));
  }

  if (!sections.length) errors.push('FUENTES.md no tiene secciones ##');

  sections.forEach((section, index) => {
    const label = `§${index + 1} ${section.title}`;
    // Las secciones de método o contexto no siempre se atan a una lámina ni a
    // una URL; solo se exigen en las que traen tabla de datos.
    if (section.table && !section.slides.length) {
      warnings.push(`${label}: sin «Usos en el deck»`);
    }
    section.slides.forEach((number) => {
      if (number < 1 || (count && number > count)) {
        errors.push(`${label}: lámina fuera de rango (${number}${count ? ` de ${count}` : ''})`);
      }
    });
    if (section.table && !section.urls.size && !section.internal) {
      warnings.push(`${label}: sin URL`);
    }
  });

  return {
    count: sections.length,
    urls: sections.flatMap((section) => [...section.urls]),
  };
}

function probe(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);
  return fetch(url, {
    redirect: 'follow',
    signal: controller.signal,
    headers: {
      'user-agent': 'Mozilla/5.0 (compatible; RacionaliticoSourcesAudit/1.0; +https://racionalitico.daurydicaprio.com)',
      accept: 'text/html,application/pdf,application/xhtml+xml,*/*;q=0.8',
    },
  })
    .then(async (response) => {
      const info = { status: response.status, finalUrl: response.url };
      try {
        await response.body?.cancel();
      } catch (err) {
        /* el cuerpo no se necesita */
      }
      return info;
    })
    .finally(() => clearTimeout(timer));
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await fn(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '').toLowerCase();
  } catch (err) {
    return '';
  }
}

async function auditUrls(urls, errors, warnings) {
  const unique = [...new Map(urls.map((entry) => [entry.url, entry])).values()];
  const results = await mapLimit(unique, 6, async (entry) => {
    try {
      const info = await probe(entry.url);
      return { ...entry, ...info };
    } catch (err) {
      return { ...entry, error: err.name === 'AbortError' ? 'tiempo de espera' : err.message };
    }
  });

  results.forEach((result) => {
    const label = `${result.deck} · ${result.ref}`;
    if (result.error) {
      warnings.push(`URL no verificable (${result.error}): ${result.url} (${label})`);
      return;
    }
    if (result.status === 404 || result.status === 410) {
      errors.push(`URL muerta (${result.status}): ${result.url} (${label})`);
      return;
    }
    if (result.status === 403 || result.status === 429) {
      warnings.push(`URL bloquea la verificación (${result.status}): ${result.url} (${label})`);
      return;
    }
    if (result.status >= 400) {
      warnings.push(`URL responde ${result.status}: ${result.url} (${label})`);
      return;
    }
    if (result.finalUrl && result.finalUrl !== result.url) {
      const from = hostOf(result.url);
      const to = hostOf(result.finalUrl);
      if (from && to && from !== to) {
        warnings.push(`URL redirige a otro dominio: ${result.url} → ${result.finalUrl} (${label})`);
      }
    }
  });

  return { checked: unique.length, problems: results.filter((r) => r.error || r.status >= 400).length };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  let decks = listDecks();

  if (opts.deck) {
    const key = opts.deck.replace(/^decks\//, '');
    const number = key.match(/^0*(\d{1,3})(?:-|$)/);
    decks = decks.filter(
      (deck) =>
        (number && Number(deck.number) === Number(number[1])) ||
        deck.slug === key ||
        deck.folder === key
    );
    if (!decks.length) throw new Error(`No encuentro el deck "${opts.deck}".`);
  }

  const errors = [];
  const warnings = [];
  const urlEntries = [];
  const rows = [];

  for (const deck of decks) {
    if (deck.error) {
      errors.push(`${deck.folder}: ${deck.error}`);
      continue;
    }
    const count = slideCount(deck);
    const specSources = Array.isArray(deck.spec.sources) ? deck.spec.sources : [];
    const hasMarkdown = existsSync(join(deck.dir, 'FUENTES.md'));
    if (!specSources.length && !hasMarkdown) continue;

    const before = { errors: errors.length, warnings: warnings.length };
    const status = deck.meta.status || 'draft';
    let units = 0;
    let kind = '';

    if (specSources.length) {
      kind = 'sources[]';
      units = auditStructured(deck, count, opts, errors, warnings);
      specSources.forEach((source) => {
        if (source.url) {
          urlEntries.push({
            url: source.url,
            deck: deck.folder,
            ref: source.id || 'sin id',
          });
        }
      });
    } else {
      kind = 'FUENTES.md';
      const result = auditMarkdown(deck, count, errors, warnings);
      units = result.count;
      result.urls.forEach((url) => {
        urlEntries.push({ url, deck: deck.folder, ref: 'FUENTES.md' });
      });
    }

    if (['ready', 'published'].includes(status) && deck.meta.nextReview) {
      const review = parseDate(deck.meta.nextReview);
      if (review && daysSince(review) > 0) {
        warnings.push(
          `${deck.folder}: revisión vencida el ${deck.meta.nextReview} (${daysSince(review)} días)`
        );
      }
    } else if (['ready', 'published'].includes(status) && !deck.meta.nextReview) {
      warnings.push(`${deck.folder}: sin fecha de próxima revisión`);
    }

    rows.push({
      folder: deck.folder,
      kind,
      units,
      status,
      errors: new Set(errors.slice(before.errors)).size,
      warnings: new Set(warnings.slice(before.warnings)).size,
    });
  }

  if (!rows.length) {
    console.log('\nNo hay decks con fuentes que auditar.\n');
    return;
  }

  console.log(`\nArchivo de fuentes — ${rows.length} deck(s) con fuentes\n`);
  rows.forEach((row) => {
    const flag = row.errors ? '✗' : row.warnings ? '⚠' : '✓';
    const detail =
      row.errors || row.warnings
        ? `  ${row.errors} error(es) · ${row.warnings} aviso(s)`
        : '';
    console.log(
      `  ${row.folder.padEnd(30)} ${String(row.units).padStart(3)} ${row.kind.padEnd(11)} ${flag}${detail}`
    );
  });

  if (opts.urls && urlEntries.length) {
    console.log(`\nComprobando ${new Set(urlEntries.map((entry) => entry.url)).size} URL(s) únicas…`);
    let urlSummary = null;
    try {
      urlSummary = await auditUrls(urlEntries, errors, warnings);
    } catch (err) {
      warnings.push(`No se pudieron comprobar las URLs: ${err.message}`);
    }
    if (urlSummary) {
      console.log(
        `URLs: ${urlSummary.checked} únicas · ${urlSummary.checked - urlSummary.problems} sin problemas · ${urlSummary.problems} con problemas`
      );
    }
  }

  const uniqueWarnings = [...new Set(warnings)];
  const uniqueErrors = [...new Set(errors)];

  if (uniqueWarnings.length) {
    console.log(`\nAvisos (${uniqueWarnings.length})`);
    uniqueWarnings.forEach((warning) => console.log(`  ⚠ ${warning}`));
  }
  if (uniqueErrors.length) {
    console.log(`\nErrores (${uniqueErrors.length})`);
    uniqueErrors.forEach((error) => console.log(`  ✗ ${error}`));
  }
  if (!uniqueWarnings.length && !uniqueErrors.length) {
    console.log('\n✓ Fuentes completas y al día.');
  } else if (!uniqueErrors.length) {
    console.log('\n✓ Sin errores estructurales.');
  }
  console.log('');

  if (uniqueErrors.length || (opts.strict && uniqueWarnings.length)) process.exit(1);
}

main().catch((err) => {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
});
