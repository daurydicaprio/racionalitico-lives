#!/usr/bin/env node
/**
 * build-site.mjs — genera el índice de Cloudflare Pages y copia los decks.
 *
 * Uso:
 *   node build-site.mjs [--out public]
 *
 * Las miniaturas viven en `assets/thumbs/<deck>.webp` y se generan aparte con
 * `npm run thumbs:build`. Cloudflare Pages solo publica lo que ya existe en
 * el directorio de salida; no genera miniaturas durante el build.
 */

import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { listDecks } from './lib/decks.mjs';
import { attr, esc, projectRoot, rel } from './lib/util.mjs';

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

function emissionLabel(meta) {
  const emission = (meta && meta.emission) || {};
  if (emission.published) return `Emitido ${formatDate(emission.published) || 'fecha por confirmar'}`;
  if (emission.planned) return `Emisión prevista ${formatDate(emission.planned) || 'por confirmar'}`;
  return 'Emisión por confirmar';
}

function parseArgs(argv) {
  const opts = { out: join(projectRoot, 'public') };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--out') opts.out = resolve(argv[++i]);
    else if (argv[i].startsWith('--')) throw new Error(`Opción desconocida: ${argv[i]}`);
  }
  return opts;
}

function deckTitle(deck) {
  const raw = (deck.spec && (deck.spec.shortTitle || deck.title)) || deck.slug;
  return String(raw).replace(/^Racionalítico\s*[—–-]\s*/i, '');
}

function statusKey(meta) {
  const status = String((meta && meta.status) || 'draft');
  return /^[a-z-]+$/.test(status) ? status : 'draft';
}

function card(deck, { feature = false, hasThumb = false } = {}) {
  const meta = deck.meta || {};
  const title = deckTitle(deck);
  const href = `decks/${deck.folder}/${basename(deck.htmlFile)}`;
  const status = statusKey(meta);
  const statusLabel = STATUS[status] || status;
  const classes = ['deck-card', feature ? 'deck-card--feature' : ''].filter(Boolean).join(' ');
  const thumbRel = `assets/thumbs/${deck.folder}.webp`;
  const thumb = hasThumb
    ? `<img src="${attr(thumbRel)}" alt="" width="1200" height="675"${
        feature ? ' fetchpriority="high"' : ' loading="lazy"'
      } />`
    : `<span class="deck-fallback" aria-hidden="true">${esc(deck.number)}</span>`;
  const dateLabel = emissionLabel(meta);

  return `<article class="${classes}">
  <a class="deck-link" href="${attr(href)}" target="_blank" rel="noopener">
    <div class="deck-thumb${hasThumb ? '' : ' deck-thumb--fallback'}">
      ${thumb}
    </div>
    <div class="deck-body">
      <div class="deck-top">
        <span class="deck-num">${esc(deck.number)}</span>
        <span class="deck-status deck-status--${attr(status)}"><i aria-hidden="true"></i>${esc(
    statusLabel
  )}</span>
      </div>
      <h2>${esc(title)}</h2>
      <p class="deck-date">${esc(dateLabel)}</p>
      <span class="sr-only">Se abre en una pestaña nueva.</span>
    </div>
  </a>
</article>`;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const decks = listDecks();
  // El 000 es el deck de sistema: material interno, no se publica ni entra al índice.
  const visibleDecks = decks.filter((deck) => deck.number !== '000');
  const thumbsDir = join(projectRoot, 'assets', 'thumbs');
  const siteThumbsDir = join(opts.out, 'assets', 'thumbs');

  mkdirSync(opts.out, { recursive: true });
  mkdirSync(join(opts.out, 'assets', 'brand'), { recursive: true });
  mkdirSync(siteThumbsDir, { recursive: true });

  for (const file of ['logo-black.png', 'logo-white.png', 'isotipo-black-and-red.png']) {
    const source = join(projectRoot, 'assets', 'brand', file);
    if (existsSync(source)) copyFileSync(source, join(opts.out, 'assets', 'brand', file));
  }

  for (const deck of visibleDecks) {
    if (!existsSync(deck.htmlFile)) continue;
    const destDir = join(opts.out, 'decks', deck.folder);
    mkdirSync(destDir, { recursive: true });
    copyFileSync(deck.htmlFile, join(destDir, basename(deck.htmlFile)));
  }

  const hasThumb = new Map(
    visibleDecks.map((deck) => [deck.folder, existsSync(join(thumbsDir, `${deck.folder}.webp`))])
  );

  for (const deck of visibleDecks) {
    if (!hasThumb.get(deck.folder)) continue;
    copyFileSync(
      join(thumbsDir, `${deck.folder}.webp`),
      join(siteThumbsDir, `${deck.folder}.webp`)
    );
  }

  const feature = visibleDecks.find((deck) => deck.number === '001') || visibleDecks[0] || null;
  const rest = visibleDecks.filter((deck) => deck !== feature);
  const cards = [
    feature ? card(feature, { feature: true, hasThumb: hasThumb.get(feature.folder) }) : '',
    ...rest.map((deck) => card(deck, { hasThumb: hasThumb.get(deck.folder) })),
  ]
    .filter(Boolean)
    .join('\n');

  const latest =
    visibleDecks
      .map((deck) => deck.meta && deck.meta.updated)
      .filter(Boolean)
      .sort()
      .pop() || new Date().toISOString().slice(0, 10);

  const html = `<!doctype html>
<html lang="es" data-theme="dark">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Racionalítico — Presentaciones</title>
<meta name="description" content="Presentaciones live de Racionalítico sobre República Dominicana. Una idea por lámina. Cada cifra rastreable." />
<meta name="theme-color" content="#0C0C0E" media="(prefers-color-scheme: dark)" />
<meta name="theme-color" content="#F7F6F2" media="(prefers-color-scheme: light)" />
<link rel="icon" href="assets/brand/isotipo-black-and-red.png" />
<script>
  try {
    var saved = localStorage.getItem('racionalitico-theme');
    if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
  } catch (err) { /* almacenamiento no disponible */ }
</script>
<style>
  :root {
    color-scheme: dark;
    --bg: #0B0B0C;
    --surface: #121213;
    --surface-2: #171718;
    --text: #EDEDE9;
    --muted: #8F8F97;
    --line: #242426;
    --line-strong: #34343A;
    --accent: #B7564E;
    --focus: #C97B73;
    --radius: 14px;
    --max: 1240px;
  }
  html[data-theme="light"] {
    color-scheme: light;
    --bg: #F6F5F1;
    --surface: #FFFFFF;
    --surface-2: #EFEDE6;
    --text: #141416;
    --muted: #6A6A72;
    --line: #E2DFD6;
    --line-strong: #CFCBC0;
    --accent: #9E3F37;
    --focus: #9E3F37;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  a { color: inherit; }
  img { display: block; max-width: 100%; }
  ::selection { background: var(--accent); color: #fff; }
  :focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }

  .site-header {
    position: sticky;
    top: 0;
    z-index: 20;
    border-bottom: 1px solid var(--line);
    background: color-mix(in srgb, var(--bg) 88%, transparent);
    backdrop-filter: blur(14px);
  }
  .header-inner {
    max-width: var(--max);
    margin: 0 auto;
    padding: 14px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }
  .brand { display: inline-flex; align-items: center; text-decoration: none; }
  .brand img { height: 32px; width: auto; }
  .brand .logo-light { display: none; }
  html[data-theme="light"] .brand .logo-dark { display: none; }
  html[data-theme="light"] .brand .logo-light { display: block; }
  .nav { display: flex; align-items: center; gap: 6px; }
  .nav a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    border: 1px solid var(--line);
    border-radius: 999px;
    color: var(--muted);
    text-decoration: none;
    font-size: .82rem;
    font-weight: 600;
    letter-spacing: .01em;
    transition: border-color .2s ease, color .2s ease;
  }
  .nav a:hover { color: var(--text); border-color: var(--line-strong); }
  .nav a span { font-size: .9em; }
  .theme-toggle {
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
    border: 1px solid var(--line);
    border-radius: 50%;
    background: transparent;
    color: var(--muted);
    cursor: pointer;
    transition: border-color .2s ease, color .2s ease;
  }
  .theme-toggle:hover { border-color: var(--line-strong); color: var(--text); }
  .theme-toggle svg { width: 15px; height: 15px; }
  html[data-theme="dark"] .icon-moon { display: none; }
  html[data-theme="light"] .icon-sun { display: none; }

  .intro {
    max-width: 860px;
    margin: 0 auto;
    padding: clamp(56px, 9vw, 112px) 24px clamp(44px, 6vw, 72px);
    text-align: center;
  }
  .intro h1 {
    margin: 0 auto;
    max-width: 16ch;
    font-size: clamp(2.4rem, 5.6vw, 4.8rem);
    font-weight: 800;
    line-height: .96;
    letter-spacing: -.05em;
    text-wrap: balance;
  }
  .intro p {
    margin: 22px auto 0;
    max-width: 56ch;
    color: var(--muted);
    font-size: clamp(1rem, 1.25vw, 1.12rem);
    line-height: 1.6;
    text-wrap: pretty;
  }

  .deck-grid {
    max-width: var(--max);
    margin: 0 auto;
    padding: 0 24px 96px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(18px, 2vw, 26px);
  }
  .deck-card {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    overflow: hidden;
    transition: border-color .25s ease;
  }
  .deck-card:hover { border-color: var(--line-strong); }
  .deck-link {
    display: grid;
    grid-template-columns: minmax(0, 38%) minmax(0, 1fr);
    height: 100%;
    text-decoration: none;
  }
  .deck-thumb {
    position: relative;
    min-height: 148px;
    overflow: hidden;
    background: var(--surface-2);
  }
  .deck-thumb img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform .6s cubic-bezier(.22, 1, .36, 1);
  }
  .deck-card:hover .deck-thumb img { transform: scale(1.03); }
  .deck-thumb--fallback {
    display: grid;
    place-items: center;
  }
  .deck-fallback {
    font-size: clamp(3rem, 8vw, 6rem);
    font-weight: 800;
    letter-spacing: -.06em;
    color: var(--line);
  }
  .deck-body {
    min-width: 0;
    padding: 22px 24px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 10px;
  }
  .deck-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .deck-num {
    color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .74rem;
    font-weight: 600;
    letter-spacing: .12em;
  }
  .deck-status {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    color: var(--muted);
    font-size: .76rem;
    font-weight: 600;
    white-space: nowrap;
  }
  .deck-status i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    opacity: .45;
  }
  .deck-status--ready,
  .deck-status--published { color: var(--text); }
  .deck-status--ready i,
  .deck-status--published i { background: var(--accent); opacity: 1; }
  .deck-body h2 {
    margin: 0;
    font-size: clamp(1.15rem, 1.7vw, 1.45rem);
    font-weight: 700;
    line-height: 1.16;
    letter-spacing: -.025em;
    text-wrap: balance;
  }
  .deck-date {
    margin: 2px 0 0;
    color: var(--muted);
    font-size: .8rem;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }

  .deck-card--feature { grid-column: 1 / -1; }
  .deck-card--feature .deck-link {
    grid-template-columns: minmax(0, 1.2fr) minmax(300px, .8fr);
  }
  .deck-card--feature .deck-thumb { min-height: 360px; }
  .deck-card--feature .deck-body {
    padding: clamp(32px, 4vw, 56px);
    gap: 14px;
  }
  .deck-card--feature .deck-body h2 {
    font-size: clamp(2rem, 3.6vw, 3.2rem);
  }

  .site-footer {
    margin-top: 8px;
    border-top: 1px solid var(--line);
  }
  .footer-inner {
    max-width: var(--max);
    margin: 0 auto;
    padding: 40px 24px 48px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 32px;
  }
  .footer-statement {
    margin: 0;
    max-width: 38ch;
    color: var(--text);
    font-size: .95rem;
    line-height: 1.5;
    text-wrap: pretty;
  }
  .footer-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 14px;
  }
  .footer-links {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .site-footer a {
    color: var(--muted);
    font-size: .82rem;
    text-decoration: underline;
    text-decoration-color: var(--line-strong);
    text-underline-offset: 4px;
  }
  .site-footer a:hover { color: var(--text); text-decoration-color: currentColor; }
  .footer-meta {
    margin: 0;
    color: var(--muted);
    font-size: .78rem;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }

  @media (max-width: 900px) {
    .deck-grid { grid-template-columns: 1fr; }
    .deck-card--feature .deck-link { grid-template-columns: 1fr; }
    .deck-card--feature .deck-thumb { min-height: 240px; }
    .footer-inner { flex-direction: column; align-items: flex-start; }
    .footer-right { align-items: flex-start; }
  }
  @media (max-width: 860px) {
    .header-inner { padding: 12px 20px; }
    .brand img { height: 28px; }
    .intro { padding: 40px 20px 28px; }
    .deck-grid { padding: 0 20px 64px; }
    .deck-card--feature .deck-body { padding: 28px; }
    .footer-inner { padding: 32px 20px 40px; }
  }
  @media (max-width: 640px) {
    .deck-link { grid-template-columns: minmax(0, 36%) minmax(0, 1fr); }
    .deck-thumb { min-height: 124px; }
    .deck-body { padding: 16px 18px; gap: 8px; }
    .deck-body h2 { font-size: 1.05rem; }
    .deck-date { font-size: .76rem; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: .01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: .01ms !important;
    }
    .deck-card:hover .deck-thumb img { transform: none; }
  }
</style>
</head>
<body>
<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="./" aria-label="Racionalítico — inicio">
      <img class="logo-dark" src="assets/brand/logo-white.png" alt="Racionalítico" />
      <img class="logo-light" src="assets/brand/logo-black.png" alt="Racionalítico" />
    </a>
    <nav class="nav" aria-label="Navegación principal">
      <a href="#decks">Decks <span aria-hidden="true">↓</span></a>
    </nav>
  </div>
</header>
<main>
  <section class="intro">
    <h1>El dato vence al relato.</h1>
    <p>Racionalítico convierte los datos de República Dominicana en argumentos verificables: qué se mide, con qué se compara y qué se deja fuera.</p>
  </section>
  <section class="deck-grid" id="decks" aria-label="Decks">
${cards}
  </section>
</main>
<footer class="site-footer">
  <div class="footer-inner">
    <p class="footer-statement">Datos, contexto y fuentes para entender República Dominicana.</p>
    <div class="footer-right">
      <div class="footer-links">
        <a href="https://github.com/daurydicaprio/racionalitico-lives">GitHub</a>
        <button class="theme-toggle" id="themeToggle" type="button" aria-label="Cambiar a tema claro">
          <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"></path>
          </svg>
          <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"></path>
          </svg>
        </button>
      </div>
      <p class="footer-meta">Actualizado ${esc(latest)} · Contenido CC BY-NC-SA 4.0</p>
    </div>
  </div>
</footer>
<script>
(function () {
  var root = document.documentElement;
  var key = 'racionalitico-theme';
  var button = document.getElementById('themeToggle');
  if (!button) return;
  button.setAttribute(
    'aria-label',
    root.dataset.theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'
  );
  button.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem(key, next); } catch (err) { /* noop */ }
    button.setAttribute(
      'aria-label',
      next === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'
    );
  });
})();
</script>
</body>
</html>
`;

  writeFileSync(join(opts.out, 'index.html'), html);
  console.log(`\n✔ Sitio generado: ${rel(join(opts.out, 'index.html'))}`);
  console.log(`  Decks: ${visibleDecks.length} · Miniaturas: ${[...hasThumb.values()].filter(Boolean).length}\n`);
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
