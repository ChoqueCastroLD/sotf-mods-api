-- sotf:allow-legacy-delete: removes only the two tags that 2292 added (their mod links go with them)
DELETE FROM "Tag" WHERE "slug" IN ('vehicles', 'companions');
