#!/usr/bin/env node
/**
 * qa-deck.mjs — QA visual y de overflow con Chromium headless.
 *
 * Uso:
 *   node scripts/qa-deck.mjs <deck.html> [opciones]
 *
 * Opciones:
 *   --sizes 1366x768,1920x1080   Viewports (por defecto ambos)
 *   --themes light,dark          Temas (por defecto ambos)
 *   --shots 1,last               Láminas a capturar: números, "last" o "all"
 *   --no-shots                   Solo mide overflow
 *   --out <carpeta>              Carpeta de salida (por defecto .qa/<slug>)
 *   --chromium <binario>         Binario de Chromium
 *   --json                       Imprime el reporte JSON
 *
 * No usa Playwright ni Puppeteer: inyecta un arnés de medición en una copia
 * temporal del deck y usa `chromium --dump-dom` y `--screenshot`.
 */

import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, statSync } from 'node:fs';
import { resolve, join, dirname, basename } from 'node:path';
import { pathToFileURL } from 'node:url';
import { projectRoot, rel, pad2, slugify } from './lib/util.mjs';
import { resolveDeck } from './lib/decks.mjs';

function parseArgs(argv) {
  const opts = {
    sizes: ['1366x768', '1920x1080'],
    themes: ['light', 'dark'],
    shots: ['1', 'last'],
    shotsEnabled: true,
    json: false,
  };
  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--sizes') opts.sizes = argv[++i].split(',').map((s) => s.trim()).filter(Boolean);
    else if (arg === '--themes') opts.themes = argv[++i].split(',').map((s) => s.trim()).filter(Boolean);
    else if (arg === '--shots') opts.shots = argv[++i].split(',').map((s) => s.trim()).filter(Boolean);
    else if (arg === '--no-shots') opts.shotsEnabled = false;
    else if (arg === '--out') opts.out = argv[++i];
    else if (arg === '--chromium') opts.chromium = argv[++i];
    else if (arg === '--json') opts.json = true;
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
    else positional.push(arg);
  }
  return { opts, positional };
}

function findChromium(explicit) {
  if (explicit) return explicit;
  const candidates = ['chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable'];
  for (const bin of candidates) {
    const res = spawnSync('which', [bin], { encoding: 'utf8' });
    if (res.status === 0) return res.stdout.trim();
  }
  throw new Error('No encontré Chromium. Usa --chromium <ruta>.');
}

function parseSize(size) {
  const m = size.match(/^(\d+)x(\d+)$/);
  if (!m) throw new Error(`Viewport inválido: ${size}. Usa 1366x768.`);
  return { label: size, width: Number(m[1]), height: Number(m[2]) };
}

const STATIC_CSS = `<style id="qa-static">
  *, *::before, *::after {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
    transition-duration: 0s !important;
    transition-delay: 0s !important;
  }
  .slide { opacity: 0 !important; transform: none !important; }
  .slide.active { opacity: 1 !important; }
  .slide .anim { opacity: 1 !important; transform: none !important; }
  .slide .svg-bar, .slide .svg-hbar, .slide .hbar-fill,
  .slide .anim-pop, .slide .glass-water, .slide .unit-water {
    transform: none !important;
    opacity: 1 !important;
  }
  .slide .donut-seg { stroke-dasharray: var(--len, 377) 377 !important; }
</style>`;

const MEASURE_SCRIPT = (themes) => `
<script>
(function () {
  const THEMES = ${JSON.stringify(themes)};
  const out = { viewport: { width: innerWidth, height: innerHeight }, themes: {}, generatedAt: new Date().toISOString() };

  function visible(el) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    if (parseFloat(cs.opacity) === 0) return false;
    if (cs.position === 'fixed') return false;
    return true;
  }

  function limiter(text) {
    return String(text || '').replace(/\\s+/g, ' ').trim().slice(0, 80);
  }

  function measureOne(idx) {
    if (typeof goTo !== 'function') return [{ kind: 'harness', message: 'goTo() no está disponible' }];
    goTo(idx);
    void document.body.offsetHeight;

    const all = document.querySelectorAll('.slide');
    const slide = all[idx];
    if (!slide) return [{ kind: 'harness', message: 'Lámina ' + (idx + 1) + ' no existe' }];

    const issues = [];
    const vw = innerWidth;
    const vh = innerHeight;

    if (slide.scrollWidth > slide.clientWidth + 2) {
      issues.push({ kind: 'slide-x', message: 'scrollWidth ' + slide.scrollWidth + ' > ' + slide.clientWidth });
    }
    if (slide.scrollHeight > slide.clientHeight + 2) {
      issues.push({ kind: 'slide-y', message: 'scrollHeight ' + slide.scrollHeight + ' > ' + slide.clientHeight });
    }

    const stage = slide.querySelector('.stage, .stmt, .noir-shell');
    if (stage) {
      const r = stage.getBoundingClientRect();
      if (r.left < -1 || r.right > vw + 1 || r.top < -1 || r.bottom > vh + 1) {
        issues.push({
          kind: 'stage',
          message: 'stage ' + Math.round(r.left) + ',' + Math.round(r.top) + ' → ' + Math.round(r.right) + ',' + Math.round(r.bottom),
        });
      }
    }

    const nodes = slide.querySelectorAll('*');
    for (const el of nodes) {
      if (!visible(el)) continue;
      const tag = el.tagName.toLowerCase();
      if (['text', 'tspan', 'circle', 'rect', 'line', 'polyline', 'path', 'g', 'use', 'defs', 'clippath', 'mask'].includes(tag)) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      if (r.left < -1 || r.right > vw + 1 || r.top < -1 || r.bottom > vh + 1) {
        issues.push({
          kind: 'overflow',
          tag,
          cls: String(el.className || '').slice(0, 60),
          message: Math.round(r.left) + ',' + Math.round(r.top) + ' → ' + Math.round(r.right) + ',' + Math.round(r.bottom),
          text: limiter(el.textContent),
        });
      }
      const cs = getComputedStyle(el);
      const clipsX = cs.overflowX === 'hidden' || cs.overflowX === 'clip';
      const clipsY = cs.overflowY === 'hidden' || cs.overflowY === 'clip';
      if (clipsX && el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 2) {
        issues.push({ kind: 'clip-x', tag, cls: String(el.className || '').slice(0, 60), message: el.scrollWidth + ' > ' + el.clientWidth, text: limiter(el.textContent) });
      }
      if (clipsY && el.clientHeight > 0 && el.scrollHeight > el.clientHeight + 2) {
        issues.push({ kind: 'clip-y', tag, cls: String(el.className || '').slice(0, 60), message: el.scrollHeight + ' > ' + el.clientHeight, text: limiter(el.textContent) });
      }
    }

    // Deduplica: mismo kind + texto + mensaje.
    const seen = new Set();
    return issues.filter((issue) => {
      const key = issue.kind + '|' + issue.message + '|' + (issue.text || '') + '|' + (issue.cls || '');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 12);
  }

  async function run() {
    try {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
    } catch (err) { /* sin fuentes externas */ }

    const slides = Array.from(document.querySelectorAll('.slide'));
    for (const theme of THEMES) {
      document.documentElement.setAttribute('data-theme', theme);
      void document.body.offsetHeight;
      const rows = [];
      for (let i = 0; i < slides.length; i += 1) {
        const issues = measureOne(i);
        rows.push({
          index: i + 1,
          title: slides[i].dataset.title || '',
          issues,
        });
      }
      out.themes[theme] = rows;
    }

    const pre = document.createElement('pre');
    pre.id = 'qa-output';
    pre.textContent = encodeURIComponent(JSON.stringify(out));
    document.body.appendChild(pre);
    document.title = 'QA_DONE';
  }

  run();
})();
</script>`;

function injectHarness(html, themes) {
  return html
    .replace('</head>', `${STATIC_CSS}\n</head>`)
    .replace('</body>', `${MEASURE_SCRIPT(themes)}\n</body>`);
}

function screenshotHarness(html, theme, slideIndex) {
  return html
    .replace('</head>', `${STATIC_CSS}\n</head>`)
    .replace(
      '</body>',
      `<script>
document.documentElement.setAttribute('data-theme', ${JSON.stringify(theme)});
window.addEventListener('load', function () {
  try { goTo(${slideIndex}); } catch (err) { /* sin goTo */ }
});
</script>\n</body>`
    );
}

function runChromium(chromium, args) {
  return spawnSync(chromium, args, {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    timeout: 90000,
  });
}

function renderMeasure(chromium, file, size, themes, workDir) {
  const html = readFileSync(file, 'utf8');
  const harness = injectHarness(html, themes);
  const harnessFile = join(workDir, `measure-${size.width}x${size.height}.html`);
  writeFileSync(harnessFile, harness);

  // Chromium headless (new) resta ~87 px de chrome al viewport de --dump-dom,
  // pero --screenshot usa el alto exacto. Compensamos solo la medición.
  const args = [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--force-prefers-reduced-motion',
    `--window-size=${size.width},${size.height + 87}`,
    '--virtual-time-budget=6000',
    '--run-all-compositor-stages-before-draw',
    '--dump-dom',
    pathToFileURL(harnessFile).href,
  ];
  const res = runChromium(chromium, args);
  const dump = res.stdout || '';
  const m = dump.match(/<pre id="qa-output">([^<]*)<\/pre>/);
  if (!m) {
    return {
      error: `No se pudo medir a ${size.label}. Chromium salió con ${res.status}. ${(res.stderr || '').slice(-500)}`,
      rows: [],
    };
  }
  try {
    return { error: null, data: JSON.parse(decodeURIComponent(m[1])) };
  } catch (err) {
    return { error: `Reporte QA ilegible: ${err.message}`, rows: [] };
  }
}

function shotList(shots, total) {
  const list = [];
  for (const token of shots) {
    if (token === 'all') {
      for (let i = 1; i <= total; i += 1) list.push(i);
    } else if (token === 'last') {
      list.push(total);
    } else if (/^\d+$/.test(token)) {
      const n = Number(token);
      if (n >= 1 && n <= total) list.push(n);
    }
  }
  return [...new Set(list)].sort((a, b) => a - b);
}

function runShot(chromium, file, size, theme, index, outFile, workDir) {
  const html = readFileSync(file, 'utf8');
  const harness = screenshotHarness(html, theme, index - 1);
  const harnessFile = join(workDir, `shot-${index}-${theme}-${size.label}.html`);
  writeFileSync(harnessFile, harness);
  const args = [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--force-prefers-reduced-motion',
    `--window-size=${size.width},${size.height}`,
    '--virtual-time-budget=2500',
    '--run-all-compositor-stages-before-draw',
    `--screenshot=${outFile}`,
    pathToFileURL(harnessFile).href,
  ];
  const res = runChromium(chromium, args);
  const ok = res.status === 0 && existsSync(outFile) && statSync(outFile).size > 1000;
  return {
    ok,
    file: outFile,
    error: ok ? null : `screenshot falló (status ${res.status}) ${(res.stderr || '').slice(-300)}`,
  };
}

function main() {
  let parsed;
  try {
    parsed = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`\n✖ ${err.message}\n`);
    process.exit(2);
  }
  const { opts, positional } = parsed;
  const fileArg = positional[0];
  if (!fileArg) {
    console.error('Uso: node qa-deck.mjs <deck.html|número|slug> [--sizes 1366x768,1920x1080] [--themes light,dark] [--shots 1,last]');
    process.exit(2);
  }

  let file = fileArg;
  if (!file.endsWith('.html')) {
    try {
      file = resolveDeck(file).htmlFile;
    } catch (err) {
      console.error(`\n✖ ${err.message}\n`);
      process.exit(2);
    }
  }
  file = resolve(file);
  if (!existsSync(file)) {
    console.error(`\n✖ No existe ${file}\n`);
    process.exit(2);
  }

  let chromium;
  try {
    chromium = findChromium(opts.chromium);
  } catch (err) {
    console.error(`\n✖ ${err.message}\n`);
    process.exit(2);
  }

  const sizes = opts.sizes.map(parseSize);
  const themes = opts.themes.filter((t) => ['light', 'dark'].includes(t));
  if (themes.length === 0) {
    console.error('\n✖ --themes debe incluir light y/o dark.\n');
    process.exit(2);
  }

  const slug = basename(file).replace(/^racionalitico-/, '').replace(/\.html$/i, '') || slugify(basename(file));
  const outDir = resolve(opts.out || join(projectRoot, '.qa', slug));
  mkdirSync(outDir, { recursive: true });
  const workDir = join(outDir, '.harness');
  mkdirSync(workDir, { recursive: true });

  const html = readFileSync(file, 'utf8');
  const total = (html.match(/<section\b[^>]*class="[^"]*\bslide\b[^"]*"/g) || []).length;
  if (!total) {
    console.error('\n✖ No se encontraron láminas en el deck.\n');
    process.exit(2);
  }

  const report = {
    deck: file,
    slug,
    generatedAt: new Date().toISOString(),
    chromium,
    totalSlides: total,
    viewports: {},
    screenshots: [],
    errors: [],
  };

  for (const size of sizes) {
    const result = renderMeasure(chromium, file, size, themes, workDir);
    if (result.error) {
      report.errors.push(result.error);
      continue;
    }
    report.viewports[size.label] = result.data;
  }

  const shots = opts.shotsEnabled ? shotList(opts.shots, total) : [];
  for (const size of sizes) {
    for (const theme of themes) {
      for (const index of shots) {
        const outFile = join(outDir, `${slug}-${pad2(index)}-${theme}-${size.width}x${size.height}.png`);
        const shot = runShot(chromium, file, size, theme, index, outFile, workDir);
        report.screenshots.push({
          slide: index,
          theme,
          size: size.label,
          file: shot.file,
          ok: shot.ok,
          error: shot.error,
        });
        if (!shot.ok) report.errors.push(shot.error);
      }
    }
  }

  // Limpieza del arnés temporal.
  try {
    rmSync(workDir, { recursive: true, force: true });
  } catch (err) { /* noop */ }

  const lines = [];
  lines.push('');
  lines.push(`Deck: ${file}`);
  lines.push(`Chromium: ${chromium}`);
  lines.push(`Láminas: ${total} · Viewports: ${sizes.map((s) => s.label).join(', ')} · Temas: ${themes.join(', ')}`);

  let overflowCount = 0;
  for (const [label, data] of Object.entries(report.viewports)) {
    const vp = data.viewport;
    lines.push('');
    lines.push(`Viewport ${label} (medido ${vp.width}×${vp.height})`);
    for (const theme of themes) {
      const rows = data.themes?.[theme] || [];
      const bad = rows.filter((r) => r.issues.length > 0);
      overflowCount += bad.length;
      lines.push(`  ${theme}: ${bad.length === 0 ? '✓ sin overflow' : `${bad.length} lámina(s) con problemas`}`);
      for (const row of bad) {
        lines.push(`    ${pad2(row.index)} · ${row.title}`);
        for (const issue of row.issues.slice(0, 5)) {
          const extra = issue.text ? ` — "${issue.text}"` : '';
          const cls = issue.cls ? ` .${issue.cls.split(/\s+/).join('.')}` : '';
          lines.push(`      ⚠ ${issue.kind}${cls}: ${issue.message}${extra}`);
        }
        if (row.issues.length > 5) lines.push(`      … ${row.issues.length - 5} más`);
      }
    }
  }

  if (shots.length) {
    lines.push('');
    lines.push(`Capturas (${report.screenshots.length})`);
    for (const shot of report.screenshots) {
      lines.push(`  ${shot.ok ? '✓' : '✗'} ${rel(shot.file)}`);
    }
  }

  if (report.errors.length) {
    lines.push('');
    lines.push(`Errores de QA (${report.errors.length})`);
    report.errors.forEach((e) => lines.push(`  ✗ ${e}`));
  }

  lines.push('');
  lines.push(
    report.errors.length === 0 && overflowCount === 0
      ? '✓ QA sin overflow ni errores de captura.'
      : `✖ QA con ${overflowCount} problema(s) de layout y ${report.errors.length} error(es) de captura.`
  );
  lines.push('');

  const text = lines.join('\n');
  console.log(text);
  writeFileSync(join(outDir, 'qa-report.txt'), text);
  writeFileSync(join(outDir, 'qa-report.json'), `${JSON.stringify(report, null, 2)}\n`);
  console.log(`Reporte: ${rel(join(outDir, 'qa-report.txt'))}\n`);

  if (opts.json) console.log(JSON.stringify(report, null, 2));

  process.exit(report.errors.length > 0 || overflowCount > 0 ? 1 : 0);
}

main();
