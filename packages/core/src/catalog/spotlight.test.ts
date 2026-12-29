import { describe, expect, it } from 'vitest';
import { pickSpotlight, SPOTLIGHT_SIZE, SPOTLIGHT_SLOT_HOURS, spotlightPool } from './spotlight.ts';

const NOW = new Date('2026-12-29T06:00:00.000Z');
const DAY = 86_400_000;

const entry = (id: number, over: Record<string, unknown> = {}) =>
  ({
    id,
    kind: 'mod',
    nsfw: false,
    downloads: id,
    downloads7d: 0,
    followers: 0,
    ratingAvg: null,
    ratingCount: 0,
    lastReleasedAt: new Date(NOW.getTime() - 60 * DAY),
    card: { outdated: false, thumbnail: { url: 'x' } },
    ...over,
  }) as never as Parameters<typeof pickSpotlight>[0][number];

const slotAt = (n: number) => new Date(NOW.getTime() + n * SPOTLIGHT_SLOT_HOURS * 3_600_000);

describe('mod spotlight', () => {
  it('only draws quiet mods that work, have an image and are not in the weekly top', () => {
    const top = Array.from({ length: 20 }, (_, i) => entry(100 + i, { downloads7d: 500 }));
    const pool = spotlightPool(
      [
        ...top,
        entry(1),
        entry(2, { lastReleasedAt: new Date(NOW.getTime() - DAY) }),
        entry(3, { card: { outdated: true, thumbnail: { url: 'x' } } }),
        entry(4, { card: { outdated: false, thumbnail: null } }),
        entry(5, { nsfw: true }),
        entry(6, { kind: 'build' }),
        entry(7, { card: { outdated: false, thumbnail: { url: 'x' }, category: { slug: 'library' } } }),
      ],
      NOW,
    );
    expect(pool.map((e) => e.id)).toEqual([1]);
  });

  it('is stable within a slot, changes with it, and gives everyone a turn before repeating', () => {
    const entries = Array.from({ length: 120 }, (_, i) => entry(i + 1));
    const first = pickSpotlight(entries, NOW).map((e) => e.id);
    expect(first).toHaveLength(SPOTLIGHT_SIZE);
    expect(new Set(first).size).toBe(SPOTLIGHT_SIZE);
    expect(pickSpotlight(entries, new Date(NOW.getTime() + 60_000)).map((e) => e.id)).toEqual(first);
    expect(pickSpotlight(entries, slotAt(1)).map((e) => e.id)).not.toEqual(first);
    // 100 mods left after the weekly top: 20 hands per cycle, so 40 slots always hold a whole one.
    const seen = new Set<number>();
    for (let n = 0; n < 40; n += 1) for (const e of pickSpotlight(entries, slotAt(n))) seen.add(e.id);
    expect(seen.size).toBe(100);
  });

  it('keeps the hand when a mod joins or leaves the pool', () => {
    const entries = Array.from({ length: 180 }, (_, i) => entry(i + 1));
    for (let n = 0; n < 40; n += 1) {
      const before = pickSpotlight(entries, slotAt(n)).map((e) => e.id);
      const after = pickSpotlight([...entries.slice(1), entry(500, { downloads: 1 })], slotAt(n)).map((e) => e.id);
      expect(before.filter((id) => after.includes(id)).length).toBeGreaterThanOrEqual(SPOTLIGHT_SIZE - 2);
    }
  });

  it('draws well-liked mods more often', () => {
    const entries = Array.from({ length: 80 }, (_, i) =>
      entry(i + 1, i < 10 ? { ratingAvg: 4.8, ratingCount: 5 } : {}),
    );
    const times = new Map<number, number>();
    for (let n = 0; n < 200; n += 1)
      for (const e of pickSpotlight(entries, slotAt(n))) times.set(e.id, (times.get(e.id) ?? 0) + 1);
    const average = (ids: number[]) => ids.reduce((sum, id) => sum + (times.get(id) ?? 0), 0) / ids.length;
    const loved = average([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const others = average(Array.from({ length: 50 }, (_, i) => i + 11));
    expect(loved / others).toBeGreaterThan(1.6);
  });
});
