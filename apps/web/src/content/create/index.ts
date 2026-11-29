/**
 * `/create`: the guide to making Sons of the Forest mods (RedLoader, SonsSdk, Harmony, multiplayer,
 * publishing). English only for now; other locales show the English text with the fallback notice.
 * The same Markdown is served raw at `/create.md` for AI assistants.
 */
import type { MarkdownInstance } from 'astro';
import { z } from 'zod';
import { docCollection } from '../../components/content/docs.ts';

export const CreateFrontmatter = z.object({
  title: z.string().min(3),
  description: z.string().min(50).max(170),
  anchors: z.array(z.string().regex(/^[a-z][a-z0-9-]*$/)).min(1),
});

/** Last substantive change of the guide. */
export const CREATE_UPDATED = '2026-11-29';

/** Public repository with the references, templates and scripts the guide links to. */
export const CREATE_SKILL_REPO = 'https://github.com/ChoqueCastroLD/sotf-mods-skill';

type Module = MarkdownInstance<Record<string, unknown>>;

const modules = import.meta.glob<Module>('./*.md', { eager: true });

export const createGuide = docCollection(modules, CreateFrontmatter);

/**
 * The English guide as standalone Markdown (`/create.md`): an H1 with the title, a pointer back to
 * the page, and the site-relative links made absolute so they work outside the site.
 */
export function createMarkdown(siteUrl: string): string {
  const base = siteUrl.replace(/\/+$/, '');
  const module = modules['./en.md'];
  if (!module) throw new Error('create guide: the English text is missing');
  const { title } = CreateFrontmatter.parse(module.frontmatter);
  const body = module
    .rawContent()
    .trim()
    .replace(/\]\(\/(?!\/)/g, `](${base}/`)
    .replace(/\]\(#/g, `](${base}/create#`);
  return `# ${title}\n\nWeb version: ${base}/create\n\n${body}\n`;
}

/** Prompt people paste into their AI assistant (English: models follow it best; they answer in the user's language). */
export function createAiPrompt(siteUrl: string): string {
  const base = siteUrl.replace(/\/+$/, '');
  return [
    'I want to make a Sons of the Forest mod with RedLoader and SonsSdk.',
    `Before writing any code, read this guide and follow it: ${base}/create.md`,
    `For deeper details (game API cookbook, Il2Cpp rules, multiplayer, templates) use ${CREATE_SKILL_REPO} (start with SKILL.md).`,
    `Site map for AI tools: ${base}/llms.txt`,
    '',
    'Rules: never call a game API you have not seen in the interop dumps or the running game, keep the mod working in multiplayer (host-authoritative), and tell me how to test each step in game.',
    'Answer in my language and walk me through it step by step.',
    '',
    'My mod idea: [describe what your mod should do]',
  ].join('\n');
}
