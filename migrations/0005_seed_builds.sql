-- Build paths (post-rework, patch 16.8)
-- Sources: lolalytics (Hubris highest-win core with 58.7% sample), mobalytics
-- ('Hubris, Ionian, Axiom Arc, Serylda''s, EoN' @ 49k games), metasrc (70k games).
-- The old Profane Hydra / Eclipse / Black Cleaver builds are still playable
-- but meaningfully behind Hubris in emerald+ data.

DELETE FROM build;
INSERT INTO build (sort, style, label, starting_items_json, core_items_json, situational_items_json, boots, when_to_pick, wr_percent, source, updated_at) VALUES
  (1,
    'assassin',
    'Hubris lethality (meta default)',
    '["Scorchclaw Pup", "Health Potion"]',
    '["Hubris", "Axiom Arc", "Serylda''s Grudge", "Edge of Night"]',
    '["Opportunity", "Spear of Shojin", "The Collector", "Umbral Glaive", "Voltaic Cyclosword", "Guardian Angel", "Maw of Malmortius"]',
    'Ionian Boots of Lucidity',
    'Default pick. Hubris spikes hard after every kill (stacking AD + MS), Axiom Arc refunds R cooldown, Serylda''s finishes with slow utility. Run this when you''re unsure — data across lolalytics/mobalytics/metasrc agrees this is the highest-WR core.',
    53.1,
    'lolalytics.com / mobalytics.gg / metasrc.com',
    '2026-04-20'
  ),
  (2,
    'bruiser',
    'Conqueror skirmisher',
    '["Scorchclaw Pup", "Health Potion"]',
    '["Hubris", "Black Cleaver", "Death''s Dance", "Sterak''s Gage"]',
    '["Spear of Shojin", "Sundered Sky", "Maw of Malmortius", "Ravenous Hydra", "Axiom Arc"]',
    'Plated Steelcaps or Mercury''s Treads',
    'Pick into 3+ tank/bruiser enemies or when you''re behind and need HP to survive packmate fights. Skill-capped''s preferred "durable Naafiri" build — trades burst ceiling for sustained uptime. Death''s Dance is ~57% WR item-4 in lolalytics filter.',
    50.5,
    'lolalytics.com / skill-capped.com',
    '2026-04-20'
  ),
  (3,
    'hybrid',
    'Hubris + Shojin',
    '["Scorchclaw Pup", "Health Potion"]',
    '["Hubris", "Axiom Arc", "Spear of Shojin", "Serylda''s Grudge"]',
    '["Edge of Night", "Guardian Angel", "Maw of Malmortius", "Death''s Dance", "Opportunity"]',
    'Ionian Boots of Lucidity',
    'Between assassin and bruiser — Shojin gives ability haste + HP, which matches Naafiri''s cast-heavy pattern. Metasrc lists this exact order as the #1 popular core at ~70k games. Good into mixed comps where you can''t commit either direction.',
    51.8,
    'metasrc.com',
    '2026-04-20'
  );
