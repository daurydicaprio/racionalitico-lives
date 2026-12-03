#!/usr/bin/env node
/**
 * build-site.mjs — genera el índice de GitHub Pages y copia los decks.
 *
 * Uso:
 *   node build-site.mjs [--out site]
 */

import { copyFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { listDecks } from './lib/decks.mjs';
import { projectRoot, rel } from './lib/util.mjs';

const STATUS = {
  draft: 'Borrador',
  review: 'En revisión',
  ready: 'Listo',
  published: 'Emitido',
  archived: 'Archivado',
};

function parseArgs(argv) {
  const opts = { out: join(projectRoot, 'site') };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--out') opts.out = resolve(argv[++i]);
    else if (argv[i].startsWith('--')) throw new Error(`Opción desconocida: ${argv[i]}`);
  }
  return opts;
}

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function emissionLabel(meta) {
  const e = (meta && meta.emission) || {};
  if (e.published) return `Emitido ${e.published}`;
  if (e.planned) return `Emisión ${e.planned}`;
  return 'Emisión por definir';
}

function card(deck) {
  const meta = deck.meta || {};
  const slides = meta.slideCount || (deck.spec && deck.spec.slides ? deck.spec.slides.length : '—');
  const href = `decks/${deck.folder}/${basename(deck.htmlFile)}`;
  const github = `https://github.com/daurydicaprio/racionalitico-lives/tree/main/decks/${deck.folder}`;
  return `<article class="card">
  <div class="card-top">
    <span class="num">${esc(deck.number)}</span>
    <span class="status status--${esc(meta.status || 'draft')}">${esc(STATUS[meta.status] || meta.status || '—')}</span>
  </div>
  <h2><a href="${esc(href)}">${esc((deck.title || deck.slug).replace(/^Racionalítico\s*[—–-]\s*/i, ''))}</a></h2>
  <p class="sub">${esc(deck.spec && deck.spec.subtitle ? deck.spec.subtitle : '')}</p>
  <dl>
    <div><dt>Período</dt><dd>${esc(meta.period || '—')}</dd></div>
    <div><dt>Versión</dt><dd>v${esc(meta.version || '0.0.0')}</dd></div>
    <div><dt>Láminas</dt><dd>${esc(slides)}</dd></div>
    <div><dt>Estado</dt><dd>${esc(emissionLabel(meta))}</dd></div>
  </dl>
  <div class="actions">
    <a class="primary" href="${esc(href)}">Abrir deck</a>
    <a href="${esc(github)}">Ver en GitHub</a>
  </div>
</article>`;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const decks = listDecks();
  mkdirSync(opts.out, { recursive: true });
  mkdirSync(join(opts.out, 'assets', 'brand'), { recursive: true });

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

  const cards = decks.map(card).join('\n');
  const updated = new Date().toISOString().slice(0, 10);
  const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Racionalítico — Lives</title>
<meta name="description" content="Presentaciones live de Racionalítico: el dato vence al relato." />
<link rel="icon" href="assets/brand/isotipo-black-and-red.png" />
<style>
  :root {
    --ink: #111;
    --muted: #666;
    --paper: #f7f6f2;
    --card: #fff;
    --line: #e5e2da;
    --red: #c8102e;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
    background: var(--paper);
    color: var(--ink);
  }
  header {
    max-width: 1120px;
    margin: 0 auto;
    padding: 64px 24px 32px;
  }
  .brand { height: 34px; width: auto; }
  h1 {
    margin: 36px 0 8px;
    font-size: clamp(2.2rem, 5vw, 4.4rem);
    line-height: .96;
    letter-spacing: -.04em;
  }
  .lead {
    margin: 0;
    max-width: 680px;
    color: var(--muted);
    font-size: 1.1rem;
    line-height: 1.5;
  }
  .lead strong { color: var(--red); }
  main {
    max-width: 1120px;
    margin: 0 auto;
    padding: 16px 24px 80px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 18px;
  }
  .card {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 18px;
    padding: 22px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .card-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .num { font-size: .82rem; font-weight: 800; letter-spacing: .14em; color: var(--red); }
  .status {
    font-size: .72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: .08em;
    padding: 5px 9px;
    border-radius: 999px;
    background: #eee9df;
    color: #5c5143;
  }
  .status--published { background: #e4f3e8; color: #1f6b35; }
  .status--ready { background: #e8eef9; color: #244f9e; }
  .status--review { background: #fff2d9; color: #8a5a00; }
  h2 { margin: 0; font-size: 1.35rem; line-height: 1.12; letter-spacing: -.02em; }
  h2 a { color: inherit; text-decoration: none; }
  h2 a:hover { color: var(--red); }
  .sub { margin: 0; color: var(--muted); line-height: 1.45; font-size: .95rem; }
  dl { margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px 16px; }
  dl div { min-width: 0; }
  dt { font-size: .68rem; text-transform: uppercase; letter-spacing: .1em; color: var(--muted); }
  dd { margin: 2px 0 0; font-size: .9rem; font-weight: 650; }
  .actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: auto; }
  .actions a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 10px 14px;
    border-radius: 999px;
    border: 1px solid var(--line);
    color: var(--ink);
    text-decoration: none;
    font-size: .88rem;
    font-weight: 700;
  }
  .actions .primary { background: var(--ink); border-color: var(--ink); color: #fff; }
  .actions a:hover { border-color: var(--red); color: var(--red); }
  .actions .primary:hover { background: var(--red); border-color: var(--red); color: #fff; }
  footer {
    max-width: 1120px;
    margin: 0 auto;
    padding: 0 24px 48px;
    color: var(--muted);
    font-size: .85rem;
  }
</style>
</head>
<body>
<header>
  <img class="brand" src="assets/brand/logo-black.png" alt="Racionalítico" />
  <h1>El dato vence al relato.</h1>
  <p class="lead">Presentaciones live sobre economía, energía, educación y seguridad en República Dominicana. <strong>Una idea por lámina. Cada cifra rastreable.</strong></p>
</header>
<main>
${cards}
</main>
<footer>
  <p>Actualizado ${updated} · <a href="https://github.com/daurydicaprio/racionalitico-lives">Repositorio</a> · Contenido CC BY-NC-SA 4.0</p>
</footer>
</body>
</html>
`;

  writeFileSync(join(opts.out, 'index.html'), html);
  writeFileSync(join(opts.out, '.nojekyll'), '');
  console.log(`\n✔ Sitio generado: ${rel(join(opts.out, 'index.html'))}`);
  console.log(`  Decks: ${decks.length}\n`);
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
