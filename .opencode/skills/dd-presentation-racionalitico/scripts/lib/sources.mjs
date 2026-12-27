/**
 * Archivo público de fuentes.
 *
 * Genera `/fuentes/` como archivo único y paginado de fuentes, y
 * `/fuentes/<carpeta>/` como documento de fuentes por presentación:
 *   - `deck.json → sources[]` para los decks generados (fichas estructuradas).
 *   - `FUENTES.md` para el deck canónico 001 (documento temático).
 *
 * El módulo es opcional: un proyecto sin fuentes no produce páginas y sus
 * decks no muestran el enlace al archivo.
 */

import { existsSync, readFileSync, rmSync } from 'node:fs';
import { basename, join } from 'node:path';
import { attr, esc, slugify, writeFile } from './util.mjs';
import {
  BASE_CSS,
  SITE_URL,
  formatDate,
  siteFooter,
  siteHeader,
  siteScripts,
  themeHeadScript,
} from './site-ui.mjs';

const STATUS = {
  draft: 'Borrador',
  review: 'En revisión',
  ready: 'Listo',
  published: 'Emitido',
  archived: 'Archivado',
};

const PAGE_SIZE = 12;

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

function countLinks(markdown) {
  const urls = String(markdown).match(/https?:\/\/[^\s)>]+/g) || [];
  return new Set(urls.map((url) => url.replace(/[.,;]+$/, ''))).size;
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
    links: countLinks(text),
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
  html { scroll-padding-top: 108px; }
  body { line-height: 1.5; }
  .live-note {
    display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px;
    margin: 0 0 26px; color: var(--muted);
    font-size: .9rem; line-height: 1.5;
  }
  .live-note-label { color: var(--accent-text); font-weight: 650; }
  .live-note a {
    color: var(--text); text-decoration: underline;
    text-decoration-color: var(--line-strong); text-underline-offset: 3px;
    transition: color .2s ease, text-decoration-color .2s ease;
  }
  .live-note a:hover { color: var(--accent-text); text-decoration-color: currentColor; }
  .live-note-date { font-variant-numeric: tabular-nums; white-space: nowrap; }

  .docs-layout {
    max-width: 1360px;
    margin: 0 auto;
    padding: 34px 24px 112px;
    display: grid;
    grid-template-columns: 224px minmax(0, 1fr) 216px;
    gap: 40px;
    align-items: start;
  }
  .docs-layout--index { grid-template-columns: 224px minmax(0, 1fr); }
  .docs-layout > * { min-width: 0; }
  .docs-main { min-width: 0; }

  .docs-sidebar {
    position: sticky; top: 104px;
    min-width: 0;
    max-height: calc(100vh - 124px);
    overflow-y: auto; padding-right: 8px;
    scrollbar-width: thin;
  }
  .docs-nav-all {
    display: flex; align-items: center; justify-content: space-between;
    gap: 10px; padding: 9px 12px; border-radius: 8px;
    color: var(--muted); font-size: .86rem; font-weight: 650;
    text-decoration: none; transition: color .18s ease, background-color .18s ease;
  }
  .docs-nav-all:hover { color: var(--text); background: var(--surface); }
  .docs-nav-all.is-active { color: var(--text); background: var(--surface); }
  .docs-nav-label {
    margin: 22px 0 8px 12px; color: var(--muted);
    font-size: .72rem; font-weight: 700; letter-spacing: .07em;
    text-transform: uppercase;
  }
  .docs-nav-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; }
  .docs-nav-link {
    display: grid; grid-template-columns: 32px minmax(0, 1fr);
    align-items: baseline; gap: 8px; padding: 9px 12px;
    border-radius: 8px; color: var(--muted); text-decoration: none;
    transition: color .18s ease, background-color .18s ease;
  }
  .docs-nav-link:hover { color: var(--text); background: var(--surface); }
  .docs-nav-link.is-active {
    color: var(--text); background: var(--surface-2);
    box-shadow: inset 2px 0 0 var(--accent);
  }
  .docs-nav-num {
    color: var(--muted); font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .74rem; font-variant-numeric: tabular-nums;
  }
  .docs-nav-text { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .docs-nav-name { color: inherit; font-size: .86rem; font-weight: 650; line-height: 1.3; text-wrap: pretty; }
  .docs-nav-meta { color: var(--muted); font-size: .72rem; line-height: 1.35; font-variant-numeric: tabular-nums; }

  .docs-toc {
    position: sticky; top: 104px;
    max-height: calc(100vh - 124px);
    overflow-y: auto; padding-left: 18px;
    border-left: 1px solid var(--line);
    scrollbar-width: thin;
  }
  .docs-toc-title {
    margin: 0 0 12px; color: var(--text);
    font-size: .8rem; font-weight: 700; line-height: 1.3;
  }
  .docs-toc-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; }
  .docs-toc-list a {
    display: block; padding: 5px 0; color: var(--muted);
    font-size: .78rem; line-height: 1.35; text-decoration: none;
    text-wrap: pretty; transition: color .18s ease;
  }
  .docs-toc-list a:hover,
  .docs-toc-list a.is-active { color: var(--accent-text); }
  .docs-toc-list a.is-active { font-weight: 600; }
  .docs-toc-list--sections a {
    display: grid; grid-template-columns: 26px minmax(0, 1fr);
    align-items: baseline; gap: 6px;
  }
  .docs-toc-num {
    color: var(--muted); font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .72rem; font-variant-numeric: tabular-nums;
  }

  .index-head { margin: 0 0 28px; }
  .index-head h1,
  .detail-head h1 {
    margin: 0; font-weight: 800; line-height: 1.02;
    letter-spacing: -.045em; text-wrap: balance;
  }
  .index-head h1 { max-width: 16ch; font-size: clamp(2.15rem, 3.8vw, 3.15rem); }
  .lead {
    margin: 18px 0 0; max-width: 68ch; color: var(--muted);
    font-size: clamp(1rem, 1.15vw, 1.08rem); line-height: 1.65; text-wrap: pretty;
  }
  .index-meta {
    display: flex; flex-wrap: wrap; gap: 6px 20px;
    margin: 16px 0 0; color: var(--muted);
    font-size: .9rem; font-variant-numeric: tabular-nums;
  }
  .archive-tools {
    display: flex; flex-wrap: wrap; align-items: center;
    justify-content: space-between; gap: 14px;
    margin: 0 0 18px;
  }
  .search-field { flex: 1 1 280px; max-width: 460px; }
  .search-field input {
    width: 100%; padding: 11px 14px;
    border: 1px solid var(--line-strong); border-radius: 8px;
    background: var(--surface); color: var(--text);
    font: inherit; font-size: .93rem;
  }
  .search-field input::placeholder { color: var(--muted); opacity: .8; }
  .search-field input:focus { outline: 2px solid var(--focus); outline-offset: 2px; }
  .archive-count {
    margin: 0; color: var(--muted);
    font-size: .88rem; font-variant-numeric: tabular-nums;
  }
  .empty { padding: 36px 0; color: var(--muted); font-size: 1rem; }

  .source-grid {
    list-style: none; margin: 0; padding: 0;
    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
  .source-card {
    display: flex; flex-direction: column; min-width: 0;
    padding: 20px 22px 18px;
    border: 1px solid var(--line); border-radius: 12px;
    background: var(--surface);
    transition: border-color .18s ease, background-color .18s ease;
  }
  .source-card:hover { border-color: var(--line-strong); }
  .source-card-top {
    display: flex; flex-wrap: wrap; align-items: center;
    gap: 6px 8px; margin-bottom: 8px;
  }
  .source-org { color: var(--muted); font-size: .82rem; font-weight: 700; }
  .source-badge {
    padding: 2px 7px; border: 1px solid var(--line-strong); border-radius: 5px;
    color: var(--muted); font-size: .72rem; font-weight: 700; line-height: 1.3;
  }
  .source-title {
    margin: 0 0 8px; font-size: clamp(1.02rem, 1.25vw, 1.14rem);
    font-weight: 720; line-height: 1.35; letter-spacing: -.015em;
    text-wrap: pretty; overflow-wrap: anywhere;
  }
  .source-title a { color: var(--text); text-decoration: none; transition: color .18s ease; }
  .source-title a:hover { color: var(--accent-text); }
  .source-url {
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
    overflow: hidden; margin: 0 0 13px;
    color: var(--accent-text); font-size: .8rem; font-weight: 550;
    line-height: 1.45; text-decoration: none; overflow-wrap: anywhere;
  }
  .source-url:hover { text-decoration: underline; text-underline-offset: 3px; }
  .source-card-meta {
    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 9px 18px; margin: 0 0 15px;
  }
  .source-card-meta dt {
    color: var(--muted); font-size: .69rem; font-weight: 650;
    letter-spacing: .02em; text-transform: uppercase;
  }
  .source-card-meta dd { margin: 2px 0 0; font-size: .82rem; line-height: 1.4; }
  .source-card-foot {
    display: flex; flex-wrap: wrap; align-items: center;
    justify-content: space-between; gap: 8px 14px;
    margin-top: auto; padding-top: 11px;
    border-top: 1px solid var(--line);
  }
  .source-decks {
    display: flex; flex-wrap: wrap; align-items: center;
    gap: 6px; color: var(--muted); font-size: .76rem;
  }
  .source-decks-label { margin-right: 1px; }
  .source-decks a {
    display: inline-flex; align-items: center; justify-content: center;
    min-width: 27px; padding: 2px 6px;
    border: 1px solid var(--line); border-radius: 5px;
    color: var(--text); font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .72rem; font-weight: 600; line-height: 1.35; text-decoration: none;
    transition: border-color .18s ease, color .18s ease;
  }
  .source-decks a:hover { border-color: var(--accent); color: var(--accent-text); }
  .source-detail-link {
    color: var(--text); font-size: .78rem; font-weight: 650;
    text-decoration: underline; text-decoration-color: var(--line-strong);
    text-underline-offset: 3px; transition: color .18s ease, text-decoration-color .18s ease;
  }
  .source-detail-link:hover { color: var(--accent-text); text-decoration-color: currentColor; }

  .source-pagination-bar {
    display: flex; flex-wrap: wrap; align-items: center;
    justify-content: space-between; gap: 14px 20px;
    margin-top: 28px; padding-top: 22px;
    border-top: 1px solid var(--line);
  }
  .source-range {
    margin: 0; color: var(--muted);
    font-size: .86rem; font-variant-numeric: tabular-nums;
  }
  .source-pagination { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
  .source-pagination button {
    min-height: 38px; padding: 8px 12px;
    border: 1px solid var(--line); border-radius: 6px;
    background: var(--surface); color: var(--text);
    font: inherit; font-size: .86rem; font-weight: 650; line-height: 1;
    cursor: pointer; transition: border-color .18s ease, color .18s ease, background-color .18s ease;
  }
  .source-pagination button:hover:not(:disabled) { border-color: var(--line-strong); color: var(--accent-text); }
  .source-pagination button:disabled { opacity: .35; cursor: not-allowed; }
  .source-pagination .page-numbers { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .source-pagination .page-num { min-width: 38px; padding: 8px 10px; }
  .source-pagination .page-num[aria-current="page"] {
    border-color: var(--accent); background: var(--accent); color: #FFFFFF;
  }
  .source-pagination .page-ellipsis { padding: 0 2px; color: var(--muted); font-size: .86rem; }
  html:not(.js) .source-pagination-bar { display: none; }

  .detail-head {
    display: grid; grid-template-columns: minmax(0, 1fr) auto;
    align-items: end; gap: 24px 32px;
    padding-bottom: 28px; border-bottom: 1px solid var(--line);
    margin-bottom: 34px;
  }
  .detail-num {
    margin: 0 0 10px; color: var(--muted);
    font-size: .86rem; font-weight: 650; font-variant-numeric: tabular-nums;
  }
  .detail-head h1 { max-width: 22ch; font-size: clamp(1.95rem, 3.3vw, 2.7rem); }
  .detail-meta {
    margin: 12px 0 0; color: var(--muted);
    font-size: .88rem; line-height: 1.5; font-variant-numeric: tabular-nums;
  }
  .detail-lead {
    margin: 12px 0 0; max-width: 68ch; color: var(--muted);
    font-size: .96rem; line-height: 1.6; text-wrap: pretty;
  }
  .detail-actions { display: flex; flex-wrap: wrap; gap: 10px; }

  .source-docs { min-width: 0; }
  .source-doc {
    padding: 32px 0; border-top: 1px solid var(--line);
    scroll-margin-top: 112px;
  }
  .source-doc:first-child { padding-top: 0; border-top: 0; }
  .source-doc:last-child { padding-bottom: 0; }
  .source-doc-top {
    display: flex; flex-wrap: wrap; align-items: center;
    gap: 6px 9px; margin-bottom: 8px;
  }
  .source-doc-title {
    margin: 0 0 9px; font-size: clamp(1.18rem, 1.7vw, 1.42rem);
    font-weight: 760; line-height: 1.3; letter-spacing: -.02em;
    text-wrap: pretty; overflow-wrap: anywhere;
  }
  .source-doc-url {
    display: block; margin: 0 0 18px;
    color: var(--accent-text); font-size: .86rem; font-weight: 600;
    line-height: 1.5; text-decoration: none; overflow-wrap: anywhere;
  }
  .source-doc-url:hover { text-decoration: underline; text-underline-offset: 3px; }
  .source-doc-fields {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(128px, 1fr));
    gap: 13px 22px; margin: 0 0 18px; padding: 15px 17px;
    border: 1px solid var(--line); border-radius: 10px;
    background: var(--surface);
  }
  .source-doc-fields dt { color: var(--muted); font-size: .72rem; font-weight: 650; letter-spacing: .02em; text-transform: uppercase; }
  .source-doc-fields dd { margin: 4px 0 0; font-size: .88rem; line-height: 1.45; }
  .source-doc-block { margin-top: 15px; }
  .source-doc-block h3 {
    margin: 0 0 5px; color: var(--muted);
    font-size: .72rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
  }
  .source-doc-block p {
    margin: 0; max-width: 76ch; color: var(--text);
    font-size: .94rem; line-height: 1.65; overflow-wrap: anywhere;
  }
  .source-doc-block--formula p {
    padding: 11px 13px; border: 1px solid var(--line); border-radius: 8px;
    background: var(--surface); font-size: .89rem;
  }

  .doc-intro {
    margin: 0 0 40px; padding: 22px 24px;
    background: var(--surface); border: 1px solid var(--line); border-radius: 12px;
  }
  .doc-intro > :last-child { margin-bottom: 0; }
  .doc-section { padding-top: 38px; border-top: 1px solid var(--line); scroll-margin-top: 112px; }
  .doc-section + .doc-section { margin-top: 38px; }
  .doc-section h2 {
    margin: 0; font-size: clamp(1.45rem, 2.4vw, 1.85rem);
    line-height: 1.15; letter-spacing: -.03em; text-wrap: balance;
  }
  .doc-num {
    display: inline-block; margin-right: 8px; color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .66em; font-weight: 500; vertical-align: .18em;
  }
  .section-org { margin: 9px 0 0; color: var(--muted); font-size: .94rem; line-height: 1.45; }

  .prose { margin-top: 20px; font-size: 1rem; line-height: 1.7; }
  .prose p { margin: 0 0 17px; max-width: 74ch; text-wrap: pretty; }
  .prose h3 {
    margin: 30px 0 11px; color: var(--text);
    font-size: 1.04rem; font-weight: 700; letter-spacing: -.01em;
  }
  .prose h3:first-child { margin-top: 0; }
  .prose ul, .prose ol { margin: 0 0 20px; padding-left: 24px; }
  .prose li { margin: 8px 0; max-width: 74ch; }
  .prose li::marker { color: var(--muted); }
  .prose strong { font-weight: 750; }
  .prose a {
    color: var(--accent-text); text-decoration: underline;
    text-decoration-thickness: 1px; text-underline-offset: 3px; word-break: break-word;
  }
  .prose a:hover { text-decoration-thickness: 2px; }
  .prose code {
    padding: 2px 6px; border-radius: 5px;
    background: var(--surface-2); border: 1px solid var(--line);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .86em; word-break: break-word;
  }

  .table-wrap {
    overflow-x: auto; margin: 0 0 24px;
    border: 1px solid var(--line); border-radius: 10px;
    background: var(--surface); scrollbar-width: thin;
  }
  table {
    border-collapse: collapse; width: 100%; min-width: 560px;
    font-size: .91rem; line-height: 1.5; font-variant-numeric: tabular-nums;
  }
  th, td {
    padding: 12px 15px; text-align: left; vertical-align: top;
    border-bottom: 1px solid var(--line);
  }
  th {
    position: sticky; top: 0; z-index: 1;
    background: var(--surface-2); color: var(--muted);
    font-size: .82rem; font-weight: 700; white-space: nowrap;
  }
  tbody tr:last-child td { border-bottom: 0; }
  tbody tr:hover td { background: color-mix(in srgb, var(--surface-2) 55%, transparent); }
  td:first-child { font-weight: 600; }

  @media (max-width: 1160px) {
    .docs-layout { grid-template-columns: 214px minmax(0, 1fr); gap: 32px; }
    .docs-layout--index { grid-template-columns: 214px minmax(0, 1fr); }
    .docs-toc { display: none; }
  }
  @media (max-width: 900px) {
    .detail-head { grid-template-columns: 1fr; align-items: start; gap: 20px; }
    .detail-actions { width: 100%; }
  }
  @media (max-width: 820px) {
    .docs-layout,
    .docs-layout--index {
      grid-template-columns: 1fr;
      padding: 22px 16px 84px;
      gap: 22px;
    }
    .docs-sidebar {
      position: static; max-height: none; overflow: visible;
      padding: 0; margin: 0 -2px;
    }
    .docs-sidebar-inner {
      display: flex; align-items: center; gap: 8px;
      width: 100%; min-width: 0; max-width: 100%;
      overflow-x: auto; padding: 2px 2px 6px;
      scrollbar-width: thin;
    }
    .docs-nav-all {
      flex: 0 0 auto; padding: 7px 10px;
      border: 1px solid var(--line); white-space: nowrap;
      font-size: .78rem;
    }
    .docs-nav-all.is-active { background: var(--surface-2); }
    .docs-nav-label { display: none; }
    .docs-nav-list { flex-direction: row; gap: 7px; }
    .docs-nav-list li { flex: 0 0 auto; }
    .docs-nav-link {
      display: flex; align-items: baseline; gap: 6px;
      padding: 7px 10px; border: 1px solid var(--line);
      border-radius: 999px; white-space: nowrap;
    }
    .docs-nav-link.is-active { background: var(--surface-2); box-shadow: none; border-color: var(--line-strong); }
    .docs-nav-name { font-size: .78rem; }
    .docs-nav-meta { display: none; }
    .site-header { padding-top: 14px; }
    .index-head h1 { font-size: clamp(2rem, 10vw, 2.7rem); }
    .source-grid { grid-template-columns: 1fr; }
    .source-card { padding: 18px 18px 16px; }
    .source-pagination-bar { align-items: flex-start; flex-direction: column; }
    .doc-intro { padding: 18px; }
    .source-doc-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .table-wrap { margin-left: -2px; margin-right: -2px; }
    table { min-width: 0; font-size: .86rem; }
    th, td { padding: 10px 10px; }
  }
  @media (max-width: 420px) {
    .source-pagination .page-num { min-width: 34px; padding: 8px 8px; }
    .source-pagination button { font-size: .8rem; padding: 8px 10px; }
  }
`;

function page({ title, description, body, depth = 0, canonical = null, latest = null, script = '' }) {
  const root = depth === 0 ? './' : '../'.repeat(depth);
  const url = canonical || `${SITE_URL}/fuentes/`;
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
${themeHeadScript()}
<style>${BASE_CSS}${PAGE_CSS}</style>
</head>
<body>
${siteHeader({
    root,
    current: 'fuentes',
    homeHref: `${root}index.html`,
    sourcesHref: `${root}fuentes/index.html`,
    livesHref: `${root}index.html#lives`,
  })}
${body}
${siteFooter({
    homeHref: `${root}index.html`,
    sourcesHref: `${root}fuentes/index.html`,
    latest,
  })}
${script}
${siteScripts()}
</body>
</html>
`;
}

/* ------------------------------------------------------------------ */
/* Piezas compartidas                                                  */
/* ------------------------------------------------------------------ */

function fieldValue(value) {
  if (!value) return '';
  const text = String(value).trim();
  return text && text !== '—' ? text : '';
}

function archiveCountLabel(archive) {
  if (archive.kind === 'markdown') {
    return `${archive.sections.length} ${archive.sections.length === 1 ? 'sección' : 'secciones'}`;
  }
  return `${archive.sources.length} ${archive.sources.length === 1 ? 'fuente' : 'fuentes'}`;
}

function docsSidebar(entries, { depth, activeFolder = null }) {
  const base = depth === 1 ? './' : '../';
  const allHref = `${base}index.html`;
  const items = entries
    .map(({ deck, archive }) => {
      const active = activeFolder === deck.folder;
      const href = `${base}${deck.folder}/index.html`;
      return `<li>
        <a class="docs-nav-link${active ? ' is-active' : ''}" href="${attr(href)}"${active ? ' aria-current="page"' : ''} title="${attr(deckTitle(deck))}">
          <span class="docs-nav-num">${esc(deck.number)}</span>
          <span class="docs-nav-text">
            <span class="docs-nav-name">${esc(deckTitle(deck))}</span>
            <span class="docs-nav-meta">${esc(archiveCountLabel(archive))} · ${esc(deckStatus(deck))}</span>
          </span>
        </a>
      </li>`;
    })
    .join('\n        ');

  return `<aside class="docs-sidebar" aria-label="Presentaciones con fuentes">
    <div class="docs-sidebar-inner">
      <a class="docs-nav-all${activeFolder ? '' : ' is-active'}" href="${attr(allHref)}"${activeFolder ? '' : ' aria-current="page"'}>Todas las fuentes</a>
      <p class="docs-nav-label">Presentaciones</p>
      <nav aria-label="Presentaciones con fuentes">
        <ul class="docs-nav-list">
          ${items}
        </ul>
      </nav>
    </div>
  </aside>`;
}

function latestLiveFromDecks(decks) {
  const list = [];
  for (const deck of decks) {
    const emission = deck.meta && deck.meta.emission;
    if (!emission || !emission.published || !emission.url) continue;
    list.push({
      title: emission.title || deckTitle(deck),
      url: emission.url,
      published: emission.published,
    });
  }
  list.sort((a, b) => String(b.published).localeCompare(String(a.published)));
  return list[0] || null;
}

function liveNote(live) {
  if (!live) return '';
  const date = formatDate(live.published) || live.published;
  return `<p class="live-note">
    <span class="live-note-label">Último live</span>
    <span class="live-note-date">${esc(date)}</span>
    <a href="${attr(live.url)}" target="_blank" rel="noopener">${esc(live.title)}</a>
  </p>`;
}

function detailHeader(deck, archive, deckHref, jsonHref) {
  const title = deckTitle(deck);
  const updatedIso = (deck.meta && deck.meta.updated) || null;
  const updated = formatDate(updatedIso);
  const period = deck.meta && deck.meta.period;
  const subtitle = (deck.spec && deck.spec.subtitle) || '';
  return `<header class="detail-head">
    <div>
      <p class="detail-num">Presentación ${esc(deck.number)} · ${esc(deckStatus(deck))}</p>
      <h1>${esc(title)}</h1>
      <p class="detail-meta">${period ? `${esc(period)} · ` : ''}${esc(archiveCountLabel(archive))} · Actualizado ${esc(updated || 'sin fecha')}</p>
      ${subtitle ? `<p class="detail-lead">${esc(subtitle)}</p>` : ''}
    </div>
    <div class="detail-actions">
      <a class="btn btn--primary" href="${attr(deckHref)}">Abrir presentación</a>
      <a class="btn" href="${attr(jsonHref)}" download>Descargar JSON</a>
    </div>
  </header>`;
}

/* ------------------------------------------------------------------ */
/* Índice unificado                                                    */
/* ------------------------------------------------------------------ */

function sourceCard(source) {
  const decks = Array.isArray(source.decks) ? source.decks : [];
  const org = source.org || source.id;
  const deckLinks = decks
    .map(
      (deck) =>
        `<a href="${attr(`${deck.folder}/index.html#${deck.anchor}`)}" title="${attr(
          `Ver ficha en ${deck.number} · ${deck.title}`
        )}">${esc(deck.number)}</a>`
    )
    .join('');
  const firstDeck = decks[0];
  const detailHref = firstDeck ? `${firstDeck.folder}/index.html#${firstDeck.anchor}` : '';
  const search = [
    org,
    source.title,
    source.url,
    source.period,
    source.cut,
    source.accessed,
    source.unit,
    source.geography,
    source.formula,
    source.notes,
    source.format === 'print' ? 'impreso' : '',
    decks.map((deck) => `${deck.number} ${deck.title}`).join(' '),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  const metaFields = [
    ['Período', source.period],
    ['Corte', source.cut],
    ['Acceso', source.accessed],
    ['Geografía', source.geography],
  ]
    .map(([label, value]) => [label, fieldValue(value)])
    .filter(([, value]) => value);
  const meta = metaFields.length
    ? `<dl class="source-card-meta">${metaFields
        .map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`)
        .join('')}</dl>`
    : '';

  return `<li class="source-card" data-search="${attr(search)}">
    <div class="source-card-top">
      <span class="source-org">${esc(org)}</span>
      ${
        source.confidence
          ? `<span class="source-badge" title="Confianza de la fuente">Confianza ${esc(source.confidence)}</span>`
          : ''
      }
      ${source.format === 'print' ? '<span class="source-badge">Impreso</span>' : ''}
    </div>
    <h2 class="source-title"><a href="${attr(detailHref)}">${esc(source.title || source.id)}</a></h2>
    ${
      source.url
        ? `<a class="source-url" href="${attr(source.url)}" target="_blank" rel="noopener noreferrer" title="${attr(
            source.url
          )}">${esc(source.url.replace(/^https?:\/\//, ''))}</a>`
        : ''
    }
    ${meta}
    <div class="source-card-foot">
      <div class="source-decks"><span class="source-decks-label">En</span>${deckLinks}</div>
      ${detailHref ? `<a class="source-detail-link" href="${attr(detailHref)}">Ver ficha</a>` : ''}
    </div>
  </li>`;
}

function indexPage(entries, live) {
  const grouped = new Map();
  for (const entry of entries) {
    const { deck, archive } = entry;
    if (archive.kind !== 'structured') continue;
    const htmlName = basename(deck.htmlFile || deck.html || '');
    for (const source of archive.sources) {
      const key = [source.org || source.id, source.title || source.id, source.url || ''].join('||');
      if (!grouped.has(key)) {
        grouped.set(key, {
          ...source,
          key: source.id || slugify(source.title || source.org || key),
          decks: [],
        });
      }
      const record = grouped.get(key);
      if (!fieldValue(record.formula) && fieldValue(source.formula)) record.formula = source.formula;
      if (!fieldValue(record.notes) && fieldValue(source.notes)) record.notes = source.notes;
      const anchor = `src-${slugify(source.id || source.title || source.org || key)}`;
      if (!record.decks.some((item) => item.folder === deck.folder && item.anchor === anchor)) {
        record.decks.push({
          number: deck.number,
          title: deckTitle(deck),
          folder: deck.folder,
          htmlName,
          anchor,
        });
      }
    }
  }

  const allSources = [...grouped.values()].sort((a, b) => {
    const orgA = String(a.org || a.id || '');
    const orgB = String(b.org || b.id || '');
    const titleA = String(a.title || a.id || '');
    const titleB = String(b.title || b.id || '');
    return (
      orgA.localeCompare(orgB, 'es', { sensitivity: 'base' }) ||
      titleA.localeCompare(titleB, 'es', { sensitivity: 'base' })
    );
  });

  const updatedIso =
    entries
      .map((entry) => entry.deck.meta && entry.deck.meta.updated)
      .filter(Boolean)
      .sort()
      .pop() || null;
  const updated = updatedIso || null;

  const records = allSources.length
    ? allSources.map((source) => sourceCard(source)).join('\n    ')
    : '<li class="empty">Todavía no hay fuentes publicadas.</li>';
  const deckFolders = entries.map((entry) => entry.deck.folder);

  return page({
    title: 'Todas las fuentes — Racionalítico',
    description: 'Archivo de fuentes, períodos, cortes y cálculos de las presentaciones de Racionalítico.',
    canonical: `${SITE_URL}/fuentes/`,
    depth: 1,
    latest: updated,
    script: archiveScript(deckFolders),
    body: `<div class="docs-layout docs-layout--index">
  ${docsSidebar(entries, { depth: 1 })}
  <main id="contenido" class="docs-main docs-main--index">
    ${liveNote(live)}
    <header class="index-head">
      <h1>Todas las fuentes</h1>
      <p class="lead">Documentos, series y cálculos que respaldan cada presentación. Cada ficha indica institución, período, corte, fecha de acceso y en qué presentaciones se usó.</p>
      <p class="index-meta">
        <span>${allSources.length} fuentes</span>
        <span>${entries.length} presentaciones</span>
        <span>Actualizado ${esc(formatDate(updated) || 'sin fecha')}</span>
      </p>
    </header>
    <div class="archive-tools">
      <label class="search-field">
        <span class="sr-only">Buscar en las fuentes</span>
        <input type="search" id="source-search" placeholder="Buscar por institución, título o tema" autocomplete="off" />
      </label>
      <p class="archive-count" id="source-count" aria-live="polite">${allSources.length} fuentes</p>
    </div>
    <ol class="source-grid" id="source-records">
      ${records}
    </ol>
    <p class="empty" id="source-empty" hidden>No hay fuentes que coincidan con la búsqueda.</p>
    <div class="source-pagination-bar" id="source-pagination" hidden>
      <p class="source-range" id="source-range"></p>
      <nav class="source-pagination" aria-label="Paginación de fuentes">
        <button class="page-step" type="button" data-page-step="prev" disabled>Anterior</button>
        <div class="page-numbers" data-page-numbers></div>
        <button class="page-step" type="button" data-page-step="next">Siguiente</button>
      </nav>
    </div>
  </main>
</div>`,
  });
}

/* ------------------------------------------------------------------ */
/* Documento por presentación                                          */
/* ------------------------------------------------------------------ */

function sourceSection(source, index) {
  const anchor = `src-${slugify(source.id || source.title || source.org || index)}`;
  const org = source.org || source.id;
  const fields = [
    ['Período', source.period],
    ['Corte', source.cut],
    ['Acceso', source.accessed],
    ['Unidad', source.unit],
    ['Geografía', source.geography],
    ['Formato', source.format === 'print' ? 'Impreso' : source.format],
  ]
    .map(([label, value]) => [label, fieldValue(value)])
    .filter(([, value]) => value);
  const formula = fieldValue(source.formula);
  const notes = fieldValue(source.notes);

  return `<article class="source-doc" id="${attr(anchor)}">
    <header class="source-doc-head">
      <div class="source-doc-top">
        <span class="source-org">${esc(org)}</span>
        ${
          source.confidence
            ? `<span class="source-badge" title="Confianza de la fuente">Confianza ${esc(source.confidence)}</span>`
            : ''
        }
        ${source.format === 'print' ? '<span class="source-badge">Impreso</span>' : ''}
      </div>
      <h2 class="source-doc-title">${esc(source.title || source.id)}</h2>
      ${
        source.url
          ? `<a class="source-doc-url" href="${attr(source.url)}" target="_blank" rel="noopener noreferrer">${esc(
              source.url
            )}</a>`
          : ''
      }
    </header>
    ${
      fields.length
        ? `<dl class="source-doc-fields">${fields
            .map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`)
            .join('')}</dl>`
        : ''
    }
    ${
      formula
        ? `<div class="source-doc-block source-doc-block--formula"><h3>Cálculo</h3><p>${esc(formula)}</p></div>`
        : ''
    }
    ${notes ? `<div class="source-doc-block"><h3>Nota</h3><p>${esc(notes)}</p></div>` : ''}
  </article>`;
}

function sourceToc(sources) {
  const items = sources
    .map((source, index) => {
      const anchor = `src-${slugify(source.id || source.title || source.org || index)}`;
      return `<li><a href="#${attr(anchor)}" title="${attr(source.title || source.id)}">${esc(
        source.title || source.id
      )}</a></li>`;
    })
    .join('\n      ');
  return `<p class="docs-toc-title">En esta página</p>
    <nav aria-label="Fuentes de esta presentación">
      <ol class="docs-toc-list">
      ${items}
      </ol>
    </nav>`;
}

function markdownToc(sections) {
  const items = sections
    .map(
      (section, index) =>
        `<li><a href="#${attr(section.anchor)}"><span class="docs-toc-num">${esc(
          section.number || pad2(index + 1)
        )}</span><span>${esc(section.heading)}</span></a></li>`
    )
    .join('\n      ');
  return `<p class="docs-toc-title">En esta página</p>
    <nav aria-label="Secciones del documento">
      <ol class="docs-toc-list docs-toc-list--sections">
      ${items}
      </ol>
    </nav>`;
}

function structuredDetailPage(entry, entries, live) {
  const { deck, archive } = entry;
  const title = deckTitle(deck);
  const jsonHref = `../${deck.folder}.json`;
  const htmlName = basename(deck.htmlFile || deck.html || '');
  const deckHref = `../../decks/${deck.folder}/${htmlName}`;
  const sections = archive.sources
    .map((source, index) => sourceSection(source, index))
    .join('\n    ');
  const updatedIso = (deck.meta && deck.meta.updated) || null;

  return page({
    title: `Fuentes — ${title}`,
    description: `Fuentes, períodos, cortes y cálculos de la presentación ${title}. Cada cifra con su documento original.`,
    canonical: `${SITE_URL}/fuentes/${deck.folder}/`,
    depth: 2,
    latest: updatedIso,
    script: tocScript(),
    body: `<div class="docs-layout">
  ${docsSidebar(entries, { depth: 2, activeFolder: deck.folder })}
  <main id="contenido" class="docs-main">
    ${liveNote(live)}
    ${detailHeader(deck, archive, deckHref, jsonHref)}
    <div class="source-docs">
    ${sections}
    </div>
  </main>
  <aside class="docs-toc" aria-label="En esta página">
    ${sourceToc(archive.sources)}
  </aside>
</div>`,
  });
}

function markdownDetailPage(entry, entries, live) {
  const { deck, archive } = entry;
  const title = deckTitle(deck);
  const jsonHref = `../${deck.folder}.json`;
  const htmlName = basename(deck.htmlFile || deck.html || '');
  const deckHref = `../../decks/${deck.folder}/${htmlName}`;
  const updatedIso = (deck.meta && deck.meta.updated) || null;

  const sections = archive.sections
    .map(
      (section, index) => `<section class="doc-section" id="${attr(section.anchor)}">
        <h2><span class="doc-num" aria-hidden="true">${esc(section.number || pad2(index + 1))}</span>${esc(
          section.heading
        )}</h2>
        ${section.subtitle ? `<p class="section-org">${esc(section.subtitle)}</p>` : ''}
        <div class="prose">${markdownToHtml(section.markdown)}</div>
      </section>`
    )
    .join('\n');

  return page({
    title: `Fuentes — ${title}`,
    description: `Fuentes, períodos, cortes y cálculos del documento ${title}. Cada cifra con su documento original.`,
    canonical: `${SITE_URL}/fuentes/${deck.folder}/`,
    depth: 2,
    latest: updatedIso,
    script: tocScript(),
    body: `<div class="docs-layout">
  ${docsSidebar(entries, { depth: 2, activeFolder: deck.folder })}
  <main id="contenido" class="docs-main">
    ${liveNote(live)}
    ${detailHeader(deck, archive, deckHref, jsonHref)}
    ${archive.intro ? `<div class="doc-intro prose">${markdownToHtml(archive.intro)}</div>` : ''}
    ${sections}
  </main>
  <aside class="docs-toc" aria-label="En esta página">
    ${markdownToc(archive.sections)}
  </aside>
</div>`,
  });
}

/* ------------------------------------------------------------------ */
/* Scripts                                                             */
/* ------------------------------------------------------------------ */

function archiveScript(deckFolders) {
  const folders = JSON.stringify(deckFolders).replace(/</g, '\\u003c');
  return `<script>
(function () {
  var PAGE_SIZE = ${PAGE_SIZE};
  var DECK_FOLDERS = ${folders};
  var params = new URLSearchParams(window.location.search);
  var deckFilter = params.get('deck') || '';
  if (deckFilter && DECK_FOLDERS.indexOf(deckFilter) !== -1) {
    window.location.replace(encodeURIComponent(deckFilter) + '/index.html');
    return;
  }
  var input = document.getElementById('source-search');
  var count = document.getElementById('source-count');
  var range = document.getElementById('source-range');
  var paginationBar = document.getElementById('source-pagination');
  var numbers = paginationBar && paginationBar.querySelector('[data-page-numbers]');
  var prev = paginationBar && paginationBar.querySelector('[data-page-step="prev"]');
  var next = paginationBar && paginationBar.querySelector('[data-page-step="next"]');
  var empty = document.getElementById('source-empty');
  var records = Array.prototype.slice.call(document.querySelectorAll('#source-records .source-card'));
  if (!input || !records.length) return;

  var query = (params.get('q') || '').trim();
  input.value = query;
  var current = Math.max(1, Number(params.get('page')) || 1);
  var filtered = [];
  var totalPages = 1;

  function pageItems(page, total) {
    if (total <= 7) {
      var all = [];
      for (var i = 1; i <= total; i += 1) all.push(i);
      return all;
    }
    var items = [1];
    var left = Math.max(2, page - 1);
    var right = Math.min(total - 1, page + 1);
    if (page <= 3) { left = 2; right = 4; }
    if (page >= total - 2) { left = total - 3; right = total - 1; }
    if (left > 2) items.push('ellipsis');
    for (var p = left; p <= right; p += 1) items.push(p);
    if (right < total - 1) items.push('ellipsis');
    items.push(total);
    return items;
  }

  function renderNumbers() {
    if (!numbers) return;
    numbers.innerHTML = '';
    pageItems(current, totalPages).forEach(function (item) {
      if (item === 'ellipsis') {
        var span = document.createElement('span');
        span.className = 'page-ellipsis';
        span.textContent = '…';
        span.setAttribute('aria-hidden', 'true');
        numbers.appendChild(span);
        return;
      }
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'page-num';
      button.textContent = String(item);
      button.setAttribute('aria-label', 'Página ' + item);
      if (item === current) button.setAttribute('aria-current', 'page');
      button.addEventListener('click', function () { go(item); });
      numbers.appendChild(button);
    });
  }

  function syncUrl() {
    var url = new URL(window.location.href);
    var value = input.value.trim();
    if (value) url.searchParams.set('q', value);
    else url.searchParams.delete('q');
    if (current > 1) url.searchParams.set('page', String(current));
    else url.searchParams.delete('page');
    url.searchParams.delete('deck');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  }

  function apply() {
    var value = input.value.trim().toLowerCase();
    filtered = records.filter(function (record) {
      return !value || (record.getAttribute('data-search') || '').indexOf(value) !== -1;
    });
    var total = filtered.length;
    totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (current > totalPages) current = totalPages;
    var start = (current - 1) * PAGE_SIZE;
    var end = Math.min(start + PAGE_SIZE, total);

    records.forEach(function (record) { record.hidden = true; });
    filtered.slice(start, end).forEach(function (record) { record.hidden = false; });

    if (count) {
      count.textContent = value
        ? total + ' de ' + records.length + (total === 1 ? ' fuente' : ' fuentes')
        : total + (total === 1 ? ' fuente' : ' fuentes');
    }
    if (range) {
      range.textContent = total
        ? (start + 1) + '–' + end + ' de ' + total + (total === 1 ? ' fuente' : ' fuentes')
        : '0 fuentes';
    }
    if (empty) empty.hidden = total !== 0;
    if (paginationBar) paginationBar.hidden = total <= PAGE_SIZE;
    if (prev) prev.disabled = current <= 1;
    if (next) next.disabled = current >= totalPages;
    renderNumbers();
  }

  function scrollToResults() {
    var target = document.getElementById('source-records');
    if (!target) return;
    var top = target.getBoundingClientRect().top + window.scrollY - 100;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
  }

  function go(page) {
    if (page < 1 || page > totalPages || page === current) return;
    current = page;
    apply();
    syncUrl();
    scrollToResults();
  }

  input.addEventListener('input', function () {
    current = 1;
    apply();
    syncUrl();
  });
  if (prev) prev.addEventListener('click', function () { go(current - 1); });
  if (next) next.addEventListener('click', function () { go(current + 1); });

  apply();
  syncUrl();
})();
</script>`;
}

function tocScript() {
  return `<script>
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.docs-toc a[href^="#"]'));
  var sections = links
    .map(function (link) { return document.getElementById(link.getAttribute('href').slice(1)); })
    .filter(Boolean);
  if (!links.length || !sections.length) return;
  var ticking = false;
  function setActive() {
    ticking = false;
    var line = window.scrollY + 140;
    var current = sections[0];
    for (var i = 0; i < sections.length; i += 1) {
      if (sections[i].getBoundingClientRect().top + window.scrollY <= line) current = sections[i];
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    links.forEach(function (link) {
      var section = document.getElementById(link.getAttribute('href').slice(1));
      var active = Boolean(section && section === current);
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
  window.addEventListener('load', setActive);
  links.forEach(function (link) {
    link.addEventListener('click', function () { window.setTimeout(setActive, 80); });
  });
  setActive();
})();
</script>`;
}

/* ------------------------------------------------------------------ */
/* Construcción                                                        */
/* ------------------------------------------------------------------ */

export function buildSources({ decks, outDir }) {
  const entries = [];
  const live = latestLiveFromDecks(decks);

  rmSync(join(outDir, 'fuentes'), { recursive: true, force: true });

  for (const deck of decks) {
    const specSources = Array.isArray(deck.spec && deck.spec.sources) ? deck.spec.sources : [];
    const fuentesFile = join(deck.dir, 'FUENTES.md');
    let archive = null;

    if (specSources.length) {
      archive = { kind: 'structured', sources: specSources.map((source) => ({ ...source })) };
    } else if (existsSync(fuentesFile)) {
      const parsed = parseFuentes(readFileSync(fuentesFile, 'utf8'));
      if (parsed.sections.length) archive = { kind: 'markdown', ...parsed };
    }

    if (!archive) continue;
    entries.push({ deck, archive });
  }

  for (const entry of entries) {
    const { deck, archive } = entry;
    const dir = join(outDir, 'fuentes', deck.folder);
    writeFile(
      join(dir, 'index.html'),
      archive.kind === 'markdown'
        ? markdownDetailPage(entry, entries, live)
        : structuredDetailPage(entry, entries, live)
    );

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
            links: archive.links || 0,
            sections: archive.sections.map((section) => ({
              title: section.title,
              heading: section.heading,
              subtitle: section.subtitle,
              anchor: section.anchor,
              markdown: section.markdown,
            })),
          };
    writeFile(join(outDir, 'fuentes', `${deck.folder}.json`), `${JSON.stringify(json, null, 2)}\n`);
  }

  writeFile(join(outDir, 'fuentes', 'index.html'), indexPage(entries, live));

  return new Map(
    entries.map(({ deck, archive }) => [
      deck.folder,
      {
        href: `fuentes/${deck.folder}/index.html`,
        count: archive.kind === 'markdown' ? archive.sections.length : archive.sources.length,
        links: archive.kind === 'markdown' ? archive.links || 0 : archive.sources.filter((s) => s.url).length,
        kind: archive.kind,
      },
    ])
  );
}
