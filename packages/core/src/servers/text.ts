/**
 * Plain text from a game server (name, description, mode): the values come from anyone running the
 * mod, so markup and control characters are removed and whitespace is collapsed before storing.
 */

/** Control, format (bidi overrides, zero-width) and line/paragraph separator characters. */
const INVISIBLE = new RegExp('[\\p{Cc}\\p{Cf}\\u2028\\u2029]', 'gu');

/** Removes tags, `<`/`>`, control and format characters, collapses spaces and cuts to `max`. */
export function plainText(value: string, max: number): string {
  return value
    .normalize('NFC')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[<>]/g, '')
    .replace(INVISIBLE, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
    .trim();
}
