-- SotF Mods Launcher telemetry (2288): anonymous usage events and crash reports sent by the launcher
-- (`POST /launcher/telemetry`, `POST /launcher/crash`). Keyed by the launcher's random install id;
-- no IP and no account. `cleanup.launcher` deletes everything older than 90 days. Additive.
CREATE TABLE IF NOT EXISTS "launcher_installs" (
  "install" text PRIMARY KEY,
  "firstSeen" timestamp(3) with time zone NOT NULL DEFAULT now(),
  "lastSeen" timestamp(3) with time zone NOT NULL DEFAULT now(),
  "launcher" text,
  "os" text,
  "lang" text
);
CREATE INDEX IF NOT EXISTS "launcher_installs_lastSeen_idx" ON "launcher_installs" ("lastSeen");

CREATE TABLE IF NOT EXISTS "launcher_events" (
  "id" bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "install" text NOT NULL,
  "session" text NOT NULL DEFAULT '',
  "type" text NOT NULL,
  "at" timestamp(3) with time zone NOT NULL,
  "receivedAt" timestamp(3) with time zone NOT NULL DEFAULT now(),
  "launcher" text,
  "data" jsonb NOT NULL DEFAULT '{}'::jsonb,
  -- A batch the launcher sends again (lost answer) adds nothing.
  CONSTRAINT "launcher_events_dedupe" UNIQUE ("install", "session", "type", "at")
);
CREATE INDEX IF NOT EXISTS "launcher_events_at_idx" ON "launcher_events" ("at");
CREATE INDEX IF NOT EXISTS "launcher_events_type_at_idx" ON "launcher_events" ("type", "at");

CREATE TABLE IF NOT EXISTS "launcher_crash_reports" (
  "code" text PRIMARY KEY,
  "install" text,
  "kind" text NOT NULL,
  "launcher" text,
  "os" text,
  "profileKind" text,
  "errorCount" integer NOT NULL DEFAULT 0,
  "firstError" text,
  "suspects" text[] NOT NULL DEFAULT '{}',
  "mods" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "logs" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "createdAt" timestamp(3) with time zone NOT NULL DEFAULT now(),
  "updatedAt" timestamp(3) with time zone NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "launcher_crash_reports_createdAt_idx" ON "launcher_crash_reports" ("createdAt");
