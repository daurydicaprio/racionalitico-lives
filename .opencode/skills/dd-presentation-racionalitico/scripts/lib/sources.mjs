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
      return `<a href="${attr(url)}">${label}</a>`;
    })
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => `<a href="${attr(url)}">${label}</a>`)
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
    const uses = /^\*\*Usos en el deck:\*\*\s*(.+)$/.exec(line);
    if (uses && current) {
      current.slides = (uses[1].match(/\d+/g) || []).map(Number);
      continue;
    }
    if (!seenHeading) intro.push(line);
    else if (current) current.markdown.push(line);
  }

  return {
    intro: intro.join('\n').trim(),
    sections: sections.map((section) => ({
      ...section,
      markdown: section.markdown.join('\n').trim(),
    })),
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
    --accent: #E52421; --accent-text: #F04A47; --radius: 14px; --max: 1080px;
  }
  html[data-theme="light"] {
    color-scheme: light;
    --bg: #F5F3ED; --surface: #FBFAF6; --surface-2: #EEECE5;
    --text: #131315; --muted: #68686F; --line: #E0DDD4; --line-strong: #C9C5BA;
    --accent: #E52421; --accent-text: #D61F1C;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; scroll-padding-top: 88px; }
  body {
    margin: 0; background: var(--bg); color: var(--text);
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased; line-height: 1.55;
  }
  a { color: inherit; }
  img { display: block; max-width: 100%; }
  ::selection { background: var(--accent); color: #fff; }
  :focus-visible { outline: 2px solid var(--accent-text); outline-offset: 3px; }
  .site-header {
    position: sticky; top: 0; z-index: 20; padding: 14px 20px;
    background: color-mix(in srgb, var(--bg) 82%, transparent);
    backdrop-filter: blur(16px) saturate(140%);
    -webkit-backdrop-filter: blur(16px) saturate(140%);
    border-bottom: 1px solid var(--line);
  }
  .header-inner {
    max-width: var(--max); margin: 0 auto;
    display: flex; align-items: center; justify-content: space-between; gap: 20px;
  }
  .brand img { height: 28px; width: auto; }
  .brand .logo-light { display: none; }
  html[data-theme="light"] .brand .logo-dark { display: none; }
  html[data-theme="light"] .brand .logo-light { display: block; }
  .nav { display: flex; align-items: center; gap: 6px; }
  .nav a {
    padding: 9px 14px; border-radius: 8px; text-decoration: none;
    font-size: .84rem; font-weight: 650; line-height: 1;
    background: color-mix(in srgb, var(--text) 8%, transparent);
    white-space: nowrap;
  }
  .nav a:hover { background: var(--accent); color: #fff; }
  .nav a[aria-current="page"] { color: var(--accent-text); }
  .theme-toggle {
    width: 32px; height: 32px; display: grid; place-items: center;
    border: 1px solid var(--line); border-radius: 50%;
    background: transparent; color: var(--muted); cursor: pointer;
  }
  .theme-toggle:hover { border-color: var(--line-strong); color: var(--text); }
  .theme-toggle svg { width: 15px; height: 15px; }
  html[data-theme="dark"] .icon-moon { display: none; }
  html[data-theme="light"] .icon-sun { display: none; }
  main { max-width: var(--max); margin: 0 auto; padding: 48px 20px 96px; }
  .hero { padding: 16px 0 36px; }
  .eyebrow {
    margin: 0 0 14px; color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .78rem; letter-spacing: .08em; text-transform: uppercase;
  }
  .hero h1 {
    margin: 0; max-width: 20ch; font-size: clamp(2rem, 5vw, 3.4rem);
    font-weight: 800; line-height: 1.02; letter-spacing: -.045em; text-wrap: balance;
  }
  .hero p {
    margin: 16px 0 0; max-width: 62ch; color: var(--muted);
    font-size: clamp(.98rem, 1.2vw, 1.08rem); text-wrap: pretty;
  }
  .actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }
  .btn {
    display: inline-flex; align-items: center; gap: .45em;
    padding: 10px 16px; border-radius: 999px; text-decoration: none;
    border: 1px solid var(--line-strong); color: var(--text);
    font-size: .88rem; font-weight: 650; line-height: 1;
  }
  .btn--primary { background: var(--accent); border-color: var(--accent); color: #fff; }
  .btn:hover { border-color: var(--accent-text); color: var(--accent-text); }
  .btn--primary:hover { color: #fff; background: var(--accent-text); border-color: var(--accent-text); }
  .meta-line {
    display: flex; flex-wrap: wrap; gap: 8px 18px; margin-top: 18px;
    color: var(--muted); font-size: .84rem;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
  }
  .layout { display: grid; grid-template-columns: 230px minmax(0, 1fr); gap: 48px; align-items: start; }
  .toc {
    position: sticky; top: 88px; max-height: calc(100vh - 108px); overflow: auto;
    padding-right: 12px;
  }
  .toc h2 {
    margin: 0 0 12px; color: var(--muted);
    font-size: .74rem; letter-spacing: .1em; text-transform: uppercase;
  }
  .toc ol { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; }
  .toc a {
    color: var(--muted); text-decoration: none; font-size: .84rem; line-height: 1.35;
  }
  .toc a:hover { color: var(--text); }
  .content { min-width: 0; }
  .content > p { margin: 0 0 16px; max-width: 74ch; }
  .content h2 {
    margin: 44px 0 14px; font-size: clamp(1.3rem, 2.4vw, 1.8rem);
    line-height: 1.15; letter-spacing: -.03em; scroll-margin-top: 88px;
  }
  .content h2:first-child { margin-top: 0; }
  .content h3 {
    margin: 28px 0 10px; font-size: 1.06rem; line-height: 1.25; letter-spacing: -.01em;
  }
  .content p { margin: 0 0 14px; max-width: 74ch; }
  .content ul, .content ol { margin: 0 0 16px; padding-left: 22px; }
  .content li { margin: 5px 0; max-width: 72ch; }
  .content a { color: var(--accent-text); text-decoration: underline; text-underline-offset: 3px; word-break: break-word; }
  .content code {
    padding: 2px 5px; border-radius: 5px; background: var(--surface-2);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .86em; word-break: break-word;
  }
  .content strong { font-weight: 750; }
  .table-wrap { overflow-x: auto; margin: 0 0 20px; }
  table { border-collapse: collapse; width: 100%; font-size: .86rem; }
  th, td {
    padding: 8px 10px; text-align: left; vertical-align: top;
    border-bottom: 1px solid var(--line);
  }
  th {
    color: var(--muted); font-size: .75rem; text-transform: uppercase;
    letter-spacing: .04em; font-weight: 700; white-space: nowrap;
  }
  .source-list { display: grid; gap: 14px; }
  .source {
    padding: 20px 22px; border-radius: var(--radius); background: var(--surface);
  }
  .source-head {
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    margin-bottom: 6px;
  }
  .source-org {
    color: var(--accent-text); font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .78rem; font-weight: 800; letter-spacing: .03em;
  }
  .source-conf {
    flex: none; padding: 2px 7px; border-radius: 999px;
    border: 1px solid var(--line-strong); color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .72rem; font-weight: 700;
  }
  .source h3 { margin: 0; font-size: 1rem; line-height: 1.35; }
  .source-link {
    display: inline-block; margin-top: 8px; color: var(--accent-text);
    font-size: .82rem; text-decoration: underline; text-underline-offset: 3px;
    word-break: break-all;
  }
  .fields {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 10px 20px; margin: 14px 0 0;
  }
  .fields div { min-width: 0; }
  .fields dt {
    color: var(--muted); font-size: .7rem; font-weight: 700;
    letter-spacing: .06em; text-transform: uppercase;
  }
  .fields dd { margin: 2px 0 0; font-size: .86rem; line-height: 1.4; }
  .source-note {
    margin: 14px 0 0; padding-top: 12px; border-top: 1px solid var(--line);
    color: var(--muted); font-size: .84rem; line-height: 1.5;
  }
  .source-formula {
    margin: 10px 0 0; color: var(--text); font-size: .84rem;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace; line-height: 1.5;
  }
  .source-slides { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
  .source-slides a {
    padding: 4px 8px; border-radius: 6px; background: var(--surface-2);
    color: var(--muted); font-size: .74rem; text-decoration: none;
  }
  .source-slides a:hover { color: var(--text); }
  .deck-list { display: grid; gap: 14px; }
  .deck-row {
    display: flex; align-items: center; justify-content: space-between; gap: 20px;
    padding: 20px 22px; border-radius: var(--radius); background: var(--surface);
    text-decoration: none;
  }
  .deck-row:hover { background: var(--surface-2); }
  .deck-row h2 { margin: 0; font-size: 1.1rem; letter-spacing: -.02em; }
  .deck-row p { margin: 4px 0 0; color: var(--muted); font-size: .84rem; }
  .deck-row .count {
    flex: none; color: var(--accent-text);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .8rem; font-weight: 700; white-space: nowrap;
  }
  .empty { padding: 40px 0; color: var(--muted); }
  .site-footer { border-top: 1px solid var(--line); }
  .footer-inner {
    max-width: var(--max); margin: 0 auto; padding: 28px 20px 40px;
    display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px;
    color: var(--muted); font-size: .82rem;
  }
  .footer-inner a { color: var(--muted); text-underline-offset: 3px; }
  .footer-inner a:hover { color: var(--text); }
  @media (max-width: 820px) {
    .layout { grid-template-columns: 1fr; gap: 28px; }
    .toc { position: static; max-height: none; padding: 0; }
    .toc ol { grid-template-columns: 1fr 1fr; gap: 6px 18px; }
    main { padding-top: 32px; }
  }
  @media (max-width: 560px) {
    .site-header { padding: 10px 12px; }
    .nav a { padding: 8px 10px; font-size: .78rem; }
    .brand img { height: 24px; }
    .toc ol { grid-template-columns: 1fr; }
    .source { padding: 16px 16px; }
    .deck-row { flex-direction: column; align-items: flex-start; gap: 8px; }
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
<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="${root}index.html" aria-label="Racionalítico — presentaciones">
      <img class="logo-dark" src="${root}assets/brand/logo-white.png" alt="Racionalítico" />
      <img class="logo-light" src="${root}assets/brand/logo-black.png" alt="Racionalítico" />
    </a>
    <nav class="nav" aria-label="Navegación principal">
      <a href="${root}index.html">Presentaciones</a>
      <a href="${root}fuentes/"${current === 'fuentes' ? ' aria-current="page"' : ''}>Fuentes</a>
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
  if (!button) return;
  function label() {
    button.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
  }
  label();
  button.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('racionalitico-theme', next); } catch (err) { /* noop */ }
    label();
  });
})();
</script>
</body>
</html>
`;
}

/* ------------------------------------------------------------------ */
/* Detalle por deck                                                    */
/* ------------------------------------------------------------------ */

function sourceCard(source) {
  const fields = [
    ['Período', source.period],
    ['Corte', source.cut],
    ['Acceso', source.accessed],
    ['Unidad', source.unit],
    ['Geografía', source.geography],
  ].filter(([, value]) => value);
  const slides = Array.isArray(source.slides) ? source.slides.filter((n) => Number.isFinite(Number(n))) : [];
  return `<article class="source" id="src-${attr(slugify(source.id))}">
  <div class="source-head">
    <span class="source-org">${esc(source.org || source.id)}</span>
    ${source.confidence ? `<span class="source-conf" title="Confianza de la fuente">${esc(source.confidence)}</span>` : ''}
  </div>
  <h3>${esc(source.title || source.id)}</h3>
  ${source.url ? `<a class="source-link" href="${attr(source.url)}">${esc(source.url.replace(/^https?:\/\//, ''))}</a>` : ''}
  ${fields.length ? `<dl class="fields">${fields
    .map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`)
    .join('')}</dl>` : ''}
  ${source.formula ? `<p class="source-formula">${esc(source.formula)}</p>` : ''}
  ${source.notes ? `<p class="source-note">${esc(source.notes)}</p>` : ''}
  ${slides.length ? `<div class="source-slides">${slides
    .map((n) => `<a href="../../decks/${attr(source.folder)}/${attr(source.html)}#slide-${Number(n)}">Lámina ${Number(n)}</a>`)
    .join('')}</div>` : ''}
</article>`;
}

function detailPage(deck, archive) {
  const title = deckTitle(deck);
  const number = (deck.meta && deck.meta.number) || deck.number;
  const status = deckStatus(deck);
  const jsonHref = `../${deck.folder}.json`;
  const htmlName = basename(deck.htmlFile || deck.html || '');
  const deckHref = `../../decks/${deck.folder}/${htmlName}`;
  const count = archive.kind === 'markdown' ? archive.sections.length : archive.sources.length;
  const countLabel = archive.kind === 'markdown' ? `${count} secciones` : `${count} fuentes`;

  const toc =
    archive.kind === 'markdown'
      ? `<nav class="toc" aria-label="Secciones de fuentes">
    <h2>Secciones</h2>
    <ol>${archive.sections
      .map((section) => `<li><a href="#${attr(section.anchor)}">${esc(section.title)}</a></li>`)
      .join('')}</ol>
  </nav>`
      : '';

  const content =
    archive.kind === 'markdown'
      ? `${archive.intro ? `<div class="content-intro">${markdownToHtml(archive.intro)}</div>` : ''}
        ${archive.sections
          .map(
            (section) => `<section id="${attr(section.anchor)}">
          <h2>${esc(section.title)}</h2>
          ${section.slides && section.slides.length
            ? `<div class="source-slides">${section.slides
                .map(
                  (n) =>
                    `<a href="../../decks/${attr(deck.folder)}/${attr(htmlName)}#slide-${Number(n)}">Lámina ${Number(n)}</a>`
                )
                .join('')}</div>`
            : ''}
          ${markdownToHtml(section.markdown)}
        </section>`
          )
          .join('\n')}`
      : `<div class="source-list">
        ${archive.sources.map((source) => sourceCard({ ...source, folder: deck.folder, html: htmlName })).join('\n')}
      </div>`;

  return page({
    title: `Fuentes — ${title}`,
    description: `Fuentes y cálculos del deck ${title}. Cada cifra con su período, corte y enlace original.`,
    canonical: `${SITE_URL}/fuentes/${deck.folder}/`,
    depth: 2,
    body: `<main>
  <div class="hero">
    <p class="eyebrow">${esc(number)} · ${esc(status)}</p>
    <h1>${esc(title)}</h1>
    <p>Fuentes, cálculos y criterios detrás de cada cifra. Los enlaces abren el documento original; las notas explican qué se usó y cómo se derivó.</p>
    <div class="actions">
      <a class="btn btn--primary" href="${attr(deckHref)}">Abrir presentación</a>
      <a class="btn" href="${attr(jsonHref)}">Descargar JSON</a>
    </div>
    <div class="meta-line">
      <span>${esc(countLabel)}</span>
      <span>Actualizado ${esc(formatDate(deck.meta && deck.meta.updated) || 'sin fecha')}</span>
    </div>
  </div>
  <div class="layout">
    ${toc}
    <div class="content">
      ${content}
    </div>
  </div>
</main>`,
  });
}

function indexPage(decks) {
  const rows = decks.length
    ? decks
        .map((entry) => {
          const title = deckTitle(entry.deck);
          const count =
            entry.archive.kind === 'markdown'
              ? `${entry.archive.sections.length} secciones`
              : `${entry.archive.sources.length} fuentes`;
          return `<a class="deck-row" href="${attr(entry.deck.folder)}/">
  <div>
    <h2>${esc(title)}</h2>
    <p>${esc(entry.deck.number)} · ${esc(deckStatus(entry.deck))}${entry.deck.meta && entry.deck.meta.period ? ` · ${esc(entry.deck.meta.period)}` : ''}</p>
  </div>
  <span class="count">${esc(count)}</span>
</a>`;
        })
        .join('\n')
    : '<p class="empty">Todavía no hay decks con fuentes publicadas.</p>';

  return page({
    title: 'Fuentes — Racionalítico',
    description: 'Archivo público de fuentes y cálculos de las presentaciones de Racionalítico.',
    canonical: `${SITE_URL}/fuentes/`,
    depth: 1,
    body: `<main>
  <div class="hero">
    <p class="eyebrow">Archivo público</p>
    <h1>De dónde sale cada cifra.</h1>
    <p>El archivo de fuentes reúne los documentos, los períodos y los cálculos que respaldan cada presentación. Si un dato no está aquí, no debería estar en el deck.</p>
  </div>
  <div class="deck-list">
    ${rows}
  </div>
</main>`,
  });
}

/* ------------------------------------------------------------------ */
/* Construcción                                                        */
/* ------------------------------------------------------------------ */

export function buildSources({ decks, outDir }) {
  const entries = [];

  for (const deck of decks) {
    const specSources = Array.isArray(deck.spec && deck.spec.sources) ? deck.spec.sources : [];
    const fuentesFile = join(deck.dir, 'FUENTES.md');
    let archive = null;

    if (specSources.length) {
      archive = { kind: 'structured', sources: specSources };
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
        href: `fuentes/${deck.folder}/`,
        count: archive.kind === 'markdown' ? archive.sections.length : archive.sources.length,
        kind: archive.kind,
      },
    ])
  );
}
