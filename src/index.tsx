import { Hono } from 'hono';
import {
  getAbilities,
  getBuilds,
  getCombos,
  getIdentity,
  getMatchups,
  getMeta,
  getRunePages,
  getVideos,
} from './db/queries';
import type { Env } from './env';
import { Layout } from './layout';
import { Abilities } from './pages/Abilities';
import { Builds } from './pages/Builds';
import { Home } from './pages/Home';
import { Matchups } from './pages/Matchups';
import { Runes } from './pages/Runes';
import { Videos } from './pages/Videos';
import { ASSET_VERSION, SITE_CSS } from './styles/site.css';
import { THEME_JS } from './theme';

const app = new Hono<{ Bindings: Env }>();

app.get('/', async (c) => {
  const [meta, identity] = await Promise.all([getMeta(c.env.DB), getIdentity(c.env.DB)]);
  return c.html(
    <Layout path="/" meta={meta}>
      <Home identity={identity} meta={meta} />
    </Layout>,
  );
});

app.get('/abilities', async (c) => {
  const [meta, abilities, combos] = await Promise.all([
    getMeta(c.env.DB),
    getAbilities(c.env.DB),
    getCombos(c.env.DB),
  ]);
  return c.html(
    <Layout path="/abilities" meta={meta} pageTitle="Abilities">
      <Abilities abilities={abilities} combos={combos} meta={meta} />
    </Layout>,
  );
});

app.get('/runes', async (c) => {
  const [meta, pages] = await Promise.all([getMeta(c.env.DB), getRunePages(c.env.DB)]);
  return c.html(
    <Layout path="/runes" meta={meta} pageTitle="Runes">
      <Runes pages={pages} />
    </Layout>,
  );
});

app.get('/builds', async (c) => {
  const [meta, builds] = await Promise.all([getMeta(c.env.DB), getBuilds(c.env.DB)]);
  return c.html(
    <Layout path="/builds" meta={meta} pageTitle="Builds">
      <Builds builds={builds} />
    </Layout>,
  );
});

app.get('/matchups', async (c) => {
  const [meta, matchups] = await Promise.all([getMeta(c.env.DB), getMatchups(c.env.DB)]);
  return c.html(
    <Layout path="/matchups" meta={meta} pageTitle="Matchups">
      <Matchups matchups={matchups} />
    </Layout>,
  );
});

app.get('/videos', async (c) => {
  const [meta, videos] = await Promise.all([getMeta(c.env.DB), getVideos(c.env.DB)]);
  return c.html(
    <Layout path="/videos" meta={meta} pageTitle="Videos">
      <Videos videos={videos} />
    </Layout>,
  );
});

app.get('/assets/site.css', (c) => {
  c.header('Content-Type', 'text/css; charset=utf-8');
  c.header('Cache-Control', 'public, max-age=31536000, immutable');
  c.header('X-Asset-Version', ASSET_VERSION);
  return c.body(SITE_CSS);
});

app.get('/assets/theme.js', (c) => {
  c.header('Content-Type', 'application/javascript; charset=utf-8');
  c.header('Cache-Control', 'public, max-age=31536000, immutable');
  return c.body(THEME_JS);
});

app.get('/health', (c) => c.json({ status: 'healthy' }));

app.get('/robots.txt', (c) => {
  const origin = new URL(c.req.url).origin;
  const body = ['User-agent: *', 'Allow: /', `Sitemap: ${origin}/sitemap.xml`, ''].join('\n');
  c.header('Content-Type', 'text/plain; charset=utf-8');
  return c.body(body);
});

app.get('/sitemap.xml', (c) => {
  const origin = new URL(c.req.url).origin;
  const routes = ['/', '/abilities', '/runes', '/builds', '/matchups', '/videos'];
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map((r) => `  <url><loc>${origin}${r}</loc><changefreq>weekly</changefreq></url>`),
    '</urlset>',
    '',
  ].join('\n');
  c.header('Content-Type', 'application/xml; charset=utf-8');
  return c.body(body);
});

app.notFound(async (c) => {
  const meta = await getMeta(c.env.DB);
  c.status(404);
  return c.html(
    <Layout path={new URL(c.req.url).pathname} meta={meta} pageTitle="Not found">
      <section>
        <h1>Not found</h1>
        <p class="lede">
          That page doesn't exist. Try the <a href="/">home page</a>.
        </p>
      </section>
    </Layout>,
  );
});

export default app;
