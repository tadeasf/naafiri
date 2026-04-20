-- Identity seeds (post-rework)

DELETE FROM identity_strength;
DELETE FROM identity_weakness;
DELETE FROM identity_comp_role;

INSERT INTO identity_strength (sort, text) VALUES
  (1, 'W untargetability is one of the best defensive tools in the jungle — 1s invulnerability plus 20-30% MS on demand.'),
  (2, 'R is a guaranteed-hit targeted dash with a takedown reset. Chain two targets in the same teamfight.'),
  (3, 'Packmates tank skillshots for her, clear camps in parallel, and heal her through Q hits on champs/large monsters.'),
  (4, 'Q heal on champions/large monsters is a real sustain tool, not a token — level-1 jungling is genuinely comfortable.'),
  (5, 'Strong level-3 skirmisher and consistently S/S- tier in emerald+ data (50-53% WR across lolalytics/mobalytics/metasrc).'),
  (6, 'Low mechanical floor — packmates auto-target, R is point-click, Q2 is the hardest decision and it''s still just "execute now or wait".');

INSERT INTO identity_weakness (sort, text) VALUES
  (1, 'AoE shreds packmates in one hit (Brand, Zyra, Rumble, Cho''Gath R, Maokai W).'),
  (2, 'No hard CC anywhere in the kit — only R''s slow. Zero pick potential without a frontline setup.'),
  (3, 'Short effective range — gets permanently kited by Cass, Azir, Jinx, any long-range control mage.'),
  (4, 'Scales on takedowns (Hubris stacks, R reset). Fall behind and the slope is brutal.'),
  (5, 'Percent-max-HP and armor-return (Rammus thornmail, Sett W, Zeke''s enablers) destroy her AA-heavy profile.'),
  (6, 'No global mechanic — the old R global marking was removed. You cannot impact lanes cross-map like Nocturne or Karthus.');

INSERT INTO identity_comp_role (sort, text) VALUES
  (1, 'Secondary damage threat that finishes fights — not a primary initiator.'),
  (2, 'Pairs best with hard engage (Malphite, Amumu, Jarvan, Leona) that pulls attention off her R approach.'),
  (3, 'Needs a frontline. Picking Naafiri into no-frontline comp is griefing yourself.'),
  (4, 'Cleans up isolated carries — R close, R2 reset, chain the second kill.'),
  (5, 'Can flex assassin / bruiser by item path (Hubris-lethality vs. Hubris-Shojin-bruiser); pick style based on enemy frontline count.');
