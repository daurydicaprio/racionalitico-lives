/**
 * Utilidades para leer láminas de un deck sin cargar todo el HTML en contexto.
 *
 * El HTML de cada deck es un archivo único con secciones `<section
 * class="slide">`. Estas funciones localizan cada lámina, sus atributos y sus
 * líneas para que los scripts de contexto y búsqueda impriman solo lo necesario.
 */

const SLIDE_RE =
  /<section\b[^>]*\bclass="[^"]*\bslide\b[^"]*"[^>]*>[\s\S]*?<\/section>/g;

export function decodeEntities(value) {
  return String(value ?? '')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function lineAt(html, index) {
  let line = 1;
  for (let i = 0; i < index; i += 1) {
    if (html.charCodeAt(i) === 10) line += 1;
  }
  return line;
}

function attribute(openTag, name) {
  const match = openTag.match(new RegExp(`\\b${name}="([^"]*)"`));
  return match ? decodeEntities(match[1]) : '';
}

export function stripHtml(html) {
  return decodeEntities(
    String(html ?? '')
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseSlides(html) {
  const slides = [];
  let match;
  SLIDE_RE.lastIndex = 0;
  while ((match = SLIDE_RE.exec(html))) {
    const start = match.index;
    const end = start + match[0].length;
    const openEnd = match[0].indexOf('>');
    const openTag = match[0].slice(0, openEnd + 1);
    const classes = attribute(openTag, 'class');
    slides.push({
      index: slides.length + 1,
      key: attribute(openTag, 'data-key'),
      title: attribute(openTag, 'data-title') || `Lámina ${slides.length + 1}`,
      classes,
      startLine: lineAt(html, start),
      endLine: lineAt(html, end - 1),
      html: match[0],
      text: stripHtml(match[0]),
    });
  }
  return slides;
}

export function parseSlideSelection(value, total) {
  if (!value) return [];
  const selected = new Set();
  for (const raw of String(value).split(',')) {
    const token = raw.trim().toLowerCase();
    if (!token) continue;
    if (token === 'all') {
      for (let i = 1; i <= total; i += 1) selected.add(i);
    } else if (token === 'last') {
      selected.add(total);
    } else if (token === 'first') {
      selected.add(1);
    } else if (/^\d+$/.test(token)) {
      const n = Number(token);
      if (n < 1 || n > total) {
        throw new Error(`La lámina ${n} no existe. El deck tiene ${total}.`);
      }
      selected.add(n);
    } else {
      const range = token.match(/^(\d+)-(\d+)$/);
      if (!range) {
        throw new Error(`Selector de lámina inválido: "${raw}". Usa 1, 3-5, last o all.`);
      }
      const from = Number(range[1]);
      const to = Number(range[2]);
      if (from < 1 || to > total || from > to) {
        throw new Error(`Rango de láminas inválido: "${raw}". El deck tiene ${total}.`);
      }
      for (let i = from; i <= to; i += 1) selected.add(i);
    }
  }
  return [...selected].sort((a, b) => a - b);
}
