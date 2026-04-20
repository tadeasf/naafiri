import { SELF, applyD1Migrations, env } from 'cloudflare:test';
import { beforeAll, describe, expect, it } from 'vitest';

import m1 from '../migrations/0001_schema.sql?raw';
import m2 from '../migrations/0002_seed_identity.sql?raw';
import m3 from '../migrations/0003_seed_abilities.sql?raw';
import m4 from '../migrations/0004_seed_runes.sql?raw';
import m5 from '../migrations/0005_seed_builds.sql?raw';
import m6 from '../migrations/0006_seed_matchups.sql?raw';
import m7 from '../migrations/0007_seed_videos.sql?raw';

const MIGRATIONS = [
  { name: '0001_schema.sql', queries: [m1] },
  { name: '0002_seed_identity.sql', queries: [m2] },
  { name: '0003_seed_abilities.sql', queries: [m3] },
  { name: '0004_seed_runes.sql', queries: [m4] },
  { name: '0005_seed_builds.sql', queries: [m5] },
  { name: '0006_seed_matchups.sql', queries: [m6] },
  { name: '0007_seed_videos.sql', queries: [m7] },
];

beforeAll(async () => {
  await applyD1Migrations(env.DB, MIGRATIONS);
});

const PAGES: Array<[string, string]> = [
  ['/', 'Naafiri, the Hound of a Hundred Bites'],
  ['/abilities', 'Darkin Daggers'],
  ['/runes', 'Conqueror + Inspiration (default)'],
  ['/builds', 'Hubris lethality (meta default)'],
  ['/matchups', 'Shyvana'],
  ['/videos', 'Videos'],
];

describe('pages', () => {
  for (const [path, marker] of PAGES) {
    it(`GET ${path} → 200 HTML with expected content`, async () => {
      const res = await SELF.fetch(`https://example.com${path}`);
      expect(res.status).toBe(200);
      expect(res.headers.get('content-type') ?? '').toMatch(/text\/html/);
      const body = await res.text();
      expect(body).toContain('<!doctype html>');
      expect(body).toContain(marker);
    });
  }

  it('GET /does-not-exist → 404 HTML', async () => {
    const res = await SELF.fetch('https://example.com/does-not-exist');
    expect(res.status).toBe(404);
    const body = await res.text();
    expect(body).toContain('Not found');
  });
});

describe('static assets', () => {
  it('GET /assets/site.css → text/css immutable', async () => {
    const res = await SELF.fetch('https://example.com/assets/site.css');
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type') ?? '').toMatch(/text\/css/);
    expect(res.headers.get('cache-control') ?? '').toContain('immutable');
    const body = await res.text();
    expect(body).toContain('--accent: #c78750');
    expect(body).toContain('max-width: 680px');
  });

  it('GET /assets/theme.js → application/javascript', async () => {
    const res = await SELF.fetch('https://example.com/assets/theme.js');
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type') ?? '').toMatch(/javascript/);
    const body = await res.text();
    expect(body).toContain('data-theme-toggle');
  });
});

describe('seo', () => {
  it('GET /robots.txt points at sitemap', async () => {
    const res = await SELF.fetch('https://example.com/robots.txt');
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type') ?? '').toMatch(/text\/plain/);
    const body = await res.text();
    expect(body).toContain('Sitemap: https://example.com/sitemap.xml');
  });

  it('GET /sitemap.xml lists all pages', async () => {
    const res = await SELF.fetch('https://example.com/sitemap.xml');
    expect(res.status).toBe(200);
    const body = await res.text();
    for (const p of ['/', '/abilities', '/runes', '/builds', '/matchups', '/videos']) {
      expect(body).toContain(`https://example.com${p}`);
    }
  });
});

describe('health', () => {
  it('GET /health → JSON healthy', async () => {
    const res = await SELF.fetch('https://example.com/health');
    expect(res.status).toBe(200);
    const body = (await res.json()) as { status: string };
    expect(body.status).toBe('healthy');
  });
});
