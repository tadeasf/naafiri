import { raw } from 'hono/html';
import type { FC, PropsWithChildren } from 'hono/jsx';
import type { SiteMeta } from './db/types';
import { ASSET_VERSION } from './styles/site.css';

const NAV_ITEMS = [
  { href: '/', label: 'Identity' },
  { href: '/abilities', label: 'Abilities' },
  { href: '/runes', label: 'Runes' },
  { href: '/builds', label: 'Builds' },
  { href: '/matchups', label: 'Matchups' },
  { href: '/videos', label: 'Videos' },
] as const;

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap';

type LayoutProps = PropsWithChildren<{
  path: string;
  meta: SiteMeta;
  pageTitle?: string;
  pageDescription?: string;
}>;

export const Layout: FC<LayoutProps> = ({ path, meta, pageTitle, pageDescription, children }) => {
  const title = pageTitle ? `${pageTitle} — ${meta.title}` : meta.title;
  const desc = pageDescription ?? meta.description;
  return (
    <>
      {raw('<!doctype html>')}
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{title}</title>
          <meta name="description" content={desc} />
          <meta name="color-scheme" content="light dark" />
          <meta name="theme-color" content="#c78750" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
          <link rel="stylesheet" href={FONT_HREF} />
          <link rel="stylesheet" href={`/assets/site.css?v=${ASSET_VERSION}`} />
          <script src={`/assets/theme.js?v=${ASSET_VERSION}`} defer />
        </head>
        <body>
          <a class="skip-link" href="#main">
            Skip to content
          </a>
          <main class="container" id="main">
            <header class="site-header">
              <a href="/" class="site-title">
                <span class="mark" aria-hidden="true">
                  †
                </span>
                naafiri.gg
              </a>
              <nav class="site-nav" aria-label="Primary">
                {NAV_ITEMS.map((item) => (
                  <a
                    href={item.href}
                    class={path === item.href ? 'active' : ''}
                    aria-current={path === item.href ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <button
                type="button"
                class="theme-toggle"
                aria-label="Toggle dark mode"
                data-theme-toggle
              >
                ◐
              </button>
            </header>
            {children}
            <footer class="site-footer">
              <div>Patch {meta.patch}</div>
              <div>
                Updated <time>{meta.updated}</time>
              </div>
              <div>
                Build data from{' '}
                <a href="https://coachless.gg" rel="noopener noreferrer">
                  coachless.gg
                </a>{' '}
                &middot;{' '}
                <a href="https://deeplol.gg" rel="noopener noreferrer">
                  deeplol.gg
                </a>
              </div>
              <div>Not affiliated with Riot Games.</div>
            </footer>
          </main>
        </body>
      </html>
    </>
  );
};
