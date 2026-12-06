#!/usr/bin/env node
/**
 * deck-context.mjs — imprime solo las láminas que se van a editar.
 *
 * Uso:
 *   node deck-context.mjs <deck> [--slides 14,31] [--format md|json|html]
 *                         [--list] [--no-spec]
 *
 * Sin --slides imprime el mapa compacto del deck. Con --slides imprime el
 * fragmento HTML y, si existe, la spec de `deck.json` de cada lámina.
 */

import { readFileSync } from 'node:fs';
import { resolveDeck } from './lib/decks.mjs';
import { pad2, rel } from './lib/util.mjs';
import { parseSlideSelection, parseSlides } from './lib/slides.mjs';

function parseArgs(argv) {
  const opts = { format: 'md', list: false, spec: true };
  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--slides') opts.slides = argv[++i];
    else if (arg === '--format') opts.format = argv[++i];
    else if (arg === '--list') opts.list = true;
    else if (arg === '--no-spec') opts.spec = false;
    else if (arg === '--help' || arg === '-h') opts.help = true;
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
    else positional.push(arg);
  }
  return { opts, positional };
}

function deckSummary(deck, slides) {
  const meta = deck.spec?.meta || {};
  return {
    number: meta.number || '',
    slug: deck.spec?.slug || '',
    title: deck.spec?.title || deck.slug || '',
    subtitle: deck.spec?.subtitle || '',
    period: meta.period || '',
    version: meta.version || '',
    status: meta.status || '',
    theme: deck.spec?.theme || '',
    total: slides.length,
    file: rel(deck.htmlFile),
    acts: Array.isArray(deck.spec?.acts) ? deck.spec.acts : [],
  };
}

function mapRows(slides) {
  const rows = slides.map((slide) => {
    const classes = slide.classes.replace(/\bslide\b/g, '').trim() || '—';
    return `| ${pad2(slide.index)} | \`${slide.key || '—'}\` | ${slide.title} | ${classes} | ${slide.startLine}–${slide.endLine} |`;
  });
  return [
    '| # | key | título | clases | líneas |',
    '|---|---|---|---|---|',
    ...rows,
  ].join('\n');
}

function markdown(deck, slides, selected, opts) {
  const summary = deckSummary(deck, slides);
  const lines = [];
  lines.push(`# ${summary.number ? `${summary.number} · ` : ''}${summary.title}`);
  lines.push('');
  lines.push(`- Archivo: \`${summary.file}\``);
  lines.push(`- Láminas: ${summary.total}`);
  if (summary.period) lines.push(`- Período: ${summary.period}`);
  if (summary.version) {
    lines.push(`- Versión: ${summary.version}${summary.status ? ` · ${summary.status}` : ''}`);
  }
  if (summary.theme) lines.push(`- Tema: ${summary.theme}`);
  if (summary.acts.length) {
    lines.push(
      `- Acts: ${summary.acts
        .map((act) => `${act.name} (${act.from}–${act.to})`)
        .join(' · ')}`
    );
  }
  lines.push('');

  if (opts.list || selected.length === 0) {
    lines.push('## Mapa de láminas');
    lines.push('');
    lines.push(mapRows(slides));
    lines.push('');
  }

  for (const index of selected) {
    const slide = slides[index - 1];
    const specSlide = opts.spec && Array.isArray(deck.spec?.slides)
      ? deck.spec.slides[index - 1]
      : null;
    lines.push(`## ${pad2(index)} · ${slide.title}`);
    lines.push('');
    lines.push(
      `- key: \`${slide.key || '—'}\` · líneas ${slide.startLine}–${slide.endLine}` +
        (slide.classes ? ` · clases: \`${slide.classes}\`` : '')
    );
    if (specSlide) {
      lines.push('');
      lines.push('Spec:');
      lines.push('');
      lines.push('```json');
      lines.push(JSON.stringify(specSlide, null, 2));
      lines.push('```');
    }
    lines.push('');
    lines.push('```html');
    lines.push(slide.html.trim());
    lines.push('```');
    lines.push('');
  }

  return `${lines.join('\n').trimEnd()}\n`;
}

function main() {
  const { opts, positional } = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      'Uso: npm run deck:context -- <deck> [--slides 14,31] [--format md|json|html] [--list] [--no-spec]'
    );
    return;
  }
  if (!positional[0]) {
    throw new Error('Falta el deck. Usa número (001), slug o ruta.');
  }
  if (!['md', 'json', 'html'].includes(opts.format)) {
    throw new Error('--format debe ser md, json o html.');
  }

  const deck = resolveDeck(positional[0]);
  const html = readFileSync(deck.htmlFile, 'utf8');
  const slides = parseSlides(html);
  if (slides.length === 0) {
    throw new Error(`No encontré láminas en ${deck.htmlFile}.`);
  }
  const selected = parseSlideSelection(opts.slides, slides.length);

  if (opts.format === 'html') {
    const chunks = selected.length ? selected : slides.map((slide) => slide.index);
    process.stdout.write(
      chunks
        .map((index) => slides[index - 1].html.trim())
        .join('\n\n') + '\n'
    );
    return;
  }

  if (opts.format === 'json') {
    const summary = deckSummary(deck, slides);
    const payload = {
      deck: summary,
      slides: (selected.length ? selected : slides.map((slide) => slide.index)).map((index) => {
        const slide = slides[index - 1];
        const specSlide = opts.spec && Array.isArray(deck.spec?.slides)
          ? deck.spec.slides[index - 1]
          : null;
        return {
          index: slide.index,
          key: slide.key,
          title: slide.title,
          classes: slide.classes,
          startLine: slide.startLine,
          endLine: slide.endLine,
          spec: specSlide,
          html: slide.html,
        };
      }),
    };
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  process.stdout.write(markdown(deck, slides, selected, opts));
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
