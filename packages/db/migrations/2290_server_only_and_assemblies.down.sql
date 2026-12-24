DROP TABLE IF EXISTS "mod_launcher_stats";
DROP TABLE IF EXISTS "mod_assemblies";
UPDATE "Mod" SET "multiplayerRole" = 'host_only' WHERE "multiplayerRole" = 'dedicated_only';
ALTER TABLE "Mod" DROP CONSTRAINT IF EXISTS "Mod_multiplayerRole_check";
ALTER TABLE "Mod" ADD CONSTRAINT "Mod_multiplayerRole_check"
  CHECK ("multiplayerRole" IN ('singleplayer_only', 'client_side', 'host_only', 'all_players', 'unknown')) NOT VALID;
