/**
 * Extrae el shell canónico (head + CSS + chrome + footer + modal + JS) y lo
 * recompone con las láminas generadas desde deck.json.
 *
 * El CSS y el JS no se duplican: viven una sola vez en el deck canónico.
 */

import { readFileSync } from 'node:fs';
import { canonicalPath, attr, esc, pad2 } from './util.mjs';

const OPEN_MAIN = '<main class="deck">';
const CLOSE_MAIN = '</main>';

export function loadShell(file = canonicalPath()) {
  const html = readFileSync(file, 'utf8');
  const open = html.indexOf(OPEN_MAIN);
  const close = html.lastIndexOf(CLOSE_MAIN);
  if (open < 0 || close < 0 || close <= open) {
    throw new Error(`No se encontró <main class="deck"> … </main> en ${file}`);
  }
  return {
    file,
    prefix: html.slice(0, open + OPEN_MAIN.length),
    suffix: html.slice(close),
  };
}

function setHtmlTag(prefix, spec) {
  return prefix.replace(/<html\b([^>]*)>/, (match, attrs) => {
    const rest = attrs
      .replace(/\blang="[^"]*"/g, '')
      .replace(/\bdata-theme="[^"]*"/g, '')
      .trim();
    return `<html lang="${attr(spec.lang)}" data-theme="${attr(spec.theme)}"${rest ? ` ${rest}` : ''}>`;
  });
}

function setMeta(prefix, spec) {
  const desc = spec.meta?.description || spec.subtitle || spec.title;
  let out = prefix.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${esc(spec.title)}</title>`
  );
  const meta = `  <meta name="description" content="${attr(desc)}" />\n  <meta name="generator" content="Racionalítico deck pipeline" />`;
  out = out.replace(/(<meta name="viewport"[^>]*>)/, `$1\n${meta}`);
  return out;
}

function setCounter(prefix, count) {
  return prefix.replace(
    /(<span id="slideCounter">)[^<]*(<\/span>)/,
    `$1${pad2(1)} / ${pad2(count)}$2`
  );
}

function setSourcesButton(prefix, spec) {
  const anchor = /\n\s*<a class="ui-btn ui-btn--sources"[\s\S]*?<\/a>/;
  const hasSources = Array.isArray(spec.sources) && spec.sources.length > 0;
  const status = (spec.meta && spec.meta.status) || 'draft';
  if (!hasSources || status === 'draft') return prefix.replace(anchor, '');
  const number = (spec.meta && spec.meta.number) || '000';
  const folder = `${number}-${spec.slug}`;
  return prefix.replace(
    anchor,
    `\n      <a class="ui-btn ui-btn--sources" href="../../fuentes/index.html?deck=${folder}" title="Abrir el archivo de fuentes"><span class="ui-btn__long">VER </span>FUENTES</a>`
  );
}

function setFooterHint(prefix) {
  // El canónico dice "M Mapa", pero M abre el modal de atajos.
  return prefix.replace(
    /<span><kbd>M<\/kbd>\s*(?:Mapa|Atajos)<\/span>/,
    '<span><kbd>M</kbd> Atajos</span>'
  );
}

function groupsForModal(spec) {
  const n = spec.slides.length;
  const groups = [];
  for (const act of spec.acts) {
    const from = Math.max(1, Number(act.from) || 0);
    const to = Math.min(n, Number(act.to) || 0);
    if (from >= 1 && to >= from) groups.push({ from, to });
  }
  if (groups.length === 0) {
    for (let i = 0; i < n; i += 9) {
      groups.push({ from: i + 1, to: Math.min(i + 9, n) });
    }
  }
  return groups.map((g) => ({
    ...g,
    keys: spec.slides.slice(g.from - 1, g.to).map((s) => s.key),
  }));
}

function modalHtml(spec) {
  const rows = groupsForModal(spec);
  const keyRows = rows.map((g) => {
    const label = g.from === g.to ? `Lámina ${g.from}` : `Láminas ${g.from} – ${g.to}`;
    return `      <div class="s-row"><span>${label}</span><span>${g.keys
      .map((k) => `<kbd>${esc(k)}</kbd>`)
      .join(' ')}</span></div>`;
  });
  return `    <div class="modal-box">
      <h3 style="font-size: 1.15rem; font-weight: 800; margin-bottom: 12px;">Atajos del deck (${spec.slides.length} láminas)</h3>
      <div class="s-row"><span>Navegar</span><span><kbd>→</kbd> / <kbd>←</kbd></span></div>
${keyRows.join('\n')}
      <div class="s-row"><span>Tema / Animación / Negro / Full</span><span><kbd>T</kbd> / <kbd>A</kbd> / <kbd>B</kbd> / <kbd>F</kbd></span></div>
      <div class="s-row"><span><kbd>A</kbd> pausa solo los bucles; la entrada sigue</span><span>WCAG 2.2.2</span></div>
    </div>`;
}

function setModal(suffix, spec) {
  const re = /<div class="modal-box">[\s\S]*?\n    <\/div>\n  <\/div>/;
  if (!re.test(suffix)) {
    throw new Error('No se encontró el bloque modal-box en el shell canónico.');
  }
  return suffix.replace(re, `${modalHtml(spec)}\n  </div>`);
}

export function composeDeck(shell, spec, slidesHtml) {
  let prefix = setMeta(shell.prefix, spec);
  prefix = setHtmlTag(prefix, spec);
  prefix = setCounter(prefix, spec.slides.length);
  prefix = setSourcesButton(prefix, spec);

  let suffix = setFooterHint(shell.suffix);
  suffix = setModal(suffix, spec);

  return `${prefix}\n\n${slidesHtml}\n\n${suffix}`;
}
