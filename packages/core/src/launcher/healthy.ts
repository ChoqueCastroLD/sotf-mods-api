/** Thresholds of the launcher health of a mod and the one public figure made from it. */

export const HEALTH_RULES = {
  windowDays: 14,
  /** PCs needed before the mod page says anything. */
  minInstalls: 20,
  /** «Runs fine» needs at most this share of affected PCs. */
  maxAffectedShare: 0.05,
  /** The author is told when this many PCs… */
  alertInstalls: 5,
  /** …and this share of the ones that use the mod had the error. */
  alertShare: 0.1,
} as const;

/** The good sign of the mod page, or null when there is not enough data or it is not good. */
export function healthyShare(
  row: { installs: number; affected: number } | null | undefined,
): { players: number; fine: number } | null {
  if (!row || row.installs < HEALTH_RULES.minInstalls) return null;
  if (row.affected / row.installs > HEALTH_RULES.maxAffectedShare) return null;
  return { players: row.installs, fine: row.installs - row.affected };
}
