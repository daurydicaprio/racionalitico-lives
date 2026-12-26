/**
 * Piezas compartidas del sitio público (home + archivo de fuentes).
 *
 * Aquí viven los tokens, la barra, el pie, las animaciones de entrada y el
 * script de tema. `build-site.mjs` y `lib/sources.mjs` los comparten para que
 * el índice y el archivo de fuentes se lean como un solo producto.
 */

import { attr, esc } from './util.mjs';

export const SITE_URL = 'https://racionalitico.daurydicaprio.com';
export const GITHUB_URL = 'https://github.com/daurydicaprio/racionalitico-lives';
export const YOUTUBE_URL = 'https://www.youtube.com/@daurydicaprio';

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export function formatDate(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!match) return null;
  return `${Number(match[3])} ${MONTHS[Number(match[2]) - 1]} ${match[1]}`;
}

export const BASE_CSS = `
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
  html { scroll-behavior: smooth; scroll-padding-top: 92px; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  a { color: inherit; }
  img { display: block; max-width: 100%; }
  [hidden] { display: none !important; }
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
  .skip {
    position: fixed;
    top: 8px;
    left: 8px;
    z-index: 60;
    padding: 10px 14px;
    border-radius: 8px;
    background: var(--accent);
    color: #fff;
    font-size: .84rem;
    font-weight: 700;
    text-decoration: none;
    transform: translateY(-160%);
    transition: transform .2s ease;
  }
  .skip:focus { transform: none; }

  .site-header {
    position: sticky;
    top: 0;
    z-index: 40;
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
    border: 1px solid transparent;
    background: transparent;
    transition:
      width .4s cubic-bezier(.22, 1, .36, 1),
      max-width .4s cubic-bezier(.22, 1, .36, 1),
      background-color .3s ease,
      border-color .3s ease;
  }
  .site-header.is-scrolled .header-inner {
    width: 80%;
    max-width: 850px;
    background: color-mix(in srgb, var(--bg) 68%, transparent);
    border-color: color-mix(in srgb, var(--line) 82%, transparent);
    backdrop-filter: blur(18px) saturate(140%);
    -webkit-backdrop-filter: blur(18px) saturate(140%);
  }
  .brand { display: inline-flex; align-items: center; text-decoration: none; flex-shrink: 0; }
  .brand img {
    height: 32px;
    width: auto;
    transition: transform .3s cubic-bezier(.22, 1, .36, 1);
  }
  .site-header.is-scrolled .brand img { transform: scale(.94); }
  .brand .logo-light { display: none; }
  html[data-theme="light"] .brand .logo-dark { display: none; }
  html[data-theme="light"] .brand .logo-light { display: block; }
  .nav { display: flex; align-items: center; gap: 4px; }
  .nav a {
    position: relative;
    display: inline-flex;
    align-items: center;
    padding: 9px 12px;
    border-radius: 8px;
    color: var(--muted);
    text-decoration: none;
    line-height: 1;
    font-size: .84rem;
    font-weight: 650;
    letter-spacing: .01em;
    white-space: nowrap;
    transition: color .2s ease, background-color .2s ease;
  }
  .nav a:hover { color: var(--text); background: color-mix(in srgb, var(--text) 7%, transparent); }
  .nav a[aria-current="page"],
  .nav a[aria-current="location"] { color: var(--text); }
  .nav a[aria-current="page"]::after,
  .nav a[aria-current="location"]::after {
    content: "";
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 3px;
    height: 2px;
    border-radius: 2px;
    background: var(--accent);
    transform-origin: left;
    animation: navLine .35s cubic-bezier(.22, 1, .36, 1) both;
  }
  .nav-short { display: none; }
  .theme-toggle {
    width: 34px;
    height: 34px;
    margin-left: 4px;
    display: grid;
    place-items: center;
    border: 1px solid var(--line);
    border-radius: 50%;
    background: transparent;
    color: var(--muted);
    cursor: pointer;
    transition: border-color .2s ease, color .2s ease, transform .25s ease;
  }
  .theme-toggle:hover { border-color: var(--line-strong); color: var(--text); transform: rotate(-12deg); }
  .theme-toggle svg { width: 15px; height: 15px; }
  html[data-theme="dark"] .icon-moon { display: none; }
  html[data-theme="light"] .icon-sun { display: none; }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: .5em;
    padding: 11px 16px;
    border-radius: 999px;
    text-decoration: none;
    border: 1px solid var(--line-strong);
    color: var(--text);
    background: transparent;
    font-size: .88rem;
    font-weight: 650;
    line-height: 1;
    transition: border-color .2s ease, color .2s ease, background-color .2s ease, transform .25s cubic-bezier(.22, 1, .36, 1);
  }
  .btn--primary { background: var(--accent); border-color: var(--accent); color: #fff; }
  .btn:hover { border-color: var(--accent-text); color: var(--accent-text); transform: translateY(-1px); }
  .btn--primary:hover { color: #fff; background: var(--accent-text); border-color: var(--accent-text); }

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
    flex-wrap: wrap;
    align-items: center;
    gap: 16px;
  }
  .site-footer a {
    color: var(--muted);
    font-size: .82rem;
    text-decoration: underline;
    text-decoration-color: var(--line-strong);
    text-underline-offset: 4px;
    transition: color .2s ease, text-decoration-color .2s ease;
  }
  .site-footer a:hover { color: var(--text); text-decoration-color: currentColor; }
  .footer-meta {
    margin: 0;
    color: var(--muted);
    font-size: .78rem;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }

  @keyframes navLine {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
  }
  @keyframes riseIn {
    from { transform: translateY(10px); }
    to { transform: none; }
  }
  @keyframes softPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(229, 36, 33, .42); }
    55% { box-shadow: 0 0 0 6px rgba(229, 36, 33, 0); }
  }
  html.js [data-reveal] {
    opacity: 0;
    transform: translateY(16px);
    transition:
      opacity .65s cubic-bezier(.22, 1, .36, 1),
      transform .65s cubic-bezier(.22, 1, .36, 1);
    transition-delay: var(--reveal-delay, 0ms);
  }
  html.js [data-reveal].is-visible { opacity: 1; transform: none; }

  @media (max-width: 1000px) {
    .header-inner { gap: 16px; }
  }
  @media (max-width: 760px) {
    :root { --header-h: 64px; }
    .site-header { padding: 16px 12px 0; }
    .header-inner { padding: 8px 14px; gap: 12px; }
    .nav { gap: 0; }
    .nav a { padding: 9px 8px; font-size: .78rem; }
    .nav a[aria-current="page"]::after,
    .nav a[aria-current="location"]::after { left: 8px; right: 8px; }
    .brand img { height: 26px; }
    .theme-toggle { width: 32px; height: 32px; margin-left: 2px; }
    .footer-inner { padding: 36px 20px 44px; flex-direction: column; align-items: flex-start; gap: 24px; }
    .footer-right { align-items: flex-start; }
  }
  @media (max-width: 560px) {
    .nav-full { display: none; }
    .nav-short { display: inline; }
  }
  @media (max-width: 380px) {
    .site-header { padding: 12px 8px 0; }
    .header-inner { padding: 8px 10px; }
    .brand img { height: 23px; }
    .nav a { padding: 8px 6px; font-size: .74rem; }
    .theme-toggle { width: 30px; height: 30px; }
    .site-header.is-scrolled .header-inner { width: 92%; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: .01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: .01ms !important;
    }
    html.js [data-reveal] { opacity: 1 !important; transform: none !important; }
    .theme-toggle:hover,
    .btn:hover { transform: none; }
  }
`;

export function siteHeader({ root = './', current = 'home', homeHref, sourcesHref, livesHref }) {
  const home = homeHref || `${root}index.html`;
  const sources = sourcesHref || `${root}fuentes/index.html`;
  const lives = livesHref || `${home}#lives`;
  const decksHref = current === 'home' ? '#decks' : `${home}#decks`;
  const currentAttr = (value) => (current === value ? ' aria-current="page"' : '');
  return `<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="${attr(home)}" aria-label="Racionalítico — inicio">
      <img class="logo-dark" src="${attr(`${root}assets/brand/logo-white.png`)}" alt="Racionalítico" />
      <img class="logo-light" src="${attr(`${root}assets/brand/logo-black.png`)}" alt="Racionalítico" />
    </a>
    <nav class="nav" aria-label="Navegación principal">
      <a href="${attr(decksHref)}"><span class="nav-full">Presentaciones</span><span class="nav-short">Decks</span></a>
      <a href="${attr(lives)}"${currentAttr('lives')}>Lives</a>
      <a href="${attr(sources)}"${currentAttr('fuentes')}>Fuentes</a>
      <button class="theme-toggle" type="button" aria-label="Cambiar a tema claro">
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
</header>`;
}

export function siteFooter({ homeHref, sourcesHref, latest }) {
  const home = homeHref || './index.html';
  const sources = sourcesHref || './fuentes/index.html';
  return `<footer class="site-footer">
  <div class="footer-inner">
    <p class="footer-statement">Datos, contexto y fuentes para entender República Dominicana.</p>
    <div class="footer-right">
      <div class="footer-links">
        <a href="${attr(home)}">Presentaciones</a>
        <a href="${attr(sources)}">Fuentes</a>
        <a href="${GITHUB_URL}">GitHub</a>
      </div>
      <p class="footer-meta">${latest ? `Actualizado ${esc(formatDate(latest) || latest)} · ` : ''}Contenido CC BY-NC-SA 4.0</p>
    </div>
  </div>
</footer>`;
}

export function themeHeadScript() {
  return `<script>
  document.documentElement.classList.add('js');
  try {
    var saved = localStorage.getItem('racionalitico-theme');
    if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
  } catch (err) { /* almacenamiento no disponible */ }
</script>`;
}

export function siteScripts() {
  return `<script>
(function () {
  var root = document.documentElement;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.theme-toggle'));
  function labelTheme() {
    var dark = root.dataset.theme === 'dark';
    buttons.forEach(function (button) {
      button.setAttribute('aria-label', dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
      button.setAttribute('aria-pressed', dark ? 'false' : 'true');
    });
  }
  labelTheme();
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('racionalitico-theme', next); } catch (err) { /* noop */ }
      labelTheme();
    });
  });

  var header = document.querySelector('.site-header');
  if (header) {
    function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  var items = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (!items.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (item) { item.classList.add('is-visible'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  items.forEach(function (item) { observer.observe(item); });
})();
</script>`;
}
