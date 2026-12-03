#!/usr/bin/env node
/**
 * new-deck.mjs — crea la carpeta y el spec de un deck Racionalítico nuevo.
 *
 * Uso:
 *   node scripts/new-deck.mjs <slug> "<Título>" [opciones]
 *
 * Opciones:
 *   --force                  Sobrescribe deck.json si ya existe
 *   --theme dark|light       Tema inicial (por defecto light)
 *   --period "2019–2026"     Período visible en la portada
 *   --subtitle "..."         Línea secundaria de la portada
 *   --no-build               No genera el HTML todavía
 *   --canonical <archivo>    Pasa un shell canónico alternativo a build
 *
 * Crea:
 *   <slug>/deck.json         fuente única de verdad
 *   <slug>/data/README.md    originales y notas de datos
 *   <slug>/README.md         ruta crítica
 *   <slug>/racionalitico-<slug>.html
 *   <slug>/guion.md
 *   <slug>/FUENTES.md
 *
 * No copia las 47 láminas del canónico: el shell (CSS/JS) se extrae al
 * construir, y las láminas se generan desde deck.json.
 */

import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import {
  projectRoot,
  skillDir,
  rel,
  writeFile,
  ensureDir,
} from './lib/util.mjs';

function parseArgs(argv) {
  const opts = { force: false, build: true, theme: 'light' };
  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--force') opts.force = true;
    else if (arg === '--no-build') opts.build = false;
    else if (arg === '--theme') opts.theme = argv[++i];
    else if (arg === '--period') opts.period = argv[++i];
    else if (arg === '--subtitle') opts.subtitle = argv[++i];
    else if (arg === '--canonical') opts.canonical = argv[++i];
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
    else positional.push(arg);
  }
  return { opts, positional };
}

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

function starterSpec({ slug, title, theme, period, subtitle }) {
  const short = title.replace(/^Racionalítico\s*[—–-]\s*/i, '');
  return {
    $schema: '../.opencode/skills/dd-presentation-racionalitico/references/deck.schema.json',
    slug,
    title,
    shortTitle: short,
    subtitle: subtitle || '',
    lang: 'es',
    theme,
    footer: 'Todas las fuentes en la descripción.',
    meta: {
      author: 'Racionalítico',
      period: period || '',
      description: subtitle || title,
    },
    acts: [
      { name: 'Apertura', from: 1, to: 6 },
      { name: 'Base', from: 7, to: 7 },
      { name: 'Quiebre', from: 8, to: 8 },
      { name: 'Costo', from: 9, to: 9 },
      { name: 'Prescripción', from: 10, to: 10 },
      { name: 'Cierre', from: 11, to: 12 },
    ],
    sources: [],
    slides: [
      {
        key: '1',
        title: 'Portada',
        type: 'cover',
        act: 'Apertura',
        objective: 'Presentar el tema y el período.',
        duration: 40,
        copy: {
          headline: short.replace(/\s+/g, '\n'),
          sub: period || 'Período por definir',
        },
        data: '',
        visual: 'Portada tipográfica con regla roja.',
        animation: 'Entrada escalonada del titular, período y regla.',
        source: [],
        footnote: '',
        notes: 'Reemplaza el titular y el período cuando tengas el tema cerrado.',
      },
      {
        key: '2',
        title: 'Tesis',
        type: 'thesis',
        act: 'Apertura',
        objective: 'Fijar la postura del proyecto: el dato vence al relato.',
        duration: 35,
        copy: { lines: ['EL DATO', 'VENCE AL', '**RELATO.**'] },
        data: '',
        visual: 'Titular a la izquierda; isotipo a la derecha.',
        animation: 'Tres líneas escalonadas y logo.',
        source: [],
        footnote: '',
        notes: 'No cambiar: es el slogan del proyecto.',
      },
      {
        key: '~',
        title: 'Método',
        type: 'statement',
        act: 'Apertura',
        objective: 'Explicar el método antes de entrar en el tema.',
        duration: 30,
        copy: {
          lines: ['Un relato se repite.', 'Un dato se verifica.', 'El dato vence al relato.'],
        },
        data: '',
        visual: 'Statement a sangre, última línea en rojo.',
        animation: 'Entrada de las tres líneas.',
        source: [],
        footnote: '',
        notes: 'No cambiar el orden ni la última línea.',
      },
      {
        key: '¬',
        title: "Toy' Jalto",
        type: 'toy',
        act: 'Apertura',
        objective: 'Fijar la postura editorial: contra la manipulación y el dato sesgado.',
        duration: 25,
        copy: {
          variant: 'manifesto',
          hero: "Yo toy'",
          heroDim: 'jalto.',
          lines: [
            'De la manipulación.',
            'De los datos sesgados.',
            'De las mentiras viles.',
            'De la ignorancia colectiva.',
          ],
        },
        data: '',
        visual: "Manifiesto noir: 'Yo toy' jalto.' + cuatro líneas + lockup vertical.",
        animation: 'Entrada escalonada del hero, las líneas y el lockup.',
        source: [],
        footnote: '',
        notes: "Obligatoria. Sin rojo, sin kicker ni footline; se invierte con el tema.",
      },
      {
        key: '§',
        title: 'La mentira colectiva',
        type: 'toy',
        act: 'Apertura',
        objective: 'Explicar cómo la mentira repetida se vuelve ignorancia común y qué hacer.',
        duration: 35,
        copy: {
          variant: 'lie',
          title: 'La mentira colectiva',
          titleLead: 'se vuelve',
          titleDim: 'ignorancia común.',
          sub: 'Algunos buscan que te molestes y que te indignes: a veces con fines partidarios, a veces con argumentos incompletos y sesgados.',
          steps: [
            {
              label: 'Educación mediática',
              text: 'Leer el dato, no el titular. Preguntar quién lo publica y qué gana con que se repita.',
            },
            {
              label: 'Verificación',
              text: 'Fuente, fecha, unidad y método. Si falta uno, no se comparte.',
            },
            {
              label: 'Decisión',
              text: 'Reclamar con razón. No reclamar por inercia. No apoyar a quien vive de tu enojo.',
            },
          ],
          close: 'No repitamos lo que escuchamos.',
          closeDim: 'Molestarse no resuelve nada, y menos con datos incompletos y algún interés detrás.',
        },
        data: '',
        visual: "Noir stack: título, subhead, tres pasos y cierre; pie Racionalítico × Toy' Jalto.",
        animation: 'Entrada escalonada del título, los pasos y el pie.',
        source: [],
        footnote: '',
        notes: "Obligatoria. El pie usa isotipo monocromo y lockup Toy' Jalto; no introducir rojo.",
      },
      {
        key: 'j',
        title: 'La posverdad no miente: te enseña lo que ya crees verdad',
        type: 'toy',
        act: 'Apertura',
        objective: 'Explicar el sesgo de confirmación: la posverdad no inventa todo, refuerza lo que ya crees.',
        duration: 35,
        copy: {
          variant: 'posttruth',
          title: 'La posverdad no miente:',
          titleLead: '',
          titleDim: 'te enseña lo que ya crees verdad.',
          sub: 'No hace falta inventarlo todo. Basta con darte la razón: repetir lo que ya crees y descartar lo que te contradice. Ese es el sesgo de confirmación.',
          stats: [
            { value: '6×', text: 'más rápido se difunde una noticia falsa que una verdadera (MIT, Science, 2018).' },
            { value: '70%', text: 'más probable es que se comparta una noticia falsa que una verdadera (mismo estudio).' },
            { value: '85%', text: 'de las personas dice preocuparle la desinformación en línea (UNESCO/Ipsos, 2023).' },
          ],
          close: 'Una mentira se desmiente con un dato.',
          closeDim: 'Tu sesgo de confirmación la hace verdad.',
        },
        data: '',
        visual: 'Noir stack: titular en dos líneas, definición breve con sesgo de confirmación, tres cifras y cierre. Sin rojo; se invierte con el tema.',
        animation: 'Entrada escalonada del titular, la bajada, las cifras y el cierre.',
        source: [],
        footnote: 'MIT / Science, 2018; UNESCO / Ipsos, 2023.',
        notes: 'Obligatoria y fija en 06. La posverdad no es solo mentir: es hacer que el hecho pierda peso frente a lo que se siente. El sesgo de confirmación es su motor. Cierre: una mentira se desmiente con un dato; el sesgo la hace verdad otra vez.',
      },
      {
        key: '3',
        title: 'Base',
        type: 'statement',
        act: 'Base',
        objective: 'Primera evidencia: el punto de partida verificable.',
        duration: 60,
        copy: { lines: ['El punto', 'de partida.'] },
        data: 'Completar con la cifra base y su período.',
        visual: 'Statement. Si hay serie, cambiar a metrics, table o line.',
        animation: 'Entrada estándar.',
        source: [],
        footnote: 'Completar la fuente en FUENTES.md.',
        notes: 'Lámina de trabajo: sustituir por la primera evidencia real.',
      },
      {
        key: '4',
        title: 'Quiebre',
        type: 'statement',
        act: 'Quiebre',
        objective: 'Mostrar qué cambió y cuándo.',
        duration: 60,
        copy: { lines: ['Lo que', '**cambió.**'] },
        data: 'Completar con el hito, la fecha y la cifra.',
        visual: 'Statement o timeline.',
        animation: 'Entrada estándar.',
        source: [],
        footnote: 'Completar la fuente en FUENTES.md.',
        notes: 'Lámina de trabajo.',
      },
      {
        key: '5',
        title: 'Costo',
        type: 'statement',
        act: 'Costo',
        objective: 'Traducir el quiebre a costo verificable.',
        duration: 60,
        copy: { lines: ['Lo que', '**cuesta.**'] },
        data: 'Completar con la cifra, unidad y período.',
        visual: 'Metrics, hbars o table.',
        animation: 'Entrada estándar.',
        source: [],
        footnote: 'Completar la fuente en FUENTES.md.',
        notes: 'Lámina de trabajo.',
      },
      {
        key: '6',
        title: 'Prescripción',
        type: 'statement',
        act: 'Prescripción',
        objective: 'Cerrar con la decisión o la pregunta que debe quedar.',
        duration: 45,
        copy: { lines: ['Piensa.', 'Verifica.', '**Decide.**'] },
        data: '',
        visual: 'Statement de cierre argumental.',
        animation: 'Entrada de las tres líneas.',
        source: [],
        footnote: '',
        notes: 'Ajustar al tema; conservar el tono.',
      },
      {
        key: '-',
        title: 'Racionalítico',
        type: 'closing',
        act: 'Cierre',
        objective: 'Cerrar con la marca y el slogan.',
        duration: 25,
        copy: { sub: 'Donde **el dato vence al relato**.' },
        data: '',
        visual: 'Isotipo + wordmark y slogan.',
        animation: 'Entrada de marca.',
        source: [],
        footnote: '',
        notes: '',
      },
      {
        key: '=',
        title: 'Fuentes',
        type: 'sources',
        act: 'Cierre',
        objective: 'Mostrar el respaldo y remitir a FUENTES.md.',
        duration: 30,
        copy: { title: 'Fuentes oficiales' },
        data: '',
        visual: 'Dos columnas de fuentes; se generan desde deck.json → sources.',
        animation: 'Entrada estándar.',
        source: [],
        footnote: 'Todas las fuentes en la descripción.',
        notes: 'Se llena sola cuando agregues sources.',
      },
    ],
  };
}

function readme({ slug, title }) {
  return `# ${title}

Deck Racionalítico generado desde \`deck.json\`. El HTML es un solo archivo,
offline y sin build en producción.

## Archivos

- \`deck.json\` — fuente única de verdad: metadatos, fuentes y láminas.
- \`racionalitico-${slug}.html\` — deck generado. No editar a mano.
- \`guion.md\` — hoja de rodaje generada desde el spec.
- \`FUENTES.md\` — ledger de fuentes generado desde el spec.
- \`data/\` — CSV, XLSX, PDF y notas originales.

## Ruta crítica

1. Escribe la tesis y los actos (ver \`references/narrative.md\`).
2. Completa \`sources\` en \`deck.json\` antes de publicar cifras.
3. Escribe las láminas en \`slides\` y construye.
4. Revisa \`guion.md\` y \`FUENTES.md\` generados.
5. Pasa el checker y el QA visual.

## Comandos

\`\`\`bash
# Construir HTML + guion + fuentes
node .opencode/skills/dd-presentation-racionalitico/scripts/build-deck.mjs ${slug}

# Validar estructura
node .opencode/skills/dd-presentation-racionalitico/scripts/check-deck.mjs ${slug}/racionalitico-${slug}.html

# QA de overflow + capturas
node .opencode/skills/dd-presentation-racionalitico/scripts/qa-deck.mjs ${slug}/racionalitico-${slug}.html --shots 1,4 --sizes 1366x768,1920x1080 --themes light,dark
\`\`\`

## Reglas que no se tocan

- Apertura: tema → tesis → método.
- Una idea por lámina; sin líneas decorativas.
- Cada cifra rastreable; la lámina final remite a las fuentes.
- Un bucle por lámina como máximo; \`A\` pausa; reduced motion deja todo quieto.
- El HTML conserva el CSS y el JS del deck canónico; no se bifurcan estilos.
`;
}

function dataReadme(title) {
  return `# Datos — ${title}

Guarda aquí los originales que respaldan las cifras: CSV, XLSX, PDF, capturas
de API o notas de cálculo. El deck es autocontenido, pero esta carpeta conserva
la evidencia y permite reconstruir cualquier número.

- Un archivo por fuente cuando sea posible.
- No edites los originales: agrega una nota de transformación.
- Toda cifra publicada debe estar en \`FUENTES.md\` y, si aplica, aquí.
`;
}

function main() {
  let parsed;
  try {
    parsed = parseArgs(process.argv.slice(2));
  } catch (err) {
    fail(err.message);
  }
  const { opts, positional } = parsed;
  const [slug, ...titleParts] = positional;
  const title = titleParts.join(' ').trim();

  if (!slug || !title) {
    fail('Uso: node scripts/new-deck.mjs <slug> "<Título>" [--theme dark|light] [--period "2019–2026"] [--force]');
  }
  if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
    fail('El slug debe ser minúsculo, sin espacios: letras, números y guiones.');
  }
  if (!['light', 'dark'].includes(opts.theme)) {
    fail('--theme debe ser "light" o "dark".');
  }

  const deckDir = join(projectRoot, slug);
  const specFile = join(deckDir, 'deck.json');
  if (existsSync(specFile) && !opts.force) {
    fail(`Ya existe ${rel(specFile)}. Usa --force para sobrescribir el spec.`);
  }

  ensureDir(deckDir);
  ensureDir(join(deckDir, 'data'));

  const spec = starterSpec({
    slug,
    title,
    theme: opts.theme,
    period: opts.period,
    subtitle: opts.subtitle,
  });

  writeFile(specFile, `${JSON.stringify(spec, null, 2)}\n`);
  writeFile(join(deckDir, 'README.md'), readme({ slug, title }));
  writeFile(join(deckDir, 'data', 'README.md'), dataReadme(title));

  console.log(`\n✔ Carpeta creada: ${rel(deckDir)}`);
  console.log(`✔ Spec:          ${rel(specFile)}`);
  console.log(`✔ Datos:         ${rel(join(deckDir, 'data'))}`);
  console.log(`✔ README:        ${rel(join(deckDir, 'README.md'))}`);

  if (!opts.build) {
    console.log('\nSiguiente paso: completa deck.json y ejecuta build-deck.mjs.\n');
    return;
  }

  const buildScript = resolve(skillDir, 'scripts', 'build-deck.mjs');
  const args = [buildScript, specFile];
  if (opts.canonical) args.push('--canonical', resolve(opts.canonical));
  const result = spawnSync(process.execPath, args, { stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status || 1);

  console.log('Siguiente paso: reemplaza las láminas de trabajo en deck.json y vuelve a construir.\n');
}

main();
