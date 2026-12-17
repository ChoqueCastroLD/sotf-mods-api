-- sotf:allow-legacy-delete: removes only the 'outdated' tag that 2289 added (its mod links go with it)
DELETE FROM "Tag" WHERE "slug" = 'outdated';
