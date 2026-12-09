-- Beta tag (2284): authors mark a mod that works but is not polished yet. Cards and the mod page
-- show a «Beta» badge for it (BETA_TAG_SLUG in @sotf/contracts). Additive: one new curated tag
-- in the tech group, listed first there; nothing existing changes.
INSERT INTO "Tag" ("name", "slug", "description", "group", "i18n", "isCurated", "sortOrder")
VALUES (
  'Beta', 'beta', 'Works, but is not polished yet: expect rough edges and changes.', 'tech',
  '{"en":{"name":"Beta"},"es":{"name":"Beta"},"de":{"name":"Beta"},"fr":{"name":"Bêta"},"it":{"name":"Beta"},"nl":{"name":"Bèta"},"pl":{"name":"Beta"},"pt-BR":{"name":"Beta"},"ru":{"name":"Бета"},"sv":{"name":"Beta"},"tr":{"name":"Beta"},"zh-Hans":{"name":"测试版"},"ja":{"name":"ベータ"}}'::jsonb,
  true, 30
)
ON CONFLICT ("slug") DO NOTHING;
