-- Server directory, contract rev 2 (2287): rich title and MOTD (stored as sent after validation, plus
-- their visible text for search), a longer description, languages, tags, the names of the players
-- online, a website, the picture and icon (re-encoded webp in the public bucket, keys and the
-- sha256 of the upload the mod sent), "promoted" (the admin flag; "featured" now means "runs the
-- mod" and is always true in the API) and the text filter result. Additive: "featured" stays and
-- its value is copied to "promoted".
--
-- "game_server_mods": the mods of each server as rows (the "mod" filter and per-mod counts); the
-- "mods" jsonb of 2285 keeps the order the server sent.
ALTER TABLE "game_servers"
  ADD COLUMN IF NOT EXISTS "title" text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "titlePlain" text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "motd" text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "motdPlain" text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "languages" text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS "tags" text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS "playerNames" text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS "website" text,
  ADD COLUMN IF NOT EXISTS "promoted" boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS "rejectedField" text,
  ADD COLUMN IF NOT EXISTS "imageKey" text,
  ADD COLUMN IF NOT EXISTS "thumbKey" text,
  ADD COLUMN IF NOT EXISTS "imageHash" text,
  ADD COLUMN IF NOT EXISTS "imageRemovedHash" text,
  ADD COLUMN IF NOT EXISTS "iconKey" text,
  ADD COLUMN IF NOT EXISTS "iconHash" text,
  ADD COLUMN IF NOT EXISTS "uploadedImageHash" text,
  ADD COLUMN IF NOT EXISTS "uploadedIconHash" text;

UPDATE "game_servers" SET "promoted" = "featured" WHERE "featured" AND NOT "promoted";


CREATE TABLE IF NOT EXISTS "game_server_mods" (
  "serverId" uuid NOT NULL REFERENCES "game_servers" ("id") ON DELETE CASCADE,
  "modId" text NOT NULL,
  "version" text NOT NULL,
  "required" boolean NOT NULL DEFAULT true,
  "position" integer NOT NULL DEFAULT 0,
  CONSTRAINT "game_server_mods_pkey" PRIMARY KEY ("serverId", "modId")
);
CREATE INDEX IF NOT EXISTS "game_server_mods_modId_idx" ON "game_server_mods" ("modId");

INSERT INTO "game_server_mods" ("serverId", "modId", "version", "required", "position")
SELECT s."id", m.value->>'id', m.value->>'version', coalesce((m.value->>'required')::boolean, true), (m.ordinality - 1)::int
  FROM "game_servers" s, jsonb_array_elements(s."mods") WITH ORDINALITY AS m(value, ordinality)
ON CONFLICT DO NOTHING;
