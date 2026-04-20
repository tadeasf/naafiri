-- Rune pages (post-rework, patch 16.8)
-- Default sourced from lolalytics 'Most Common' + mobalytics 'Most Picked'.
-- Burst and Scaling alternates sourced from skill-capped guide + lolalytics
-- highest-WR keystone alternatives.

DELETE FROM rune_page;
INSERT INTO rune_page (sort, name, keystone, primary_tree, secondary_tree, primary_json, secondary_json, shards_json, when_to_use) VALUES
  (1,
    'Conqueror + Inspiration (default)',
    'Conqueror',
    'Precision',
    'Inspiration',
    '["Conqueror", "Triumph", "Legend: Alacrity", "Coup de Grace"]',
    '["Cosmic Insight", "Magical Footwear"]',
    '["Adaptive Force", "Adaptive Force", "Magic Resist or Armor vs matchup"]',
    'Current meta default — ~53% WR across ~58k lolalytics games. Conqueror stacks fast off packmate hits + Q bleed ticks, Triumph keeps you topped after kills, Cosmic Insight + Magical Footwear is pure tempo. Run this unless you have a specific reason not to.'),
  (2,
    'Legend: Haste variant',
    'Conqueror',
    'Precision',
    'Inspiration',
    '["Conqueror", "Triumph", "Legend: Haste", "Coup de Grace"]',
    '["Cosmic Insight", "Magical Footwear"]',
    '["Adaptive Force", "Adaptive Force", "Magic Resist or Armor vs matchup"]',
    'Skill-capped''s preferred variant. Naafiri is cast-driven (Q/E cooldowns matter more than AA speed), so Haste > Alacrity in most fights. Take this into prolonged mid-game skirmish comps.'),
  (3,
    'Hail of Blades (burst)',
    'Hail of Blades',
    'Domination',
    'Sorcery',
    '["Hail of Blades", "Cheap Shot", "Sixth Sense", "Treasure Hunter"]',
    '["Transcendence", "Scorch"]',
    '["Attack Speed", "Adaptive Force", "Magic Resist or Armor"]',
    'Mid-lane-style burst setup — better into 2+ squishy targets that you can realistically one-shot at 6. Pairs with lethality build (Hubris → Opportunity → Serylda''s). Lower clear speed than Conqueror; pick this only when you know you can snowball off early ganks.'),
  (4,
    'Press the Attack',
    'Press the Attack',
    'Precision',
    'Inspiration',
    '["Press the Attack", "Triumph", "Legend: Alacrity", "Coup de Grace"]',
    '["Cosmic Insight", "Magical Footwear"]',
    '["Adaptive Force", "Adaptive Force", "Magic Resist or Armor vs matchup"]',
    'Niche alternate into squishy-but-tanky bruiser targets (Darius, Sett, Mundo) where the PtA amp on the 3rd AA actually shows up. Generally Conqueror wins on sample size but PtA has highest keystone WR in some brackets per lolalytics.');
