/**
 * What the DLLs of a mod zip say about it (2026-12). RedLoader loads `Name.dll` together with
 * `Name/manifest.json` beside it, at the top of the zip or inside `Mods/` (libraries: `Libs/`).
 * Three problems that reached players without anybody being told:
 *
 * - `folder_layout`: the files sit inside an extra folder (`MyMod 1.2/MyMod.dll`), or no DLL has its
 *   folder beside it. Extracting the zip where the guide says leaves a mod that never loads.
 * - `api_removed`: the DLL calls something RedLoader or the game no longer has
 *   (`RedLoader.MelonBase`…). Each entry of {@link REMOVED_API} was confirmed by the players' crash
 *   reports, so the mod fails for everyone.
 * - `dependency_undeclared`: the DLL uses another mod of the site that the manifest does not list,
 *   so nobody is told to install it (looked up in `mod_assemblies`).
 *
 * All three are notices: they are shown to the author (and the moderator) and hold nothing back.
 */
import type { InspectionFlagDTO } from '@sotf/contracts/manifest';
import { sql } from 'drizzle-orm';
import type { Ctx } from '../kernel/context.ts';
import type { DotnetAssembly } from './dotnet.ts';

/** An assembly found where RedLoader would load it. */
export interface MainAssembly {
  path: string;
  assembly: DotnetAssembly;
}

/** Types and methods mods still use that no longer exist (RedLoader 0.8.6, game 2025-10-03). */
export const REMOVED_API: readonly { type: string; member?: string; signature?: string }[] = [
  { type: 'RedLoader.MelonBase' },
  { type: 'RedLoader.MelonCoroutines' },
  { type: 'RedLoader.BuildInfo' },
  {
    type: 'RedLoader.Coroutines',
    member: 'Start',
    signature: 'System.Object(System.Collections.IEnumerator)',
  },
  { type: 'RedLoader.Coroutines', member: 'Stop', signature: 'System.Void(System.Object)' },
  {
    type: 'TheForest.Items.Inventory.PlayerInventory',
    member: 'AmountOf',
    signature: 'System.Int32(System.Int32,System.Boolean)',
  },
];

const PREFIXES: ReadonlySet<string> = new Set(['', 'mods/', 'libs/']);

/** Directory of a path, with its trailing slash (`Mods/MyMod/manifest.json` → `Mods/MyMod/`). */
function dirOf(path: string): string {
  return path.slice(0, path.lastIndexOf('/') + 1);
}

/** `Name.dll` files that have `Name/manifest.json` beside them. */
export function mainDllPaths(paths: readonly string[]): string[] {
  const manifests = new Set(paths.map((p) => p.toLowerCase()).filter((p) => p.endsWith('/manifest.json')));
  return paths.filter((p) => /\.dll$/i.test(p) && manifests.has(`${p.slice(0, -4).toLowerCase()}/manifest.json`));
}

/** `folder_layout` of a mod zip, or null when a player can extract it as the guide says. */
export function layoutFlag(paths: readonly string[]): InspectionFlagDTO | null {
  const dlls = paths.filter((p) => /\.dll$/i.test(p));
  // Nothing to load (an asset pack for another mod): there is no layout to follow.
  if (dlls.length === 0) return null;
  const pairs = mainDllPaths(paths);
  if (pairs.some((p) => PREFIXES.has(dirOf(p).toLowerCase()))) return null;
  const path = pairs[0] ?? dlls.sort((a, b) => a.split('/').length - b.split('/').length)[0] ?? null;
  const name = path?.slice(path.lastIndexOf('/') + 1).replace(/\.dll$/i, '') ?? 'MyMod';
  return { code: 'folder_layout', severity: 'notice', path, detail: `Mods/${name}.dll, Mods/${name}/manifest.json` };
}

/** `api_removed` of the assemblies (one flag per DLL, listing what is gone). */
export function removedApiFlags(assemblies: readonly MainAssembly[]): InspectionFlagDTO[] {
  const flags: InspectionFlagDTO[] = [];
  for (const { path, assembly } of assemblies) {
    const gone = new Set<string>();
    for (const api of REMOVED_API) {
      const used = api.member
        ? assembly.memberUses.some(
            (u) => u.type === api.type && u.member === api.member && u.signature === api.signature,
          )
        : assembly.typeUses.some((u) => u.type === api.type);
      if (used) gone.add(api.member ? `${api.type}.${api.member}` : api.type);
    }
    if (gone.size > 0) flags.push({ code: 'api_removed', severity: 'notice', path, detail: [...gone].join(', ') });
  }
  return flags;
}

/**
 * `dependency_undeclared`: mods of the site whose DLL is referenced, that are neither inside the
 * zip nor in the manifest. `detail` is the manifest id to declare.
 */
export async function dependencyFlags(
  ctx: Ctx,
  input: {
    assemblies: readonly MainAssembly[];
    paths: readonly string[];
    manifestId: string;
    declared: readonly string[];
  },
): Promise<InspectionFlagDTO[]> {
  const inside = new Set(
    input.paths.filter((p) => /\.dll$/i.test(p)).map((p) => p.slice(p.lastIndexOf('/') + 1, -4).toLowerCase()),
  );
  for (const { assembly } of input.assemblies) inside.add(assembly.name.toLowerCase());
  const wanted = new Map<string, string>();
  for (const { path, assembly } of input.assemblies) {
    for (const name of assembly.references) {
      const key = name.toLowerCase();
      if (!inside.has(key) && !wanted.has(key)) wanted.set(key, path);
    }
  }
  if (wanted.size === 0) return [];
  const res = await ctx.db.execute<{ assembly: string; manifestId: string }>(sql`
    SELECT a."assembly", min(m."mod_id") AS "manifestId"
      FROM "mod_assemblies" a JOIN "Mod" m ON m."id" = a."modId"
     WHERE a."assembly" IN (${sql.join(
       [...wanted.keys()].map((name) => sql`${name}`),
       sql`, `,
     )})
       AND m."status" = 'published'
     GROUP BY a."assembly" HAVING count(*) = 1`);
  const known = new Set([input.manifestId, ...input.declared].map((id) => id.toLowerCase()));
  return res.rows
    .filter((r) => !known.has(r.manifestId.toLowerCase()))
    .map((r) => ({
      code: 'dependency_undeclared' as const,
      severity: 'notice' as const,
      path: wanted.get(r.assembly) ?? null,
      detail: r.manifestId,
    }));
}

/** Remembers which mod an assembly belongs to (`mod_assemblies`), once its version is stored. */
export async function rememberAssemblies(
  exec: Pick<Ctx['db'], 'execute'>,
  modId: number,
  names: readonly string[],
): Promise<void> {
  for (const name of new Set(names.map((n) => n.toLowerCase()))) {
    await exec.execute(
      sql`INSERT INTO "mod_assemblies" ("assembly", "modId") VALUES (${name}, ${modId}) ON CONFLICT DO NOTHING`,
    );
  }
}
