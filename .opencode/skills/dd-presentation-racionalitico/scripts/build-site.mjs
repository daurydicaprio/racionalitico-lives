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

function emissionDate(meta) {
  const emission = (meta && meta.emission) || {};
  if (emission.published) {
    return `Emitido ${formatDate(emission.published) || 'fecha por confirmar'}`;
  }
  if (emission.planned) {
    return `Emisión prevista ${formatDate(emission.planned) || 'por confirmar'}`;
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

// Icons: Lucide (ISC) and Tabler (MIT), via Iconify.
const CONCEPT_ICONS = {
  epistemology: `
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    <path d="m9 9.5l2 2l4-4" />`,
  biases: `
    <path d="M12 18V5m3 8a4.17 4.17 0 0 1-3-4a4.17 4.17 0 0 1-3 4m8.707-6.706A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" />
    <path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" />
    <path d="M18 18a4 4 0 0 0 2-7.465" />
    <path d="M19.967 17.482a4 4 0 1 1-7.967.517a4 4 0 1 1-7.967-.517" />
    <path d="M6 18a4 4 0 0 1-2-7.465" />
    <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />`,
  postTruth: `
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2zm-10-2h.01M12 7v4" />`,
  mediaLiteracy: `
    <path d="M15 18h-5m8-4h-8m-6 8h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" />
    <rect width="8" height="4" x="10" y="6" rx="1" />`,
  echoChambers: `
    <path d="m2 9l3-3l3 3" />
    <path d="M13 18H7a2 2 0 0 1-2-2V6m17 9l-3 3l-3-3" />
    <path d="M11 6h6a2 2 0 0 1 2 2v10" />`,
  infodemic: `
    <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1" />`,
  fallacies: `
    <path d="m18.84 12.25l1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07a5.006 5.006 0 0 0-6.95 0l-1.72 1.71m-6.58 6.57l-1.71 1.71a5.004 5.004 0 0 0 .12 7.07a5.006 5.006 0 0 0 6.95 0l1.71-1.71M8 2v3M2 8h3m11 11v3m3-6h3" />`,
  hanlon: `
    <path d="M7 3h10v4H7zm5 4v4m0 0a2 2 0 0 1 2 2v6a2 2 0 1 1-4 0v-6a2 2 0 0 1 2-2" />`,
  dunningKruger: `
    <path d="m12 14l4-4M3.34 19a10 10 0 1 1 17.32 0" />`,
  inoculation: `
    <path d="m18 2l4 4m-5 1l3-3m-1 5L8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5m-6 6l4 4m-8 4l-3 3M14 4l6 6" />`,
};

function conceptIcon(name, className) {
  return `<span class="${className}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${CONCEPT_ICONS[name]}</svg></span>`;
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
    ? `<img src="${attr(thumbRel)}" alt="${attr(`Portada del deck ${title}`)}" width="1200" height="675"${
        feature ? ' fetchpriority="high"' : ''
      } />`
    : `<span class="deck-fallback" aria-hidden="true">${esc(deck.number)}</span>`;
  const dateLabel = emissionDate(meta);
  const ariaLabel = `${title}. ${statusLabel}${dateLabel ? `. ${dateLabel}` : ''}. Se abre en una pestaña nueva.`;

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
    ${dateLabel ? `<p class="deck-date">${esc(dateLabel)}</p>` : ''}
    <h3 class="sr-only">${esc(title)}</h3>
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
  const readyCards = readyDecks
    .map((deck) => card(deck, { feature: true, hasThumb: hasThumb.get(deck.folder) }))
    .join('\n');
  const reviewCards = reviewDecks
    .map((deck) => card(deck, { hasThumb: hasThumb.get(deck.folder) }))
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

  const html = `<!doctype html>
<html lang="es" data-theme="dark">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Racionalítico — Presentaciones</title>
<meta name="description" content="Datos, contexto y fuentes para entender República Dominicana. Presentaciones sobre energía, economía, educación, corrupción y poder." />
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
    background: color-mix(in srgb, var(--nav-red) 75%, transparent);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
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
  .site-header.is-scrolled .brand .logo-dark { display: block; }
  .site-header.is-scrolled .brand .logo-light { display: none; }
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
  .site-header.is-scrolled .nav a {
    color: #FFFFFF;
    background: rgba(255, 255, 255, .14);
  }
  .site-header.is-scrolled .nav a:hover {
    color: #FFFFFF;
    background: rgba(255, 255, 255, .24);
  }
  .site-header.is-scrolled .nav a:focus-visible { outline-color: #FFFFFF; }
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
    padding: 0 24px clamp(96px, 9vw, 128px);
  }
  .concepts-head {
    max-width: 720px;
    margin-bottom: clamp(40px, 5vw, 64px);
  }
  .concepts-head h2 {
    margin: 0;
    font-size: clamp(1.6rem, 2.6vw, 2.2rem);
    font-weight: 750;
    letter-spacing: -.04em;
  }
  .concepts-head p {
    margin: 16px 0 0;
    max-width: 56ch;
    color: var(--muted);
    font-size: 1.02rem;
    line-height: 1.6;
    text-wrap: pretty;
  }
  .concept-grid {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(32px, 4vw, 56px) clamp(32px, 5vw, 72px);
  }
  .concept-grid li {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .concept-top {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .concept-icon {
    width: 48px;
    height: 48px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: color-mix(in srgb, var(--accent) 12%, transparent);
    color: var(--accent-text);
    transition:
      transform .3s cubic-bezier(.22, 1, .36, 1),
      background-color .25s ease,
      color .25s ease;
  }
  .concept-icon svg { width: 24px; height: 24px; }
  .concept-grid li:hover .concept-icon {
    transform: translateY(-2px) scale(1.04);
    background: var(--accent);
    color: #FFFFFF;
  }
  .concept-num {
    color: var(--accent-text);
    font-size: .78rem;
    font-weight: 700;
    letter-spacing: .08em;
    font-variant-numeric: tabular-nums;
  }
  .concept-grid h3 {
    margin: 0;
    font-size: 1.12rem;
    font-weight: 700;
    letter-spacing: -.02em;
  }
  .concept-grid p {
    margin: 0;
    color: var(--muted);
    font-size: .95rem;
    line-height: 1.55;
    text-wrap: pretty;
  }
  .concept-chain {
    margin: clamp(48px, 6vw, 80px) 0;
    padding: clamp(28px, 3.5vw, 44px);
    background: var(--surface);
    border-radius: var(--radius);
    font-size: clamp(1.15rem, 2vw, 1.55rem);
    font-weight: 650;
    line-height: 1.35;
    letter-spacing: -.02em;
    text-wrap: balance;
  }
  .concept-more h3 {
    margin: 0 0 24px;
    color: var(--muted);
    font-size: .9rem;
    font-weight: 600;
    letter-spacing: .01em;
  }
  .concept-list {
    margin: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(24px, 3vw, 40px);
  }
  .concept-list dt {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: .98rem;
    font-weight: 700;
    letter-spacing: -.01em;
  }
  .related-icon {
    flex: 0 0 auto;
    width: 28px;
    height: 28px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: color-mix(in srgb, var(--accent) 10%, transparent);
    color: var(--accent-text);
    transition:
      background-color .25s ease,
      color .25s ease;
  }
  .related-icon svg { width: 15px; height: 15px; }
  .concept-list div:hover .related-icon {
    background: var(--accent);
    color: #FFFFFF;
  }
  .concept-list dd {
    margin: 6px 0 0 38px;
    color: var(--muted);
    font-size: .9rem;
    line-height: 1.5;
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
    background: var(--surface);
    border-radius: var(--radius);
    padding: 8px;
    overflow: hidden;
    transition: background-color .2s ease;
  }
  .deck-card:hover { background: var(--surface-2); }
  .deck-link {
    display: block;
    height: 100%;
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
  .deck-date {
    margin: 0;
    padding: 10px 10px 4px;
    color: var(--muted);
    font-size: .8rem;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }

  .deck-card--feature .deck-thumb {
    aspect-ratio: auto;
    height: clamp(300px, 34vw, 440px);
  }
  .deck-card--feature .deck-date {
    padding: 12px 12px 6px;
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
    .concepts-head { margin-bottom: 32px; }
    .concept-grid { grid-template-columns: 1fr; gap: 32px; }
    .concept-chain { margin: 40px 0; padding: 24px; font-size: 1.12rem; }
    .concept-list { grid-template-columns: 1fr; gap: 24px; }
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
    <a class="brand" href="./" aria-label="Racionalítico — inicio">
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
      <p>Cuatro ideas explican cómo procesamos la información, por qué fallamos y cómo defendernos.</p>
    </div>
    <ol class="concept-grid">
      <li>
        <div class="concept-top">
          ${conceptIcon('epistemology', 'concept-icon')}
          <span class="concept-num">01</span>
        </div>
        <h3>Epistemología</h3>
        <p>Estudia cómo sabemos lo que sabemos. Distingue el conocimiento válido de la creencia y explica cómo se justifica la verdad.</p>
      </li>
      <li>
        <div class="concept-top">
          ${conceptIcon('biases', 'concept-icon')}
          <span class="concept-num">02</span>
        </div>
        <h3>Sesgos cognitivos</h3>
        <p>Atajos mentales sistemáticos que distorsionan el juicio y hacen interpretar la realidad de forma irracional.</p>
      </li>
      <li>
        <div class="concept-top">
          ${conceptIcon('postTruth', 'concept-icon')}
          <span class="concept-num">03</span>
        </div>
        <h3>Posverdad</h3>
        <p>Contexto cultural y político donde los hechos objetivos pesan menos en la opinión pública que las emociones y las creencias personales.</p>
      </li>
      <li>
        <div class="concept-top">
          ${conceptIcon('mediaLiteracy', 'concept-icon')}
          <span class="concept-num">04</span>
        </div>
        <h3>Educación mediática</h3>
        <p>Capacidad práctica para acceder, analizar, evaluar y crear mensajes en distintos formatos, entendiendo quién los produce y con qué intención.</p>
      </li>
    </ol>
    <p class="concept-chain">La epistemología fija las reglas. Los sesgos son la falla. La posverdad es el entorno. La educación mediática es la defensa.</p>
    <div class="concept-more">
      <h3>Otros conceptos clave</h3>
      <dl class="concept-list">
        <div>
          <dt>${conceptIcon('echoChambers', 'related-icon')}<span>Cámaras de eco y burbujas de filtro</span></dt>
          <dd>Entornos digitales donde solo se ven opiniones que refuerzan las propias y el disenso desaparece.</dd>
        </div>
        <div>
          <dt>${conceptIcon('infodemic', 'related-icon')}<span>Infodemia</span></dt>
          <dd>Sobrecarga de información verdadera y falsa durante un problema agudo, que paraliza el juicio y dificulta hallar fuentes fiables.</dd>
        </div>
        <div>
          <dt>${conceptIcon('fallacies', 'related-icon')}<span>Falacias lógicas</span></dt>
          <dd>Errores en la estructura de un argumento que parecen válidos a simple vista.</dd>
        </div>
        <div>
          <dt>${conceptIcon('hanlon', 'related-icon')}<span>Navaja de Hanlon</span></dt>
          <dd>Regla heurística que evita atribuir a la maldad lo que se explica por el descuido o la incompetencia.</dd>
        </div>
        <div>
          <dt>${conceptIcon('dunningKruger', 'related-icon')}<span>Efecto Dunning-Kruger</span></dt>
          <dd>Sesgo donde quien sabe poco sobrestima su capacidad y quien sabe mucho tiende a dudar más.</dd>
        </div>
        <div>
          <dt>${conceptIcon('inoculation', 'related-icon')}<span>Inoculación psicológica</span></dt>
          <dd>Exponer a versiones debilitadas de una manipulación para desarrollar defensas antes de enfrentar la desinformación real.</dd>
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
