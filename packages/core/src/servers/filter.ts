/**
 * Text filter of the server directory (contract rev 2 §5): the words admins list in the
 * `serverDirectory` site setting unlist a server whose title, MOTD, description or tags use them
 * («title rejected», «motd rejected»…). Matching ignores case and accents and works on whole
 * words, so a short term does not hit longer harmless words.
 */
import { SERVER_TEXT_FIELDS, type ServerTextField } from '@sotf/contracts/servers';

/** Lower case, accents removed, every run of non-letters/digits turned into one space. */
export function normalizeForFilter(value: string): string {
  return ` ${value
    .normalize('NFKD')
    .replace(/\p{M}+/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()} `;
}

/** The first field (title, motd, description, tags) that uses a blocked term, or null. */
export function rejectedField(
  texts: Readonly<Record<ServerTextField, string>>,
  blockedTerms: readonly string[],
): ServerTextField | null {
  const terms = blockedTerms.map((term) => normalizeForFilter(term)).filter((term) => term.trim().length > 0);
  if (terms.length === 0) return null;
  for (const field of SERVER_TEXT_FIELDS) {
    const text = normalizeForFilter(texts[field]);
    if (terms.some((term) => text.includes(term))) return field;
  }
  return null;
}
