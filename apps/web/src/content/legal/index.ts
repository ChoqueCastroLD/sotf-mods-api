/**
 * Legal pages (T0-14): `/privacy`, `/terms`, `/content-policy`, `/dmca` and `/cookies`.
 *
 * Written from the actual behaviour of v2 (PLAN §9.3: data inventory, retention, processors,
 * cookies). The site owner accepted them as final on 2026-12-24 (no lawyer has reviewed them), which
 * removed the draft notice. English is authoritative;
 * translations are courtesy copies (the pages say so).
 */
import type { MarkdownInstance } from 'astro';
import { z } from 'zod';
import { docCollection } from '../../components/content/docs.ts';

export const LEGAL_DOCS = ['privacy', 'terms', 'content-policy', 'dmca', 'cookies'] as const;
export type LegalDoc = (typeof LEGAL_DOCS)[number];

export interface LegalMeta {
  /** Last substantive change (ISO date), shown as «Last updated» and used as `dateModified`. */
  updated: string;
}

export const LEGAL_META: Readonly<Record<LegalDoc, LegalMeta>> = {
  privacy: { updated: '2026-09-30' },
  terms: { updated: '2026-09-30' },
  'content-policy': { updated: '2026-09-30' },
  dmca: { updated: '2026-09-30' },
  cookies: { updated: '2026-09-30' },
};

/**
 * Contact points quoted by the texts. Placeholders until the owner confirms the mailboxes
 * (docs/backlog/WP-73.md); keep them in sync with the Markdown files.
 */
export const LEGAL_CONTACTS = {
  privacy: 'privacy@sotf-mods.com',
  legal: 'legal@sotf-mods.com',
  dmca: 'dmca@sotf-mods.com',
} as const;

export const LegalFrontmatter = z.object({
  title: z.string().min(3),
  description: z.string().min(50).max(170),
  anchors: z.array(z.string().regex(/^[a-z][a-z0-9-]*$/)).min(1),
});
export type LegalFrontmatter = z.infer<typeof LegalFrontmatter>;

type Module = MarkdownInstance<Record<string, unknown>>;

export const legalDocs = docCollection(import.meta.glob<Module>('./*/*.md', { eager: true }), LegalFrontmatter);

export function isLegalDoc(value: string): value is LegalDoc {
  return (LEGAL_DOCS as readonly string[]).includes(value);
}
