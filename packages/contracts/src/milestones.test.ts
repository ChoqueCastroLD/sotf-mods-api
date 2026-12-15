import { describe, expect, it } from 'vitest';
import { developerMilestone } from './milestones.ts';

describe('developerMilestone', () => {
  it('has no current milestone below 1,000 downloads', () => {
    expect(developerMilestone(412)).toMatchObject({ current: null, next: { key: 'rising' }, remaining: 588 });
  });
  it('matches the Discord example (176,219 → Master, 323,781 to Elite)', () => {
    expect(developerMilestone(176_219)).toEqual({
      downloads: 176_219,
      current: { key: 'master', name: 'Master Modder', downloads: 100_000 },
      next: { key: 'elite', name: 'Elite Modder', downloads: 500_000 },
      remaining: 323_781,
    });
  });
  it('reaches a milestone exactly at its threshold and stops after the last', () => {
    expect(developerMilestone(10_000).current?.key).toBe('proven');
    expect(developerMilestone(2_500_000)).toMatchObject({ current: { key: 'legend' }, next: null, remaining: 0 });
  });
});
