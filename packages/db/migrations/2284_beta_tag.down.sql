-- sotf:allow-legacy-delete: removes only the 'beta' tag that 2284 added (its mod links go with it)
DELETE FROM "Tag" WHERE "slug" = 'beta';
