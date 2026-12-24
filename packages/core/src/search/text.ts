/**
 * Text helpers of search: query normalisation (the `SearchQueryDaily.qNorm` key), accent folding
 * and the «» highlight of SearchHitDTO.
 */

/** Lowercase, accent-free, single-spaced, ≤ 100 characters. */
export function normalizeQuery(q: string): string {
  return q
    .normalize('NFKD')
    .replace(/\p{M}+/gu, '')
    .toLowerCase()
    .replace(/[\s ]+/g, ' ')
    .trim()
    .slice(0, 100);
}

/** What players type for something the mods call by another name (normalised query → words to search). */
const SYNONYMS: Readonly<Record<string, string>> = {
  immortal: 'godmode',
  immortality: 'godmode',
  invincible: 'godmode',
  'god mode': 'godmode',
  trainer: 'mod menu',
  'cheat menu': 'mod menu',
  noclip: 'no clip',
  'low spec': 'performance',
  optimization: 'performance',
};

/** Another way to ask the same, or null. */
export function synonymOf(q: string): string | null {
  return SYNONYMS[normalizeQuery(q)] ?? null;
}

/**
 * The query as a prefix `tsquery` (`weapo` → `weapo:*`, `log carr` → `log:* & carr:*`), so a word
 * still being typed finds its mods. Null when a word is too short to mean anything as a prefix.
 */
export function prefixTsquery(q: string): string | null {
  const words = normalizeQuery(q)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
  if (words.length === 0 || words.length > 6 || words.some((w) => w.length < 3)) return null;
  return words.map((w) => `${w}:*`).join(' & ');
}

/** True when the text has Chinese, Japanese or Korean characters (written without spaces). */
export function isCjk(text: string): boolean {
  return /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(text);
}

/**
 * Text to look for inside the translated names and descriptions: two characters are already a word
 * in Chinese or Japanese (背包), three elsewhere. Null when shorter.
 */
export function translatedNeedle(q: string): string | null {
  const text = q.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase().slice(0, 100);
  return Array.from(text).length >= (isCjk(text) ? 2 : 3) ? text : null;
}

/** Accent-folded lowercase copy that keeps the length of `text` when possible (for highlights). */
function fold(text: string): string {
  let out = '';
  for (const ch of text) {
    const folded = ch
      .normalize('NFKD')
      .replace(/\p{M}+/gu, '')
      .toLowerCase();
    // Keep the alignment with the original: fall back to the lowercase char when folding changes the length.
    out += folded.length === ch.length ? folded : ch.toLowerCase().length === ch.length ? ch.toLowerCase() : ch;
  }
  return out;
}

/** Words of a query worth highlighting (≥ 2 characters, longest first). */
export function queryTerms(q: string): string[] {
  const terms = normalizeQuery(q)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((t) => t.length >= 2);
  return [...new Set(terms)].sort((a, b) => b.length - a.length);
}

/**
 * Wraps the first occurrence of each query term in «», or returns null when no term occurs.
 * The result is plain text (the client escapes it).
 */
export function highlight(text: string, q: string, maxLength = 160): string | null {
  const clipped = text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
  const folded = fold(clipped);
  const ranges: Array<[number, number]> = [];
  for (const term of queryTerms(q)) {
    const at = folded.indexOf(term);
    if (at < 0) continue;
    const end = at + term.length;
    if (ranges.some(([s, e]) => at < e && end > s)) continue;
    ranges.push([at, end]);
  }
  if (ranges.length === 0) return null;
  ranges.sort((a, b) => a[0] - b[0]);
  let out = '';
  let cursor = 0;
  for (const [s, e] of ranges) {
    out += `${clipped.slice(cursor, s)}«${clipped.slice(s, e)}»`;
    cursor = e;
  }
  return out + clipped.slice(cursor);
}
