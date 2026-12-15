-- Server directory votes (2286): signed-in users upvote servers they like on /servers. One vote per
-- user and server; the vote goes with the server row (deleted 7 days after its last heartbeat) and
-- with the account. Who voted is private: the public list only shows the count. Additive.
CREATE TABLE IF NOT EXISTS "game_server_votes" (
  "serverId" uuid NOT NULL REFERENCES "game_servers" ("id") ON DELETE CASCADE,
  "userId" integer NOT NULL REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
  "createdAt" timestamp(3) with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "game_server_votes_pkey" PRIMARY KEY ("serverId", "userId")
);
CREATE INDEX IF NOT EXISTS "game_server_votes_userId_idx" ON "game_server_votes" ("userId");
