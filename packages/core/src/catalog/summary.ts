/**
 * Short descriptions are plain text, but many authors paste Markdown into them: cards then showed
 * the raw `**` and backticks. Only marks that clearly wrap text are removed; `snake_case`, `2 * 3`
 * and `C#` stay as they are.
 */
export function plainSummary(text: string): string {
  return text
    .replace(/!?\[([^\]\n]+)\]\((?:https?:|\/)[^)\s]*\)/g, '$1')
    .replace(/(\*\*|__)(?=\S)([^\n]*?\S)\1/g, '$2')
    .replace(/`([^`\n]+)`/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .trim();
}
