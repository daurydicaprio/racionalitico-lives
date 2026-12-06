#!/usr/bin/env node
/**
 * deck-find.mjs — busca texto en las láminas sin abrir el HTML completo.
 *
 * Uso:
 *   node deck-find.mjs <deck> "<texto>" [opciones]
 *
 * Opciones:
 *   --regex           Interpreta el texto como expresión regular.
 *   --case            Distingue mayúsculas.
 *   --context 80      Caracteres de contexto alrededor de la coincidencia.
 *   --limit 20        Máximo de láminas a mostrar.
 *   --scope all|text|html
 *   --json            Salida JSON.
 */

import { readFileSync } from 'node:fs';
import { resolveDeck } from './lib/decks.mjs';
import { pad2 } from './lib/util.mjs';
import { parseSlides } from './lib/slides.mjs';

function parseArgs(argv) {
  const opts = {
    regex: false,
    caseSensitive: false,
    context: 80,
    limit: 20,
    scope: 'all',
    json: false,
  };
  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--regex') opts.regex = true;
    else if (arg === '--case') opts.caseSensitive = true;
    else if (arg === '--context') opts.context = Number(argv[++i]);
    else if (arg === '--limit') opts.limit = Number(argv[++i]);
    else if (arg === '--scope') opts.scope = argv[++i];
    else if (arg === '--json') opts.json = true;
    else if (arg === '--help' || arg === '-h') opts.help = true;
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
    else positional.push(arg);
  }
  return { opts, positional };
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function makeMatcher(query, opts) {
  if (opts.regex) {
    const re = new RegExp(query, opts.caseSensitive ? 'g' : 'gi');
    return (haystack) => {
      re.lastIndex = 0;
      const match = re.exec(haystack);
      return match ? { index: match.index, length: match[0].length || 1 } : null;
    };
  }
  const needle = opts.caseSensitive ? query : query.toLowerCase();
  return (haystack) => {
    const source = opts.caseSensitive ? haystack : haystack.toLowerCase();
    const index = source.indexOf(needle);
    return index >= 0 ? { index, length: query.length } : null;
  };
}

function snippet(value, match, context) {
  const start = Math.max(0, match.index - context);
  const end = Math.min(value.length, match.index + match.length + context);
  const before = value.slice(start, match.index);
  const hit = value.slice(match.index, match.index + match.length);
  const after = value.slice(match.index + match.length, end);
  return `${start > 0 ? '…' : ''}${before}[${hit}]${after}${end < value.length ? '…' : ''}`;
}

function searchSlide(slide, query, opts) {
  const matcher = makeMatcher(query, opts);
  const textHaystack = `${slide.title} · ${slide.key} · ${slide.classes} · ${slide.text}`;
  const textMatch = opts.scope === 'html' ? null : matcher(textHaystack);
  if (textMatch) {
    return {
      field: 'text',
      snippet: snippet(textHaystack, textMatch, opts.context),
    };
  }
  if (opts.scope === 'text') return null;
  const htmlMatch = matcher(slide.html);
  if (htmlMatch) {
    return {
      field: 'html',
      snippet: snippet(slide.html, htmlMatch, opts.context),
    };
  }
  return null;
}

function main() {
  const { opts, positional } = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      'Uso: npm run deck:find -- <deck> "<texto>" [--regex] [--case] [--context 80] [--limit 20] [--scope all|text|html] [--json]'
    );
    return;
  }
  if (!positional[0] || !positional[1]) {
    throw new Error('Uso: npm run deck:find -- <deck> "<texto>"');
  }
  if (!['all', 'text', 'html'].includes(opts.scope)) {
    throw new Error('--scope debe ser all, text o html.');
  }
  if (!Number.isFinite(opts.context) || opts.context < 0) {
    throw new Error('--context debe ser un número mayor o igual a 0.');
  }
  if (!Number.isFinite(opts.limit) || opts.limit < 1) {
    throw new Error('--limit debe ser un número mayor o igual a 1.');
  }

  const deck = resolveDeck(positional[0]);
  const query = positional.slice(1).join(' ');
  const html = readFileSync(deck.htmlFile, 'utf8');
  const slides = parseSlides(html);

  const results = [];
  for (const slide of slides) {
    const found = searchSlide(slide, query, opts);
    if (!found) continue;
    results.push({
      index: slide.index,
      key: slide.key,
      title: slide.title,
      startLine: slide.startLine,
      endLine: slide.endLine,
      field: found.field,
      snippet: found.snippet,
    });
    if (results.length >= opts.limit) break;
  }

  if (opts.json) {
    console.log(
      JSON.stringify(
        {
          deck: deck.spec?.meta?.number || deck.spec?.slug || '',
          query,
          total: results.length,
          results,
        },
        null,
        2
      )
    );
    return;
  }

  const meta = deck.spec?.meta || {};
  console.log('');
  console.log(
    `${meta.number ? `${meta.number} · ` : ''}${deck.spec?.title || deck.slug}`
  );
  console.log(`Búsqueda: "${query}" · ${results.length} lámina(s)`);
  if (results.length === 0) {
    console.log('Sin coincidencias.');
    console.log('');
    return;
  }
  console.log('');
  for (const result of results) {
    console.log(`${pad2(result.index)} · ${result.title}`);
    console.log(
      `   key ${result.key || '—'} · líneas ${result.startLine}–${result.endLine} · ${result.field}`
    );
    console.log(`   ${result.snippet}`);
    console.log('');
  }
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
