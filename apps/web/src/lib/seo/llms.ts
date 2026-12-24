/**
 * `/llms.txt` and `/llms-full.txt` (PLAN §8.7 GEO, llmstxt.org format): a Markdown map of the site
 * for LLM tools and generative search engines.
 *
 * - `llms.txt`: H1 «SOTF Mods», a blockquote summary, then link lists: guides (install, requests,
 *   jams), categories, the top 50 mods, the API (`/developers`, OpenAPI) and the community (Discord).
 * - `llms-full.txt`: every published mod, library and build in compact Markdown (name, author,
 *   category, version, multiplayer, downloads, short description and URL).
 */
import type { ModCardDTO } from '@sotf/contracts/catalog';
import { absoluteUrl, categoryPath, profilePath } from '@sotf/contracts/seo';
import { SOCIAL_LINKS } from '../site.ts';
import type { CategoryDTO } from './data.ts';
import { isoDay, mdInline, readableVersion } from './markdown.ts';

const numberFormat = new Intl.NumberFormat('en-US');

const SUMMARY =
  'SOTF Mods (sotf-mods.com) is a catalogue of Sons of the Forest mods, libraries and builds made by the community. Downloads are free and direct. Mods run on the RedLoader mod loader and builds import through the BuildShare mod. Each page lists the description, versions with changelogs, requirements, reviews and comments.';

const MULTIPLAYER: Readonly<Record<string, string>> = {
  client_side: 'client-side',
  host_only: 'host only',
  dedicated_only: 'dedicated server only',
  all_players: 'all players',
  singleplayer_only: 'singleplayer only',
  unknown: 'not stated',
};

function link(title: string, url: string, note?: string): string {
  return `- [${mdInline(title)}](${url})${note ? `: ${note}` : ''}`;
}

export function llmsTxt(input: {
  siteUrl: string;
  cards: readonly ModCardDTO[];
  categories: readonly CategoryDTO[];
  now: Date;
}): string {
  const url = (path: string) => absoluteUrl(path, input.siteUrl);
  const mods = input.cards.filter((card) => card.kind !== 'build');
  const top = [...mods].sort((a, b) => b.downloads - a.downloads).slice(0, 50);
  const lines = [
    '# SOTF Mods',
    '',
    `> ${SUMMARY}`,
    '',
    `The catalog lists ${numberFormat.format(mods.length)} mods and libraries and ${numberFormat.format(input.cards.length - mods.length)} builds (as of ${isoDay(input.now)}). Every mod page has a Markdown version: append \`.md\` to its URL. Full catalog in one file: ${url('/llms-full.txt')}`,
    '',
    '## Browse',
    '',
    link('Mods', url('/mods'), 'all mods and libraries, searchable by category, tag and type'),
    link('Builds', url('/builds'), 'bases, forts and treehouses to import with BuildShare'),
    link('Servers', url('/servers'), 'modded Sons of the Forest servers online now, with the exact mods each one runs'),
    link('Categories', url('/categories')),
    link('Tags', url('/tags')),
    link('New and updated mods (RSS)', url('/feed.xml')),
    '',
    '## Guides',
    '',
    link(
      'How to install Sons of the Forest mods',
      url('/install'),
      'SotF Mods Launcher or RedLoader by hand, step by step',
    ),
    link(
      'Making Sons of the Forest mods',
      url('/create'),
      'the complete guide for mod makers: setup, first mod, Harmony, Il2Cpp, multiplayer, testing, publishing',
    ),
    link(
      'Making Sons of the Forest mods (Markdown)',
      url('/create.md'),
      'the same guide as plain Markdown, written to be read by AI assistants too',
    ),
    link('Modpacks', url('/modpacks'), 'ready-made sets of mods that SotF Mods Launcher installs in one go'),
    link(
      'SotF Mods Launcher',
      url('/launcher'),
      'a launcher inside the game: mods, modpacks, builds, profiles and a server browser; it replaces SotF Mods Manager',
    ),
    link('Share logs', url('/logs'), 'paste a RedLoader log and get a private link to share when asking for help'),
    '',
    '## Categories',
    '',
    ...input.categories
      .filter((category) => category.count > 0)
      .map((category) => {
        const [one, many] = category.kind === 'build' ? ['build', 'builds'] : ['mod', 'mods'];
        return link(
          category.name,
          url(categoryPath(category.slug)),
          `${numberFormat.format(category.count)} ${category.count === 1 ? one : many}`,
        );
      }),
    '',
    '## Top 50 mods by downloads',
    '',
    ...top.map((card) =>
      link(
        card.name,
        url(card.canonicalPath),
        `by ${mdInline(card.userDisplayName)}, ${numberFormat.format(card.downloads)} downloads. ${mdInline(card.shortDescription)}`.trim(),
      ),
    ),
    '',
    '## API',
    '',
    link(
      'Creator API guide for people and AI agents',
      url('/developers/api.md'),
      'upload mods, publish versions, edit listings and read stats with an API key (Authorization: Bearer)',
    ),
    link('API index', url('/api/v2'), 'every document and how to authenticate, as JSON'),
    link('Developers guide', url('/developers'), 'public API, deprecations, integrating a mod manager'),
    link('OpenAPI document', url('/api/v2/openapi.json')),
    link('API reference', url('/api/docs')),
    '',
    '## Community',
    '',
    link('Discord', SOCIAL_LINKS.discord),
    link('Source code', SOCIAL_LINKS.github),
    link('About SOTF Mods', url('/about')),
    '',
  ];
  return lines.join('\n');
}

export function llmsFullTxt(input: { siteUrl: string; cards: readonly ModCardDTO[]; now: Date }): string {
  const url = (path: string) => absoluteUrl(path, input.siteUrl);
  const sorted = [...input.cards].sort((a, b) => b.downloads - a.downloads);
  const lines = [
    '# SOTF Mods: full catalog',
    '',
    `> Every published Sons of the Forest mod, library and build on SOTF Mods, as of ${isoDay(input.now)}, most downloaded first. Each page also has a Markdown version at its URL + \`.md\`.`,
    '',
  ];
  for (const card of sorted) {
    const kind = card.kind === 'build' ? 'Build' : card.kind === 'library' ? 'Library' : 'Mod';
    lines.push(`## ${mdInline(card.name)}`, '');
    const facts = [
      `${kind} by ${mdInline(card.userDisplayName)} (${url(profilePath(card.userHandle))})`,
      card.category ? `Category: ${card.category.name}` : null,
      readableVersion(card.latestVersion)
        ? `Version: ${readableVersion(card.latestVersion)} (${isoDay(card.lastReleasedAt)})`
        : `Updated: ${isoDay(card.lastReleasedAt)}`,
      card.kind === 'build' ? null : `Multiplayer: ${MULTIPLAYER[card.multiplayerRole ?? 'unknown'] ?? 'not stated'}`,
      `Downloads: ${numberFormat.format(card.downloads)}`,
      card.ratingAvg !== null && card.ratingCount >= 3
        ? `Rating: ${card.ratingAvg.toFixed(1)}/5 (${card.ratingCount} reviews)`
        : null,
      `URL: ${url(card.canonicalPath)}`,
      `Markdown: ${url(`${card.canonicalPath}.md`)}`,
    ].filter((fact): fact is string => fact !== null);
    for (const fact of facts) lines.push(`- ${fact}`);
    if (card.shortDescription.trim()) lines.push('', mdInline(card.shortDescription));
    lines.push('');
  }
  return lines.join('\n');
}
