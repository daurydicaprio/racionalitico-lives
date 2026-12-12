/**
 * Archivo público de fuentes.
 *
 * Genera `/fuentes/` y `/fuentes/<carpeta>/` a partir de dos formatos:
 *   - `deck.json → sources[]` para los decks generados.
 *   - `FUENTES.md` para el deck canónico 001.
 *
 * El módulo es opcional: un proyecto sin fuentes no produce páginas y sus
 * decks no muestran el enlace al archivo.
 */

import { existsSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { attr, esc, slugify, writeFile } from './util.mjs';

const STATUS = {
  draft: 'Borrador',
  review: 'En revisión',
  ready: 'Listo',
  published: 'Emitido',
  archived: 'Archivado',
};

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

function formatDate(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!match) return null;
  return `${Number(match[3])} ${MONTHS[Number(match[2]) - 1]} ${match[1]}`;
}

function deckTitle(deck) {
  const raw = (deck.spec && (deck.spec.shortTitle || deck.spec.title)) || deck.slug;
  return String(raw).replace(/^Racionalítico\s*[—–-]\s*/i, '');
}

function deckStatus(deck) {
  const key = String((deck.meta && deck.meta.status) || 'draft');
  return STATUS[key] || key;
}

function pad2(value) {
  return String(value).padStart(2, '0');
}

/* ------------------------------------------------------------------ */
/* Markdown mínimo para FUENTES.md                                     */
/* ------------------------------------------------------------------ */

function inline(text) {
  const code = [];
  let out = esc(text)
    .replace(/`([^`]+)`/g, (_, value) => {
      code.push(`<code>${value}</code>`);
      return `\u0000${code.length - 1}\u0000`;
    })
    .replace(/&lt;((?:https?:\/\/|mailto:).*?)&gt;/g, (_, url) => {
      const label = url.replace(/^https?:\/\//, '');
      return `<a href="${attr(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    })
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
      const external = /^https?:/i.test(url);
      return `<a href="${attr(url)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');
  out = out.replace(/\u0000(\d+)\u0000/g, (_, index) => code[Number(index)]);
  return out;
}

function renderTable(lines) {
  const rows = lines
    .filter((line) => !/^\|?[\s:|-]+\|?$/.test(line.trim()))
    .map((line) => line.replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim()));
  if (!rows.length) return '';
  const [head, ...body] = rows;
  return `<div class="table-wrap"><table>
    <thead><tr>${head.map((cell) => `<th>${inline(cell)}</th>`).join('')}</tr></thead>
    <tbody>${body
      .map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join('')}</tr>`)
      .join('')}</tbody>
  </table></div>`;
}

function renderList(lines, ordered) {
  const tag = ordered ? 'ol' : 'ul';
  const items = lines.map((line) => line.replace(/^\s*(?:[-*]|\d+\.)\s+/, ''));
  return `<${tag}>${items.map((item) => `<li>${inline(item)}</li>`).join('')}</${tag}>`;
}

function markdownToHtml(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let paragraph = [];
  let list = [];
  let listOrdered = false;
  let table = [];

  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push(`<p>${inline(paragraph.join(' '))}</p>`);
    paragraph = [];
  };
  const flushList = () => {
    if (!list.length) return;
    blocks.push(renderList(list, listOrdered));
    list = [];
  };
  const flushTable = () => {
    if (!table.length) return;
    blocks.push(renderTable(table));
    table = [];
  };
  const flushAll = () => {
    flushParagraph();
    flushList();
    flushTable();
  };

  for (const line of lines) {
    if (/^###\s+/.test(line)) {
      flushAll();
      blocks.push(`<h3>${inline(line.replace(/^###\s+/, ''))}</h3>`);
    } else if (/^##\s+/.test(line)) {
      flushAll();
      blocks.push(`<h2 id="${attr(slugify(line.replace(/^##\s+/, '')))}">${inline(line.replace(/^##\s+/, ''))}</h2>`);
    } else if (/^#\s+/.test(line)) {
      flushAll();
      // El título del documento ya vive en la cabecera de la página.
    } else if (/^\s*\|/.test(line)) {
      flushParagraph();
      flushList();
      table.push(line);
    } else if (/^\s*(?:[-*]|\d+\.)\s+/.test(line)) {
      flushParagraph();
      flushTable();
      const ordered = /^\s*\d+\.\s+/.test(line);
      if (list.length && ordered !== listOrdered) flushList();
      listOrdered = ordered;
      list.push(line);
    } else if (/^\s*---+\s*$/.test(line)) {
      flushAll();
    } else if (!line.trim()) {
      flushAll();
    } else if (/^\*\*[^*]+\*\*$/.test(line.trim())) {
      // Un párrafo que solo contiene negrita funciona como subtítulo:
      // «Fuente principal», «Cálculos derivados», «Criterios».
      flushAll();
      blocks.push(`<h3>${inline(line.trim().slice(2, -2))}</h3>`);
    } else {
      flushList();
      flushTable();
      paragraph.push(line.trim());
    }
  }
  flushAll();
  return blocks.join('\n');
}

function parseFuentes(text) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const intro = [];
  const sections = [];
  let current = null;
  let seenHeading = false;

  for (const line of lines) {
    const h2 = /^##\s+(.+)$/.exec(line);
    if (h2) {
      seenHeading = true;
      current = { title: h2[1].trim(), anchor: slugify(h2[1]), markdown: [], slides: [] };
      sections.push(current);
      continue;
    }
    if (/^#\s+/.test(line)) continue;
    const uses = /^\*\*Usos? en el deck:\*\*\s*(.+)$/.exec(line);
    if (uses && current) {
      // Solo los números de lámina: el texto entre paréntesis explica el uso y
      // puede traer cifras (p. ej. «355 kWh») que no son láminas.
      const cleaned = uses[1].replace(/\([^)]*\)/g, ' ');
      current.slides = (cleaned.match(/\d+/g) || []).map(Number);
      continue;
    }
    if (!seenHeading) intro.push(line);
    else if (current) current.markdown.push(line);
  }

  return {
    intro: intro.join('\n').trim(),
    sections: sections.map((section) => ({
      ...section,
      ...splitSectionTitle(section.title),
      markdown: section.markdown.join('\n').trim(),
    })),
  };
}

function splitSectionTitle(title) {
  const raw = String(title || '').trim();
  const numbered = /^(\d+(?:\.\d+)?)\.\s+(.+)$/.exec(raw);
  const number = numbered ? numbered[1] : null;
  const rest = numbered ? numbered[2] : raw;
  const parts = rest.split(/\s+—\s+/);
  return {
    number,
    heading: parts[0].trim(),
    subtitle: parts.slice(1).join(' — ').trim(),
  };
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

const PAGE_CSS = `
  :root {
    color-scheme: dark;
    --bg: #101012; --surface: #17171A; --surface-2: #1E1E22;
    --text: #F2F1EC; --muted: #9A9AA4; --line: #26262B; --line-strong: #3B3B42;
    --accent: #E52421; --accent-text: #F04A47;
    --radius: 14px; --max: 1320px; --sidebar: 264px;
  }
  html[data-theme="light"] {
    color-scheme: light;
    --bg: #F5F3ED; --surface: #FBFAF6; --surface-2: #EEECE5;
    --text: #131315; --muted: #68686F; --line: #E0DDD4; --line-strong: #C9C5BA;
    --accent: #E52421; --accent-text: #D61F1C;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; scroll-padding-top: 104px; }
  body {
    margin: 0; background: var(--bg); color: var(--text);
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased; line-height: 1.55;
    font-size: 16px;
  }
  a { color: inherit; }
  img { display: block; max-width: 100%; }
  ::selection { background: var(--accent); color: #fff; }
  :focus-visible { outline: 2px solid var(--accent-text); outline-offset: 3px; }
  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
  }
  .skip {
    position: fixed; top: 8px; left: 8px; z-index: 60; padding: 10px 14px;
    border-radius: 8px; background: var(--accent); color: #fff;
    font-size: .84rem; font-weight: 700; text-decoration: none;
    transform: translateY(-160%);
  }
  .skip:focus { transform: none; }

  .site-header {
    position: sticky; top: 0; z-index: 20;
    padding: 0 24px;
    background: color-mix(in srgb, var(--bg) 88%, transparent);
    backdrop-filter: blur(16px) saturate(140%);
    -webkit-backdrop-filter: blur(16px) saturate(140%);
    border-bottom: 1px solid transparent;
    transition: border-color .2s ease;
  }
  .site-header.is-scrolled { border-bottom-color: var(--line); }
  .header-inner {
    max-width: var(--max); height: 64px; margin: 0 auto;
    display: flex; align-items: center; justify-content: space-between; gap: 20px;
  }
  .brand img { height: 26px; width: auto; }
  .brand .logo-light { display: none; }
  html[data-theme="light"] .brand .logo-dark { display: none; }
  html[data-theme="light"] .brand .logo-light { display: block; }
  .nav { display: flex; align-items: center; gap: 6px; }
  .nav a {
    padding: 8px 12px; border-radius: 8px; text-decoration: none;
    color: var(--muted); font-size: .84rem; font-weight: 650; line-height: 1;
    white-space: nowrap;
  }
  .nav a:hover { color: var(--text); background: var(--surface-2); }
  .nav a[aria-current="page"] { color: var(--accent-text); }
  .theme-toggle {
    width: 34px; height: 34px; display: grid; place-items: center;
    border: 1px solid var(--line); border-radius: 50%;
    background: transparent; color: var(--muted); cursor: pointer;
  }
  .theme-toggle:hover { border-color: var(--line-strong); color: var(--text); }
  .theme-toggle svg { width: 15px; height: 15px; }
  html[data-theme="dark"] .icon-moon { display: none; }
  html[data-theme="light"] .icon-sun { display: none; }

  main { max-width: var(--max); margin: 0 auto; padding: 48px 32px 120px; }
  .doc-head {
    display: grid; grid-template-columns: minmax(0, 1fr) auto;
    align-items: end; gap: 40px;
    padding-bottom: 32px; border-bottom: 1px solid var(--line);
  }
  .kicker {
    margin: 0 0 14px; color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .78rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase;
  }
  .kicker a { color: inherit; text-decoration: none; }
  .kicker a:hover { color: var(--text); }
  .kicker span { color: var(--line-strong); padding: 0 6px; }
  .doc-head h1 {
    margin: 0; max-width: 18ch;
    font-size: clamp(2.2rem, 4.6vw, 3.7rem);
    font-weight: 800; line-height: .98; letter-spacing: -.045em; text-wrap: balance;
  }
  .standfirst {
    margin: 22px 0 0; max-width: 58ch; color: var(--muted);
    font-size: clamp(1rem, 1.2vw, 1.08rem); line-height: 1.6; text-wrap: pretty;
  }
  .doc-head-side {
    display: flex; flex-direction: column; align-items: flex-end; gap: 24px;
    padding-bottom: 2px;
  }
  .actions { display: flex; flex-wrap: wrap; gap: 10px; }
  .btn {
    display: inline-flex; align-items: center; gap: .45em;
    padding: 11px 16px; border-radius: 999px; text-decoration: none;
    border: 1px solid var(--line-strong); color: var(--text);
    font-size: .88rem; font-weight: 650; line-height: 1;
    transition: border-color .15s ease, color .15s ease, background-color .15s ease;
  }
  .btn--primary { background: var(--accent); border-color: var(--accent); color: #fff; }
  .btn:hover { border-color: var(--accent-text); color: var(--accent-text); }
  .btn--primary:hover { color: #fff; background: var(--accent-text); border-color: var(--accent-text); }
  .doc-meta {
    display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px 28px;
    margin: 0; text-align: right;
  }
  .doc-meta div { min-width: 72px; }
  .doc-meta dt {
    color: var(--muted); font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem; font-weight: 600; letter-spacing: .07em; text-transform: uppercase;
  }
  .doc-meta dd {
    margin: 4px 0 0; font-size: .88rem; font-weight: 650;
    font-variant-numeric: tabular-nums;
  }

  .doc-grid {
    display: grid; grid-template-columns: var(--sidebar) minmax(0, 1fr);
    gap: clamp(36px, 5vw, 72px); align-items: start;
    padding-top: clamp(36px, 4vw, 56px);
  }
  .toc {
    position: sticky; top: 96px; max-height: calc(100vh - 128px);
    overflow: auto; padding-bottom: 24px; scrollbar-width: thin;
  }
  .toc-label {
    margin: 0 0 12px; color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase;
  }
  .toc nav { display: grid; gap: 2px; }
  .toc a {
    display: grid; grid-template-columns: 24px minmax(0, 1fr); gap: 8px;
    padding: 8px 10px 8px 9px; margin-left: -11px;
    border-left: 2px solid transparent; border-radius: 0 6px 6px 0;
    color: var(--muted); text-decoration: none;
    font-size: .83rem; line-height: 1.35;
  }
  .toc a:hover { color: var(--text); background: var(--surface); }
  .toc .toc-num {
    padding-top: 2px; color: var(--line-strong);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem; font-variant-numeric: tabular-nums;
  }
  .toc .toc-text { min-width: 0; }
  .toc .toc-org {
    display: block; margin-bottom: 2px; color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem; letter-spacing: .04em; text-transform: uppercase;
  }
  .toc a.is-active {
    color: var(--text); background: var(--surface-2);
    border-left-color: var(--accent);
  }
  .toc a.is-active .toc-num { color: var(--accent-text); }
  /* Más específico que «.toc a»: si hereda la rejilla del índice, el enlace se
     parte palabra por palabra en la columna de 24 px. */
  .toc .toc-back {
    display: inline-block; margin: 22px 0 0; padding: 0;
    border: 0; border-radius: 0; background: none;
    color: var(--muted); font-size: .8rem; text-decoration: none;
  }
  .toc .toc-back:hover {
    color: var(--text); background: none;
    text-decoration: underline; text-underline-offset: 3px;
  }
  .toc-mobile { display: none; }

  .doc-body { min-width: 0; }
  .doc-intro {
    margin: 0 0 clamp(40px, 5vw, 60px); padding: 26px 30px;
    background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius);
  }
  .doc-intro > :last-child { margin-bottom: 0; }
  .doc-intro p { max-width: 72ch; }
  .prose { font-size: 1rem; line-height: 1.65; }
  .prose p { margin: 0 0 16px; max-width: 72ch; text-wrap: pretty; }
  .prose h3 {
    margin: 34px 0 12px; color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
  }
  .prose h3:first-child { margin-top: 0; }
  .prose ul, .prose ol { margin: 0 0 20px; padding-left: 22px; }
  .prose li { margin: 7px 0; max-width: 72ch; }
  .prose li::marker { color: var(--muted); }
  .prose strong { font-weight: 750; }
  .prose a {
    color: var(--accent-text); text-decoration: underline;
    text-decoration-thickness: 1px; text-underline-offset: 3px;
    word-break: break-word;
  }
  .prose a:hover { text-decoration-thickness: 2px; }
  .prose code {
    padding: 2px 6px; border-radius: 5px;
    background: var(--surface-2); border: 1px solid var(--line);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .86em; word-break: break-word;
  }

  .doc-section {
    padding-top: clamp(38px, 4vw, 56px);
    border-top: 1px solid var(--line);
  }
  .doc-section + .doc-section { margin-top: clamp(38px, 4vw, 56px); }
  .section-head {
    display: grid; grid-template-columns: 40px minmax(0, 1fr);
    gap: 18px; align-items: start; margin-bottom: 18px;
  }
  .section-index {
    padding-top: 8px; color: var(--accent-text);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem; font-weight: 700; letter-spacing: .04em;
    font-variant-numeric: tabular-nums;
  }
  .section-head h2 {
    margin: 0; font-size: clamp(1.5rem, 2.4vw, 2rem);
    line-height: 1.08; letter-spacing: -.03em; text-wrap: balance;
  }
  .section-org {
    margin: 8px 0 0; color: var(--muted); font-size: .92rem; line-height: 1.4;
  }
  .section-slides {
    display: flex; flex-wrap: wrap; align-items: center; gap: 7px;
    margin: 0 0 26px 58px;
  }
  .section-slides-label {
    margin-right: 3px; color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase;
  }
  .chip {
    display: inline-flex; align-items: center;
    padding: 5px 10px; border-radius: 999px;
    background: var(--surface); border: 1px solid var(--line);
    color: var(--text); font-size: .78rem; font-weight: 600;
    line-height: 1.2; text-decoration: none; white-space: nowrap;
    transition: border-color .15s ease, color .15s ease;
  }
  .chip:hover { border-color: var(--accent-text); color: var(--accent-text); }

  .table-wrap {
    overflow-x: auto; margin: 0 0 24px;
    border: 1px solid var(--line); border-radius: 10px;
    background: var(--surface); scrollbar-width: thin;
  }
  table {
    border-collapse: collapse; width: 100%; min-width: 560px;
    font-size: .9rem; line-height: 1.45; font-variant-numeric: tabular-nums;
  }
  th, td {
    padding: 11px 16px; text-align: left; vertical-align: top;
    border-bottom: 1px solid var(--line);
  }
  th {
    position: sticky; top: 0; z-index: 1;
    background: var(--surface-2); color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem; font-weight: 700; letter-spacing: .05em;
    text-transform: uppercase; white-space: nowrap;
  }
  tbody tr:last-child td { border-bottom: 0; }
  tbody tr:hover td { background: color-mix(in srgb, var(--surface-2) 55%, transparent); }
  td:first-child { font-weight: 600; }

  .records { margin: 0; padding: 0; list-style: none; }
  .record {
    display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 16px;
    padding: 30px 0; border-top: 1px solid var(--line);
  }
  .record:first-child { border-top: 0; padding-top: 0; }
  .record-index {
    padding-top: 3px; color: var(--line-strong);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem; font-variant-numeric: tabular-nums;
  }
  .record-head { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 8px; }
  .record-org {
    color: var(--accent-text);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem; font-weight: 800; letter-spacing: .05em; text-transform: uppercase;
  }
  .record-conf {
    padding: 2px 8px; border: 1px solid var(--line-strong); border-radius: 999px;
    color: var(--muted); font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem; font-weight: 700;
  }
  .record h3 {
    margin: 0 0 8px; font-size: 1.1rem;
    line-height: 1.35; letter-spacing: -.015em; text-wrap: pretty;
  }
  .record-url {
    display: block; max-width: 100%; overflow: hidden;
    color: var(--accent-text); font-size: .84rem; font-weight: 600;
    line-height: 1.4; text-decoration: none; text-overflow: ellipsis; white-space: nowrap;
  }
  .record-url:hover { text-decoration: underline; text-underline-offset: 3px; }
  .record-fields {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 14px 24px; margin: 18px 0 0; padding-top: 16px;
    border-top: 1px solid var(--line);
  }
  .record-fields dt {
    color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem; font-weight: 600; letter-spacing: .06em; text-transform: uppercase;
  }
  .record-fields dd { margin: 3px 0 0; font-size: .9rem; line-height: 1.45; }
  .record-formula, .record-note {
    margin: 14px 0 0; color: var(--muted); font-size: .88rem; line-height: 1.6;
  }
  .record-formula {
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .82rem; word-break: break-word;
  }
  .record-slides {
    display: flex; flex-wrap: wrap; align-items: center; gap: 7px; margin-top: 14px;
  }
  .record-slides-label {
    margin-right: 3px; color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase;
  }

  .archive-list { margin: 8px 0 0; padding: 0; list-style: none; }
  .archive-row {
    display: grid; grid-template-columns: 52px minmax(0, 1fr) auto 130px 28px;
    align-items: center; gap: 20px;
    padding: 26px 4px; border-top: 1px solid var(--line);
    text-decoration: none;
    transition: padding .18s ease, background-color .18s ease;
  }
  .archive-row:first-child { border-top: 0; }
  .archive-row:hover { padding-left: 14px; padding-right: 14px; background: var(--surface); }
  .archive-num {
    color: var(--line-strong);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .78rem; font-variant-numeric: tabular-nums;
  }
  .archive-main h2 {
    margin: 0; font-size: clamp(1.12rem, 1.8vw, 1.35rem);
    line-height: 1.2; letter-spacing: -.02em;
  }
  .archive-main p { margin: 5px 0 0; color: var(--muted); font-size: .84rem; }
  .archive-count {
    color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .76rem; white-space: nowrap;
  }
  .archive-date { color: var(--muted); font-size: .8rem; text-align: right; white-space: nowrap; }
  .archive-arrow { color: var(--accent-text); font-size: 1.1rem; text-align: right; }
  .empty { padding: 40px 0; color: var(--muted); }

  .site-footer { border-top: 1px solid var(--line); }
  .footer-inner {
    max-width: var(--max); margin: 0 auto; padding: 28px 32px 40px;
    display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px;
    color: var(--muted); font-size: .82rem;
  }
  .footer-inner a { color: var(--muted); text-underline-offset: 3px; }
  .footer-inner a:hover { color: var(--text); }

  @media (max-width: 1040px) {
    .doc-head { grid-template-columns: 1fr; gap: 28px; }
    .doc-head-side { align-items: flex-start; }
    .doc-meta { justify-content: flex-start; text-align: left; }
  }
  @media (max-width: 860px) {
    main { padding: 36px 22px 80px; }
    .doc-grid { grid-template-columns: 1fr; gap: 32px; }
    .toc--desktop { display: none; }
    .toc.toc-mobile {
      display: block; position: static; max-height: none;
      padding: 0; border: 1px solid var(--line); border-radius: 10px;
      background: var(--surface); overflow: visible;
    }
    .toc-mobile summary {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 14px 16px; cursor: pointer; list-style: none;
      font-size: .86rem; font-weight: 650;
    }
    .toc-mobile summary::-webkit-details-marker { display: none; }
    .toc-mobile summary::after {
      content: '+'; color: var(--muted); font-size: 1.1rem; line-height: 1;
    }
    .toc-mobile[open] summary::after { content: '−'; }
    .toc-mobile summary span { color: var(--muted); font-weight: 500; }
    .toc-mobile nav { grid-template-columns: 1fr 1fr; gap: 2px 14px; padding: 0 12px 10px; }
    .toc-mobile .toc-back { margin: 8px 12px 14px 21px; }
    .archive-row {
      grid-template-columns: 42px minmax(0, 1fr) 24px; gap: 14px;
    }
    .archive-count, .archive-date { display: none; }
  }
  @media (max-width: 620px) {
    .site-header { padding: 0 14px; }
    .header-inner { height: 58px; }
    .brand img { height: 23px; }
    .nav a { padding: 8px 9px; font-size: .78rem; }
    main { padding: 28px 18px 64px; }
    .doc-head h1 { font-size: clamp(2rem, 10vw, 2.8rem); }
    .doc-intro { padding: 22px 20px; }
    .section-head { grid-template-columns: 28px minmax(0, 1fr); gap: 10px; }
    .section-index { padding-top: 4px; }
    .section-slides { margin-left: 0; }
    .record { grid-template-columns: 32px minmax(0, 1fr); gap: 10px; }
    .record-index { padding-top: 3px; }
    .toc-mobile nav { grid-template-columns: 1fr; }
    .footer-inner { padding: 24px 18px 32px; }
    table { min-width: 500px; }
  }
  @media (max-width: 430px) {
    .nav a:first-child { display: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    * { transition-duration: .01ms !important; }
  }
`;

const SITE_URL = 'https://racionalitico.daurydicaprio.com';

function page({ title, description, body, depth = 0, current = 'fuentes', canonical = null }) {
  const root = depth === 0 ? './' : '../'.repeat(depth);
  const url = canonical || `${SITE_URL}/fuentes/`;
  const sourcesHref = `${root}fuentes/index.html`;
  return `<!doctype html>
<html lang="es" data-theme="dark">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${attr(description)}" />
<link rel="canonical" href="${attr(url)}" />
<meta property="og:type" content="article" />
<meta property="og:site_name" content="Racionalítico" />
<meta property="og:locale" content="es_DO" />
<meta property="og:title" content="${attr(title)}" />
<meta property="og:description" content="${attr(description)}" />
<meta property="og:url" content="${attr(url)}" />
<meta name="twitter:card" content="summary" />
<meta name="twitter:title" content="${attr(title)}" />
<meta name="twitter:description" content="${attr(description)}" />
<meta name="theme-color" content="#101012" media="(prefers-color-scheme: dark)" />
<meta name="theme-color" content="#F5F3ED" media="(prefers-color-scheme: light)" />
<link rel="icon" href="${root}assets/brand/isotipo-black-and-red.png" />
<script>
  try {
    var saved = localStorage.getItem('racionalitico-theme');
    if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
  } catch (err) { /* almacenamiento no disponible */ }
</script>
<style>${PAGE_CSS}</style>
</head>
<body>
<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="${root}index.html" aria-label="Racionalítico — presentaciones">
      <img class="logo-dark" src="${root}assets/brand/logo-white.png" alt="Racionalítico" />
      <img class="logo-light" src="${root}assets/brand/logo-black.png" alt="Racionalítico" />
    </a>
    <nav class="nav" aria-label="Navegación principal">
      <a href="${root}index.html">Presentaciones</a>
      <a href="${sourcesHref}"${current === 'fuentes' ? ' aria-current="page"' : ''}>Fuentes</a>
      <button class="theme-toggle" id="themeToggle" type="button" aria-label="Cambiar a tema claro">
        <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4"></circle>
          <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"></path>
        </svg>
        <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"></path>
        </svg>
      </button>
    </nav>
  </div>
</header>
${body}
<footer class="site-footer">
  <div class="footer-inner">
    <p style="margin:0;">Datos, contexto y fuentes para entender República Dominicana.</p>
    <p style="margin:0;">Contenido CC BY-NC-SA 4.0 · <a href="https://github.com/daurydicaprio/racionalitico-lives">GitHub</a></p>
  </div>
</footer>
<script>
(function () {
  var root = document.documentElement;
  var button = document.getElementById('themeToggle');
  function label() {
    if (!button) return;
    button.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
  }
  label();
  if (button) {
    button.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('racionalitico-theme', next); } catch (err) { /* noop */ }
      label();
    });
  }

  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 6);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  var sections = links
    .map(function (link) { return document.getElementById(link.getAttribute('href').slice(1)); })
    .filter(Boolean);
  if (!links.length || !sections.length) return;

  var ticking = false;
  function setActive() {
    ticking = false;
    var line = window.scrollY + 132;
    var current = sections[0];
    for (var i = 0; i < sections.length; i += 1) {
      if (sections[i].getBoundingClientRect().top + window.scrollY <= line) current = sections[i];
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    links.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + current.id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function requestActive() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(setActive);
  }
  window.addEventListener('scroll', requestActive, { passive: true });
  window.addEventListener('resize', requestActive);
  window.addEventListener('hashchange', requestActive);
  window.addEventListener('load', setActive);
  links.forEach(function (link) {
    link.addEventListener('click', function () { window.setTimeout(setActive, 80); });
  });
  setActive();
})();
</script>
</body>
</html>
`;
}

/* ------------------------------------------------------------------ */
/* Detalle por deck                                                    */
/* ------------------------------------------------------------------ */

function slideChips(slides, deck, htmlName) {
  const list = Array.isArray(slides)
    ? slides.map(Number).filter((n) => Number.isFinite(n) && n > 0)
    : [];
  if (!list.length) return '';
  return `<div class="section-slides">
      <span class="section-slides-label">En el deck</span>
      ${list
        .map(
          (n) =>
            `<a class="chip" href="../../decks/${attr(deck.folder)}/${attr(htmlName)}#slide-${n}">Lámina ${n}</a>`
        )
        .join('')}
    </div>`;
}

function sourceCard(source, index, deck, htmlName) {
  const fields = [
    ['Período', source.period],
    ['Corte', source.cut],
    ['Acceso', source.accessed],
    ['Unidad', source.unit],
    ['Geografía', source.geography],
    ['Formato', source.format === 'print' ? 'Impreso' : source.format],
  ].filter(([, value]) => value);
  const slides = Array.isArray(source.slides) ? source.slides.filter((n) => Number.isFinite(Number(n))) : [];
  return `<li class="record" id="src-${attr(slugify(source.id))}" data-toc>
    <span class="record-index" aria-hidden="true">${pad2(index + 1)}</span>
    <div class="record-body">
      <div class="record-head">
        <span class="record-org">${esc(source.org || source.id)}</span>
        ${source.confidence ? `<span class="record-conf" title="Confianza de la fuente">${esc(source.confidence)}</span>` : ''}
      </div>
      <h3>${esc(source.title || source.id)}</h3>
      ${
        source.url
          ? `<a class="record-url" href="${attr(source.url)}" target="_blank" rel="noopener noreferrer" title="${attr(
              source.url
            )}">${esc(source.url.replace(/^https?:\/\//, ''))}</a>`
          : ''
      }
      ${
        fields.length
          ? `<dl class="record-fields">${fields
              .map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`)
              .join('')}</dl>`
          : ''
      }
      ${source.formula ? `<p class="record-formula">${esc(source.formula)}</p>` : ''}
      ${source.notes ? `<p class="record-note">${esc(source.notes)}</p>` : ''}
      ${
        slides.length
          ? `<div class="record-slides"><span class="record-slides-label">En el deck</span>${slides
              .map(
                (n) =>
                  `<a class="chip" href="../../decks/${attr(deck.folder)}/${attr(htmlName)}#slide-${Number(
                    n
                  )}">Lámina ${Number(n)}</a>`
              )
              .join('')}</div>`
          : ''
      }
    </div>
  </li>`;
}

function tocMarkdown(sections) {
  return `<nav aria-label="Secciones de fuentes">
      ${sections
        .map(
          (section, index) =>
            `<a href="#${attr(section.anchor)}"><span class="toc-num">${esc(
              section.number || pad2(index + 1)
            )}</span><span class="toc-text">${esc(section.heading)}</span></a>`
        )
        .join('')}
    </nav>`;
}

function tocStructured(sources) {
  return `<nav aria-label="Fuentes del deck">
      ${sources
        .map(
          (source, index) =>
            `<a href="#src-${attr(slugify(source.id))}"><span class="toc-num">${pad2(
              index + 1
            )}</span><span class="toc-text"><span class="toc-org">${esc(
              source.org || source.id
            )}</span>${esc(source.title || source.id)}</span></a>`
        )
        .join('')}
    </nav>`;
}

function detailPage(deck, archive) {
  const title = deckTitle(deck);
  const number = (deck.meta && deck.meta.number) || deck.number;
  const status = deckStatus(deck);
  const jsonHref = `../${deck.folder}.json`;
  const htmlName = basename(deck.htmlFile || deck.html || '');
  const deckHref = `../../decks/${deck.folder}/${htmlName}`;
  const isMarkdown = archive.kind === 'markdown';
  const count = isMarkdown ? archive.sections.length : archive.sources.length;
  const countLabel = isMarkdown ? 'secciones' : 'fuentes';
  const updated = formatDate(deck.meta && deck.meta.updated);

  const toc = isMarkdown ? tocMarkdown(archive.sections) : tocStructured(archive.sources);
  const tocInner = `${toc}<a class="toc-back" href="../index.html">← Todas las fuentes</a>`;

  const content = isMarkdown
    ? `${archive.intro ? `<section class="doc-intro prose">${markdownToHtml(archive.intro)}</section>` : ''}
        ${archive.sections
          .map(
            (section, index) => `<section class="doc-section" id="${attr(section.anchor)}" data-toc>
          <div class="section-head">
            <span class="section-index" aria-hidden="true">${esc(section.number || pad2(index + 1))}</span>
            <div>
              <h2>${esc(section.heading)}</h2>
              ${section.subtitle ? `<p class="section-org">${esc(section.subtitle)}</p>` : ''}
            </div>
          </div>
          ${slideChips(section.slides, deck, htmlName)}
          <div class="prose">${markdownToHtml(section.markdown)}</div>
        </section>`
          )
          .join('\n')}`
    : `<ol class="records">
        ${archive.sources.map((source, index) => sourceCard(source, index, deck, htmlName)).join('\n')}
      </ol>`;

  return page({
    title: `Fuentes — ${title}`,
    description: `Fuentes, períodos, cortes y cálculos del deck ${title}. Cada cifra con su documento original.`,
    canonical: `${SITE_URL}/fuentes/${deck.folder}/`,
    depth: 2,
    current: 'detalle',
    body: `<main id="contenido">
  <header class="doc-head">
    <div>
      <p class="kicker"><a href="../index.html">Archivo de fuentes</a><span>/</span>${esc(number)}</p>
      <h1>${esc(title)}</h1>
      <p class="standfirst">Fuentes, cálculos y criterios detrás de cada cifra. Los enlaces abren el documento original; las notas explican qué se usó y cómo se derivó.</p>
    </div>
    <div class="doc-head-side">
      <div class="actions">
        <a class="btn btn--primary" href="${attr(deckHref)}">Abrir presentación <span aria-hidden="true">↗</span></a>
        <a class="btn" href="${attr(jsonHref)}" download>Descargar JSON</a>
      </div>
      <dl class="doc-meta">
        <div><dt>Estado</dt><dd>${esc(status)}</dd></div>
        <div><dt>${isMarkdown ? 'Secciones' : 'Fuentes'}</dt><dd>${count}</dd></div>
        <div><dt>Actualizado</dt><dd>${esc(updated || 'Sin fecha')}</dd></div>
      </dl>
    </div>
  </header>
  <div class="doc-grid">
    <aside class="toc toc--desktop" aria-label="Índice del archivo">
      <p class="toc-label">${isMarkdown ? 'Secciones' : 'Fuentes'}</p>
      ${tocInner}
    </aside>
    <details class="toc toc-mobile">
      <summary>Índice del archivo <span>${count} ${countLabel}</span></summary>
      ${tocInner}
    </details>
    <article class="doc-body">
      ${content}
    </article>
  </div>
</main>`,
  });
}

function indexPage(decks) {
  const updated = decks
    .map((entry) => entry.deck.meta && entry.deck.meta.updated)
    .filter(Boolean)
    .sort()
    .pop();
  const rows = decks.length
    ? decks
        .map((entry) => {
          const title = deckTitle(entry.deck);
          const count =
            entry.archive.kind === 'markdown'
              ? `${entry.archive.sections.length} secciones`
              : `${entry.archive.sources.length} fuentes`;
          const date = formatDate(entry.deck.meta && entry.deck.meta.updated);
          const period = entry.deck.meta && entry.deck.meta.period;
          return `<li>
  <a class="archive-row" href="${attr(entry.deck.folder)}/index.html">
    <span class="archive-num">${esc(entry.deck.number)}</span>
    <span class="archive-main">
      <h2>${esc(title)}</h2>
      <p>${esc(deckStatus(entry.deck))}${period ? ` · ${esc(period)}` : ''}</p>
    </span>
    <span class="archive-count">${esc(count)}</span>
    <span class="archive-date">${esc(date || 'Sin fecha')}</span>
    <span class="archive-arrow" aria-hidden="true">→</span>
  </a>
</li>`;
        })
        .join('\n')
    : '<li class="empty">Todavía no hay decks con fuentes publicadas.</li>';

  return page({
    title: 'Fuentes — Racionalítico',
    description: 'Archivo público de fuentes, períodos y cálculos de las presentaciones de Racionalítico.',
    canonical: `${SITE_URL}/fuentes/`,
    depth: 1,
    current: 'fuentes',
    body: `<main id="contenido">
  <header class="doc-head">
    <div>
      <p class="kicker">Racionalítico</p>
      <h1>Fuentes</h1>
      <p class="standfirst">El respaldo documental de cada presentación: qué se usó, de qué período, con qué corte y cómo se calculó. Si una cifra no está aquí, no debería estar en el deck.</p>
    </div>
    <div class="doc-head-side">
      <dl class="doc-meta">
        <div><dt>Presentaciones</dt><dd>${decks.length}</dd></div>
        <div><dt>Actualizado</dt><dd>${esc(formatDate(updated) || 'Sin fecha')}</dd></div>
      </dl>
    </div>
  </header>
  <ul class="archive-list">
    ${rows}
  </ul>
</main>`,
  });
}

/* ------------------------------------------------------------------ */
/* Construcción                                                        */
/* ------------------------------------------------------------------ */

/**
 * Láminas que respaldan una fuente. El `slides[]` explícito manda, pero en los
 * decks generados los chips se derivan de `slide.source`: si una lámina cambia
 * de fuente o se reordena, el archivo público se actualiza solo al reconstruir.
 */
function slidesForSource(deck, source) {
  const explicit = Array.isArray(source.slides) ? source.slides : [];
  const derived = [];
  const slides = Array.isArray(deck.spec && deck.spec.slides) ? deck.spec.slides : [];
  slides.forEach((slide, index) => {
    const refs = Array.isArray(slide.source) ? slide.source : slide.source ? [slide.source] : [];
    if (refs.includes(source.id)) derived.push(index + 1);
  });
  return [...new Set([...explicit, ...derived].map(Number))]
    .filter((n) => Number.isFinite(n) && n > 0)
    .sort((a, b) => a - b);
}

export function buildSources({ decks, outDir }) {
  const entries = [];

  for (const deck of decks) {
    const specSources = Array.isArray(deck.spec && deck.spec.sources) ? deck.spec.sources : [];
    const fuentesFile = join(deck.dir, 'FUENTES.md');
    let archive = null;

    if (specSources.length) {
      archive = {
        kind: 'structured',
        sources: specSources.map((source) => ({
          ...source,
          slides: slidesForSource(deck, source),
        })),
      };
    } else if (existsSync(fuentesFile)) {
      const parsed = parseFuentes(readFileSync(fuentesFile, 'utf8'));
      if (parsed.sections.length) archive = { kind: 'markdown', ...parsed };
    }

    if (!archive) continue;

    const dir = join(outDir, 'fuentes', deck.folder);
    writeFile(join(dir, 'index.html'), detailPage(deck, archive));

    const common = {
      schema: 1,
      deck: {
        number: deck.number,
        slug: deck.slug,
        title: deckTitle(deck),
        status: deckStatus(deck),
        html: basename(deck.htmlFile || deck.html || ''),
        folder: deck.folder,
        updated: (deck.meta && deck.meta.updated) || null,
      },
    };
    const json =
      archive.kind === 'structured'
        ? { ...common, source: 'deck.json → sources[]', sources: archive.sources }
        : {
            ...common,
            source: 'FUENTES.md',
            sections: archive.sections.map((section) => ({
              title: section.title,
              heading: section.heading,
              subtitle: section.subtitle,
              anchor: section.anchor,
              markdown: section.markdown,
            })),
          };
    writeFile(join(outDir, 'fuentes', `${deck.folder}.json`), `${JSON.stringify(json, null, 2)}\n`);

    entries.push({ deck, archive });
  }

  writeFile(join(outDir, 'fuentes', 'index.html'), indexPage(entries));

  return new Map(
    entries.map(({ deck, archive }) => [
      deck.folder,
      {
        href: `fuentes/${deck.folder}/index.html`,
        count: archive.kind === 'markdown' ? archive.sections.length : archive.sources.length,
        kind: archive.kind,
      },
    ])
  );
}
