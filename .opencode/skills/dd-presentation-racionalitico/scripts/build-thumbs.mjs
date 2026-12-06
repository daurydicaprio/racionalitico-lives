#!/usr/bin/env node
/**
 * build-thumbs.mjs — genera la miniatura de la primera lámina de cada deck.
 *
 * Uso:
 *   node build-thumbs.mjs [deck...] [opciones]
 *
 * Opciones:
 *   --out <carpeta>       Destino de los WebP (por defecto assets/thumbs)
 *   --size 1600x900       Viewport de captura
 *   --width 1200          Ancho final del WebP
 *   --quality 82          Calidad WebP
 *   --theme auto|dark|light
 *   --force               Sobrescribe miniaturas existentes
 *   --chromium <binario>  Binario de Chromium
 *   --json                Imprime el reporte JSON
 *
 * Las miniaturas se versionan en assets/thumbs para que `site:build` no
 * dependa de Chromium en GitHub Actions. El script es local.
 */

import { spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { listDecks } from './lib/decks.mjs';
import { projectRoot, rel } from './lib/util.mjs';

const STATIC_CSS = `<style id="thumb-static">
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
    caret-color: transparent !important;
  }
  html, body { cursor: default !important; }
  .chrome, #progressBar, .modal, .blackout, .dots, .hint-inline { display: none !important; }
  .slide { opacity: 0 !important; transform: none !important; }
  .slide:first-child, .slide.active { opacity: 1 !important; }
  .slide .anim { opacity: 1 !important; transform: none !important; }
  .slide .svg-bar, .slide .svg-hbar, .slide .hbar-fill,
  .slide .anim-pop, .slide .glass-water, .slide .unit-water {
    transform: none !important;
    opacity: 1 !important;
  }
  .slide .donut-seg { stroke-dasharray: var(--len, 377) 377 !important; }
</style>`;

const SHOW_FIRST = (theme) => `<script>
(function () {
  var THEME = ${JSON.stringify(theme)};
  function showFirst() {
    document.documentElement.setAttribute('data-theme', THEME);
    try { if (typeof goTo === 'function') goTo(0); } catch (err) { /* sin goTo */ }
    var slides = document.querySelectorAll('.slide');
    for (var i = 0; i < slides.length; i += 1) {
      slides[i].classList.toggle('active', i === 0);
    }
    var first = slides[0];
    if (first) {
      document.body.classList.toggle('on-accent', first.classList.contains('slide--panel'));
      document.body.classList.toggle('on-noir', first.classList.contains('slide--noir'));
    }
    document.body.classList.remove('show-ui');
    var hidden = document.querySelectorAll('.chrome, #progressBar, .modal, .blackout, .dots, .hint-inline');
    for (var j = 0; j < hidden.length; j += 1) hidden[j].style.display = 'none';
    void document.body.offsetHeight;
  }
  if (document.readyState === 'complete') showFirst();
  else window.addEventListener('load', showFirst);
  window.addEventListener('load', function () {
    requestAnimationFrame(showFirst);
  });
})();
</script>`;

function parseArgs(argv) {
  const opts = {
    out: join(projectRoot, 'assets', 'thumbs'),
    size: '1600x900',
    width: 1200,
    quality: 82,
    theme: 'auto',
    force: false,
    json: false,
    targets: [],
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--out') opts.out = resolve(argv[++i]);
    else if (arg === '--size') opts.size = argv[++i];
    else if (arg === '--width') opts.width = Number(argv[++i]);
    else if (arg === '--quality') opts.quality = Number(argv[++i]);
    else if (arg === '--theme') opts.theme = argv[++i];
    else if (arg === '--force') opts.force = true;
    else if (arg === '--chromium') opts.chromium = argv[++i];
    else if (arg === '--imagemagick') opts.imagemagick = argv[++i];
    else if (arg === '--json') opts.json = true;
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
    else opts.targets.push(arg);
  }
  return opts;
}

function findBinary(explicit, candidates, label) {
  if (explicit) return explicit;
  for (const bin of candidates) {
    const res = spawnSync('which', [bin], { encoding: 'utf8' });
    if (res.status === 0) return res.stdout.trim();
  }
  throw new Error(`No encontré ${label}. Usa una ruta explícita.`);
}

function parseSize(size) {
  const match = String(size).match(/^(\d+)x(\d+)$/);
  if (!match) throw new Error(`Viewport inválido: ${size}. Usa 1600x900.`);
  return { width: Number(match[1]), height: Number(match[2]), label: size };
}

function selectDecks(targets) {
  const decks = listDecks();
  if (targets.length === 0) return decks;
  return targets.map((target) => {
    const clean = String(target).replace(/^decks\//, '').replace(/\/+$/, '');
    const found = decks.find(
      (deck) => deck.number === clean || deck.folder === clean || deck.slug === clean
    );
    if (!found) {
      throw new Error(`No encuentro el deck "${target}".`);
    }
    return found;
  });
}

function harness(html, theme) {
  return html
    .replace('</head>', `${STATIC_CSS}\n</head>`)
    .replace('</body>', `${SHOW_FIRST(theme)}\n</body>`);
}

function runChromium(chromium, args) {
  return spawnSync(chromium, args, {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    timeout: 90000,
  });
}

function capture(chromium, file, theme, size, outFile, workDir) {
  const html = readFileSync(file, 'utf8');
  const harnessFile = join(workDir, 'thumb.html');
  writeFileSync(harnessFile, harness(html, theme));
  const args = [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--force-prefers-reduced-motion',
    `--window-size=${size.width},${size.height}`,
    '--virtual-time-budget=4000',
    '--run-all-compositor-stages-before-draw',
    `--screenshot=${outFile}`,
    pathToFileURL(harnessFile).href,
  ];
  const result = runChromium(chromium, args);
  const ok = result.status === 0 && existsSync(outFile) && statSync(outFile).size > 1000;
  return {
    ok,
    error: ok
      ? null
      : `Chromium salió con ${result.status}. ${(result.stderr || '').slice(-400)}`,
  };
}

function convert(imagemagick, png, webp, width, quality) {
  const height = Math.round((width * 9) / 16);
  const args = [
    png,
    '-resize',
    `${width}x${height}`,
    '-strip',
    '-quality',
    String(quality),
    '-define',
    'webp:method=6',
    webp,
  ];
  const result = spawnSync(imagemagick, args, {
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
    timeout: 60000,
  });
  const ok = result.status === 0 && existsSync(webp) && statSync(webp).size > 1000;
  return {
    ok,
    error: ok
      ? null
      : `ImageMagick salió con ${result.status}. ${(result.stderr || '').slice(-400)}`,
  };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!['auto', 'dark', 'light'].includes(opts.theme)) {
    throw new Error('--theme debe ser auto, dark o light.');
  }
  if (!Number.isFinite(opts.width) || opts.width < 320) {
    throw new Error('--width debe ser un número mayor o igual a 320.');
  }
  if (!Number.isFinite(opts.quality) || opts.quality < 1 || opts.quality > 100) {
    throw new Error('--quality debe estar entre 1 y 100.');
  }

  const size = parseSize(opts.size);
  const chromium = findBinary(
    opts.chromium,
    ['chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable'],
    'Chromium'
  );
  const imagemagick = findBinary(opts.imagemagick, ['magick', 'convert'], 'ImageMagick');

  mkdirSync(opts.out, { recursive: true });
  const workRoot = join(projectRoot, '.qa', 'thumbs');
  mkdirSync(workRoot, { recursive: true });

  const decks = selectDecks(opts.targets);
  const report = {
    generatedAt: new Date().toISOString(),
    chromium,
    imagemagick,
    viewport: size.label,
    width: opts.width,
    quality: opts.quality,
    thumbs: [],
    errors: [],
  };

  for (const deck of decks) {
    const webp = join(opts.out, `${deck.folder}.webp`);
    if (existsSync(webp) && !opts.force) {
      report.thumbs.push({ deck: deck.folder, file: webp, skipped: true });
      continue;
    }
    if (!existsSync(deck.htmlFile)) {
      report.errors.push(`No existe el HTML de ${deck.folder}: ${deck.htmlFile}`);
      continue;
    }

    const theme = opts.theme === 'auto' ? (deck.spec && deck.spec.theme) || 'dark' : opts.theme;
    const workDir = join(workRoot, deck.folder);
    mkdirSync(workDir, { recursive: true });
    const png = join(workDir, 'thumb.png');

    const shot = capture(chromium, deck.htmlFile, theme, size, png, workDir);
    if (!shot.ok) {
      report.errors.push(`${deck.folder}: ${shot.error}`);
      continue;
    }

    const resized = convert(imagemagick, png, webp, opts.width, opts.quality);
    if (!resized.ok) {
      report.errors.push(`${deck.folder}: ${resized.error}`);
      continue;
    }

    report.thumbs.push({
      deck: deck.folder,
      number: deck.number,
      theme,
      file: webp,
      bytes: statSync(webp).size,
      skipped: false,
    });
    rmSync(workDir, { recursive: true, force: true });
  }

  if (opts.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log('');
    for (const thumb of report.thumbs) {
      if (thumb.skipped) {
        console.log(`· ${thumb.deck}: ya existe (usa --force para regenerar)`);
      } else {
        console.log(`✓ ${thumb.deck}: ${rel(thumb.file)} (${Math.round(thumb.bytes / 1024)} KB)`);
      }
    }
    if (report.errors.length) {
      console.log('');
      console.log(`✖ ${report.errors.length} error(es):`);
      for (const error of report.errors) console.log(`  ${error}`);
    } else {
      console.log('');
      console.log(`✓ ${report.thumbs.filter((t) => !t.skipped).length} miniatura(s) generada(s).`);
    }
    console.log('');
  }

  process.exit(report.errors.length ? 1 : 0);
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
