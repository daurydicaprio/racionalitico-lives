/**
 * Archivo público de fuentes.
 *
 * Genera `/fuentes/` como archivo único de fuentes a partir de dos formatos:
 *   - `deck.json → sources[]` para los decks generados (índice unificado).
 *   - `FUENTES.md` para el deck canónico 001 (documento temático propio).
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
  main {
    max-width: 1040px;
    margin: 0 auto;
    padding: 48px 24px 120px;
  }
  .live-note {
    display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px;
    margin: 0 0 28px; color: var(--muted);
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

  .index-head { margin: 0 0 42px; }
  .index-head h1,
  .detail-head h1 {
    margin: 0; font-weight: 800; line-height: .98;
    letter-spacing: -.045em; text-wrap: balance;
  }
  .index-head h1 { max-width: 12ch; font-size: clamp(2.6rem, 5.2vw, 4.2rem); }
  .lead {
    margin: 20px 0 0; max-width: 62ch; color: var(--muted);
    font-size: clamp(1.02rem, 1.25vw, 1.12rem); line-height: 1.65; text-wrap: pretty;
  }
  .back-link { margin: 0 0 28px; }
  .back-link a {
    color: var(--muted); font-size: .92rem; font-weight: 600;
    text-decoration: underline; text-decoration-color: var(--line-strong);
    text-underline-offset: 4px; transition: color .2s ease;
  }
  .back-link a:hover { color: var(--text); }

  .archive-list { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
  .archive-list li { border-bottom: 1px solid var(--line); }
  .archive-row {
    display: grid; grid-template-columns: 54px minmax(0, 1fr);
    align-items: baseline; gap: 18px;
    padding: 24px 8px; text-decoration: none;
    transition: background-color .18s ease, padding .18s ease;
  }
  .archive-row:hover { padding-left: 16px; padding-right: 16px; background: var(--surface); }
  .archive-num {
    color: var(--muted); font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .92rem; font-variant-numeric: tabular-nums;
  }
  .archive-main { min-width: 0; }
  .archive-main h2 {
    margin: 0; color: var(--text);
    font-size: clamp(1.25rem, 2vw, 1.55rem); font-weight: 720;
    line-height: 1.2; letter-spacing: -.025em;
  }
  .archive-meta {
    display: block; margin: 7px 0 0; color: var(--muted);
    font-size: .92rem; line-height: 1.45; font-variant-numeric: tabular-nums;
  }
  .empty { padding: 40px 0; color: var(--muted); font-size: 1rem; }

  .detail-head {
    display: grid; grid-template-columns: minmax(0, 1fr) auto;
    align-items: end; gap: 32px;
    padding-bottom: 34px; border-bottom: 1px solid var(--line);
    margin-bottom: 44px;
  }
  .detail-num {
    margin: 0 0 14px; color: var(--muted); font-size: .92rem; font-weight: 600;
  }
  .detail-head h1 { max-width: 22ch; font-size: clamp(2.15rem, 4.4vw, 3.45rem); }
  .detail-meta {
    margin: 16px 0 0; color: var(--muted);
    font-size: .92rem; line-height: 1.5; font-variant-numeric: tabular-nums;
  }
  .detail-actions { display: flex; flex-wrap: wrap; gap: 10px; }

  .detail-content { max-width: 880px; }
  .index-meta {
    display: flex; flex-wrap: wrap; gap: 6px 20px;
    margin: 18px 0 0; color: var(--muted);
    font-size: .92rem; font-variant-numeric: tabular-nums;
  }
  .archive-tools {
    display: flex; flex-wrap: wrap; align-items: center;
    justify-content: space-between; gap: 14px;
    margin: 0 0 16px;
  }
  .search-field { flex: 1 1 280px; max-width: 440px; }
  .search-field input {
    width: 100%; padding: 12px 14px;
    border: 1px solid var(--line-strong); border-radius: 8px;
    background: var(--surface); color: var(--text);
    font: inherit; font-size: .95rem;
  }
  .search-field input::placeholder { color: var(--muted); opacity: .8; }
  .search-field input:focus { outline: 2px solid var(--focus); outline-offset: 2px; }
  .archive-count {
    margin: 0; color: var(--muted);
    font-size: .9rem; font-variant-numeric: tabular-nums;
  }
  .archive-filter-note {
    margin: 0 0 22px; color: var(--muted); font-size: .92rem; line-height: 1.5;
  }
  .archive-filter-note a {
    color: var(--text); font-weight: 600; text-decoration: underline;
    text-decoration-color: var(--line-strong); text-underline-offset: 3px;
  }
  .archive-filter-note a:hover { color: var(--accent-text); }
  .archive-doc {
    display: flex; flex-wrap: wrap; align-items: baseline;
    justify-content: space-between; gap: 8px 20px;
    margin: 0 0 34px; padding: 18px 20px;
    border: 1px solid var(--line); border-radius: 10px;
    background: var(--surface); font-size: .95rem; line-height: 1.55;
  }
  .archive-doc p { margin: 0; max-width: 64ch; color: var(--muted); }
  .archive-doc strong { color: var(--text); font-weight: 700; }
  .archive-doc a {
    color: var(--accent-text); font-weight: 650;
    text-decoration: underline; text-underline-offset: 3px; white-space: nowrap;
  }
  .archive-doc a:hover { color: var(--text); }

  .section-toc {
    margin: 0 0 48px; padding: 24px 28px;
    background: var(--surface); border: 1px solid var(--line); border-radius: 12px;
  }
  .section-toc h2 {
    margin: 0 0 14px; font-size: 1.02rem; font-weight: 700; letter-spacing: -.01em;
  }
  .section-toc ol { margin: 0; padding: 0; list-style: none; }
  .section-toc li { margin: 10px 0; }
  .section-toc a {
    display: grid; grid-template-columns: 44px minmax(0, 1fr);
    align-items: baseline; gap: 4px 8px;
    color: var(--text); font-size: .98rem; font-weight: 600;
    line-height: 1.4; text-decoration: none; transition: color .18s ease;
  }
  .section-toc a:hover,
  .section-toc a.is-active { color: var(--accent-text); }
  .section-toc-num {
    color: var(--muted); font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .84rem; font-weight: 500; font-variant-numeric: tabular-nums;
  }
  .section-toc-org { display: block; margin-top: 2px; color: var(--muted); font-size: .88rem; font-weight: 400; }

  .doc-intro {
    margin: 0 0 48px; padding: 26px 30px;
    background: var(--surface); border: 1px solid var(--line); border-radius: 12px;
  }
  .doc-intro > :last-child { margin-bottom: 0; }
  .doc-section {
    padding-top: 44px; border-top: 1px solid var(--line);
  }
  .doc-section + .doc-section { margin-top: 44px; }
  .doc-section h2 {
    margin: 0; font-size: clamp(1.55rem, 2.6vw, 2rem);
    line-height: 1.12; letter-spacing: -.03em; text-wrap: balance;
  }
  .doc-num {
    display: inline-block; margin-right: 8px; color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .66em; font-weight: 500; vertical-align: .18em;
  }
  .section-org { margin: 9px 0 0; color: var(--muted); font-size: .96rem; line-height: 1.45; }

  .prose { margin-top: 22px; font-size: 1rem; line-height: 1.7; }
  .prose p { margin: 0 0 17px; max-width: 72ch; text-wrap: pretty; }
  .prose h3 {
    margin: 32px 0 12px; color: var(--text);
    font-size: 1.06rem; font-weight: 700; letter-spacing: -.01em;
  }
  .prose h3:first-child { margin-top: 0; }
  .prose ul, .prose ol { margin: 0 0 20px; padding-left: 24px; }
  .prose li { margin: 8px 0; max-width: 72ch; }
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
    font-size: .93rem; line-height: 1.5; font-variant-numeric: tabular-nums;
  }
  th, td {
    padding: 12px 16px; text-align: left; vertical-align: top;
    border-bottom: 1px solid var(--line);
  }
  th {
    position: sticky; top: 0; z-index: 1;
    background: var(--surface-2); color: var(--muted);
    font-size: .84rem; font-weight: 700; white-space: nowrap;
  }
  tbody tr:last-child td { border-bottom: 0; }
  tbody tr:hover td { background: color-mix(in srgb, var(--surface-2) 55%, transparent); }
  td:first-child { font-weight: 600; }

  .records { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
  .record { padding: 30px 0; border-bottom: 1px solid var(--line); }
  .record-body { min-width: 0; }
  .record-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; margin-bottom: 8px; }
  .record-org { color: var(--muted); font-size: .9rem; font-weight: 650; }
  .record-conf {
    padding: 2px 7px; border: 1px solid var(--line-strong); border-radius: 5px;
    color: var(--muted); font-size: .78rem; font-weight: 700; line-height: 1.3;
  }
  .record-title {
    margin: 0 0 10px; font-size: clamp(1.15rem, 1.9vw, 1.35rem);
    font-weight: 720; line-height: 1.35; letter-spacing: -.015em;
    text-wrap: pretty; overflow-wrap: anywhere;
  }
  .record-url {
    display: block; color: var(--accent-text); font-size: .92rem; font-weight: 600;
    line-height: 1.5; text-decoration: none; overflow-wrap: anywhere;
  }
  .record-url:hover { text-decoration: underline; text-underline-offset: 3px; }
  .record-fields {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 14px 24px; margin: 18px 0 0; padding-top: 16px;
    border-top: 1px solid var(--line);
  }
  .record-fields dt { color: var(--muted); font-size: .82rem; font-weight: 600; }
  .record-fields dd { margin: 4px 0 0; font-size: .94rem; line-height: 1.5; }
  .record-fields dd a {
    color: var(--accent-text); font-weight: 650; text-decoration: none;
    font-variant-numeric: tabular-nums;
  }
  .record-fields dd a:hover { text-decoration: underline; text-underline-offset: 3px; }
  .record-formula, .record-note {
    margin: 14px 0 0; color: var(--muted); font-size: .96rem; line-height: 1.65;
    overflow-wrap: anywhere;
  }
  .record-formula {
    padding: 12px 14px; border-radius: 8px; background: var(--surface);
    font-size: .9rem; overflow-wrap: anywhere;
  }

  @media (max-width: 820px) {
    main { padding: 34px 20px 88px; }
    .detail-head { grid-template-columns: 1fr; align-items: start; gap: 24px; }
    .detail-actions { width: 100%; }
  }
  @media (max-width: 620px) {
    main { padding: 28px 16px 72px; }
    .index-head h1 { font-size: clamp(2.35rem, 11vw, 3.2rem); }
    .detail-head h1 { font-size: clamp(2rem, 10vw, 2.75rem); }
    .doc-intro, .section-toc { padding: 20px; }
    .archive-row { grid-template-columns: 42px minmax(0, 1fr); gap: 12px; padding: 20px 4px; }
    .record { padding: 24px 0; }
    table { min-width: 0; font-size: .88rem; }
    th, td { padding: 10px 10px; }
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
/* Índice unificado                                                    */
/* ------------------------------------------------------------------ */

function fieldValue(value) {
  if (!value) return '';
  const text = String(value).trim();
  return text && text !== '—' ? text : '';
}

function sourceRecord(source) {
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
  const decks = Array.isArray(source.decks) ? source.decks : [];
  const deckLinks = decks
    .map(
      (deck) =>
        `<a href="../decks/${attr(deck.folder)}/${attr(deck.htmlName)}" title="${attr(
          `Abrir ${deck.title}`
        )}">${esc(deck.number)}</a>`
    )
    .join(' · ');
  const org = source.org || source.id;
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
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  const formula = fieldValue(source.formula);
  const notes = fieldValue(source.notes);
  return `<li class="record" id="src-${attr(slugify(source.key || source.id || source.title))}" data-decks="${attr(
    decks.map((deck) => deck.folder).join(' ')
  )}" data-search="${attr(search)}">
    <div class="record-body">
      <div class="record-head">
        <span class="record-org">${esc(org)}</span>
        ${
          source.confidence
            ? `<span class="record-conf" title="Confianza de la fuente">Confianza ${esc(source.confidence)}</span>`
            : ''
        }
      </div>
      <h2 class="record-title">${esc(source.title || source.id)}</h2>
      ${
        source.url
          ? `<a class="record-url" href="${attr(source.url)}" target="_blank" rel="noopener noreferrer">${esc(
              source.url.replace(/^https?:\/\//, '')
            )}</a>`
          : ''
      }
      ${
        fields.length || deckLinks
          ? `<dl class="record-fields">${fields
              .map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`)
              .join('')}${
              deckLinks ? `<div><dt>Presentaciones</dt><dd>${deckLinks}</dd></div>` : ''
            }</dl>`
          : ''
      }
      ${formula ? `<p class="record-formula">${esc(formula)}</p>` : ''}
      ${notes ? `<p class="record-note">${esc(notes)}</p>` : ''}
    </div>
  </li>`;
}

function archiveScript(deckTitles) {
  const map = JSON.stringify(deckTitles).replace(/</g, '\\u003c');
  return `<script>
(function () {
  var DECK_TITLES = ${map};
  var input = document.getElementById('source-search');
  var count = document.getElementById('source-count');
  var note = document.getElementById('deck-filter-note');
  var noteLabel = document.getElementById('deck-filter-label');
  var empty = document.getElementById('source-empty');
  var records = Array.prototype.slice.call(document.querySelectorAll('#source-records .record'));
  if (!input || !records.length) return;

  var params = new URLSearchParams(window.location.search);
  var deckFilter = params.get('deck') || '';
  if (!Object.prototype.hasOwnProperty.call(DECK_TITLES, deckFilter)) deckFilter = '';

  function apply() {
    var query = input.value.trim().toLowerCase();
    var shown = 0;
    records.forEach(function (record) {
      var decks = ' ' + (record.getAttribute('data-decks') || '') + ' ';
      var matchesDeck = !deckFilter || decks.indexOf(' ' + deckFilter + ' ') !== -1;
      var matchesQuery = !query || (record.getAttribute('data-search') || '').indexOf(query) !== -1;
      var visible = matchesDeck && matchesQuery;
      record.hidden = !visible;
      if (visible) shown += 1;
    });
    if (count) count.textContent = shown + (shown === 1 ? ' fuente' : ' fuentes');
    if (empty) empty.hidden = shown !== 0;
    if (note && noteLabel) {
      if (deckFilter) {
        note.hidden = false;
        noteLabel.textContent = 'Mostrando solo las fuentes de ' + DECK_TITLES[deckFilter] + '.';
      } else {
        note.hidden = true;
        noteLabel.textContent = '';
      }
    }
  }
  input.addEventListener('input', apply);
  apply();
})();
</script>`;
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

/* ------------------------------------------------------------------ */
/* Documento temático (FUENTES.md, deck canónico 001)                  */
/* ------------------------------------------------------------------ */

function tocMarkdown(sections) {
  return `<ol>
      ${sections
        .map(
          (section, index) =>
            `<li><a href="#${attr(section.anchor)}"><span class="section-toc-num">${esc(
              section.number || pad2(index + 1)
            )}</span><span>${esc(section.heading)}${
              section.subtitle
                ? `<span class="section-toc-org">${esc(section.subtitle)}</span>`
                : ''
            }</span></a></li>`
        )
        .join('\n      ')}
    </ol>`;
}

function tocScript() {
  return `<script>
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.section-toc a[href^="#"]'));
  var sections = links
    .map(function (link) { return document.getElementById(link.getAttribute('href').slice(1)); })
    .filter(Boolean);
  if (!links.length || !sections.length) return;
  var ticking = false;
  function setActive() {
    ticking = false;
    var line = window.scrollY + 136;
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

function detailPage(deck, archive, live) {
  const title = deckTitle(deck);
  const jsonHref = `../${deck.folder}.json`;
  const htmlName = basename(deck.htmlFile || deck.html || '');
  const deckHref = `../../decks/${deck.folder}/${htmlName}`;
  const count = archive.sections.length;
  const updatedIso = (deck.meta && deck.meta.updated) || null;
  const updated = formatDate(updatedIso);
  const period = deck.meta && deck.meta.period;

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
    body: `<main id="contenido">
  ${liveNote(live)}
  <p class="back-link"><a href="../index.html">Todas las fuentes</a></p>
  <header class="detail-head">
    <div>
      <p class="detail-num">Documento temático · ${count} secciones</p>
      <h1>${esc(title)}</h1>
      <p class="detail-meta">${period ? `${esc(period)} · ` : ''}Actualizado ${esc(updated || 'sin fecha')}</p>
    </div>
    <div class="detail-actions">
      <a class="btn btn--primary" href="${attr(deckHref)}">Abrir presentación</a>
      <a class="btn" href="${attr(jsonHref)}" download>Descargar JSON</a>
    </div>
  </header>
  <div class="detail-content">
    <nav class="section-toc" aria-labelledby="toc-title">
      <h2 id="toc-title">Secciones</h2>
      ${tocMarkdown(archive.sections)}
    </nav>
    ${archive.intro ? `<div class="doc-intro prose">${markdownToHtml(archive.intro)}</div>` : ''}
    ${sections}
  </div>
</main>`,
  });
}

/* ------------------------------------------------------------------ */
/* Archivo unificado                                                   */
/* ------------------------------------------------------------------ */

function indexPage(entries, live) {
  const structured = entries.filter((entry) => entry.archive.kind === 'structured');
  const markdownDocs = entries.filter((entry) => entry.archive.kind === 'markdown');

  const grouped = new Map();
  for (const entry of structured) {
    const deck = entry.deck;
    const htmlName = basename(deck.htmlFile || deck.html || '');
    for (const source of entry.archive.sources) {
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
      record.decks.push({
        number: deck.number,
        title: deckTitle(deck),
        folder: deck.folder,
        htmlName,
      });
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

  const updatedIso = entries
    .map((entry) => entry.deck.meta && entry.deck.meta.updated)
    .filter(Boolean)
    .sort()
    .pop();
  const updated = updatedIso || null;

  const docs = markdownDocs
    .map((entry) => {
      const title = deckTitle(entry.deck);
      return `<div class="archive-doc">
    <p><strong>${esc(title)}</strong> tiene un archivo temático propio con ${entry.archive.sections.length} secciones, tablas y criterios de cálculo.</p>
    <a href="${attr(entry.deck.folder)}/index.html">Abrir el documento temático</a>
  </div>`;
    })
    .join('\n  ');

  const records = allSources.length
    ? allSources.map((source) => sourceRecord(source)).join('\n    ')
    : '<li class="empty">Todavía no hay fuentes publicadas.</li>';

  const deckTitles = Object.fromEntries(entries.map((entry) => [entry.deck.folder, deckTitle(entry.deck)]));

  return page({
    title: 'Fuentes — Racionalítico',
    description: 'Archivo de fuentes, períodos, cortes y cálculos de las presentaciones de Racionalítico.',
    canonical: `${SITE_URL}/fuentes/`,
    depth: 1,
    latest: updated,
    script: archiveScript(deckTitles),
    body: `<main id="contenido">
  ${liveNote(live)}
  <header class="index-head">
    <h1>Fuentes</h1>
    <p class="lead">Documentos, series y cálculos que respaldan cada presentación. Cada ficha indica institución, período, corte, fecha de acceso y en qué presentaciones se usó.</p>
    <p class="index-meta">
      <span>${allSources.length} fuentes</span>
      <span>${structured.length} presentaciones</span>
      <span>Actualizado ${esc(formatDate(updated) || 'sin fecha')}</span>
    </p>
  </header>
  <div class="archive-tools">
    <label class="search-field">
      <span class="sr-only">Buscar en las fuentes</span>
      <input type="search" id="source-search" placeholder="Buscar por institución, título o tema" autocomplete="off" />
    </label>
    <p class="archive-count" id="source-count">${allSources.length} fuentes</p>
  </div>
  <p class="archive-filter-note" id="deck-filter-note" hidden><span id="deck-filter-label"></span> <a href="index.html">Ver todas las fuentes</a></p>
  ${docs}
  <ol class="records" id="source-records">
    ${records}
  </ol>
  <p class="empty" id="source-empty" hidden>No hay fuentes que coincidan con la búsqueda.</p>
</main>`,
  });
}

function redirectPage(deck, folder) {
  const title = deckTitle(deck);
  const target = `../index.html?deck=${encodeURIComponent(folder)}`;
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Fuentes — ${esc(title)}</title>
<meta http-equiv="refresh" content="0; url=${attr(target)}" />
<link rel="canonical" href="${attr(`${SITE_URL}/fuentes/${folder}/`)}" />
<meta name="robots" content="noindex" />
</head>
<body>
<p>Las fuentes de ${esc(title)} están en el <a href="${attr(target)}">archivo de fuentes</a>.</p>
</body>
</html>
`;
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

    const dir = join(outDir, 'fuentes', deck.folder);
    writeFile(
      join(dir, 'index.html'),
      archive.kind === 'markdown' ? detailPage(deck, archive, live) : redirectPage(deck, deck.folder)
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

    entries.push({ deck, archive });
  }

  writeFile(join(outDir, 'fuentes', 'index.html'), indexPage(entries, live));

  return new Map(
    entries.map(({ deck, archive }) => [
      deck.folder,
      {
        href:
          archive.kind === 'markdown'
            ? `fuentes/${deck.folder}/index.html`
            : `fuentes/index.html?deck=${deck.folder}`,
        count: archive.kind === 'markdown' ? archive.sections.length : archive.sources.length,
        links: archive.kind === 'markdown' ? archive.links || 0 : archive.sources.filter((s) => s.url).length,
        kind: archive.kind,
      },
    ])
  );
}
