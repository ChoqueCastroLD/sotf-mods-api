import { describe, expect, it } from 'vitest';
import { isSnowSeason } from './snow.ts';

describe('isSnowSeason', () => {
  it('is on from 1 December to 6 January', () => {
    expect(isSnowSeason(new Date('2026-12-01T00:00:00Z'))).toBe(true);
    expect(isSnowSeason(new Date('2026-12-31T23:59:59Z'))).toBe(true);
    expect(isSnowSeason(new Date('2027-01-06T23:59:59Z'))).toBe(true);
  });
  it('is off the rest of the year', () => {
    expect(isSnowSeason(new Date('2026-11-30T23:59:59Z'))).toBe(false);
    expect(isSnowSeason(new Date('2027-01-07T00:00:00Z'))).toBe(false);
    expect(isSnowSeason(new Date('2027-07-15T12:00:00Z'))).toBe(false);
  });
});
