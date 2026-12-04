/** Seasonal decorations: snow shows from 1 December to 6 January (UTC dates, inclusive). */
export function isSnowSeason(now: Date): boolean {
  const month = now.getUTCMonth();
  const day = now.getUTCDate();
  return month === 11 || (month === 0 && day <= 6);
}
