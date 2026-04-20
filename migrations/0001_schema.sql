-- Naafiri Guide schema

CREATE TABLE IF NOT EXISTS meta (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS identity_strength (
  id   INTEGER PRIMARY KEY AUTOINCREMENT,
  sort INTEGER NOT NULL DEFAULT 0,
  text TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS identity_weakness (
  id   INTEGER PRIMARY KEY AUTOINCREMENT,
  sort INTEGER NOT NULL DEFAULT 0,
  text TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS identity_comp_role (
  id   INTEGER PRIMARY KEY AUTOINCREMENT,
  sort INTEGER NOT NULL DEFAULT 0,
  text TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS ability (
  key         TEXT PRIMARY KEY CHECK (key IN ('P', 'Q', 'W', 'E', 'R')),
  sort        INTEGER NOT NULL,
  name        TEXT NOT NULL,
  description TEXT NOT NULL,
  cooldowns   TEXT NOT NULL DEFAULT '[]',
  icon_slug   TEXT
);

CREATE TABLE IF NOT EXISTS ability_tip (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  ability_key TEXT NOT NULL REFERENCES ability(key),
  sort        INTEGER NOT NULL DEFAULT 0,
  text        TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ability_tip_key ON ability_tip(ability_key, sort);

CREATE TABLE IF NOT EXISTS combo (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL,
  sequence    TEXT NOT NULL,
  when_to_use TEXT NOT NULL,
  sort        INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS rune_page (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  name           TEXT NOT NULL,
  keystone       TEXT NOT NULL,
  primary_tree   TEXT NOT NULL,
  secondary_tree TEXT NOT NULL,
  primary_json   TEXT NOT NULL DEFAULT '[]',
  secondary_json TEXT NOT NULL DEFAULT '[]',
  shards_json    TEXT NOT NULL DEFAULT '[]',
  when_to_use    TEXT NOT NULL,
  sort           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS build (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  style                  TEXT NOT NULL CHECK (style IN ('assassin', 'bruiser', 'hybrid')),
  label                  TEXT NOT NULL,
  starting_items_json    TEXT NOT NULL DEFAULT '[]',
  core_items_json        TEXT NOT NULL DEFAULT '[]',
  situational_items_json TEXT NOT NULL DEFAULT '[]',
  boots                  TEXT NOT NULL,
  when_to_pick           TEXT NOT NULL,
  wr_percent             REAL,
  source                 TEXT NOT NULL,
  updated_at             TEXT NOT NULL,
  sort                   INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS matchup (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  champion   TEXT NOT NULL,
  tier       TEXT NOT NULL CHECK (tier IN ('S', 'A', 'B', 'C', 'D')),
  difficulty INTEGER NOT NULL CHECK (difficulty BETWEEN 1 AND 5),
  notes      TEXT NOT NULL,
  source     TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_matchup_tier ON matchup(tier, champion);

CREATE TABLE IF NOT EXISTS video (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  title        TEXT NOT NULL,
  youtube_id   TEXT NOT NULL UNIQUE,
  author       TEXT NOT NULL,
  published_at TEXT NOT NULL,
  note         TEXT,
  sort         INTEGER NOT NULL DEFAULT 0
);

INSERT OR IGNORE INTO meta (key, value) VALUES
  ('patch',       '15.1'),
  ('title',       'Naafiri Jungle — S16'),
  ('description', 'A focused guide to playing Naafiri in the jungle in Season 16.'),
  ('updated',     '2026-04-20');
