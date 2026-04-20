-- Abilities + combos (post-rework Naafiri, patch 16.8)
--
-- All numeric values verified against mobafire 16.8 ability cards. Tooltip
-- descriptions intentionally paraphrased to fit the UI cards — source of truth
-- is the in-client tooltip.

DELETE FROM ability_tip;
DELETE FROM ability;
DELETE FROM combo;

INSERT INTO ability (key, sort, name, description, cooldowns, icon_slug) VALUES
  ('P', 1, 'We Are More',
    'Naafiri spawns a Packmate every few seconds (max scales 2/3/4/5 with level). Packmates auto-attack enemies she damages for physical damage that scales with bonus AD. Hitting champions or large monsters with abilities reduces passive CD by 4s; kills reduce by 1s. Packmates take 200% bonus damage from melee hits.',
    '[]',
    'Naafiri_Passive.png'),
  ('Q', 2, 'Darkin Daggers',
    'Hurls a Darkin-tainted dagger, dealing physical damage and inflicting a 5-second bleed. Recast (Q2) on a bleeding target detonates remaining bleed PLUS missing-health-scaling damage and heals Naafiri on champions/large monsters. Packmates leap at the first champion hit and attack them for 3 seconds. Q2 cooldown doesn''t start until you press it — choose whether to Q2 fast (reset CD) or wait for execute damage.',
    '[9, 8, 7, 6, 5]',
    'NaafiriQ.png'),
  ('W', 3, 'The Call of the Pack',
    'Naafiri becomes untargetable for 1 second, spawns 2 bonus Packmates, and gains 20% AD + 20/22.5/25/27.5/30% movement speed for 5 seconds. Primary engage, disengage, and objective-stealing tool. No damage component — this is a steroid, not a nuke.',
    '[140, 120, 100, 80, 60]',
    'NaafiriW.png'),
  ('E', 4, 'Eviscerate',
    'Naafiri surges forward, dealing light damage on the dash and a large flurry-of-blades AoE on landing. Packmates become untargetable during the dash and are recalled to Naafiri, fully healed. E is your packmate-reset button AND your wall-hop AND your AoE finisher — all in one. Use E to refresh pack HP before committing.',
    '[16, 14, 12, 10, 8]',
    'NaafiriE.png'),
  ('R', 5, 'Hounds'' Pursuit',
    'Targeted dash to an enemy champion, slowing them. Packmates become untargetable and dash alongside, dealing damage. If Naafiri scores a takedown within 7 seconds, R is recastable for 12 seconds — the second cast is another dash that shields for 3 seconds. R is the execute + reset tool, not a global. There is NO map-wide marking.',
    '[120, 100, 80]',
    'NaafiriR.png');

INSERT INTO ability_tip (ability_key, sort, text) VALUES
  ('P', 1, 'Pack attacks only trigger on targets Naafiri damages. If you don''t AA/Q/E, packmates do nothing — don''t stand around watching them in fights.'),
  ('P', 2, 'Packmates take 200% damage from melee — any bruiser AA wipes them. Hold E to reset the pack before committing against melee champions.'),
  ('P', 3, 'Max pack count scales with level: 2 at low levels, 5 at 13+. Your damage profile genuinely shifts between levels 9, 11, 13.'),
  ('P', 4, 'Ability hits on champs/large monsters shave 4s off passive CD. Spamming Q in a camp respawns packmates quickly.'),

  ('Q', 1, 'Q is a single dagger, not a cone. Aim the first cast as a poke, the recast as the finisher.'),
  ('Q', 2, 'Q2 execute damage scales with missing HP — if you Q1 early and recast immediately, you leave damage on the table. Hold the recast until they''re low.'),
  ('Q', 3, 'Q2 CD only starts after you press Q2. Camp to camp with no downtime → Q2 fast. Staying on the same camp for damage → hold Q2.'),
  ('Q', 4, 'Q heals Naafiri on champs and large monsters. It''s a real sustain tool, not a token — use it to stay in the brush and heal off camps.'),

  ('W', 1, 'W is your engage AND disengage. The 1-second untargetability eats hooks, Nocturne R, Jarvan EQ. Time it.'),
  ('W', 2, 'W doesn''t deal damage. Don''t treat it as a nuke — treat it as 5 seconds of "I''m a different champion now."'),
  ('W', 3, 'W movement speed lets you smite-steal, dodge skillshots, or chase. Don''t burn it on the first camp of a clear.'),

  ('E', 1, 'E is the packmate heal. Reset pack HP with E before you commit to a fight.'),
  ('E', 2, 'E clears most walls. Learn the main dragon → topside, Baron → botside lines.'),
  ('E', 3, 'Flurry-of-blades on landing hits multiple targets — land it on a grouped squishy backline, not the tank.'),
  ('E', 4, 'The dash is short but has a travel window. Cast-time delay means you can trap yourself if the target dashes out.'),

  ('R', 1, 'R is targeted — you cannot miss it. Use it when the target is already committed or can''t peel.'),
  ('R', 2, 'R takedown within 7s = recast available for 12s. The second R is a shielded escape. Always plan the reset.'),
  ('R', 3, 'R''s shield scales with bonus AD (+1.5 ratio). Late-game R2 shield is massive — respect that in a 1v1.'),
  ('R', 4, 'R is NOT a global. Don''t expect to see cross-map carry HP bars. It''s a dash with a reset.');

INSERT INTO combo (sort, name, sequence, when_to_use) VALUES
  (1, 'Full burst',   'W → R → AA → Q1 → AA → E → Q2',
    'Standard all-in on a squishy with good cover. W commits; R closes and slows; Q1 applies bleed; E gets you in flurry range and refreshes pack; Q2 executes.'),
  (2, 'R-first engage','R → AA → Q1 → E → Q2 → (R2 if reset)',
    'Cleaner when W is on CD or the target is already in R range. Lean on the R2 reset — chain two targets if possible.'),
  (3, 'Poke-and-heal','Q1 → AA → hold Q2 → walk away',
    'Early-game jungle trades or lane-pressure moments. Bleed ticks for 5s; Q2 heal on champs/large monsters keeps you topped up.'),
  (4, 'Disengage',    'W (untarget) → E (flurry + pack reset) → Q1 out',
    'Someone dove you. W removes you from the chain; E blows up their engage; Q1 drops a bleed as you leave.'),
  (5, 'Jungle clear', 'AA → Q1 → AA → hold Q2 (if camp HP > 40%) or Q2 (if <40%) → E to next camp',
    'Q2 execute scales with missing HP. Snap Q2 for execute on the last tick; hold it when chaining to the next camp with full HP.'),
  (6, 'Skillshot eater','W (untarget through Nocturne R / Morg Q / Zed shuriken) → commit',
    'W''s 1s untargetability is a real defensive tool. Track long-range telegraphed ults and eat them mid-W.');
