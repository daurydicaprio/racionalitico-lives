#!/usr/bin/env node
/**
 * build-icons.mjs — valida la biblioteca de iconos y genera sprite + preview.
 *
 * Uso:
 *   node build-icons.mjs            # valida, escribe sprite.svg y preview.html
 *   node build-icons.mjs --check    # solo valida
 *   node build-icons.mjs --inline   # imprime el sprite para pegar en un deck
 *   node build-icons.mjs --json     # resumen del manifiesto
 *
 * Los iconos viven en assets/icons/<categoría>/<nombre>.svg y se declaran en
 * assets/icons/icons.json. Reglas: viewBox 0 0 24 24, trazo 1.75,
 * stroke="currentColor", sin colores literales ni scripts.
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { projectRoot, rel, esc, attr, writeFile } from './lib/util.mjs';

const iconsRoot = join(projectRoot, 'assets', 'icons');
const manifestFile = join(iconsRoot, 'icons.json');
const spriteFile = join(iconsRoot, 'sprite.svg');
const previewFile = join(iconsRoot, 'preview.html');

const ROOT_ATTRS =
  'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';

function parseArgs(argv) {
  const opts = { check: false, inline: false, json: false };
  for (const arg of argv) {
    if (arg === '--check') opts.check = true;
    else if (arg === '--inline') opts.inline = true;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--help' || arg === '-h') opts.help = true;
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
  }
  return opts;
}

function fail(message) {
  throw new Error(message);
}

function readManifest() {
  let manifest;
  try {
    manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
  } catch (err) {
    fail(`No se pudo leer assets/icons/icons.json: ${err.message}`);
  }
  if (!Array.isArray(manifest.categories) || manifest.categories.length === 0) {
    fail('icons.json: falta el arreglo "categories".');
  }
  return manifest;
}

function iconSvg(file) {
  let source;
  try {
    source = readFileSync(file, 'utf8');
  } catch {
    fail(`Falta el archivo ${rel(file)}.`);
  }
  const match = source.match(/<svg\b([^>]*)>([\s\S]*)<\/svg>/);
  if (!match) fail(`${rel(file)}: no es un SVG válido.`);
  const attrs = match[1];
  const body = match[2].trim();
  const viewBox = attrs.match(/viewBox="([^"]+)"/);
  if (!viewBox || viewBox[1].replace(/\s+/g, ' ').trim() !== '0 0 24 24') {
    fail(`${rel(file)}: viewBox debe ser "0 0 24 24".`);
  }
  if (/<script\b/i.test(source)) fail(`${rel(file)}: no puede contener <script>.`);
  if (/<style\b/i.test(source)) fail(`${rel(file)}: no puede contener <style>.`);
  if (/<image\b/i.test(source)) fail(`${rel(file)}: no puede contener <image>.`);
  if (/\b(href|xlink:href)=/i.test(source)) fail(`${rel(file)}: no puede referenciar otros archivos.`);
  if (/#[0-9a-fA-F]{3,8}\b/.test(source)) fail(`${rel(file)}: usa currentColor, no colores literales.`);
  if (/\b(rgb|hsl|lab|lch)\(/i.test(source)) fail(`${rel(file)}: usa currentColor, no funciones de color.`);
  if (/\b(fill|stroke)="(?!none|currentColor)[^"]*"/.test(source)) {
    fail(`${rel(file)}: fill/stroke solo admite "none" o "currentColor".`);
  }
  const widths = [...source.matchAll(/stroke-width="([^"]+)"/g)].map((m) => m[1]);
  for (const width of widths) {
    if (width !== '1.75') fail(`${rel(file)}: stroke-width debe ser 1.75 (encontrado ${width}).`);
  }
  return { attrs, body };
}

function collect(manifest) {
  const seen = new Set();
  const categories = [];
  let total = 0;
  for (const category of manifest.categories) {
    if (!category.id || !category.label) fail('icons.json: cada categoría necesita id y label.');
    if (!Array.isArray(category.icons) || category.icons.length === 0) {
      fail(`icons.json: la categoría "${category.id}" no tiene iconos.`);
    }
    const icons = [];
    for (const icon of category.icons) {
      if (!icon.name || !icon.label || !icon.file) {
        fail(`icons.json: icono incompleto en "${category.id}".`);
      }
      if (!/^[a-z0-9-]+$/.test(icon.name)) {
        fail(`icons.json: nombre inválido "${icon.name}" (solo a-z, 0-9 y guion).`);
      }
      if (seen.has(icon.name)) fail(`icons.json: nombre repetido "${icon.name}".`);
      seen.add(icon.name);
      const file = join(iconsRoot, icon.file);
      const svg = iconSvg(file);
      icons.push({ ...icon, body: svg.body });
      total += 1;
    }
    categories.push({ ...category, icons });
  }
  return { categories, total };
}

function makeSprite(categories) {
  const symbols = categories
    .flatMap((category) => category.icons)
    .map(
      (icon) =>
        `  <symbol id="i-${icon.name}" viewBox="0 0 24 24" ${ROOT_ATTRS}>\n${icon.body
          .split('\n')
          .map((line) => `    ${line.trim()}`)
          .join('\n')}\n  </symbol>`
    )
    .join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">\n${symbols}\n</svg>\n`;
}

function makePreview(categories, total) {
  const sections = categories
    .map((category) => {
      const cards = category.icons
        .map(
          (icon) => `        <button class="card" type="button" data-name="${attr(icon.name)}" data-label="${attr(icon.label)}" data-tags="${attr(icon.tags.join(' '))}" title="Copiar el uso de ${attr(icon.label)}">
          <svg class="icon" aria-hidden="true"><use href="#i-${attr(icon.name)}"/></svg>
          <span class="card-name">${esc(icon.label)}</span>
          <span class="card-id">${esc(icon.name)}</span>
        </button>`
        )
        .join('\n');
      return `      <section class="group" data-category="${attr(category.id)}">
        <div class="group-head">
          <h2>${esc(category.label)}</h2>
          <span class="count">${category.icons.length}</span>
        </div>
        <div class="grid">
${cards}
        </div>
      </section>`;
    })
    .join('\n');

  return `<!doctype html>
<html lang="es-DO" data-theme="dark">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Iconos — Racionalítico</title>
<style>
  :root {
    color-scheme: dark;
    --bg: #111111;
    --surface: #181818;
    --surface-2: #202020;
    --border: #2C2C2C;
    --text: #F9F9F9;
    --text-sec: #EAEAEA;
    --muted: #82828B;
    --accent: #E52421;
    --accent-text: #F04A47;
    --size: 40px;
    --sans: Inter, "Helvetica Neue", Arial, sans-serif;
    --mono: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
  }
  html[data-theme="light"] {
    color-scheme: light;
    --bg: #F9F9F9;
    --surface: #FFFFFF;
    --surface-2: #F2F2F2;
    --border: #DEDEDE;
    --text: #111111;
    --text-sec: #181818;
    --muted: #55555B;
    --accent: #D61F1C;
    --accent-text: #D61F1C;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; }
  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    -webkit-font-smoothing: antialiased;
  }
  .wrap { max-width: 1200px; margin: 0 auto; padding: 48px 32px 72px; }
  header { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 24px; margin-bottom: 32px; }
  .eyebrow { font: 800 12px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; color: var(--accent-text); margin: 0 0 12px; }
  h1 { font-size: clamp(40px, 6vw, 72px); line-height: .95; letter-spacing: -.03em; margin: 0 0 10px; }
  .lede { margin: 0; color: var(--muted); font-size: 16px; line-height: 1.5; max-width: 58ch; }
  .lede b { color: var(--text-sec); font-weight: 700; }
  .tools { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
  .search, .toggle {
    height: 40px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text);
    border-radius: 8px;
    font: 600 14px/1 var(--sans);
    padding: 0 14px;
  }
  .search { width: min(280px, 70vw); }
  .search::placeholder { color: var(--muted); }
  .toggle { cursor: pointer; }
  .toggle:hover { border-color: var(--accent); }
  .size { display: flex; align-items: center; gap: 10px; color: var(--muted); font: 700 12px/1 var(--mono); text-transform: uppercase; letter-spacing: .08em; }
  .size input { accent-color: var(--accent); width: 110px; }
  .group { margin-top: 40px; }
  .group-head { display: flex; align-items: baseline; gap: 12px; border-bottom: 1px solid var(--border); padding-bottom: 10px; margin-bottom: 16px; }
  .group-head h2 { font-size: 20px; margin: 0; letter-spacing: -.01em; }
  .count { font: 700 12px/1 var(--mono); color: var(--muted); }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; }
  .card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 132px;
    padding: 18px 12px 14px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    color: var(--text);
    cursor: pointer;
    transition: border-color .15s ease, background .15s ease, transform .15s ease;
  }
  .card:hover, .card:focus-visible {
    border-color: var(--accent);
    background: var(--surface-2);
    transform: translateY(-2px);
    outline: none;
  }
  .card:active { transform: translateY(0); }
  .icon {
    width: var(--size);
    height: var(--size);
    fill: none;
    stroke: currentColor;
    stroke-width: 1.75;
    stroke-linecap: round;
    stroke-linejoin: round;
    color: var(--text);
  }
  .card:hover .icon, .card:focus-visible .icon { color: var(--accent-text); }
  .card-name { font-size: 13px; font-weight: 700; text-align: center; line-height: 1.2; }
  .card-id { font: 500 11px/1 var(--mono); color: var(--muted); }
  .card[hidden] { display: none; }
  .group[hidden] { display: none; }
  .empty { display: none; padding: 48px 0; color: var(--muted); font-size: 15px; }
  .empty.on { display: block; }
  footer { margin-top: 56px; border-top: 1px solid var(--border); padding-top: 18px; display: flex; flex-wrap: wrap; gap: 8px 24px; justify-content: space-between; color: var(--muted); font: 500 12px/1.5 var(--mono); }
  footer code { color: var(--text-sec); }
  .toast {
    position: fixed;
    left: 50%;
    bottom: 24px;
    transform: translate(-50%, 16px);
    background: var(--text);
    color: var(--bg);
    padding: 10px 16px;
    border-radius: 8px;
    font: 700 13px/1 var(--sans);
    opacity: 0;
    pointer-events: none;
    transition: opacity .18s ease, transform .18s ease;
  }
  .toast.on { opacity: 1; transform: translate(-50%, 0); }
  @media (max-width: 640px) {
    .wrap { padding: 32px 20px 56px; }
    .grid { grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); }
    .size { display: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    * { transition: none !important; }
  }
</style>
</head>
<body>
${makeSprite(categories)}
<div class="wrap">
  <header>
    <div>
      <p class="eyebrow">Racionalítico · Sistema</p>
      <h1>Iconos</h1>
      <p class="lede"><b>${total} iconos</b> de línea 24×24, trazo 1.75 y <b>currentColor</b>. Comida, energía y economía. Haz clic en uno para copiar su uso.</p>
    </div>
    <div class="tools">
      <input class="search" type="search" placeholder="Buscar icono…" aria-label="Buscar icono" />
      <label class="size">Tamaño <input type="range" min="16" max="64" step="4" value="40" aria-label="Tamaño del icono" /></label>
      <button class="toggle" type="button" aria-label="Cambiar tema">Claro</button>
    </div>
  </header>

${sections}

  <p class="empty">Sin coincidencias.</p>

  <footer>
    <span><code>assets/icons/</code> · manifiesto <code>icons.json</code></span>
    <span>Regenerar: <code>npm run icons:build</code></span>
  </footer>
</div>
<div class="toast" role="status" aria-live="polite"></div>
<script>
  const root = document.documentElement;
  const toggle = document.querySelector('.toggle');
  const search = document.querySelector('.search');
  const range = document.querySelector('.size input');
  const toast = document.querySelector('.toast');
  const cards = [...document.querySelectorAll('.card')];
  const groups = [...document.querySelectorAll('.group')];
  const empty = document.querySelector('.empty');

  function setTheme(theme) {
    root.dataset.theme = theme;
    toggle.textContent = theme === 'dark' ? 'Claro' : 'Oscuro';
    try { localStorage.setItem('racionalitico-icons-theme', theme); } catch {}
  }

  try {
    const saved = localStorage.getItem('racionalitico-icons-theme');
    if (saved === 'light' || saved === 'dark') setTheme(saved);
  } catch {}

  toggle.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  range.addEventListener('input', () => {
    root.style.setProperty('--size', range.value + 'px');
  });

  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    for (const card of cards) {
      const haystack = (card.dataset.name + ' ' + card.dataset.label + ' ' + card.dataset.tags).toLowerCase();
      const match = !query || haystack.includes(query);
      card.hidden = !match;
      if (match) visible += 1;
    }
    for (const group of groups) {
      group.hidden = ![...group.querySelectorAll('.card')].some((card) => !card.hidden);
    }
    empty.classList.toggle('on', visible === 0);
  });

  let toastTimer;
  for (const card of cards) {
    card.addEventListener('click', async () => {
      const snippet = '<svg class="icon" width="24" height="24" aria-hidden="true"><use href="#i-' + card.dataset.name + '"/></svg>';
      try {
        await navigator.clipboard.writeText(snippet);
        toast.textContent = 'Copiado · ' + card.dataset.label;
      } catch {
        toast.textContent = 'No se pudo copiar';
      }
      toast.classList.add('on');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('on'), 1600);
    });
  }
</script>
</body>
</html>
`;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      'Uso: npm run icons:build [-- --check|--inline|--json]\n' +
        '  --check    valida sin escribir\n' +
        '  --inline   imprime el sprite para pegar en un deck\n' +
        '  --json     imprime un resumen del manifiesto'
    );
    return;
  }
  const manifest = readManifest();
  const { categories, total } = collect(manifest);
  const sprite = makeSprite(categories);

  if (opts.json) {
    console.log(
      JSON.stringify(
        {
          total,
          grid: manifest.grid,
          stroke: manifest.stroke,
          categories: categories.map((category) => ({
            id: category.id,
            label: category.label,
            total: category.icons.length,
            icons: category.icons.map((icon) => icon.name),
          })),
        },
        null,
        2
      )
    );
    return;
  }

  if (opts.inline) {
    process.stdout.write(sprite);
    return;
  }

  if (opts.check) {
    const stale = [];
    const expectedSprite = makeSprite(categories);
    const expectedPreview = makePreview(categories, total);
    if (!existsSync(spriteFile) || readFileSync(spriteFile, 'utf8') !== expectedSprite) {
      stale.push('sprite.svg');
    }
    if (!existsSync(previewFile) || readFileSync(previewFile, 'utf8') !== expectedPreview) {
      stale.push('preview.html');
    }
    if (stale.length) {
      throw new Error(
        `Iconos desactualizados: ${stale.join(', ')}. Ejecuta npm run icons:build.`
      );
    }
    console.log(`\n✓ ${total} iconos válidos en ${categories.length} categorías.\n`);
    return;
  }

  writeFileSync(spriteFile, sprite);
  writeFileSync(previewFile, makePreview(categories, total));
  console.log(
    `\n✓ ${total} iconos · ${categories.length} categorías\n` +
      `  ${rel(spriteFile)}\n  ${rel(previewFile)}\n`
  );
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
