-- Modpacks go live at once (2291): nothing waits for a moderator any more, so the ones that were
-- waiting are published. From here on `pending` means «a moderator took it down».
UPDATE "Kit" SET "approvalStatus" = 'published' WHERE "approvalStatus" = 'pending' AND "deletedAt" IS NULL;
