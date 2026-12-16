/**
 * Developer milestone emblem: a small disc on the lower right corner of a creator's avatar, one
 * per milestone (Rising, Proven, Master, Elite Modder, Modding Legend). Rank stripes for the first
 * three, a star and a crown for the last two; the colour goes from bronze to the site's red.
 * `AvatarEmblem` wraps any avatar and adds the emblem when the creator has a milestone.
 */
import { type DeveloperMilestoneKey, milestoneName } from '@sotf/contracts/milestones';
import type { ReactNode } from 'react';
import { cn } from '../cn.ts';

const DISC: Record<DeveloperMilestoneKey, string> = {
  rising: '#a8683a',
  proven: '#8d99a8',
  master: '#c99a1c',
  elite: '#2f8f83',
  legend: '#d2332b',
};

/** Glyphs on a 16 × 16 grid, drawn in white. */
function Glyph({ milestone }: { milestone: DeveloperMilestoneKey }) {
  const stroke = {
    fill: 'none',
    stroke: '#fff',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  } as const;
  switch (milestone) {
    case 'rising':
      return <path d="M4.5 9.5 8 6l3.5 3.5" {...stroke} />;
    case 'proven':
      return <path d="M4.5 8 8 4.5 11.5 8M4.5 11.5 8 8l3.5 3.5" {...stroke} />;
    case 'master':
      return (
        <path d="M4.5 6.6 8 3.4l3.5 3.2M4.5 9.8 8 6.6l3.5 3.2M4.5 13 8 9.8l3.5 3.2" {...stroke} strokeWidth={1.5} />
      );
    case 'elite':
      return <path d="m8 3.2 1.5 3.1 3.4.4-2.5 2.3.7 3.4L8 10.7l-3.1 1.7.7-3.4L3.1 6.7l3.4-.4z" fill="#fff" />;
    case 'legend':
      return <path d="M3.4 11.8 2.8 5.6l3 2.3L8 3.8l2.2 4.1 3-2.3-.6 6.2z" fill="#fff" />;
  }
}

export interface MilestoneEmblemProps {
  milestone: DeveloperMilestoneKey;
  /** Diameter in px. */
  size?: number;
  className?: string;
}

export function MilestoneEmblem({ milestone, size = 14, className }: MilestoneEmblemProps) {
  const name = milestoneName(milestone);
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      role="img"
      aria-label={name}
      data-milestone={milestone}
      className={cn('shrink-0 rounded-full', className)}
    >
      <title>{name}</title>
      <circle cx="8" cy="8" r="8" fill={DISC[milestone]} />
      <Glyph milestone={milestone} />
    </svg>
  );
}

export interface AvatarEmblemProps {
  milestone?: DeveloperMilestoneKey | null | undefined;
  /** Diameter of the emblem in px (about 40 % of the avatar). */
  size?: number;
  className?: string;
  children: ReactNode;
}

/** An avatar with the creator's milestone emblem on its lower right corner (nothing added without one). */
export function AvatarEmblem({ milestone, size = 14, className, children }: AvatarEmblemProps) {
  if (!milestone) return <>{children}</>;
  return (
    <span className={cn('relative inline-flex shrink-0', className)}>
      {children}
      <MilestoneEmblem milestone={milestone} size={size} className="absolute -right-0.5 -bottom-0.5 ring-2 ring-bg" />
    </span>
  );
}
