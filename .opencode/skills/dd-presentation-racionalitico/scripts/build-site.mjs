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
 *
 * Las portadas de lives viven en `assets/lives/<videoId>.webp`. El índice lee
 * la emisión publicada de cada `deck.json` (`meta.emission`) y arma la sección
 * «Lives» con el video más reciente.
 */

import { createHash } from 'node:crypto';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { listDecks } from './lib/decks.mjs';
import { buildSources } from './lib/sources.mjs';
import {
  GITHUB_URL,
  SITE_URL,
  YOUTUBE_URL,
  BASE_CSS,
  formatDate,
  siteFooter,
  siteHeader,
  siteScripts,
  themeHeadScript,
} from './lib/site-ui.mjs';
import { attr, esc, projectRoot, rel } from './lib/util.mjs';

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

function hashFile(file) {
  return createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 8);
}

function videoIdFromUrl(url) {
  const raw = String(url || '').trim();
  if (!raw) return null;
  const patterns = [
    /youtube\.com\/live\/([A-Za-z0-9_-]{6,})/i,
    /youtube\.com\/watch\?[^#]*\bv=([A-Za-z0-9_-]{6,})/i,
    /youtu\.be\/([A-Za-z0-9_-]{6,})/i,
    /youtube\.com\/embed\/([A-Za-z0-9_-]{6,})/i,
  ];
  for (const pattern of patterns) {
    const match = pattern.exec(raw);
    if (match) return match[1];
  }
  return null;
}

function deckSummary(deck) {
  const meta = deck.meta || {};
  return meta.summary || meta.description || (deck.spec && deck.spec.subtitle) || '';
}

function sourceLink(archive, title) {
  if (!archive) return null;
  const detail =
    archive.kind === 'markdown'
      ? `${archive.count} secciones y ${archive.links || 0} enlaces`
      : `${archive.count} fuentes`;
  return {
    label: 'Fuentes',
    href: archive.href,
    ariaLabel: `Ver ${detail} del deck ${title}`,
  };
}

function deckCard(deck, { feature = false, hasThumb = false, archive = null, thumbHash = '', page = 0 } = {}) {
  const meta = deck.meta || {};
  const title = deckTitle(deck);
  const href = `decks/${deck.folder}/${basename(deck.htmlFile)}`;
  const summary = deckSummary(deck);
  const pageClass = page === 1 ? ' is-current-page' : '';
  const classes = ['deck-card', feature ? 'deck-card--feature' : ''].filter(Boolean).join(' ');
  const thumbRel = `assets/thumbs/${deck.folder}.webp${thumbHash ? `?v=${thumbHash}` : ''}`;
  const thumb = hasThumb
    ? `<img src="${attr(thumbRel)}" alt="${attr(`Portada del deck ${title}`)}" width="1200" height="675"${
        feature ? ' fetchpriority="high"' : ''
      } />`
    : `<span class="deck-fallback" aria-hidden="true">${esc(deck.number)}</span>`;
  const dateLabel = emissionDate(meta);
  const sources = sourceLink(archive, title);
  const pageAttr = page ? ` data-deck-page="${page}"` : '';

  return `<article class="${classes}${pageClass}"${pageAttr}>
  <a class="deck-thumb${hasThumb ? '' : ' deck-thumb--fallback'}" href="${attr(href)}" target="_blank" rel="noopener" aria-label="${attr(
    `Abrir ${title} en una pestaña nueva`
  )}">
    ${thumb}
    <span class="deck-num">${esc(deck.number)}</span>
  </a>
  <div class="deck-body">
    <h3><a href="${attr(href)}" target="_blank" rel="noopener">${esc(title)}</a></h3>
    ${feature && summary ? `<p class="deck-desc">${esc(summary)}</p>` : ''}
    <div class="deck-foot">
      ${dateLabel ? `<p class="deck-date">${esc(dateLabel)}</p>` : '<span></span>'}
      <div class="deck-links">
        ${
          sources
            ? `<a class="deck-sources" href="${attr(sources.href)}" aria-label="${attr(sources.ariaLabel)}">${esc(
                sources.label
              )}</a>`
            : ''
        }
      </div>
    </div>
  </div>
</article>`;
}

function formatDateWeekday(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!match) return iso || '';
  const day = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12);
  const weekday = day.toLocaleDateString('es-DO', { weekday: 'long' });
  const date = day
    .toLocaleDateString('es-DO', { day: 'numeric', month: 'short', year: 'numeric' })
    .replace(/\./g, '')
    .replace(/ de /g, ' ');
  return `${weekday} ${date}`;
}

function buildUpcomingLives(orderedDecks) {
  return orderedDecks
    .filter((deck) => deck.meta && deck.meta.emission && deck.meta.emission.planned && !deck.meta.emission.published)
    .map((deck) => ({
      title: deckTitle(deck),
      planned: deck.meta.emission.planned,
    }))
    .sort((a, b) => String(a.planned).localeCompare(String(b.planned)));
}

function deckPagination() {
  return `<nav class="deck-pagination" aria-label="Paginación de presentaciones">
  <button class="page-step" type="button" data-page-step="prev" disabled>Anterior</button>
  <div class="page-numbers" data-page-numbers></div>
  <button class="page-step" type="button" data-page-step="next">Siguiente</button>
</nav>`;
}

function buildLives(orderedDecks, livesDir) {
  return orderedDecks
    .filter((deck) => deck.meta && deck.meta.emission && deck.meta.emission.published && deck.meta.emission.url)
    .map((deck) => {
      const emission = deck.meta.emission;
      const videoId = videoIdFromUrl(emission.url);
      const localPoster = videoId ? join(livesDir, `${videoId}.webp`) : null;
      const hasLocalPoster = Boolean(localPoster && existsSync(localPoster));
      const title = emission.title || deckTitle(deck);
      return {
        deck,
        title,
        url: emission.url,
        published: emission.published,
        platform: emission.platform || 'YouTube',
        summary: deckSummary(deck),
        videoId,
        embedUrl: videoId
          ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`
          : null,
        poster: hasLocalPoster
          ? `assets/lives/${videoId}.webp?v=${hashFile(localPoster)}`
          : videoId
            ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
            : '',
        posterAlt: `Portada del live «${title}»`,
        href: `decks/${deck.folder}/${basename(deck.htmlFile)}`,
        number: (deck.meta && deck.meta.number) || deck.number,
        deckTitle: deckTitle(deck),
      };
    })
    .sort((a, b) => String(b.published).localeCompare(String(a.published)));
}

function liveCard(entry) {
  const date = formatDate(entry.published) || entry.published;
  const playable = Boolean(entry.videoId && entry.embedUrl);
  const media = `${entry.poster ? `<img src="${attr(entry.poster)}" alt="${attr(entry.posterAlt)}" width="1280" height="720" fetchpriority="high" />` : ''}
      <span class="live-play-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"></path></svg>
      </span>`;
  return `<article class="live-card">
  <div class="live-media">
    ${
      playable
        ? `<button class="live-play" type="button" data-video-id="${attr(entry.videoId)}" data-embed="${attr(
            entry.embedUrl
          )}" data-video-title="${attr(entry.title)}" aria-label="${attr(`Reproducir video: ${entry.title}`)}">
      ${media}
    </button>`
        : `<a class="live-play" href="${attr(entry.url)}" target="_blank" rel="noopener" aria-label="${attr(`Abrir video: ${entry.title}`)}">
      ${media}
    </a>`
    }
  </div>
  <div class="live-copy">
    <p class="live-meta">
      <span class="live-date">Emitido ${esc(date)}</span>
      <span>Deck ${esc(entry.number)} · ${esc(entry.deckTitle)}</span>
    </p>
    <h3>${esc(entry.title)}</h3>
    ${entry.summary ? `<p class="live-summary">${esc(entry.summary)}</p>` : ''}
    <div class="live-actions">
      <a href="${attr(entry.href)}" target="_blank" rel="noopener">Abrir presentación</a>
      <a href="${attr(entry.url)}" target="_blank" rel="noopener">Ver en ${esc(entry.platform)}</a>
    </div>
  </div>
</article>`;
}

function livesSection(lives, upcoming = []) {
  if (!lives.length) return '';
  const [latest, ...others] = lives;
  const next = upcoming[0] || null;
  const slots = [...others];
  if (next) slots.unshift({ upcoming: true, ...next });
  while (slots.length < 3) slots.push(null);
  const more = `<div class="live-more-wrap">
    <h3 class="live-more-head">Más lives</h3>
    <ul class="live-more" aria-label="Otros lives">
      ${slots
        .map((entry) => {
          if (!entry) {
            return `<li class="live-more-placeholder" aria-hidden="true"><span class="live-more-date">Próximamente</span><span class="live-more-name">Live por publicar</span></li>`;
          }
          if (entry.upcoming) {
            return `<li class="live-more-upcoming"><span class="live-more-date">Próximo live</span><span class="live-more-name">${esc(
              entry.title
            )} · ${esc(formatDateWeekday(entry.planned))}</span></li>`;
          }
          return `<li><a href="${attr(entry.url)}" target="_blank" rel="noopener"><span class="live-more-date">${esc(
            formatDate(entry.published) || entry.published
          )}</span><span class="live-more-name">${esc(entry.title)}</span></a></li>`;
        })
        .join('\n      ')}
    </ul>
  </div>`;
  return `<section class="lives" id="lives" aria-labelledby="lives-title">
  <div class="section-head">
    <h2 id="lives-title">Último live</h2>
    <a class="section-link" href="${YOUTUBE_URL}" target="_blank" rel="noopener">Canal en YouTube</a>
  </div>
  ${liveCard(latest)}
  ${more}
</section>`;
}

const PAGE_CSS = `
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
    overflow: hidden;
  }
  .intro::before {
    content: "";
    position: absolute;
    inset: -20% 10% auto;
    height: 70%;
    background: radial-gradient(closest-side, var(--hero-glow), transparent 70%);
    opacity: .65;
    pointer-events: none;
    animation: heroGlow 14s ease-in-out infinite alternate;
  }
  @keyframes heroGlow {
    from { transform: translate3d(-4%, 0, 0) scale(.96); opacity: .45; }
    to { transform: translate3d(4%, 2%, 0) scale(1.06); opacity: .75; }
  }
  .intro > * { position: relative; }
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
  .method-icon svg { width: 30px; height: 30px; }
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
  .hero-cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    justify-self: center;
    margin-top: clamp(44px, 4vw, 58px);
    min-width: min(250px, 100%);
    padding: 17px 32px;
    border-radius: 6px;
    background: var(--accent);
    color: #FFFFFF;
    font-size: 1.04rem;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -.01em;
    text-decoration: none;
    animation: riseIn .65s cubic-bezier(.22, 1, .36, 1) .16s both;
    transition: background-color .2s ease, transform .25s cubic-bezier(.22, 1, .36, 1);
  }
  .hero-cta:hover { background: var(--accent-text); transform: translateY(-1px); }

  .section-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 18px;
    margin-bottom: clamp(22px, 2.8vw, 32px);
  }
  .section-head h2 {
    margin: 0;
    font-size: clamp(1.6rem, 2.6vw, 2.2rem);
    font-weight: 750;
    letter-spacing: -.04em;
  }
  .section-link {
    color: var(--muted);
    font-size: .9rem;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
    transition: color .2s ease;
  }
  .section-link:hover { color: var(--accent-text); }

  .lives {
    max-width: var(--max);
    margin: 0 auto;
    padding: clamp(64px, 7vw, 96px) 24px 0;
  }
  .live-card {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(300px, .8fr);
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 16px;
    overflow: hidden;
    transition: border-color .3s ease;
  }
  .live-card:hover { border-color: var(--line-strong); }
  .live-media {
    position: relative;
    aspect-ratio: 16 / 9;
    background: #000;
    min-width: 0;
  }
  .live-media iframe,
  .live-play {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
  }
  .live-play {
    display: block;
    padding: 0;
    background: #000;
    color: #fff;
    cursor: pointer;
    overflow: hidden;
    text-align: left;
  }
  .live-play img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .live-play-icon {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 2;
    width: 60px;
    height: 60px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: rgba(14, 14, 17, .72);
    border: 1px solid rgba(255, 255, 255, .34);
    color: #fff;
    transform: translate(-50%, -50%);
    transition: background-color .2s ease, border-color .2s ease;
  }
  .live-play-icon svg { width: 24px; height: 24px; margin-left: 2px; }
  .live-play:hover .live-play-icon,
  .live-play:focus-visible .live-play-icon {
    background: var(--accent);
    border-color: var(--accent);
  }
  .live-copy {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 12px;
    padding: clamp(24px, 3vw, 40px);
    min-width: 0;
  }
  .live-meta {
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px 12px;
    color: var(--muted);
    font-size: .8rem;
    font-weight: 600;
    line-height: 1.4;
  }
  .live-date { color: var(--accent-text); }
  .live-copy h3 {
    margin: 0;
    font-size: clamp(1.3rem, 1.9vw, 1.75rem);
    font-weight: 750;
    line-height: 1.14;
    letter-spacing: -.03em;
    text-wrap: balance;
  }
  .live-summary {
    margin: 0;
    max-width: 46ch;
    color: var(--muted);
    font-size: .94rem;
    line-height: 1.58;
    text-wrap: pretty;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .live-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
    margin-top: 4px;
  }
  .live-actions a {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding-bottom: 2px;
    color: var(--text);
    border-bottom: 1px solid var(--line-strong);
    font-size: .86rem;
    font-weight: 650;
    line-height: 1.3;
    text-decoration: none;
    transition: color .2s ease, border-color .2s ease;
  }
  .live-actions a:first-child {
    color: var(--accent-text);
    border-color: color-mix(in srgb, var(--accent-text) 45%, transparent);
  }
  .live-actions a:hover { color: var(--accent-text); border-color: var(--accent-text); }
  .live-more-wrap { margin-top: 22px; }
  .live-more-head {
    margin: 0 0 8px;
    color: var(--muted);
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .75rem;
    font-weight: 700;
    letter-spacing: .08em;
    text-transform: uppercase;
  }
  .live-more {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 6px;
  }
  .live-more a,
  .live-more-placeholder,
  .live-more-upcoming {
    display: grid;
    grid-template-columns: 112px minmax(0, 1fr);
    align-items: baseline;
    gap: 12px;
    padding: 10px 14px;
    border-radius: 10px;
    background: var(--surface);
    color: var(--text);
    font-size: .9rem;
    line-height: 1.4;
    text-decoration: none;
    transition: background-color .2s ease;
  }
  .live-more a:hover { background: var(--surface-2); }
  .live-more-date {
    color: var(--accent-text);
    font-size: .82rem;
    font-weight: 650;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .live-more-placeholder { color: var(--muted); opacity: .62; }
  .live-more-placeholder .live-more-date { color: var(--muted); }
  .live-more-upcoming { background: var(--surface-2); }

  .decks {
    max-width: var(--max);
    margin: 0 auto;
    padding: clamp(64px, 7vw, 96px) 24px clamp(88px, 9vw, 120px);
  }
  .deck-feature { margin-bottom: clamp(20px, 2.4vw, 30px); }
  .deck-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(18px, 2vw, 26px);
  }
  .deck-card {
    display: flex;
    flex-direction: column;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 16px;
    overflow: hidden;
    transition:
      transform .4s cubic-bezier(.22, 1, .36, 1),
      border-color .3s ease,
      background-color .3s ease;
  }
  .deck-card:hover {
    transform: translateY(-4px);
    border-color: var(--line-strong);
    background: var(--surface-2);
  }
  .deck-thumb {
    position: relative;
    display: block;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: var(--surface-2);
    text-decoration: none;
  }
  .deck-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform .7s cubic-bezier(.22, 1, .36, 1);
  }
  .deck-card:hover .deck-thumb img { transform: scale(1.035); }
  .deck-thumb--fallback { display: grid; place-items: center; }
  .deck-fallback {
    font-size: clamp(3rem, 8vw, 6rem);
    font-weight: 800;
    letter-spacing: -.06em;
    color: var(--line);
  }
  .deck-thumb .deck-num {
    position: absolute;
    top: 12px;
    left: 14px;
    z-index: 1;
    color: #F4F3EF;
    font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
    font-size: .78rem;
    font-weight: 600;
    letter-spacing: .12em;
    text-shadow: 0 1px 8px rgba(0, 0, 0, .65);
  }
  .deck-body {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 10px;
    padding: 18px 18px 16px;
    min-width: 0;
  }
  .deck-body h3 {
    margin: 0;
    font-size: 1.12rem;
    font-weight: 720;
    line-height: 1.22;
    letter-spacing: -.02em;
    text-wrap: balance;
  }
  .deck-body h3 a {
    text-decoration: none;
    transition: color .2s ease;
  }
  .deck-body h3 a:hover { color: var(--accent-text); }
  .deck-desc {
    margin: 0;
    color: var(--muted);
    font-size: .96rem;
    line-height: 1.6;
    text-wrap: pretty;
  }
  .deck-foot {
    margin-top: auto;
    padding-top: 10px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px 12px;
  }
  .deck-date {
    margin: 0;
    color: var(--muted);
    font-size: .82rem;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  .deck-links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin-left: auto;
  }
  .deck-sources {
    display: inline-flex;
    align-items: center;
    color: var(--muted);
    font-size: .82rem;
    font-weight: 650;
    text-decoration: none;
    text-underline-offset: 3px;
    white-space: nowrap;
    transition: color .2s ease;
  }
  .deck-sources:hover { color: var(--accent-text); text-decoration: underline; }

  .deck-pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: clamp(28px, 3vw, 40px);
  }
  .deck-pagination button {
    min-height: 42px;
    padding: 10px 14px;
    border: 1px solid var(--line);
    border-radius: 6px;
    background: var(--surface);
    color: var(--text);
    font: inherit;
    font-size: .92rem;
    font-weight: 650;
    line-height: 1;
    cursor: pointer;
    transition: border-color .2s ease, color .2s ease, background-color .2s ease;
  }
  .deck-pagination button:hover:not(:disabled) {
    border-color: var(--line-strong);
    color: var(--accent-text);
  }
  .deck-pagination button:disabled { opacity: .35; cursor: not-allowed; }
  .page-numbers { display: flex; align-items: center; gap: 6px; }
  .deck-pagination .page-num { min-width: 42px; padding: 10px 12px; }
  .deck-pagination .page-num[aria-current="page"] {
    border-color: var(--accent);
    background: var(--accent);
    color: #FFFFFF;
  }
  html.js .deck-card[data-deck-page]:not(.is-current-page) { display: none; }
  html:not(.js) .deck-pagination { display: none; }
  .decks-all-sources {
    margin: clamp(28px, 3vw, 40px) 0 0;
    text-align: center;
  }
  .decks-all-sources a {
    color: var(--muted);
    font-size: .95rem;
    font-weight: 650;
    text-decoration: underline;
    text-decoration-color: var(--line-strong);
    text-underline-offset: 4px;
    transition: color .2s ease, text-decoration-color .2s ease;
  }
  .decks-all-sources a:hover { color: var(--accent-text); text-decoration-color: currentColor; }

  .deck-card--feature {
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(300px, .85fr);
  }
  .deck-card--feature .deck-thumb { aspect-ratio: auto; height: 100%; min-height: 320px; }
  .deck-card--feature .deck-body {
    justify-content: center;
    gap: 12px;
    padding: clamp(24px, 3vw, 40px);
  }
  .deck-card--feature .deck-body h3 {
    font-size: clamp(1.6rem, 2.6vw, 2.3rem);
    line-height: 1.08;
    letter-spacing: -.035em;
  }
  .deck-card--feature .deck-desc {
    max-width: 46ch;
    font-size: .96rem;
    line-height: 1.6;
  }
  .deck-card--feature .deck-foot { padding-top: 14px; gap: 10px 16px; }
  .deck-card--feature .deck-date,
  .deck-card--feature .deck-sources { font-size: .84rem; }

  .about {
    max-width: var(--max);
    margin: 0 auto;
    padding: clamp(64px, 7vw, 96px) 24px clamp(56px, 6vw, 80px);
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
  .about-graphic { width: 100%; max-width: 420px; justify-self: end; }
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
  .concept-grid li:hover { background: var(--surface-2); transform: translateY(-3px); }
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
  .concept-list dt { font-size: .94rem; font-weight: 700; letter-spacing: -.01em; }
  .concept-list dd {
    margin: 5px 0 0;
    color: var(--muted);
    font-size: .86rem;
    line-height: 1.45;
    text-wrap: pretty;
  }

  @media (max-width: 1000px) {
    .live-card { grid-template-columns: 1fr; }
    .live-media { aspect-ratio: 16 / 9; }
    .deck-card--feature { grid-template-columns: 1fr; }
    .deck-card--feature .deck-thumb { aspect-ratio: 16 / 9; height: auto; min-height: 0; }
    .deck-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .about { grid-template-columns: 1fr; }
    .about-graphic { justify-self: start; max-width: 360px; }
    .concept-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .concept-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 760px) {
    .intro { padding: calc(var(--header-h) + 24px) 20px 32px; border-radius: 0 0 20px 20px; }
    .method { grid-template-columns: 1fr; gap: 24px; margin-top: 48px; }
    .method-icon { width: 60px; height: 60px; }
    .method-icon svg { width: 26px; height: 26px; }
    .hero-cta { margin-top: 38px; padding: 14px 22px; font-size: .94rem; }
    .section-head { align-items: flex-start; flex-direction: column; gap: 10px; }
    .lives { padding: 56px 20px 0; }
    .live-copy { padding: 22px 20px 24px; }
    .live-play-icon { width: 54px; height: 54px; }
    .live-play-icon svg { width: 22px; height: 22px; }
    .live-more a, .live-more-placeholder, .live-more-upcoming { grid-template-columns: 96px minmax(0, 1fr); gap: 8px; padding: 10px 12px; }
    .deck-pagination { flex-wrap: wrap; }
    .decks { padding: 56px 20px 88px; }
    .about { padding: 56px 20px 72px; }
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
    .concept-role { grid-area: role; margin-top: 8px; padding-top: 0; font-size: .8rem; }
    .concept-more { padding: 22px 20px; }
    .concept-list { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 20px; }
  }
  @media (max-width: 680px) {
    .deck-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 380px) {
    .concept-list { grid-template-columns: 1fr; gap: 16px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .intro::before { animation: none; opacity: .55; }
    .hero-cta:hover { transform: none; }
    .deck-card:hover { transform: none; }
  }
`;

function liveScript() {
  return `<script>
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.live-play[data-embed]'));
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var media = button.closest('.live-media');
      if (!media) return;
      var frame = document.createElement('iframe');
      frame.src = button.dataset.embed;
      frame.title = button.dataset.videoTitle || 'Video de YouTube';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.allowFullscreen = true;
      media.innerHTML = '';
      media.appendChild(frame);
      frame.focus();
    });
  });
})();
</script>`;
}

function paginationScript() {
  return `<script>
(function () {
  var nav = document.querySelector('.deck-pagination');
  var grid = document.querySelector('.deck-grid');
  if (!nav || !grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-deck-page]'));
  if (!cards.length) return;
  var pages = Math.max.apply(null, cards.map(function (card) { return Number(card.getAttribute('data-deck-page')) || 1; }));
  if (pages < 2) return;
  var numbers = nav.querySelector('[data-page-numbers]');
  var prev = nav.querySelector('[data-page-step="prev"]');
  var next = nav.querySelector('[data-page-step="next"]');
  var current = 1;
  var buttons = [];
  for (var p = 1; p <= pages; p += 1) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'page-num';
    button.textContent = String(p);
    button.setAttribute('aria-label', 'Página ' + p);
    button.addEventListener('click', function (event) {
      go(Number(event.currentTarget.textContent));
    });
    numbers.appendChild(button);
    buttons.push(button);
  }
  function render() {
    cards.forEach(function (card) {
      card.classList.toggle('is-current-page', Number(card.getAttribute('data-deck-page')) === current);
    });
    buttons.forEach(function (button, index) {
      if (index + 1 === current) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    prev.disabled = current === 1;
    next.disabled = current === pages;
  }
  function go(page) {
    if (page < 1 || page > pages || page === current) return;
    current = page;
    render();
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var target = document.getElementById('decks');
    if (target) {
      var top = target.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
    }
  }
  prev.addEventListener('click', function () { go(current - 1); });
  next.addEventListener('click', function () { go(current + 1); });
  render();
})();
</script>`;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const decks = listDecks();
  // El 000 es el deck de sistema: material interno, no se publica ni entra al índice.
  // Un deck sin HTML todavía no es navegable; no debe aparecer como tarjeta rota.
  const visibleDecks = decks.filter(
    (deck) => deck.number !== '000' && existsSync(deck.htmlFile)
  );
  const thumbsDir = join(projectRoot, 'assets', 'thumbs');
  const livesDir = join(projectRoot, 'assets', 'lives');
  const siteThumbsDir = join(opts.out, 'assets', 'thumbs');
  const siteLivesDir = join(opts.out, 'assets', 'lives');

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
  rmSync(siteLivesDir, { recursive: true, force: true });
  mkdirSync(siteLivesDir, { recursive: true });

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
  const thumbHashes = new Map(
    visibleDecks.map((deck) => {
      const file = join(thumbsDir, `${deck.folder}.webp`);
      return [deck.folder, existsSync(file) ? hashFile(file) : ''];
    })
  );

  for (const deck of visibleDecks) {
    if (!hasThumb.get(deck.folder)) continue;
    copyFileSync(
      join(thumbsDir, `${deck.folder}.webp`),
      join(siteThumbsDir, `${deck.folder}.webp`)
    );
  }

  if (existsSync(livesDir)) {
    for (const file of readdirSync(livesDir)) {
      if (!file.endsWith('.webp')) continue;
      copyFileSync(join(livesDir, file), join(siteLivesDir, file));
    }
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
  const lives = buildLives(orderedDecks, livesDir);
  const upcomingLives = buildUpcomingLives(orderedDecks);
  const PAGE_SIZE = 6;
  const readyCards = readyDecks
    .map((deck) =>
      deckCard(deck, {
        feature: true,
        hasThumb: hasThumb.get(deck.folder),
        archive: archive.get(deck.folder),
        thumbHash: thumbHashes.get(deck.folder),
      })
    )
    .join('\n');
  const reviewCards = reviewDecks
    .map((deck, index) =>
      deckCard(deck, {
        hasThumb: hasThumb.get(deck.folder),
        archive: archive.get(deck.folder),
        thumbHash: thumbHashes.get(deck.folder),
        page: Math.floor(index / PAGE_SIZE) + 1,
      })
    )
    .join('\n');
  const reviewPageCount = Math.ceil(reviewDecks.length / PAGE_SIZE);
  const pagination = reviewPageCount > 1 ? deckPagination() : '';

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Presentaciones de Racionalítico',
    itemListElement: orderedDecks.map((deck, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: deckTitle(deck),
      url: `${SITE_URL}/decks/${deck.folder}/${basename(deck.htmlFile)}`,
    })),
  };
  const graph = [itemList];
  for (const entry of lives) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: entry.title,
      description: entry.summary,
      thumbnailUrl: entry.poster ? `${SITE_URL}/${entry.poster.split('?')[0]}` : undefined,
      uploadDate: entry.published,
      embedUrl: entry.embedUrl || entry.url,
      url: entry.url,
    });
  }
  const jsonLd = JSON.stringify(graph.length === 1 ? itemList : { '@context': 'https://schema.org', '@graph': graph }).replace(
    /</g,
    '\\u003c'
  );

  const latest =
    visibleDecks
      .map((deck) => {
        const meta = deck.meta || {};
        return (meta.emission && meta.emission.published) || meta.updated;
      })
      .filter(Boolean)
      .sort()
      .pop() || new Date().toISOString().slice(0, 10);

  const firstThumb = orderedDecks.find((deck) => hasThumb.get(deck.folder));
  const ogImage = firstThumb
    ? `${SITE_URL}/assets/thumbs/${firstThumb.folder}.webp`
    : `${SITE_URL}/assets/brand/logo-white.png`;
  const pageDescription =
    'Datos, contexto y fuentes para entender República Dominicana. Presentaciones sobre energía, economía, educación, corrupción y poder.';

  const html = `<!doctype html>
<html lang="es" data-theme="dark">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Racionalítico — Presentaciones</title>
<meta name="description" content="${attr(pageDescription)}" />
<link rel="canonical" href="${SITE_URL}/" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Racionalítico" />
<meta property="og:locale" content="es_DO" />
<meta property="og:title" content="Racionalítico — Presentaciones" />
<meta property="og:description" content="${attr(pageDescription)}" />
<meta property="og:url" content="${SITE_URL}/" />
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
${themeHeadScript()}
<style>${BASE_CSS}${PAGE_CSS}</style>
</head>
<body>
${siteHeader({ root: './', current: 'home', homeHref: './index.html', sourcesHref: 'fuentes/index.html', livesHref: '#lives' })}
<main id="contenido">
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
    <a class="hero-cta" href="#decks">Aprender con datos</a>
  </section>
${livesSection(lives, upcomingLives)}
  <section class="decks" id="decks" aria-labelledby="decks-title">
    <div class="section-head" data-reveal>
      <h2 id="decks-title">Presentaciones</h2>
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
    ${pagination}
    <p class="decks-all-sources"><a href="fuentes/index.html">Ver todas las fuentes</a></p>
  </section>

  <section class="about" aria-labelledby="about-title">
    <div class="about-copy" data-reveal>
      <h2 id="about-title">Del relato al dato.</h2>
      <p>Toda cifra cambia de sentido según qué se mide, con qué se compara y qué se deja fuera. Cuando una versión se repite más que la evidencia, entra la posverdad.</p>
      <p>Racionalítico vuelve a la fuente y muestra el contexto que el titular omite.</p>
    </div>
    <div class="about-graphic" aria-hidden="true" data-reveal style="--reveal-delay:90ms">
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
    <div class="concepts-head" data-reveal>
      <h2 id="concepts-title">Pensamiento crítico</h2>
    </div>
    <ol class="concept-grid">
      <li data-reveal>
        <span class="concept-num">01</span>
        <h3>Epistemología</h3>
        <p>Cómo distinguimos lo que sabemos de lo que creemos.</p>
        <span class="concept-role">Fija las reglas.</span>
      </li>
      <li data-reveal style="--reveal-delay:70ms">
        <span class="concept-num">02</span>
        <h3>Sesgos cognitivos</h3>
        <p>Atajos mentales que tuercen el juicio sin que lo notes.</p>
        <span class="concept-role">Son la falla.</span>
      </li>
      <li data-reveal style="--reveal-delay:140ms">
        <span class="concept-num">03</span>
        <h3>Posverdad</h3>
        <p>Cuando la emoción pesa más que el hecho comprobado.</p>
        <span class="concept-role">Es el entorno.</span>
      </li>
      <li data-reveal style="--reveal-delay:210ms">
        <span class="concept-num">04</span>
        <h3>Educación mediática</h3>
        <p>Leer, cuestionar y producir mensajes con criterio.</p>
        <span class="concept-role">Es la defensa.</span>
      </li>
    </ol>
    <div class="concept-more" data-reveal>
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
</main>
${siteFooter({ homeHref: './index.html', sourcesHref: 'fuentes/index.html', latest })}
${lives.length ? liveScript() : ''}
${pagination ? paginationScript() : ''}
${siteScripts()}
</body>
</html>
`;

  writeFileSync(join(opts.out, 'index.html'), html);
  console.log(`\n✔ Sitio generado: ${rel(join(opts.out, 'index.html'))}`);
  console.log(
    `  Decks: ${visibleDecks.length} · Miniaturas: ${[...hasThumb.values()].filter(Boolean).length} · Lives: ${lives.length}\n`
  );
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
