/**
 * Developer milestones: download thresholds of a creator (the sum of their published mods and builds,
 * `UserStatsDTO.downloadsTotal`). The names match the roles of the official Discord (Hub of the
 * Forest), which reads the same numbers from the public profile API.
 */
import { z } from 'zod';
import { dto } from './dto.ts';

export const DEVELOPER_MILESTONES = [
  { key: 'rising', name: 'Rising Modder', downloads: 1_000 },
  { key: 'proven', name: 'Proven Modder', downloads: 10_000 },
  { key: 'master', name: 'Master Modder', downloads: 100_000 },
  { key: 'elite', name: 'Elite Modder', downloads: 500_000 },
  { key: 'legend', name: 'Modding Legend', downloads: 1_000_000 },
] as const;

export type DeveloperMilestoneKey = (typeof DEVELOPER_MILESTONES)[number]['key'];

/** Key of a milestone: the small emblem on a creator's avatar (cards, mod pages, the account menu). */
export const DeveloperMilestoneKeyEnum = z.enum(
  DEVELOPER_MILESTONES.map((m) => m.key) as [DeveloperMilestoneKey, ...DeveloperMilestoneKey[]],
);

/** Highest milestone reached with this many downloads, or null below the first. */
export function milestoneKeyFor(downloads: number): DeveloperMilestoneKey | null {
  let key: DeveloperMilestoneKey | null = null;
  for (const milestone of DEVELOPER_MILESTONES) if (downloads >= milestone.downloads) key = milestone.key;
  return key;
}

/** Display name of a milestone key (`Master Modder`). */
export function milestoneName(key: DeveloperMilestoneKey): string {
  return DEVELOPER_MILESTONES.find((m) => m.key === key)?.name ?? key;
}

export const DeveloperMilestoneRefDTO = z.object({
  key: DeveloperMilestoneKeyEnum,
  name: z.string(),
  downloads: z.number().int().positive().describe('Downloads needed to reach it'),
});
export type DeveloperMilestoneRefDTO = z.infer<typeof DeveloperMilestoneRefDTO>;

export const DeveloperMilestoneDTO = dto(
  'DeveloperMilestoneDTO',
  z.object({
    downloads: z.number().int().nonnegative().describe('Downloads counted (UserStatsDTO.downloadsTotal)'),
    current: DeveloperMilestoneRefDTO.nullable().describe('Highest milestone reached; null below the first'),
    next: DeveloperMilestoneRefDTO.nullable().describe('Next milestone; null after the last'),
    remaining: z.number().int().nonnegative().describe('Downloads still needed for `next` (0 after the last)'),
  }),
  {
    description: 'Developer milestone of a creator by total downloads (same names as the Discord roles).',
    examples: [
      {
        downloads: 176_219,
        current: { key: 'master', name: 'Master Modder', downloads: 100_000 },
        next: { key: 'elite', name: 'Elite Modder', downloads: 500_000 },
        remaining: 323_781,
      },
    ],
  },
);
export type DeveloperMilestoneDTO = z.infer<typeof DeveloperMilestoneDTO>;

/** Current and next milestone for a download total. */
export function developerMilestone(downloads: number): DeveloperMilestoneDTO {
  const total = Math.max(0, Math.floor(downloads));
  let current: DeveloperMilestoneRefDTO | null = null;
  let next: DeveloperMilestoneRefDTO | null = null;
  for (const milestone of DEVELOPER_MILESTONES) {
    if (total >= milestone.downloads) current = { ...milestone };
    else {
      next = { ...milestone };
      break;
    }
  }
  return { downloads: total, current, next, remaining: next ? next.downloads - total : 0 };
}
