import type {
  Ability,
  AbilityRow,
  AbilityTipRow,
  Build,
  BuildRow,
  ComboRow,
  Identity,
  Matchup,
  MetaRow,
  RunePage,
  RunePageRow,
  SiteMeta,
  TextRow,
  Video,
} from './types';

const parseJsonArray = (raw: string): string[] => {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
};

export const getMeta = async (db: D1Database): Promise<SiteMeta> => {
  const { results } = await db.prepare('SELECT key, value FROM meta').all<MetaRow>();
  const map = new Map(results.map((r) => [r.key, r.value]));
  return {
    patch: map.get('patch') ?? '15.1',
    title: map.get('title') ?? 'Naafiri Jungle — S16 Guide',
    description: map.get('description') ?? 'A focused Naafiri jungle guide for Season 16.',
    updated: map.get('updated') ?? '',
  };
};

export const getIdentity = async (db: D1Database): Promise<Identity> => {
  const [strengths, weaknesses, compRole] = await Promise.all([
    db.prepare('SELECT id, sort, text FROM identity_strength ORDER BY sort, id').all<TextRow>(),
    db.prepare('SELECT id, sort, text FROM identity_weakness ORDER BY sort, id').all<TextRow>(),
    db.prepare('SELECT id, sort, text FROM identity_comp_role ORDER BY sort, id').all<TextRow>(),
  ]);
  return {
    strengths: strengths.results.map((r) => r.text),
    weaknesses: weaknesses.results.map((r) => r.text),
    compRole: compRole.results.map((r) => r.text),
  };
};

export const getAbilities = async (db: D1Database): Promise<Ability[]> => {
  const [abilities, tips] = await Promise.all([
    db.prepare('SELECT * FROM ability ORDER BY sort, key').all<AbilityRow>(),
    db.prepare('SELECT * FROM ability_tip ORDER BY ability_key, sort, id').all<AbilityTipRow>(),
  ]);
  const tipsByKey = new Map<string, string[]>();
  for (const t of tips.results) {
    const list = tipsByKey.get(t.ability_key) ?? [];
    list.push(t.text);
    tipsByKey.set(t.ability_key, list);
  }
  return abilities.results.map((a) => ({
    key: a.key,
    sort: a.sort,
    name: a.name,
    description: a.description,
    icon_slug: a.icon_slug,
    cooldowns: parseJsonArray(a.cooldowns)
      .map(Number)
      .filter((n) => !Number.isNaN(n)),
    tips: tipsByKey.get(a.key) ?? [],
  }));
};

export const getCombos = async (db: D1Database): Promise<ComboRow[]> => {
  const { results } = await db.prepare('SELECT * FROM combo ORDER BY sort, id').all<ComboRow>();
  return results;
};

export const getRunePages = async (db: D1Database): Promise<RunePage[]> => {
  const { results } = await db
    .prepare('SELECT * FROM rune_page ORDER BY sort, id')
    .all<RunePageRow>();
  return results.map((r) => ({
    id: r.id,
    name: r.name,
    keystone: r.keystone,
    primary_tree: r.primary_tree,
    secondary_tree: r.secondary_tree,
    when_to_use: r.when_to_use,
    sort: r.sort,
    primary: parseJsonArray(r.primary_json),
    secondary: parseJsonArray(r.secondary_json),
    shards: parseJsonArray(r.shards_json),
  }));
};

export const getBuilds = async (db: D1Database): Promise<Build[]> => {
  const { results } = await db.prepare('SELECT * FROM build ORDER BY sort, id').all<BuildRow>();
  return results.map((b) => ({
    id: b.id,
    style: b.style,
    label: b.label,
    boots: b.boots,
    when_to_pick: b.when_to_pick,
    wr_percent: b.wr_percent,
    source: b.source,
    updated_at: b.updated_at,
    sort: b.sort,
    starting_items: parseJsonArray(b.starting_items_json),
    core_items: parseJsonArray(b.core_items_json),
    situational_items: parseJsonArray(b.situational_items_json),
  }));
};

const tierOrder: Record<string, number> = { S: 0, A: 1, B: 2, C: 3, D: 4 };

export const getMatchups = async (db: D1Database): Promise<Matchup[]> => {
  const { results } = await db.prepare('SELECT * FROM matchup ORDER BY champion').all<Matchup>();
  return [...results].sort((a, b) => {
    const t = tierOrder[a.tier] - tierOrder[b.tier];
    return t !== 0 ? t : a.champion.localeCompare(b.champion);
  });
};

export const getVideos = async (db: D1Database): Promise<Video[]> => {
  const { results } = await db
    .prepare('SELECT * FROM video ORDER BY sort, published_at DESC')
    .all<Video>();
  return results;
};
