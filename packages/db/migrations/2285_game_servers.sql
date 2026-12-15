-- Server directory (2285, PLAN T2-09): Sons of the Forest servers that run the Server Listing mod
-- and send a heartbeat every 60 s; SotF Mods Launcher lists them with their mods. Additive.
--
-- "game_servers": one row per server. The secret token is stored as its sha256 only. "address" is
-- the public IP of a dedicated server (shown, that is how players connect); a lobby (a player
-- hosting through Steam) never stores an IP. "ipHash" is a stable keyed HMAC of the sender's IP for
-- the per-IP limit and bans. Rows 7 days without a heartbeat are deleted by `cleanup.servers`.
-- "game_server_bans": IP hashes whose servers are hidden by moderation.
CREATE TABLE IF NOT EXISTS "game_servers" (
  "id" uuid PRIMARY KEY,
  "tokenHash" text NOT NULL,
  "kind" text NOT NULL CHECK ("kind" IN ('dedicated', 'lobby')),
  "name" text NOT NULL,
  "description" text NOT NULL DEFAULT '',
  "mode" text NOT NULL DEFAULT '',
  "players" integer NOT NULL DEFAULT 0,
  "maxPlayers" integer NOT NULL DEFAULT 0,
  "password" boolean NOT NULL DEFAULT false,
  "lobbyId" text,
  "steamId" text,
  "address" text,
  "gamePort" integer,
  "queryPort" integer,
  "ipHash" text NOT NULL,
  "gameVersion" text,
  "loaderVersion" text,
  "agent" text,
  "discord" text,
  "mods" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "featured" boolean NOT NULL DEFAULT false,
  "hidden" boolean NOT NULL DEFAULT false,
  "verified" boolean NOT NULL DEFAULT false,
  "steamMisses" integer NOT NULL DEFAULT 0,
  "checkedAt" timestamp(3) with time zone,
  "firstSeen" timestamp(3) with time zone NOT NULL DEFAULT now(),
  "lastSeen" timestamp(3) with time zone NOT NULL DEFAULT now(),
  "stoppedAt" timestamp(3) with time zone
);
CREATE INDEX IF NOT EXISTS "game_servers_lastSeen_idx" ON "game_servers" ("lastSeen");
CREATE INDEX IF NOT EXISTS "game_servers_ipHash_idx" ON "game_servers" ("ipHash");

CREATE TABLE IF NOT EXISTS "game_server_bans" (
  "ipHash" text PRIMARY KEY,
  "reason" text NOT NULL DEFAULT '',
  "createdById" integer REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
  "createdAt" timestamp(3) with time zone NOT NULL DEFAULT now()
);
