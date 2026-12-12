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

import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { listDecks } from './lib/decks.mjs';
import { buildSources } from './lib/sources.mjs';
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

function emissionDate(meta) {
  const emission = (meta && meta.emission) || {};
  if (emission.published) {
    return `Emitido ${formatDate(emission.published) || 'fecha por confirmar'}`;
  }
  if (emission.planned) {
    return `Emisión prevista ${formatDate(emission.planned) || 'por confirmar'}`;
  }
  if (meta && meta.updated) {
    return `Actualizado ${formatDate(meta.updated) || 'fecha por confirmar'}`;
  }
  return null;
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

function card(deck, { feature = false, hasThumb = false, archive = null } = {}) {
  const meta = deck.meta || {};
  const title = deckTitle(deck);
  const href = `decks/${deck.folder}/${basename(deck.htmlFile)}`;
  const status = statusKey(meta);
  const statusLabel = STATUS[status] || status;
  const classes = ['deck-card', feature ? 'deck-card--feature' : ''].filter(Boolean).join(' ');
  const thumbRel = `assets/thumbs/${deck.folder}.webp`;
  const thumb = hasThumb
    ? `<img src="${attr(thumbRel)}" alt="${attr(`Portada del deck ${title}`)}" width="1200" height="675"${
        feature ? ' fetchpriority="high"' : ''
      } />`
    : `<span class="deck-fallback" aria-hidden="true">${esc(deck.number)}</span>`;
  const dateLabel = emissionDate(meta);
  const ariaLabel = `${title}. ${statusLabel}${dateLabel ? `. ${dateLabel}` : ''}. Se abre en una pestaña nueva.`;
  const sources = archive
    ? `<a class="deck-sources" href="fuentes/${attr(deck.folder)}/index.html" aria-label="Ver ${esc(
        archive.count
      )} fuentes del deck ${attr(title)}">Fuentes · ${esc(archive.count)}</a>`
    : '';
  const foot =
    dateLabel || sources
      ? `<div class="deck-foot">
    ${dateLabel ? `<p class="deck-date">${esc(dateLabel)}</p>` : ''}
    ${sources}
  </div>`
      : '';

  return `<article class="${classes}">
  <a class="deck-link" href="${attr(href)}" target="_blank" rel="noopener" aria-label="${attr(ariaLabel)}">
    <div class="deck-thumb${hasThumb ? '' : ' deck-thumb--fallback'}">
      ${thumb}
      <div class="deck-tags">
        <span class="deck-num">${esc(deck.number)}</span>
        <span class="deck-status deck-status--${attr(status)}"><i aria-hidden="true"></i>${esc(
    statusLabel
  )}</span>
      </div>
    </div>
    <h3 class="sr-only">${esc(title)}</h3>
  </a>
  ${foot}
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
  // Limpieza de salidas viejas: `public/` no se versiona y el sitio solo debe
  // contener lo que este build genera.
  for (const stale of ['debug.html']) {
    rmSync(join(opts.out, stale), { force: true });
  }
  rmSync(join(opts.out, 'fuentes'), { recursive: true, force: true });
  const publicDecksDir = join(opts.out, 'decks');
  if (existsSync(publicDecksDir)) {
    const current = new Set(visibleDecks.map((deck) => deck.folder));
    for (const name of readdirSync(publicDecksDir)) {
      if (!current.has(name)) rmSync(join(publicDecksDir, name), { recursive: true, force: true });
    }
  }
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

  const rank = { published: 0, ready: 1, review: 2, draft: 3, archived: 4 };
  const orderedDecks = [...visibleDecks].sort((a, b) => {
    const left = rank[statusKey(a.meta)] ?? 9;
    const right = rank[statusKey(b.meta)] ?? 9;
    return left - right || a.number.localeCompare(b.number);
  });
  const readyDecks = orderedDecks.filter((deck) =>
    ['published', 'ready'].includes(statusKey(deck.meta))
  );
  const reviewDecks = orderedDecks.filter(
    (deck) => !['published', 'ready'].includes(statusKey(deck.meta))
  );
  const archive = buildSources({ decks: visibleDecks, outDir: opts.out });
  const readyCards = readyDecks
    .map((deck) =>
      card(deck, {
        feature: true,
        hasThumb: hasThumb.get(deck.folder),
        archive: archive.get(deck.folder),
      })
    )
    .join('\n');
  const reviewCards = reviewDecks
    .map((deck) =>
      card(deck, {
        hasThumb: hasThumb.get(deck.folder),
        archive: archive.get(deck.folder),
      })
    )
    .join('\n');

  const siteUrl = 'https://racionalitico.daurydicaprio.com';
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Presentaciones de Racionalítico',
    itemListElement: orderedDecks.map((deck, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: deckTitle(deck),
      url: `${siteUrl}/decks/${deck.folder}/${basename(deck.htmlFile)}`,
    })),
  };
  const jsonLd = JSON.stringify(itemList).replace(/</g, '\\u003c');

  const latest =
    visibleDecks
      .map((deck) => deck.meta && deck.meta.updated)
      .filter(Boolean)
      .sort()
      .pop() || new Date().toISOString().slice(0, 10);

  const firstThumb = orderedDecks.find((deck) => hasThumb.get(deck.folder));
  const ogImage = firstThumb
    ? `${siteUrl}/assets/thumbs/${firstThumb.folder}.webp`
    : `${siteUrl}/assets/brand/logo-white.png`;
  const pageDescription =
    'Datos, contexto y fuentes para entender República Dominicana. Presentaciones sobre energía, economía, educación, corrupción y poder.';

  const html = `<!doctype html>
<html lang="es" data-theme="dark">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Racionalítico — Presentaciones</title>
<meta name="description" content="${attr(pageDescription)}" />
<link rel="canonical" href="${siteUrl}/" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Racionalítico" />
<meta property="og:locale" content="es_DO" />
<meta property="og:title" content="Racionalítico — Presentaciones" />
<meta property="og:description" content="${attr(pageDescription)}" />
<meta property="og:url" content="${siteUrl}/" />
<meta property="og:image" content="${ogImage}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="675" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Racionalítico — Presentaciones" />
<meta name="twitter:description" content="${attr(pageDescription)}" />
<meta name="twitter:image" content="${ogImage}" />
<meta name="theme-color" content="#101012" media="(prefers-color-scheme: dark)" />
<meta name="theme-color" content="#F5F3ED" media="(prefers-color-scheme: light)" />
<link rel="icon" href="assets/brand/isotipo-black-and-red.png" />
<script type="application/ld+json">${jsonLd}</script>
<script>
  try {
    var saved = localStorage.getItem('racionalitico-theme');
    if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
  } catch (err) { /* almacenamiento no disponible */ }
</script>
<style>
  :root {
    color-scheme: dark;
    --bg: #101012;
    --hero: #151518;
    --hero-glow: rgba(229, 36, 33, .16);
    --header: #08080A;
    --surface: #17171A;
    --surface-2: #1E1E22;
    --text: #F2F1EC;
    --muted: #9A9AA4;
    --line: #26262B;
    --line-strong: #3B3B42;
    --accent: #E52421;
    --accent-text: #F04A47;
    --nav-red: #A81612;
    --focus: #F04A47;
    --radius: 14px;
    --max: 1240px;
    --header-h: 74px;
  }
  html[data-theme="light"] {
    color-scheme: light;
    --bg: #F5F3ED;
    --hero: #EFEBE1;
    --hero-glow: rgba(229, 36, 33, .10);
    --header: #E8E5DC;
    --surface: #FBFAF6;
    --surface-2: #EEECE5;
    --text: #131315;
    --muted: #68686F;
    --line: #E0DDD4;
    --line-strong: #C9C5BA;
    --accent: #E52421;
    --accent-text: #D61F1C;
    --focus: #D61F1C;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; scroll-padding-top: 84px; }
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
    padding: 20px 20px 0;
    background: transparent;
  }
  .header-inner {
    max-width: 1080px;
    width: 100%;
    margin: 0 auto;
    padding: 10px 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    border-radius: 12px;
    background: transparent;
    transition:
      width .4s cubic-bezier(.22, 1, .36, 1),
      max-width .4s cubic-bezier(.22, 1, .36, 1),
      background-color .3s ease;
  }
  .site-header.is-scrolled .header-inner {
    width: 80%;
    max-width: 850px;
    background: color-mix(in srgb, var(--bg) 58%, transparent);
    backdrop-filter: blur(18px) saturate(140%);
    -webkit-backdrop-filter: blur(18px) saturate(140%);
  }
  .brand { display: inline-flex; align-items: center; text-decoration: none; }
  .brand img {
    height: 32px;
    width: auto;
    transition: transform .3s cubic-bezier(.22, 1, .36, 1);
  }
  .site-header.is-scrolled .brand img { transform: scale(.94); }
  .brand .logo-light { display: none; }
  html[data-theme="light"] .brand .logo-dark { display: none; }
  html[data-theme="light"] .brand .logo-light { display: block; }
  .nav { display: flex; align-items: center; gap: 6px; }
  .nav a {
    display: inline-flex;
    align-items: center;
    padding: 10px 18px;
    border-radius: 8px;
    color: var(--text);
    background: color-mix(in srgb, var(--text) 8%, transparent);
    text-decoration: none;
    line-height: 1;
    font-size: .84rem;
    font-weight: 600;
    letter-spacing: .01em;
    white-space: nowrap;
    flex-shrink: 0;
    transition: color .2s ease, background-color .2s ease;
  }
  .nav a:hover {
    color: #FFFFFF;
    background: var(--accent);
  }
  .nav a:hover:focus-visible { outline-color: #FFFFFF; }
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

  @keyframes riseIn {
    from { transform: translateY(10px); }
    to { transform: none; }
  }
  .intro {
    position: relative;
    margin: calc(-1 * var(--header-h)) 0 0;
    min-height: 100vh;
    min-height: 100svh;
    display: grid;
    align-content: center;
    padding: calc(var(--header-h) + 32px) 24px 48px;
    text-align: center;
    background:
      radial-gradient(80% 130% at 50% -10%, var(--hero-glow), transparent 60%),
      var(--hero);
    border-radius: 0 0 28px 28px;
  }
  .intro h1 {
    margin: 0 auto;
    max-width: 16ch;
    font-size: clamp(2.4rem, 5.6vw, 4.8rem);
    font-weight: 800;
    line-height: .96;
    letter-spacing: -.05em;
    text-wrap: balance;
    animation: riseIn .65s cubic-bezier(.22, 1, .36, 1) both;
  }
  .intro h1 .accent { color: var(--accent); }
  .intro p {
    margin: 24px auto 0;
    max-width: 56ch;
    color: var(--muted);
    font-size: clamp(1rem, 1.25vw, 1.12rem);
    line-height: 1.6;
    text-wrap: pretty;
    animation: riseIn .65s cubic-bezier(.22, 1, .36, 1) .08s both;
  }

  .about {
    max-width: var(--max);
    margin: 0 auto;
    padding: clamp(48px, 5.5vw, 72px) 24px clamp(88px, 9vw, 120px);
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(280px, .95fr);
    gap: clamp(40px, 5vw, 64px);
    align-items: center;
  }
  .about-copy h2 {
    margin: 0;
    max-width: 18ch;
    font-size: clamp(1.8rem, 3.4vw, 2.9rem);
    font-weight: 750;
    line-height: 1.05;
    letter-spacing: -.04em;
    text-wrap: balance;
  }
  .about-copy p {
    margin: 18px 0 0;
    max-width: 50ch;
    color: var(--muted);
    font-size: clamp(.98rem, 1.2vw, 1.08rem);
    line-height: 1.65;
    text-wrap: pretty;
  }
  .about-graphic {
    width: 100%;
    max-width: 420px;
    justify-self: end;
  }
  .about-graphic svg { display: block; width: 100%; height: auto; }

  .concepts {
    max-width: var(--max);
    margin: 0 auto;
    padding: 0 24px clamp(88px, 8vw, 112px);
  }
  .concepts-head {
    text-align: center;
    margin-bottom: clamp(28px, 3.5vw, 40px);
  }
  .concepts-head h2 {
    margin: 0;
    font-size: clamp(1.6rem, 2.6vw, 2.2rem);
    font-weight: 750;
    letter-spacing: -.04em;
  }
  .concept-grid {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: clamp(12px, 1.4vw, 18px);
  }
  .concept-grid li {
    display: flex;
    flex-direction: column;
    min-height: 232px;
    padding: 24px 24px 22px;
    background: var(--surface);
    border-radius: var(--radius);
    transition:
      background-color .25s ease,
      transform .3s cubic-bezier(.22, 1, .36, 1);
  }
  .concept-grid li:hover {
    background: var(--surface-2);
    transform: translateY(-3px);
  }
  .concept-num {
    color: color-mix(in srgb, var(--text) 24%, transparent);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: 1.9rem;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -.06em;
    font-variant-numeric: tabular-nums;
    transition: color .25s ease;
  }
  .concept-grid li:hover .concept-num { color: var(--accent-text); }
  html[data-theme="light"] .concept-grid li:hover .concept-role { color: var(--nav-red); }
  .concept-grid h3 {
    margin: 26px 0 0;
    font-size: 1.1rem;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -.02em;
    text-wrap: balance;
  }
  .concept-grid p {
    margin: 8px 0 0;
    color: var(--muted);
    font-size: .92rem;
    line-height: 1.5;
    text-wrap: pretty;
  }
  .concept-role {
    margin-top: auto;
    padding-top: 18px;
    color: var(--accent-text);
    font-size: .82rem;
    font-weight: 650;
    letter-spacing: .01em;
  }
  .concept-more {
    margin-top: clamp(32px, 4vw, 48px);
    padding: clamp(24px, 3vw, 34px);
    background: var(--surface);
    border-radius: var(--radius);
  }
  .concept-list {
    margin: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px clamp(24px, 3vw, 40px);
  }
  .concept-list dt {
    font-size: .94rem;
    font-weight: 700;
    letter-spacing: -.01em;
  }
  .concept-list dd {
    margin: 5px 0 0;
    color: var(--muted);
    font-size: .86rem;
    line-height: 1.45;
    text-wrap: pretty;
  }

  .method {
    width: 100%;
    max-width: 900px;
    margin: clamp(56px, 6vw, 80px) auto 0;
    padding: 0;
    list-style: none;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(24px, 4vw, 56px);
    text-align: center;
  }
  .method li {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }
  .method-icon {
    width: 72px;
    height: 72px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--accent-text);
    transition:
      transform .3s cubic-bezier(.22, 1, .36, 1),
      background-color .25s ease,
      color .25s ease;
  }
  .method li:hover .method-icon,
  .method li:focus-within .method-icon {
    transform: scale(1.1);
    background: var(--accent);
    color: #FFFFFF;
  }
  .method-icon svg {
    width: 30px;
    height: 30px;
  }
  .method h3 {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -.01em;
  }
  .method p {
    margin: 6px auto 0;
    max-width: 26ch;
    color: var(--muted);
    font-size: .9rem;
    line-height: 1.5;
    text-wrap: pretty;
  }

  .decks {
    max-width: var(--max);
    margin: 0 auto;
    padding: 0 24px clamp(96px, 9vw, 128px);
  }
  .decks-head {
    margin-bottom: 40px;
  }
  .decks-head h2 {
    margin: 0;
    font-size: clamp(1.6rem, 2.6vw, 2.2rem);
    font-weight: 750;
    letter-spacing: -.04em;
  }
  .deck-feature { margin-bottom: clamp(48px, 5.5vw, 72px); }
  .deck-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(20px, 2.2vw, 30px);
  }
  .deck-card {
    display: flex;
    flex-direction: column;
    background: var(--surface);
    border-radius: var(--radius);
    padding: 8px;
    transition: background-color .2s ease;
  }
  .deck-card:hover { background: var(--surface-2); }
  .deck-link {
    display: block;
    flex: 1;
    text-decoration: none;
  }
  .deck-thumb {
    position: relative;
    aspect-ratio: 16 / 9;
    border-radius: calc(var(--radius) - 5px);
    overflow: hidden;
    background: var(--surface-2);
  }
  .deck-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform .6s cubic-bezier(.22, 1, .36, 1);
  }
  .deck-card:hover .deck-thumb img { transform: scale(1.02); }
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
  .deck-tags {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    padding: 12px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: #F4F3EF;
    background: linear-gradient(to bottom, rgba(7, 7, 9, .72), rgba(7, 7, 9, 0));
    text-shadow: 0 1px 8px rgba(0, 0, 0, .5);
  }
  .deck-num {
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .76rem;
    font-weight: 600;
    letter-spacing: .12em;
  }
  .deck-status {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: .76rem;
    font-weight: 600;
    white-space: nowrap;
  }
  .deck-status i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    opacity: .55;
  }
  .deck-status--ready,
  .deck-status--published { color: #FFFFFF; }
  .deck-status--ready i,
  .deck-status--published i { background: var(--accent); opacity: 1; }
  .deck-foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px 12px;
    padding: 10px 10px 4px;
  }
  .deck-date {
    margin: 0;
    color: var(--muted);
    font-size: .8rem;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  .deck-sources {
    margin-left: auto;
    color: var(--muted);
    font-size: .8rem;
    font-weight: 600;
    text-decoration: none;
    text-underline-offset: 3px;
    white-space: nowrap;
  }
  .deck-sources:hover {
    color: var(--accent-text);
    text-decoration: underline;
  }

  .deck-card--feature .deck-thumb {
    aspect-ratio: auto;
    height: clamp(300px, 34vw, 440px);
  }
  .deck-card--feature .deck-foot {
    padding: 12px 12px 6px;
  }
  .deck-card--feature .deck-date,
  .deck-card--feature .deck-sources {
    font-size: .84rem;
  }

  .site-footer {
    margin-top: 12px;
    background: var(--header);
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

  @media (max-width: 1000px) {
    .deck-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .about { grid-template-columns: 1fr; }
    .about-graphic { justify-self: start; max-width: 360px; }
    .concept-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .concept-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 760px) {
    :root { --header-h: 64px; }
    .site-header { padding: 16px 12px 0; }
    .header-inner { padding: 8px 16px; gap: 16px; }
    .nav a { padding: 9px 14px; }
    .brand img { height: 28px; }
    .intro { padding: calc(var(--header-h) + 24px) 20px 32px; border-radius: 0 0 20px 20px; }
    .about { padding: 40px 20px 88px; }
    .about-graphic { justify-self: center; max-width: 300px; }
    .concepts { padding: 0 20px 88px; }
    .concept-grid { grid-template-columns: 1fr; gap: 10px; }
    .concept-grid li {
      min-height: 0;
      display: grid;
      grid-template-columns: 40px minmax(0, 1fr);
      grid-template-areas:
        "num title"
        "num copy"
        "num role";
      column-gap: 14px;
      padding: 18px 20px;
    }
    .concept-grid li:hover { transform: none; }
    .concept-num { grid-area: num; font-size: 1.45rem; }
    .concept-grid h3 { grid-area: title; margin: 0; font-size: 1.02rem; }
    .concept-grid p { grid-area: copy; margin: 4px 0 0; font-size: .9rem; }
    .concept-role {
      grid-area: role;
      margin-top: 8px;
      padding-top: 0;
      font-size: .8rem;
    }
    .concept-more { padding: 22px 20px; }
    .concept-list {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px 20px;
    }
    .method { grid-template-columns: 1fr; gap: 24px; margin-top: 48px; }
    .method-icon { width: 60px; height: 60px; }
    .method-icon svg { width: 26px; height: 26px; }
    .decks { padding: 0 20px 88px; }
    .deck-card--feature .deck-thumb { height: 240px; }
    .footer-inner { padding: 40px 20px 48px; flex-direction: column; align-items: flex-start; }
    .footer-right { align-items: flex-start; }
  }
  @media (max-width: 680px) {
    .deck-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 560px) {
    .deck-card--feature .deck-thumb { height: 210px; }
    .deck-tags { padding: 10px 12px; }
  }
  @media (max-width: 400px) {
    .header-inner { gap: 8px; }
    .nav a { padding: 9px 12px; }
  }
  @media (max-width: 380px) {
    .concept-list { grid-template-columns: 1fr; gap: 16px; }
  }
  @media (max-width: 360px) {
    .site-header.is-scrolled .header-inner { width: 84%; }
  }
  @media (max-width: 340px) {
    .site-header.is-scrolled .header-inner { width: 94%; }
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
    <a class="brand" href="./index.html" aria-label="Racionalítico — inicio">
      <img class="logo-dark" src="assets/brand/logo-white.png" alt="Racionalítico" />
      <img class="logo-light" src="assets/brand/logo-black.png" alt="Racionalítico" />
    </a>
    <nav class="nav" aria-label="Navegación principal">
      <a href="#decks">Ver datos</a>
    </nav>
  </div>
</header>
<main>
  <section class="intro">
    <h1>El <span class="accent">dato</span> vence al relato.</h1>
    <p>Racionalítico convierte los datos de República Dominicana en argumentos verificables: qué se mide, con qué se compara y qué se deja fuera.</p>
    <ol class="method" aria-label="Cómo se lee un dato">
      <li>
        <span class="method-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 16.5 16.5 4a2.1 2.1 0 0 1 3 3L7 19.5a2.1 2.1 0 0 1-3-3Z" />
            <path d="M8 13l2 2M11 10l2 2M14 7l2 2" />
          </svg>
        </span>
        <div>
          <h3>Medir</h3>
          <p>Qué entra y qué queda fuera.</p>
        </div>
      </li>
      <li>
        <span class="method-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 4v16M5 8h14M5 8l-3 6h6L5 8ZM19 8l-3 6h6l-3-6Z" />
            <path d="M8 21h8" />
          </svg>
        </span>
        <div>
          <h3>Comparar</h3>
          <p>Contra qué se contrasta.</p>
        </div>
      </li>
      <li>
        <span class="method-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 3h8l4 4v14H6z" />
            <path d="M14 3v5h5" />
            <path d="M9 14l2 2 4-5" />
          </svg>
        </span>
        <div>
          <h3>Verificar</h3>
          <p>En la fuente original.</p>
        </div>
      </li>
    </ol>
  </section>

  <section class="about" aria-labelledby="about-title">
    <div class="about-copy">
      <h2 id="about-title">Del relato al dato.</h2>
      <p>Toda cifra cambia de sentido según qué se mide, con qué se compara y qué se deja fuera. Cuando una versión se repite más que la evidencia, entra la posverdad.</p>
      <p>Racionalítico vuelve a la fuente y muestra el contexto que el titular omite.</p>
    </div>
    <div class="about-graphic" aria-hidden="true">
      <svg viewBox="0 0 420 320" fill="none">
        <rect x="48" y="28" width="220" height="264" rx="14" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5" />
        <path d="M200 28v60a12 12 0 0 0 12 12h56" stroke="var(--line-strong)" stroke-width="1.5" />
        <path d="M80 100h84M80 124h124M80 148h100" stroke="var(--line-strong)" stroke-width="5" stroke-linecap="round" />
        <rect x="80" y="200" width="26" height="60" rx="4" fill="var(--line-strong)" />
        <rect x="118" y="180" width="26" height="80" rx="4" fill="var(--line-strong)" />
        <rect x="156" y="156" width="26" height="104" rx="4" fill="var(--accent)" />
        <circle cx="316" cy="204" r="58" stroke="var(--text)" stroke-width="2" />
        <path d="M294 204l15 15 30-36" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M359 247l31 31" stroke="var(--text)" stroke-width="6" stroke-linecap="round" />
      </svg>
    </div>
  </section>

  <section class="concepts" aria-labelledby="concepts-title">
    <div class="concepts-head">
      <h2 id="concepts-title">Pensamiento crítico</h2>
    </div>
    <ol class="concept-grid">
      <li>
        <span class="concept-num">01</span>
        <h3>Epistemología</h3>
        <p>Cómo distinguimos lo que sabemos de lo que creemos.</p>
        <span class="concept-role">Fija las reglas.</span>
      </li>
      <li>
        <span class="concept-num">02</span>
        <h3>Sesgos cognitivos</h3>
        <p>Atajos mentales que tuercen el juicio sin que lo notes.</p>
        <span class="concept-role">Son la falla.</span>
      </li>
      <li>
        <span class="concept-num">03</span>
        <h3>Posverdad</h3>
        <p>Cuando la emoción pesa más que el hecho comprobado.</p>
        <span class="concept-role">Es el entorno.</span>
      </li>
      <li>
        <span class="concept-num">04</span>
        <h3>Educación mediática</h3>
        <p>Leer, cuestionar y producir mensajes con criterio.</p>
        <span class="concept-role">Es la defensa.</span>
      </li>
    </ol>
    <div class="concept-more">
      <dl class="concept-list">
        <div>
          <dt>Cámaras de eco</dt>
          <dd>Solo se oye lo que confirma lo que ya se cree.</dd>
        </div>
        <div>
          <dt>Infodemia</dt>
          <dd>Exceso de información que paraliza el juicio.</dd>
        </div>
        <div>
          <dt>Falacias lógicas</dt>
          <dd>Argumentos que parecen válidos y no lo son.</dd>
        </div>
        <div>
          <dt>Navaja de Hanlon</dt>
          <dd>No atribuyas a maldad lo que explica el descuido.</dd>
        </div>
        <div>
          <dt>Dunning-Kruger</dt>
          <dd>Quien sabe poco se cree experto; quien sabe mucho duda.</dd>
        </div>
        <div>
          <dt>Inoculación</dt>
          <dd>Defensas entrenadas con dosis débiles de manipulación.</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="decks" id="decks" aria-labelledby="decks-title">
    <div class="decks-head">
      <h2 id="decks-title">Ver presentaciones</h2>
    </div>
    ${
      readyCards
        ? `<div class="deck-feature">
${readyCards}
    </div>`
        : ''
    }
    ${
      reviewCards
        ? `<div class="deck-grid">
${reviewCards}
    </div>`
        : ''
    }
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
  var header = document.querySelector('.site-header');
  if (!header) return;
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();
</script>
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
