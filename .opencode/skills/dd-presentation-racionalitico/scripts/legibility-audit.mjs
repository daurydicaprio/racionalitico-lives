#!/usr/bin/env node
/**
 * legibility-audit.mjs — auditoría de texto pequeño en láminas.
 *
 * Uso:
 *   node legibility-audit.mjs <deck|--all> [--threshold 12] [--json] [--strict]
 *
 * `--strict` incluye los SVG y usa el código de salida 1 si hay hallazgos:
 * es la puerta de CI. Sin `--strict` el audit es informativo.
 *
 * Mide el tamaño renderizado a 1366×768 y reporta cualquier texto funcional
 * por debajo del umbral. No cuenta las fuentes al pie (`.footnote`, `.ed-foot`,
 * `.stmt-foot`, `.truth-foot`) ni el chrome de navegación: esas excepciones
 * están permitidas.
 *
 * El umbral por defecto son 12 px. Un texto de 10 px no se lee proyectado:
 * o se agranda, o se elimina. La regla vive en `references/legibilidad.md`.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { listDecks, resolveDeck } from './lib/decks.mjs';
import { projectRoot } from './lib/util.mjs';

function parseArgs(argv) {
  const opts = { all: false, threshold: 12, json: false, strict: false, includeSvg: false, target: null };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--all') opts.all = true;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--strict') opts.strict = true;
    else if (arg === '--include-svg') opts.includeSvg = true;
    else if (arg === '--threshold') opts.threshold = Number(argv[++i]);
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
    else opts.target = arg;
  }
  if (!opts.all && !opts.target) throw new Error('Falta el deck. Usa 002, el slug o --all.');
  if (!Number.isFinite(opts.threshold) || opts.threshold <= 0) throw new Error('Umbral inválido.');
  // `--strict` es la puerta de CI: incluye SVG y falla con cualquier hallazgo.
  if (opts.strict) opts.includeSvg = true;
  return opts;
}

function findChromium() {
  for (const bin of ['chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable']) {
    const res = spawnSync('which', [bin], { encoding: 'utf8' });
    if (res.status === 0) return res.stdout.trim();
  }
  throw new Error('No encontré Chromium. Instala chromium o google-chrome.');
}

const STATIC_CSS = `<style id="legibility-static">
*, *::before, *::after { animation-duration: 0s !important; animation-delay: 0s !important; transition-duration: 0s !important; transition-delay: 0s !important; }
.slide { opacity: 0 !important; transform: none !important; }
.slide.active { opacity: 1 !important; }
.slide .anim { opacity: 1 !important; transform: none !important; }
</style>`;

function measureScript(threshold, includeSvg) {
  return `<script>
(function () {
  const THRESHOLD = ${threshold};
  const INCLUDE_SVG = ${includeSvg ? 'true' : 'false'};
  const SKIP = '.footnote, .ed-foot, .stmt-foot, .truth-foot, .opp-foot, .noir-sign, .sr-only, .kbd, .hud, .dot-nav, .keys';
  function visible(el) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    if (parseFloat(cs.opacity) === 0) return false;
    return true;
  }
  function directText(el) {
    return Array.from(el.childNodes)
      .filter((n) => n.nodeType === 3)
      .map((n) => n.textContent)
      .join(' ')
      .replace(/\\s+/g, ' ')
      .trim();
  }
  function run() {
    const slides = Array.from(document.querySelectorAll('.slide'));
    const out = { viewport: { width: innerWidth, height: innerHeight }, threshold: THRESHOLD, slides: [] };
    for (let i = 0; i < slides.length; i += 1) {
      try { goTo(i); } catch (err) { /* deck sin goTo */ }
      void document.body.offsetHeight;
      const slide = slides[i];
      const rows = [];
      for (const el of slide.querySelectorAll('*')) {
        if (el.closest(SKIP)) continue;
        const tag = el.tagName.toLowerCase();
        if (['script','style','img','path','rect','circle','line','polyline','polygon','use','defs','clippath','mask'].includes(tag)) continue;
        if (!INCLUDE_SVG && el.closest('svg')) continue;
        if (!visible(el)) continue;
        const text = directText(el);
        if (!text) continue;
        let px = parseFloat(getComputedStyle(el).fontSize);
        // En SVG el font-size va en unidades del viewBox. Lo que se lee es el
        // tamaño efectivo: hay que multiplicarlo por la escala del CTM.
        if (el.closest('svg')) {
          const ctm = el.getScreenCTM();
          if (ctm) px *= Math.hypot(ctm.a, ctm.b);
        }
        if (!Number.isFinite(px) || px >= THRESHOLD) continue;
        rows.push({ tag, cls: el.getAttribute('class') || '', px: Math.round(px * 10) / 10, text: text.slice(0, 120) });
      }
      out.slides.push({ index: i + 1, title: slide.dataset.title || '', rows });
    }
    const pre = document.createElement('pre');
    pre.id = 'legibility-output';
    pre.textContent = encodeURIComponent(JSON.stringify(out));
    document.body.appendChild(pre);
  }
  run();
})();
</script>`;
}

function runChromium(chromium, file, threshold, includeSvg) {
  const html = readFileSync(file, 'utf8')
    .replace('</head>', `${STATIC_CSS}\n</head>`)
    .replace('</body>', `${measureScript(threshold, includeSvg)}\n</body>`);
  const dir = join(projectRoot, '.qa', 'legibility');
  mkdirSync(dir, { recursive: true });
  const harness = join(dir, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.html`);
  writeFileSync(harness, html);
  const res = spawnSync(chromium, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
    '--force-device-scale-factor=1', '--force-prefers-reduced-motion',
    '--window-size=1366,855', '--virtual-time-budget=6000',
    '--run-all-compositor-stages-before-draw', '--dump-dom',
    pathToFileURL(harness).href,
  ], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 90000 });
  const dump = res.stdout || '';
  const m = dump.match(/<pre id="legibility-output">([^<]*)<\/pre>/);
  if (!m) throw new Error(`Chromium no devolvió medición (salió con ${res.status}). ${(res.stderr || '').slice(-300)}`);
  return JSON.parse(decodeURIComponent(m[1]));
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const chromium = findChromium();
  const decks = opts.all
    ? listDecks()
    : [resolveDeck(opts.target)].map((d) => {
        const spec = d.spec || {};
        return { ...d, number: (spec.meta && spec.meta.number) || '', slug: spec.slug || '', title: spec.title || '' };
      });

  const report = [];
  for (const deck of decks) {
    if (!deck.htmlFile) continue;
    const data = runChromium(chromium, deck.htmlFile, opts.threshold, opts.includeSvg);
    const slides = data.slides
      .map((s) => ({ ...s, count: s.rows.length }))
      .filter((s) => s.count > 0);
    const total = slides.reduce((sum, s) => sum + s.count, 0);
    report.push({ deck: `${deck.number || ''}-${deck.slug || ''}`.replace(/^-/, ''), total, slides });
  }

  if (opts.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    const grand = report.reduce((sum, d) => sum + d.total, 0);
    console.log(`\nTexto funcional por debajo de ${opts.threshold}px (1366×768)`);
    console.log('! = menos de 10px (crítico). Fuentes al pie y chrome excluidos.');
    if (!opts.includeSvg) console.log('SVG de gráficos excluido; usa --include-svg para medirlo.\n');
    for (const deck of report) {
      console.log(`${deck.deck}: ${deck.total}`);
      for (const slide of deck.slides) {
        console.log(`  ${String(slide.index).padStart(2, '0')} · ${slide.title} (${slide.count})`);
        for (const row of slide.rows.slice(0, 8)) {
          const cls = row.cls ? `.${row.cls.split(/\s+/).join('.')}` : row.tag;
          const flag = row.px < 10 ? '!' : ' ';
          console.log(`     ${flag}${String(row.px).padStart(5)}px  ${cls}  "${row.text}"`);
        }
        if (slide.rows.length > 8) console.log(`        … ${slide.rows.length - 8} más`);
      }
    }
    console.log(`\nTotal: ${grand} texto(s) pequeño(s).`);
    console.log('Regla y excepciones: references/legibilidad.md\n');
  }

  if (opts.strict && report.some((d) => d.total > 0)) process.exit(1);
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
