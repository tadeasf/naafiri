-- Matchup tier list (post-rework, lolalytics patch 16.7 emerald+, ~2k-900 games per matchup)
--
-- Tiers reflect Naafiri's raw win rate against the matchup, normalized by
-- average champ performance. Difficulty = how hard it is to play the matchup
-- correctly, not how hard it is to win.
--
-- S = >55% WR (strong favor, reliable win)
-- A = 52-55% WR (favorable, skill matters)
-- B = 49-52% WR (coinflip)
-- C = 46-49% WR (unfavorable, play for scaling)
-- D = <46% WR (hard counter, consider not picking)

DELETE FROM matchup;

INSERT INTO matchup (champion, tier, difficulty, notes, source, updated_at) VALUES
  -- S tier (55%+ WR)
  ('Sylas',         'S', 2, 'Mirror assassin — he wants to all-in, you win every all-in. Don''t let him steal R in fights where he can use it on your team.',
                             'lolalytics.com (59.92%, 257g)', '2026-04-20'),
  ('Ekko',          'S', 2, 'Your W untargetable eats his Zhonya window if timed right. Don''t dive him under tower; kill him in skirmishes.',
                             'lolalytics.com (58.85%, 192g)', '2026-04-20'),
  ('Kindred',       'S', 3, 'You out-skirmish her pre-items. Deny marks, invade pre-6. Respect R zone but commit through it if you have shield from R2.',
                             'lolalytics.com (58.12%, 117g)', '2026-04-20'),
  ('Kha''Zix',      'S', 3, 'He wants isolation, you come with 4 friends. Stay near packmates — he can''t get Q reset on you if the pack is glued on.',
                             'lolalytics.com (58.01%, 281g)', '2026-04-20'),
  ('Shaco',         'S', 3, 'W untargetable eats his clone jumpscare. Pink ward his brush invades. Snowball past his 2-item spike.',
                             'lolalytics.com (57.95%, 195g)', '2026-04-20'),
  ('Nidalee',       'S', 4, 'She outranges but you outskirmish. Brush control around scuttle — if she commits spear, W dodges it.',
                             'lolalytics.com (56.72%, 134g)', '2026-04-20'),
  ('Viego',         'S', 3, 'Your full pack wins level-3. Don''t give him a reset window — kill him OR disengage cleanly, no halfway.',
                             'lolalytics.com (56.64%, 535g)', '2026-04-20'),
  ('Lillia',        'S', 3, 'She can''t fight you, she kites. Contest scuttle hard and deny her second-clear tempo.',
                             'lolalytics.com (56.56%, 122g)', '2026-04-20'),
  ('Zed',           'S', 3, 'Zed jungle is troll; you punish his clear. Eat R with your W (untargetable on R windup).',
                             'lolalytics.com (56.30%, 119g)', '2026-04-20'),
  ('Zac',           'S', 3, 'Tank AoE but no single-target burst on you. Your R kites his engage; your pack keeps hitting the blob.',
                             'lolalytics.com (56.07%, 107g)', '2026-04-20'),

  -- A tier (52-55%)
  ('Graves',        'A', 2, 'Packmates eat his smokescreen AAs. Don''t stand in smoke; flurry-E into him to burst through.',
                             'lolalytics.com (54.37%, 892g)', '2026-04-20'),
  ('Ambessa',       'A', 3, 'She wants level-6 all-in, you want level-6 all-in, whoever lands CC wins. Dodge her EW and it''s free.',
                             'lolalytics.com (54.26%, 258g)', '2026-04-20'),
  ('Evelynn',       'A', 3, 'Out-duel her pre-6. Post-6 respect the charm → R window; pink ward deep.',
                             'lolalytics.com (53.60%, 125g)', '2026-04-20'),
  ('Xin Zhao',      'A', 3, 'He''s the skirmisher he wishes he was. You out-pack him. Kite his W knock-up with your E.',
                             'lolalytics.com (53.35%, 328g)', '2026-04-20'),
  ('Lee Sin',       'A', 2, 'Common ban-target for Naafiri mains but statistically favorable. His early invade is weaker than he thinks.',
                             'lolalytics.com (53.16%, 807g)', '2026-04-20'),
  ('Talon',         'A', 3, 'Assassin mirror — whoever spikes first wins. Your pack is up permanently, his Q isn''t.',
                             'lolalytics.com (53.15%, 222g)', '2026-04-20'),
  ('Rengar',        'A', 3, 'Pink ward every bush around objectives. He deletes you from leap; W-out eats the jump.',
                             'lolalytics.com (51.96%, 179g)', '2026-04-20'),
  ('Master Yi',     'A', 3, 'Pre-Wit''s End you win. Post-3-items he outscales. Kill him twice before 20 min or lose.',
                             'lolalytics.com (51.30%, 230g)', '2026-04-20'),

  -- B tier (even matchups, 49-52%)
  ('Dr. Mundo',     'B', 3, 'You win early, he wins late. Force objectives before his 3-item spike.',
                             'lolalytics.com (50.79%, 126g)', '2026-04-20'),
  ('Briar',         'B', 3, 'Briar is scary but you out-sustain. Q-heal through her bleeds.',
                             'lolalytics.com (50.54%, 186g)', '2026-04-20'),
  ('Vi',            'B', 3, 'Vi R chains your pack CC — don''t get caught alone. Pack her team first in fights.',
                             'lolalytics.com (50.17%, 293g)', '2026-04-20'),
  ('Jarvan IV',     'B', 3, 'Dodge EQ and win. Eat EQ and die. W-untargetable through the flag-pull is clutch.',
                             'lolalytics.com (49.31%, 363g)', '2026-04-20'),

  -- C tier (unfavorable, 46-49%)
  ('Fiddlesticks',  'C', 4, 'Fears cancel R and delete pack. Pink ward flanks religiously; play lane-side.',
                             'lolalytics.com (48.51%, 134g)', '2026-04-20'),
  ('Shyvana',       'C', 3, 'Contrary to popular belief — Shyvana out-sustains packmate chip. She scales; you stall. NOT an S-tier matchup.',
                             'lolalytics.com (48.12%, 266g)', '2026-04-20'),
  ('Diana',         'C', 3, 'Her R easier to land than your W. Whoever engages first wins. Don''t face-check brush.',
                             'lolalytics.com (47.67%, 193g)', '2026-04-20'),
  ('Elise',         'C', 3, 'Level-2 stun + invade with red wins her the game. Ward own jungle; fight only with buddies.',
                             'lolalytics.com (47.58%, 124g)', '2026-04-20'),
  ('Kayn',          'C', 3, 'Red Kayn outscales, blue Kayn out-assassinates. You need to kill him pre-transform or it gets ugly.',
                             'lolalytics.com (46.99%, 249g)', '2026-04-20'),
  ('Nunu & Willump','C', 4, 'Consume deletes your camps; you can''t stop his objectives. Play around permanent drake vision.',
                             'lolalytics.com (45.79%, 107g)', '2026-04-20'),

  -- D tier (hard counters, <46%)
  ('Wukong',        'D', 4, 'Wukong R chains pack CC; his clone eats your burst. Don''t pick into him.',
                             'lolalytics.com (43.94%, 132g)', '2026-04-20'),
  ('Hecarim',       'D', 4, 'Outsprints you, outsustains you, CCs you out of R. Permanent tempo disadvantage.',
                             'lolalytics.com (43.08%, 195g)', '2026-04-20'),
  ('Nocturne',      'D', 5, 'W untargetability helps but his R shuts down your vision and turns every fight into his engage.',
                             'lolalytics.com (42.09%, 411g)', '2026-04-20'),

  -- Prior-based (no direct lolalytics data, insufficient sample, but mechanics clearly matter)
  ('Zyra',          'D', 5, 'AoE zone control shreds packmates; listed by metasrc + mobalytics as a top-3 counter.',
                             'metasrc.com / mobalytics.gg', '2026-04-20'),
  ('Cho''Gath',     'D', 4, 'R execute threat; AoE Q + knockup wipes pack. Metasrc top-3 counter.',
                             'metasrc.com', '2026-04-20'),
  ('Amumu',         'C', 4, 'R chains CC on you + pack. Rush Mercs; don''t engage without frontline peel.',
                             'priors (no lolalytics sample)', '2026-04-20'),
  ('Maokai',        'C', 4, 'W DoT ticks packmates on every camp. You fall off permanently behind his scaling.',
                             'priors (no lolalytics sample)', '2026-04-20'),
  ('Karthus',       'C', 4, 'Global R pressures your snowball. You need to close the game before 25 min.',
                             'priors (no lolalytics sample)', '2026-04-20'),
  ('Brand',         'D', 5, 'Passive burn shreds pack in one ability. Don''t engage through his zoning.',
                             'priors (no lolalytics sample)', '2026-04-20'),
  ('Rammus',        'D', 5, 'Thornmail + taunt murders your AA-heavy kit. Don''t commit packmates.',
                             'priors (no lolalytics sample)', '2026-04-20');
