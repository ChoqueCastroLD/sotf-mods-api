/** «Did you mean name@gmail.com?»: catches a mistyped mail provider before the account is created. */
const PROVIDERS = [
  'gmail.com',
  'outlook.com',
  'hotmail.com',
  'yahoo.com',
  'icloud.com',
  'proton.me',
  'qq.com',
  '163.com',
  '126.com',
  'mail.ru',
  'yandex.ru',
  'gmx.de',
  'web.de',
  'wp.pl',
  'o2.pl',
  'live.com',
] as const;
/** Real providers one edit away from the ones above. */
const LOOKALIKES: ReadonlySet<string> = new Set([
  'mail.com',
  'email.com',
  'ymail.com',
  'gmx.com',
  'love.com',
  'mail.de',
]);

/** Edits between two words, a swap of neighbours counting as one (`gmial` → `gmail`). */
export function editDistance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  const at = (i: number, j: number) => d[i]?.[j] ?? 0;
  for (let j = 0; j <= b.length; j++) (d[0] as number[])[j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      let best = Math.min(at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) best = Math.min(best, at(i - 2, j - 2) + 1);
      (d[i] as number[])[j] = best;
    }
  }
  return at(a.length, b.length);
}

/** The address with its provider corrected, or null when it looks right (or is not one we know). */
export function suggestEmail(email: string): string | null {
  const at = email.trim().lastIndexOf('@');
  if (at < 1) return null;
  const domain = email
    .trim()
    .slice(at + 1)
    .toLowerCase();
  // Short providers (`qq.com`, `wp.pl`) are one edit away from many real domains: never guessed at.
  if (domain.length < 7 || LOOKALIKES.has(domain) || (PROVIDERS as readonly string[]).includes(domain)) return null;
  const hit = PROVIDERS.find((p) => p.length >= 8 && editDistance(domain, p) === 1);
  const close =
    hit ??
    (['gmail.com', 'hotmail.com', 'outlook.com'] as const).find(
      (p) => domain[0] === p[0] && editDistance(domain, p) === 2,
    );
  return close ? `${email.trim().slice(0, at)}@${close}` : null;
}
