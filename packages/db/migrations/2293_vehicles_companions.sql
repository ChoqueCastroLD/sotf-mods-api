-- Vehicles and companions on mods that already had tags (2293), approved by the owner (2026-12-30).
-- Matched by id and author, so only those exact mods are touched.

-- Three more (377, 378, 379) already had the five tags an author can choose: one was swapped by hand.
INSERT INTO "_ModToTag" ("A", "B")
SELECT m."id", t."id"
  FROM (VALUES
    (353, 'shokocc', 'vehicles'),
    (359, 'shokocc', 'vehicles'),
    (333, 'ibrahimmods', 'vehicles'),
    (334, 'ibrahimmods', 'vehicles'),
    (337, 'ibrahimmods', 'vehicles'),
    (157, 'thirtytwelve', 'vehicles'),
    (356, 'gasbandit', 'companions'),
    (355, 'gasbandit', 'companions'),
    (403, 'examegd', 'companions'),
    (54, 'shokocc', 'companions'),
    (64, 'nick', 'companions')
  ) AS p("modId", "author", "tag")
  JOIN "Mod" m ON m."id" = p."modId"
  JOIN "User" u ON u."id" = m."userId" AND u."slug" = p."author"
  JOIN "Tag" t ON t."slug" = p."tag"
ON CONFLICT DO NOTHING;
