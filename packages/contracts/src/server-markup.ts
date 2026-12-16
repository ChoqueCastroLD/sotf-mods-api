/**
 * Rich text of the server directory (title, MOTD, description; contract rev 2 §6): a small tag
 * markup like Unity rich text. Shared by the API (validation, plain text), the site and the console
 * (HTML). No dependencies.
 *
 * - Tags: `<b> <i> <u> <s>`, `<color=#RGB|#RRGGBB>`, `<gradient=#A,#B[,#C[,#D]]>`, `<rainbow>`,
 *   `<wave>`, `<pulse>`, `<shake>`, `<glow=#RGB|#RRGGBB>`, `<typewriter>`, and `\n` line breaks.
 *   Names are case-insensitive and come out lower-case.
 * - Minecraft codes on input (`&0`–`&f`, `&l &o &n &m`, `&r`) become tags; the output only has tags.
 * - Unknown tags, unbalanced tags and more than 64 tags in one field are errors. A `<` that does not
 *   start a tag (`<3`) is plain text.
 */

export type MarkupTag =
  | 'b'
  | 'i'
  | 'u'
  | 's'
  | 'color'
  | 'gradient'
  | 'rainbow'
  | 'wave'
  | 'pulse'
  | 'shake'
  | 'glow'
  | 'typewriter';

const SIMPLE = new Set<MarkupTag>(['b', 'i', 'u', 's', 'rainbow', 'wave', 'pulse', 'shake', 'typewriter']);
const VALUED = new Set<MarkupTag>(['color', 'gradient', 'glow']);
export const MARKUP_MAX_TAGS = 64;

export type MarkupNode =
  | { type: 'text'; text: string }
  | { type: 'br' }
  | { type: 'tag'; tag: MarkupTag; value: string | null; children: MarkupNode[] };

export type MarkupError =
  | { code: 'unknown_tag'; tag: string }
  | { code: 'bad_value'; tag: string }
  | { code: 'unbalanced'; tag: string }
  | { code: 'too_many_tags' }
  | { code: 'line_break' };

export interface ParsedMarkup {
  /** The normalised markup (tags only, lower-case names), as stored and served. */
  markup: string;
  nodes: MarkupNode[];
  /** Visible text: tags removed, `\n` kept between lines. */
  plain: string;
  /** Visible lines (`plain` split on `\n`). */
  lines: string[];
  tags: number;
}

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Minecraft colour codes → hex. */
const MC_COLORS: Readonly<Record<string, string>> = {
  '0': '#000000',
  '1': '#0000aa',
  '2': '#00aa00',
  '3': '#00aaaa',
  '4': '#aa0000',
  '5': '#aa00aa',
  '6': '#ffaa00',
  '7': '#aaaaaa',
  '8': '#555555',
  '9': '#5555ff',
  a: '#55ff55',
  b: '#55ffff',
  c: '#ff5555',
  d: '#ff55ff',
  e: '#ffff55',
  f: '#ffffff',
};
const MC_FORMATS: Readonly<Record<string, MarkupTag>> = { l: 'b', o: 'i', n: 'u', m: 's' };

function validValue(tag: MarkupTag, value: string | null): string | null | false {
  if (SIMPLE.has(tag)) return value === null ? null : false;
  if (value === null) return false;
  const v = value.trim().toLowerCase();
  if (tag === 'gradient') {
    const stops = v.split(',').map((s) => s.trim());
    if (stops.length < 2 || stops.length > 4 || !stops.every((s) => HEX.test(s))) return false;
    return stops.join(',');
  }
  return HEX.test(v) ? v : false;
}

interface Frame {
  tag: MarkupTag;
  value: string | null;
  children: MarkupNode[];
  fromCode: boolean;
}

/** Control and format characters except `\n` (bidi overrides, zero-width…). */
const INVISIBLE_RANGES: ReadonlyArray<readonly [number, number]> = [
  [0x00, 0x09],
  [0x0b, 0x1f],
  [0x7f, 0x9f],
  [0xad, 0xad],
  [0x61c, 0x61c],
  [0x200b, 0x200f],
  [0x2028, 0x202e],
  [0x2060, 0x2064],
  [0x2066, 0x206f],
  [0xfeff, 0xfeff],
];
const hex4 = (n: number) => `\\u${n.toString(16).padStart(4, '0')}`;
const INVISIBLE = new RegExp(
  `[${INVISIBLE_RANGES.map(([a, b]) => (a === b ? hex4(a) : `${hex4(a)}-${hex4(b)}`)).join('')}]`,
  'g',
);

/**
 * Parses and validates a field. `allowLineBreaks: false` turns any `\n` into an error (title).
 * Returns the error instead of throwing.
 */
export function parseMarkup(
  input: string,
  options: { allowLineBreaks: boolean },
): { ok: true; value: ParsedMarkup } | { ok: false; error: MarkupError } {
  const source = input.normalize('NFC').replace(/\r\n?/g, '\n').replace(INVISIBLE, '');
  const root: Frame = { tag: 'b', value: null, children: [], fromCode: false };
  const stack: Frame[] = [root];
  let tags = 0;
  const top = () => stack[stack.length - 1] as Frame;
  const pushText = (text: string) => {
    if (!text) return;
    const children = top().children;
    const last = children[children.length - 1];
    if (last?.type === 'text') last.text += text;
    else children.push({ type: 'text', text });
  };
  const open = (tag: MarkupTag, value: string | null, fromCode: boolean): MarkupError | null => {
    tags += 1;
    if (tags > MARKUP_MAX_TAGS) return { code: 'too_many_tags' };
    const frame: Frame = { tag, value, children: [], fromCode };
    top().children.push({ type: 'tag', tag, value, children: frame.children });
    stack.push(frame);
    return null;
  };
  /** Closes the tags opened by Minecraft codes that sit on top of the stack. */
  const closeCodes = () => {
    while (stack.length > 1 && top().fromCode) stack.pop();
  };

  let i = 0;
  let text = '';
  const flush = () => {
    pushText(text);
    text = '';
  };
  while (i < source.length) {
    const ch = source[i] as string;
    if (ch === '\n') {
      if (!options.allowLineBreaks) return { ok: false, error: { code: 'line_break' } };
      flush();
      top().children.push({ type: 'br' });
      i += 1;
      continue;
    }
    if (ch === '&' && i + 1 < source.length) {
      const code = (source[i + 1] as string).toLowerCase();
      const color = MC_COLORS[code];
      const format = MC_FORMATS[code];
      if (color || format || code === 'r') {
        flush();
        if (code === 'r' || color) closeCodes();
        const error = color ? open('color', color, true) : format ? open(format, null, true) : null;
        if (error) return { ok: false, error };
        i += 2;
        continue;
      }
    }
    if (ch === '<') {
      const match = /^<(\/)?([a-z]+)(?:=([^<>]{1,64}))?>/i.exec(source.slice(i));
      if (match) {
        const closing = match[1] === '/';
        const name = (match[2] as string).toLowerCase();
        const raw = match[3] ?? null;
        if (!SIMPLE.has(name as MarkupTag) && !VALUED.has(name as MarkupTag)) {
          return { ok: false, error: { code: 'unknown_tag', tag: name } };
        }
        const tag = name as MarkupTag;
        flush();
        if (closing) {
          if (raw !== null) return { ok: false, error: { code: 'bad_value', tag } };
          // Minecraft-code tags opened inside this one end with it.
          closeCodes();
          if (stack.length === 1 || top().tag !== tag) return { ok: false, error: { code: 'unbalanced', tag } };
          stack.pop();
        } else {
          const value = validValue(tag, raw);
          if (value === false) return { ok: false, error: { code: 'bad_value', tag } };
          const error = open(tag, value, false);
          if (error) return { ok: false, error };
        }
        i += match[0].length;
        continue;
      }
    }
    text += ch;
    i += 1;
  }
  flush();
  closeCodes();
  if (stack.length > 1) return { ok: false, error: { code: 'unbalanced', tag: top().tag } };

  const plain = plainOf(root.children)
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .trim();
  return {
    ok: true,
    value: {
      markup: serialize(root.children),
      nodes: root.children,
      plain,
      lines: plain ? plain.split('\n') : [],
      tags,
    },
  };
}

function plainOf(nodes: readonly MarkupNode[]): string {
  let out = '';
  for (const node of nodes) {
    if (node.type === 'text') out += node.text;
    else if (node.type === 'br') out += '\n';
    else out += plainOf(node.children);
  }
  return out;
}

function serialize(nodes: readonly MarkupNode[]): string {
  let out = '';
  for (const node of nodes) {
    if (node.type === 'text') out += node.text;
    else if (node.type === 'br') out += '\n';
    else out += `<${node.tag}${node.value === null ? '' : `=${node.value}`}>${serialize(node.children)}</${node.tag}>`;
  }
  return out;
}

/** Visible text of stored markup (never throws: invalid input gives its text without tags). */
export function markupPlain(markup: string): string {
  const parsed = parseMarkup(markup, { allowLineBreaks: true });
  return parsed.ok ? parsed.value.plain : markup.replace(/<[^>]*>/g, '').trim();
}

// ── HTML (site and console) ───────────────────────────────────────────────────────────────────

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

/** Effects drawn letter by letter (each character gets its index in `--i`). */
const PER_LETTER = new Set<MarkupTag>(['wave', 'shake', 'typewriter', 'rainbow']);

function lettersHtml(text: string, counter: { n: number }): string {
  let out = '';
  for (const char of Array.from(text)) {
    if (char === ' ') out += ' ';
    else out += `<span class="rt-l" style="--i:${counter.n++}">${escapeHtml(char)}</span>`;
  }
  return out;
}

function nodesHtml(nodes: readonly MarkupNode[], perLetter: boolean, counter: { n: number }): string {
  let out = '';
  for (const node of nodes) {
    if (node.type === 'text') out += perLetter ? lettersHtml(node.text, counter) : escapeHtml(node.text);
    else if (node.type === 'br') out += '<br>';
    else {
      const letters = perLetter || PER_LETTER.has(node.tag);
      const inner = nodesHtml(node.children, letters, counter);
      switch (node.tag) {
        case 'b':
          out += `<strong>${inner}</strong>`;
          break;
        case 'i':
          out += `<em>${inner}</em>`;
          break;
        case 'u':
          out += `<span class="rt-u">${inner}</span>`;
          break;
        case 's':
          out += `<s>${inner}</s>`;
          break;
        case 'color':
          out += `<span style="color:${node.value}">${inner}</span>`;
          break;
        case 'glow':
          out += `<span class="rt-glow" style="--rt-glow:${node.value}">${inner}</span>`;
          break;
        case 'gradient':
          out += `<span class="rt-gradient" style="--rt-gradient:${node.value}">${inner}</span>`;
          break;
        default:
          out += `<span class="rt-${node.tag}">${inner}</span>`;
      }
    }
  }
  return out;
}

/**
 * Safe HTML of stored markup (every text escaped, only the styles above). The animations live in
 * the site CSS (`.rt-*`) and stop with `prefers-reduced-motion`. Invalid input renders as text.
 */
export function markupHtml(markup: string): string {
  const parsed = parseMarkup(markup, { allowLineBreaks: true });
  if (!parsed.ok) return escapeHtml(markup);
  return nodesHtml(parsed.value.nodes, false, { n: 0 });
}
