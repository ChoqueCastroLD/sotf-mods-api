-- Outdated tag (2289): staff mark a mod that no longer works on the current game for anyone.
-- Cards and the mod page show an «Outdated» badge (OUTDATED_TAG_SLUG in @sotf/contracts); authors
-- can neither add nor remove it. Additive: one new curated tag in the tech group.
INSERT INTO "Tag" ("name", "slug", "description", "group", "i18n", "isCurated", "sortOrder")
VALUES (
  'Outdated', 'outdated', 'No longer works on the current version of the game.', 'tech',
  '{"en":{"name":"Outdated"},"es":{"name":"Desactualizado"},"de":{"name":"Veraltet"},"fr":{"name":"Obsolète"},"it":{"name":"Obsoleto"},"nl":{"name":"Verouderd"},"pl":{"name":"Nieaktualny"},"pt-BR":{"name":"Desatualizado"},"ru":{"name":"Устарел"},"sv":{"name":"Föråldrad"},"tr":{"name":"Güncel değil"},"zh-Hans":{"name":"已过时"},"ja":{"name":"非対応"}}'::jsonb,
  true, 31
)
ON CONFLICT ("slug") DO NOTHING;

-- First mods marked (2026-12-17, from launcher crash reports): they fail to load for everyone.
INSERT INTO "_ModToTag" ("A", "B")
SELECT m."id", t."id"
  FROM "Mod" m CROSS JOIN "Tag" t
 WHERE t."slug" = 'outdated'
   AND m."mod_id" IN ('CustomStacks', 'TrapReset', 'KelvinGPT', 'AutoStickPickup', 'Relocator')
ON CONFLICT DO NOTHING;

-- LowerGraphicsTool needs SonsAxLib but its versions never declared it.
INSERT INTO "ModDependency" ("modVersionId", "depManifestId", "depModId", "kind")
SELECT v."id", 'SonsAxLib', dep."id", 'required'
  FROM "ModVersion" v
  JOIN "Mod" m ON m."id" = v."modId" AND m."mod_id" = 'LowerGraphicsTool'
  JOIN "Mod" dep ON dep."mod_id" = 'SonsAxLib'
 WHERE NOT EXISTS (
   SELECT 1 FROM "ModDependency" d WHERE d."modVersionId" = v."id" AND d."depManifestId" = 'SonsAxLib'
 );
