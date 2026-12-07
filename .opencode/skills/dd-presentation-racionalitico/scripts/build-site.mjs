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
  const slides =
    meta.slideCount || (deck.spec && Array.isArray(deck.spec.slides) ? deck.spec.slides.length : null);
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
  const metaParts = [meta.period, slides ? `${slides} láminas` : null].filter(Boolean);

  return `<article class="${classes}">
  <a class="deck-link" href="${attr(href)}" target="_blank" rel="noopener">
    <div class="deck-thumb${hasThumb ? '' : ' deck-thumb--fallback'}">
      ${thumb}
      <span class="deck-arrow" aria-hidden="true">↗</span>
    </div>
    <div class="deck-body">
      <div class="deck-kicker">
        <span class="deck-num">${esc(deck.number)}</span>
        <span class="deck-status deck-status--${attr(status)}"><i aria-hidden="true"></i>${esc(
    statusLabel
  )}</span>
      </div>
      <h2>${esc(title)}</h2>
      <p class="deck-meta">${metaParts.map(esc).join(' <span aria-hidden="true">·</span> ')}</p>
      <span class="sr-only">Se abre en una pestaña nueva.</span>
    </div>
  </a>
</article>`;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const decks = listDecks();
  const thumbsDir = join(projectRoot, 'assets', 'thumbs');
  const siteThumbsDir = join(opts.out, 'assets', 'thumbs');

  mkdirSync(opts.out, { recursive: true });
  mkdirSync(join(opts.out, 'assets', 'brand'), { recursive: true });
  mkdirSync(siteThumbsDir, { recursive: true });

  for (const file of ['logo-black.png', 'logo-white.png', 'isotipo-black-and-red.png']) {
    const source = join(projectRoot, 'assets', 'brand', file);
    if (existsSync(source)) copyFileSync(source, join(opts.out, 'assets', 'brand', file));
  }

  for (const deck of decks) {
    if (!existsSync(deck.htmlFile)) continue;
    const destDir = join(opts.out, 'decks', deck.folder);
    mkdirSync(destDir, { recursive: true });
    copyFileSync(deck.htmlFile, join(destDir, basename(deck.htmlFile)));
  }

  const hasThumb = new Map(
    decks.map((deck) => [deck.folder, existsSync(join(thumbsDir, `${deck.folder}.webp`))])
  );

  for (const deck of decks) {
    if (!hasThumb.get(deck.folder)) continue;
    copyFileSync(
      join(thumbsDir, `${deck.folder}.webp`),
      join(siteThumbsDir, `${deck.folder}.webp`)
    );
  }

  const feature = decks.find((deck) => deck.number === '000') || null;
  const rest = decks.filter((deck) => deck !== feature);
  const cards = [
    feature ? card(feature, { feature: true, hasThumb: hasThumb.get(feature.folder) }) : '',
    ...rest.map((deck) => card(deck, { hasThumb: hasThumb.get(deck.folder) })),
  ]
    .filter(Boolean)
    .join('\n');

  const latest =
    decks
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
    --bg: #0C0C0E;
    --surface: #151517;
    --surface-2: #1B1B1E;
    --text: #F5F5F2;
    --muted: #9B9BA3;
    --line: #29292E;
    --accent: #E52421;
    --accent-soft: rgba(229, 36, 33, .12);
    --focus: #F04A47;
    --radius: 16px;
    --max: 1240px;
  }
  html[data-theme="light"] {
    color-scheme: light;
    --bg: #F7F6F2;
    --surface: #FFFFFF;
    --surface-2: #F0EEE8;
    --text: #111113;
    --muted: #64646C;
    --line: #E1DED5;
    --accent: #C8102E;
    --accent-soft: rgba(200, 16, 46, .08);
    --focus: #C8102E;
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
    max-width: var(--max);
    margin: 0 auto;
    padding: 28px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }
  .brand { display: inline-flex; align-items: center; text-decoration: none; }
  .brand img { height: 26px; width: auto; }
  .brand .logo-light { display: none; }
  html[data-theme="light"] .brand .logo-dark { display: none; }
  html[data-theme="light"] .brand .logo-light { display: block; }
  .nav { display: flex; align-items: center; gap: 6px; }
  .nav a {
    padding: 8px 10px;
    border-radius: 8px;
    color: var(--muted);
    text-decoration: none;
    font-size: .9rem;
    font-weight: 600;
  }
  .nav a:hover { color: var(--text); background: var(--surface); }
  .theme-toggle {
    width: 38px;
    height: 38px;
    display: grid;
    place-items: center;
    border: 1px solid var(--line);
    border-radius: 50%;
    background: transparent;
    color: var(--text);
    cursor: pointer;
  }
  .theme-toggle:hover { border-color: var(--accent); color: var(--accent); }
  .theme-toggle svg { width: 17px; height: 17px; }
  html[data-theme="dark"] .icon-moon { display: none; }
  html[data-theme="light"] .icon-sun { display: none; }

  .intro {
    max-width: var(--max);
    margin: 0 auto;
    padding: clamp(48px, 8vw, 96px) 24px 44px;
  }
  .intro h1 {
    margin: 0;
    max-width: 12ch;
    font-size: clamp(2.6rem, 6.4vw, 5.6rem);
    font-weight: 800;
    line-height: .95;
    letter-spacing: -.05em;
    text-wrap: balance;
  }
  .intro p {
    margin: 20px 0 0;
    max-width: 46ch;
    color: var(--muted);
    font-size: clamp(1rem, 1.4vw, 1.15rem);
    line-height: 1.5;
  }

  .deck-grid {
    max-width: var(--max);
    margin: 0 auto;
    padding: 0 24px 96px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(20px, 2.5vw, 32px);
  }
  .deck-card {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    overflow: hidden;
    transition: border-color .25s ease, transform .25s ease;
  }
  .deck-card:hover { border-color: var(--accent); transform: translateY(-4px); }
  .deck-link {
    display: flex;
    flex-direction: column;
    height: 100%;
    text-decoration: none;
  }
  .deck-thumb {
    position: relative;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: var(--surface-2);
  }
  .deck-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform .6s cubic-bezier(.22, 1, .36, 1);
  }
  .deck-card:hover .deck-thumb img { transform: scale(1.025); }
  .deck-arrow {
    position: absolute;
    right: 16px;
    bottom: 16px;
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: #111;
    color: #fff;
    font-size: 1rem;
    opacity: 0;
    transform: translateY(6px);
    transition: opacity .25s ease, transform .25s ease;
  }
  .deck-card:hover .deck-arrow,
  .deck-link:focus-visible .deck-arrow {
    opacity: 1;
    transform: translateY(0);
  }
  .deck-thumb--fallback {
    display: grid;
    place-items: center;
    background: var(--surface-2);
  }
  .deck-fallback {
    font-size: clamp(3rem, 8vw, 6rem);
    font-weight: 800;
    letter-spacing: -.06em;
    color: var(--line);
  }
  .deck-body {
    flex: 1;
    padding: 20px 22px 22px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .deck-kicker {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .deck-num {
    color: var(--accent);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .78rem;
    font-weight: 700;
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
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: currentColor;
  }
  .deck-status--review { color: #D99A2B; }
  .deck-status--published { color: #4FAF6A; }
  .deck-status--ready { color: #5B8DEF; }
  .deck-status--draft,
  .deck-status--archived { color: #8C8C94; }
  html[data-theme="light"] .deck-status--review { color: #8A5A00; }
  html[data-theme="light"] .deck-status--published { color: #1F6B35; }
  html[data-theme="light"] .deck-status--ready { color: #244F9E; }
  html[data-theme="light"] .deck-status--draft,
  html[data-theme="light"] .deck-status--archived { color: #6B6B73; }
  .deck-body h2 {
    margin: 0;
    font-size: clamp(1.35rem, 2.2vw, 1.75rem);
    font-weight: 750;
    line-height: 1.08;
    letter-spacing: -.03em;
    text-wrap: balance;
  }
  .deck-meta {
    margin: 0;
    color: var(--muted);
    font-size: .9rem;
    line-height: 1.4;
  }
  .deck-meta span { padding: 0 .35em; color: var(--line); }

  .deck-card--feature { grid-column: 1 / -1; }
  .deck-card--feature .deck-link {
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(280px, .65fr);
    align-items: center;
  }
  .deck-card--feature .deck-thumb { height: 100%; aspect-ratio: 16 / 9; }
  .deck-card--feature .deck-body {
    padding: clamp(24px, 4vw, 48px);
    gap: 14px;
  }
  .deck-card--feature .deck-body h2 {
    font-size: clamp(1.8rem, 3.4vw, 3rem);
  }

  .site-footer {
    max-width: var(--max);
    margin: 0 auto;
    padding: 20px 24px 40px;
    display: flex;
    justify-content: space-between;
    gap: 16px;
    border-top: 1px solid var(--line);
    color: var(--muted);
    font-size: .82rem;
  }
  .site-footer a { color: var(--muted); text-decoration: none; }
  .site-footer a:hover { color: var(--text); }

  @media (max-width: 860px) {
    .site-header { padding: 20px; }
    .intro { padding: 40px 20px 28px; }
    .deck-grid { grid-template-columns: 1fr; padding: 0 20px 64px; }
    .deck-card--feature .deck-link { grid-template-columns: 1fr; }
    .deck-card--feature .deck-body { padding: 24px; }
    .site-footer { padding: 20px; flex-direction: column; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: .01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: .01ms !important;
    }
    .deck-card:hover { transform: none; }
    .deck-card:hover .deck-thumb img { transform: none; }
  }
</style>
</head>
<body>
<header class="site-header">
  <a class="brand" href="./" aria-label="Racionalítico — inicio">
    <img class="logo-dark" src="assets/brand/logo-white.png" alt="Racionalítico" />
    <img class="logo-light" src="assets/brand/logo-black.png" alt="Racionalítico" />
  </a>
  <nav class="nav" aria-label="Navegación principal">
    <a href="#decks">Decks</a>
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
  </nav>
</header>
<main>
  <section class="intro">
    <h1>El dato vence al relato.</h1>
    <p>Presentaciones live sobre República Dominicana. Una idea por lámina. Cada cifra rastreable.</p>
  </section>
  <section class="deck-grid" id="decks" aria-label="Presentaciones">
${cards}
  </section>
</main>
<footer class="site-footer">
  <span>Actualizado ${esc(latest)} · Contenido CC BY-NC-SA 4.0</span>
  <a href="https://github.com/daurydicaprio/racionalitico-lives">Repositorio</a>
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
  writeFileSync(join(opts.out, '.nojekyll'), '');
  console.log(`\n✔ Sitio generado: ${rel(join(opts.out, 'index.html'))}`);
  console.log(`  Decks: ${decks.length} · Miniaturas: ${[...hasThumb.values()].filter(Boolean).length}\n`);
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
