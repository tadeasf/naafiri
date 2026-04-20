-- Curated video seeds (real YouTube IDs, post-rework guides)
--
-- All IDs verified on youtube.com on 2026-04-20. If a thumbnail 404s, the video
-- was deleted/privated — swap it out via direct UPDATE:
--   wrangler d1 execute placeholder-db --remote --command \
--     "UPDATE video SET youtube_id='NEW_ID' WHERE sort=X"
--
-- Prefer Season 16 content. The March 2025 rework-drop videos stay useful
-- because the rework numbers barely moved between 15.6 and 16.8.

DELETE FROM video;
INSERT INTO video (sort, title, youtube_id, author, published_at, note) VALUES
  (1,
    'HOW TO PLAY NAAFIRI JUNGLE IN SEASON 16 (It''s OP...)',
    '9WoIWYO1efw',
    'Jungle main (YouTube)',
    '2026-01-20',
    'Most recent full jungle guide — covers current 16.x build order and skill priority.'),
  (2,
    'HOW to NAAFIRI jungle in SEASON 16!!!',
    '0llrrqPiOxk',
    'Sawyer2974',
    '2026-01-21',
    'In-depth S16 guide; coaching-adjacent, walks through clear paths and gank decisions.'),
  (3,
    'RANK 1 NAAFIRI Jungle Guide — Master Her In 8 Minutes!',
    '_c114uugQtM',
    'Rank 1 Naafiri (YouTube)',
    '2025-03-30',
    'Tight 8-minute summary from a top-leaderboard Naafiri. Still accurate for current builds.'),
  (4,
    'Everything You Need To Know About The Naafiri Changes (2025)',
    'zgKhygfc45A',
    'Coach Curtis / WeTeachLeague',
    '2025-03-19',
    'Rework breakdown from the weteachleague channel — best single explanation of what the abilities actually do.'),
  (5,
    'How KR Challengers Use Reworked Naafiri',
    'Z1e7HrJiwTM',
    'LoL Dobby',
    '2025-03-22',
    'KR challenger-tier Naafiri analysis; deeplol.gg-sourced data and build trends.'),
  (6,
    'NAAFIRI JUNGLE REWORK IS FINALLY HERE! (it''s completely broken)',
    '32i0Lc290ag',
    'Jungle content creator (YouTube)',
    '2025-03-23',
    'Rework-drop gameplay. Use this to see the early-patch power level; builds are close to current.'),
  (7,
    'New Naafiri Jungle is ACTUALLY Broken! (Best Guide & Gameplay)',
    'vYwSAlUQXOc',
    'Jungle content creator (YouTube)',
    '2025-03-23',
    'Alternate rework guide. Decent companion to sort=6 for a second perspective on identical patch.'),
  (8,
    'About The Naafiri Rework...',
    'OnHv7PpKstI',
    'Quantum',
    '2025-03-24',
    'High-rank Naafiri gameplay with live commentary — multi-game set showing the reset mechanic in action.');
