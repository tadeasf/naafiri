export type AbilityKey = 'P' | 'Q' | 'W' | 'E' | 'R';
export type Tier = 'S' | 'A' | 'B' | 'C' | 'D';
export type BuildStyle = 'assassin' | 'bruiser' | 'hybrid';

export type MetaRow = { key: string; value: string };

export type TextRow = { id: number; sort: number; text: string };

export type AbilityRow = {
  key: AbilityKey;
  sort: number;
  name: string;
  description: string;
  cooldowns: string;
  icon_slug: string | null;
};

export type Ability = Omit<AbilityRow, 'cooldowns'> & {
  cooldowns: number[];
  tips: string[];
};

export type AbilityTipRow = {
  id: number;
  ability_key: AbilityKey;
  sort: number;
  text: string;
};

export type ComboRow = {
  id: number;
  name: string;
  sequence: string;
  when_to_use: string;
  sort: number;
};

export type RunePageRow = {
  id: number;
  name: string;
  keystone: string;
  primary_tree: string;
  secondary_tree: string;
  primary_json: string;
  secondary_json: string;
  shards_json: string;
  when_to_use: string;
  sort: number;
};

export type RunePage = Omit<RunePageRow, 'primary_json' | 'secondary_json' | 'shards_json'> & {
  primary: string[];
  secondary: string[];
  shards: string[];
};

export type BuildRow = {
  id: number;
  style: BuildStyle;
  label: string;
  starting_items_json: string;
  core_items_json: string;
  situational_items_json: string;
  boots: string;
  when_to_pick: string;
  wr_percent: number | null;
  source: string;
  updated_at: string;
  sort: number;
};

export type Build = Omit<
  BuildRow,
  'starting_items_json' | 'core_items_json' | 'situational_items_json'
> & {
  starting_items: string[];
  core_items: string[];
  situational_items: string[];
};

export type Matchup = {
  id: number;
  champion: string;
  tier: Tier;
  difficulty: number;
  notes: string;
  source: string;
  updated_at: string;
};

export type Video = {
  id: number;
  title: string;
  youtube_id: string;
  author: string;
  published_at: string;
  note: string | null;
  sort: number;
};

export type Identity = {
  strengths: string[];
  weaknesses: string[];
  compRole: string[];
};

export type SiteMeta = {
  patch: string;
  title: string;
  description: string;
  updated: string;
};
