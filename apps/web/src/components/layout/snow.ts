/** Seasonal decorations: snow shows in December (UTC dates). */
export function isSnowSeason(now: Date): boolean {
  return now.getUTCMonth() === 11;
}
