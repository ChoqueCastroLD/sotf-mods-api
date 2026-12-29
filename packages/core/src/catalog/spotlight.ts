/**
 * Mod spotlight (`GET /mods/spotlight`, the strip on top of `/`): older mods worth another look, so
 * the newest releases do not bury them.
 *
 * It works like the draws of a game jam, not like dice: every mod of the pool gets a ticket (two when
 * players clearly like it), the tickets are shuffled once per cycle and dealt {@link SPOTLIGHT_SIZE}
 * at a time, so nobody is drawn again before everyone had a turn. The hand changes every
 * {@link SPOTLIGHT_SLOT_HOURS} hours and is the same for every visitor (the page is cached).
 */
import type { ModCardDTO } from '@sotf/contracts/catalog';
import type { Ctx } from '../kernel/context.ts';
import type { CatalogConfig } from './media.ts';
import { type CatalogEntry, getSnapshot, isListable } from './snapshot.ts';

export const SPOTLIGHT_SIZE = 8;
export const SPOTLIGHT_SLOT_HOURS = 12;
/** A mod counts as older when it had no release for this long. */
export const SPOTLIGHT_QUIET_DAYS = 14;
/** The number of hands of a cycle moves in steps of this. */
const HANDS_STEP = 10;
/** The top of the weekly ranking already has its own list next to the strip. */
const WEEKLY_TOP = 20;

type Candidate = Pick<
  CatalogEntry,
  'id' | 'kind' | 'nsfw' | 'downloads' | 'downloads7d' | 'followers' | 'ratingAvg' | 'ratingCount' | 'lastReleasedAt'
> & { card: Pick<ModCardDTO, 'outdated' | 'thumbnail' | 'category'> };

/** Deterministic shuffle key of a ticket in a cycle. */
function ticketKey(id: number, copy: number, cycle: number): number {
  let x = (Math.imul(id, 0x9e3779b1) + Math.imul(copy + 1, 0x85ebca6b) + Math.imul(cycle + 1, 0xc2b2ae35)) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b) >>> 0;
  return (x ^ (x >>> 16)) >>> 0;
}

/** Mods that can be drawn: quiet for a while, still working, with an image and not in the weekly top. */
export function spotlightPool<T extends Candidate>(entries: readonly T[], now: Date): T[] {
  const quietSince = now.getTime() - SPOTLIGHT_QUIET_DAYS * 86_400_000;
  const mods = entries.filter((e) => e.kind === 'mod');
  const popular = new Set(
    [...mods]
      .sort((a, b) => b.downloads7d - a.downloads7d || b.downloads - a.downloads)
      .slice(0, WEEKLY_TOP)
      .map((e) => e.id),
  );
  return mods.filter(
    (e) =>
      !e.nsfw &&
      !e.card.outdated &&
      e.card.thumbnail !== null &&
      // Some libraries are published as mods: nobody looks for a dependency.
      e.card.category?.slug !== 'library' &&
      e.lastReleasedAt.getTime() < quietSince &&
      !popular.has(e.id),
  );
}

/** The mods of the slot `now` falls in. */
export function pickSpotlight<T extends Candidate>(entries: readonly T[], now: Date, size = SPOTLIGHT_SIZE): T[] {
  const pool = spotlightPool(entries, now);
  if (pool.length <= size) return pool;
  const byDownloads = pool.map((e) => e.downloads).sort((a, b) => a - b);
  const median = byDownloads[Math.floor(byDownloads.length / 2)] ?? 0;
  const loved = (e: T) =>
    (e.ratingAvg !== null && e.ratingCount >= 2 && e.ratingAvg >= 4) || (e.followers >= 3 && e.downloads > median);
  const tickets = pool.flatMap((e) =>
    loved(e)
      ? [
          { e, copy: 0 },
          { e, copy: 1 },
        ]
      : [{ e, copy: 0 }],
  );
  const slot = Math.floor(now.getTime() / (SPOTLIGHT_SLOT_HOURS * 3_600_000));
  // Rounded up, and dealt by share of the deck: the pool changes a little every day (a release, the
  // weekly top), and that must move a hand by a card, not start a new shuffle.
  const hands = Math.ceil(tickets.length / size / HANDS_STEP) * HANDS_STEP;
  const start = Math.floor(((slot % hands) * tickets.length) / hands);
  const cycle = Math.floor(slot / hands);
  tickets.sort((a, b) => ticketKey(a.e.id, a.copy, cycle) - ticketKey(b.e.id, b.copy, cycle) || a.e.id - b.e.id);
  const picked = new Map<number, T>();
  // Two tickets of one mod can meet in a hand: the next one fills in.
  for (let i = 0; picked.size < size && i < tickets.length; i += 1) {
    const ticket = tickets[(start + i) % tickets.length];
    if (ticket) picked.set(ticket.e.id, ticket.e);
  }
  return [...picked.values()];
}

/** `GET /mods/spotlight`. */
export async function getSpotlight(ctx: Ctx, config: CatalogConfig): Promise<ModCardDTO[]> {
  const snapshot = await getSnapshot(ctx, config);
  const entries = snapshot.entries.filter((e) => isListable(snapshot, e));
  return pickSpotlight(entries, ctx.clock.now()).map((e) => e.card);
}
