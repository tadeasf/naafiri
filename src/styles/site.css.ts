export const SITE_CSS = `
*, *::before, *::after { box-sizing: border-box; }
* { margin: 0; }
html, body { height: 100%; }
body { line-height: 1.5; -webkit-font-smoothing: antialiased; }
img, picture, video, canvas, svg { display: block; max-width: 100%; }
input, button, textarea, select { font: inherit; color: inherit; }
p, h1, h2, h3, h4, h5, h6 { overflow-wrap: break-word; }
ul, ol { list-style: none; padding: 0; }
button { background: none; border: 0; cursor: pointer; padding: 0; }
a { color: inherit; text-decoration: none; }

:root {
  --bg: #fafafa;
  --text: #111;
  --muted: #666;
  --border: #e0e0e0;
  --code-bg: #f0f0f0;
  --accent: #c78750;
  --accent-hover: #b07040;
  --accent-subtle: rgba(199, 135, 80, 0.08);
  --font-sans: 'IBM Plex Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', 'SF Mono', ui-monospace, Menlo, monospace;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #111;
    --text: #e0e0e0;
    --muted: #999;
    --border: #333;
    --code-bg: #1a1a1a;
    --accent: #d4a574;
    --accent-hover: #e0b88a;
    --accent-subtle: rgba(212, 165, 116, 0.08);
  }
}

html[data-theme="light"] {
  --bg: #fafafa;
  --text: #111;
  --muted: #666;
  --border: #e0e0e0;
  --code-bg: #f0f0f0;
  --accent: #c78750;
  --accent-hover: #b07040;
  --accent-subtle: rgba(199, 135, 80, 0.08);
}

html[data-theme="dark"] {
  --bg: #111;
  --text: #e0e0e0;
  --muted: #999;
  --border: #333;
  --code-bg: #1a1a1a;
  --accent: #d4a574;
  --accent-hover: #e0b88a;
  --accent-subtle: rgba(212, 165, 116, 0.08);
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 15px;
  line-height: 1.6;
  border-top: 3px solid var(--accent);
}

code, kbd, pre, samp { font-family: var(--font-mono); font-size: 0.9em; }
code { background: var(--code-bg); padding: 0.1em 0.3em; }
pre { background: var(--code-bg); padding: 0.75rem 1rem; overflow-x: auto; margin-bottom: 1rem; }
pre code { background: transparent; padding: 0; }

.container {
  max-width: 680px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.site-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.site-title {
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.site-title .mark { color: var(--accent); margin-right: 0.2rem; }

.site-nav { display: flex; gap: 1.25rem; flex-wrap: wrap; flex: 1; }
.site-nav a {
  position: relative;
  color: var(--muted);
  transition: color 0.15s;
  padding-bottom: 2px;
  font-size: 0.95rem;
}
.site-nav a::after {
  content: '';
  position: absolute;
  left: 0; bottom: 0;
  height: 2px; width: 0;
  background: var(--accent);
  transition: width 0.2s ease;
}
.site-nav a:hover { color: var(--text); }
.site-nav a:hover::after { width: 100%; }
.site-nav a.active { color: var(--text); }
.site-nav a.active::after { width: 100%; }

.theme-toggle {
  color: var(--muted);
  font-size: 1.1rem;
  transition: color 0.15s;
}
.theme-toggle:hover { color: var(--accent); }

main.container > section { margin-bottom: 3rem; }
main.container > section:last-of-type { margin-bottom: 2rem; }

h1 {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin-bottom: 0.5rem;
}
h2 {
  font-size: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted);
  margin-bottom: 1rem;
}
h3 {
  font-size: 1.05rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}
.lede {
  color: var(--muted);
  max-width: 60ch;
  margin-bottom: 1.5rem;
}
p { margin-bottom: 1rem; }
p:last-child { margin-bottom: 0; }

main p a, main li a {
  color: var(--accent);
  border-bottom: 1px solid transparent;
  transition: border-color 0.15s;
}
main p a:hover, main li a:hover { border-bottom-color: var(--accent); }

.tag {
  display: inline-block;
  padding: 0.1rem 0.4rem;
  border: 1px solid var(--border);
  font-size: 0.75rem;
  color: var(--muted);
  margin-right: 0.25rem;
}
.tag.accent { border-color: var(--accent); color: var(--accent); }

.list-plain li {
  padding: 0.35rem 0;
  border-bottom: 1px solid var(--border);
}
.list-plain li:last-child { border-bottom: 0; }

.list-marker li {
  padding-left: 1.25rem;
  position: relative;
  padding-top: 0.15rem;
  padding-bottom: 0.15rem;
}
.list-marker li::before {
  content: '†';
  color: var(--accent);
  position: absolute;
  left: 0;
  top: 0.15rem;
}

.s-w {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}
@media (max-width: 520px) {
  .s-w { grid-template-columns: 1fr; }
}

table.data {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}
table.data th, table.data td {
  text-align: left;
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid var(--border);
  vertical-align: top;
}
table.data th {
  font-weight: 600;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.75rem;
}

.tier {
  display: inline-block;
  min-width: 1.6rem;
  text-align: center;
  padding: 0.05rem 0.35rem;
  border: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 500;
}
.tier-S { border-color: var(--accent); color: var(--accent); }
.tier-A { border-color: var(--text); color: var(--text); }
.tier-B { color: var(--muted); }
.tier-C { color: var(--muted); opacity: 0.8; }
.tier-D { color: var(--muted); opacity: 0.6; }

.difficulty {
  font-family: var(--font-mono);
  color: var(--muted);
  letter-spacing: 0.15em;
  font-size: 0.85rem;
}

.ability {
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border);
}
.ability:last-child { border-bottom: 0; padding-bottom: 0; }
.ability-head {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
  flex-wrap: wrap;
}
.ability-key {
  font-family: var(--font-mono);
  color: var(--accent);
  font-weight: 600;
  min-width: 1.2rem;
}
.ability-name {
  font-weight: 600;
  font-size: 1.05rem;
}
.ability-meta {
  font-family: var(--font-mono);
  color: var(--muted);
  font-size: 0.8rem;
  margin-left: auto;
}
.ability-desc { color: var(--text); margin-bottom: 0.75rem; }
.ability-tips h4, .combo-group h3 {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted);
  margin-bottom: 0.35rem;
  font-weight: 600;
}

.combo {
  margin-bottom: 1rem;
  padding: 0.75rem 1rem;
  background: var(--accent-subtle);
  border-left: 3px solid var(--accent);
}
.combo:last-child { margin-bottom: 0; }
.combo-seq {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  margin-bottom: 0.35rem;
}
.combo-name { font-weight: 600; margin-right: 0.5rem; }
.combo-desc {
  color: var(--muted);
  font-size: 0.9rem;
}

.runepage {
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border);
}
.runepage:last-child { border-bottom: 0; padding-bottom: 0; }
.runepage-head {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
}
.runepage-name { font-weight: 600; font-size: 1.05rem; }
.runepage-trees { font-family: var(--font-mono); font-size: 0.8rem; color: var(--muted); }
.runepage-keystone { color: var(--accent); font-weight: 500; }
.runepage-when { color: var(--muted); font-size: 0.9rem; margin-bottom: 0.5rem; }

.runepage-cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 0.75rem;
}
@media (max-width: 520px) {
  .runepage-cols { grid-template-columns: 1fr; }
}
.runepage-col h4 {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted);
  margin-bottom: 0.35rem;
  font-weight: 600;
}
.runepage-col ul li {
  padding: 0.2rem 0;
  font-size: 0.9rem;
}
.runepage-shards {
  margin-top: 0.75rem;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--muted);
}

.build {
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border);
}
.build:last-child { border-bottom: 0; padding-bottom: 0; }
.build-head {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 0.5rem;
}
.build-label { font-weight: 600; font-size: 1.05rem; }
.build-wr {
  font-family: var(--font-mono);
  color: var(--accent);
  font-size: 0.9rem;
}
.build-when { color: var(--muted); font-size: 0.9rem; margin-bottom: 0.75rem; }
.build-section {
  margin-top: 0.75rem;
}
.build-section h4 {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted);
  margin-bottom: 0.35rem;
  font-weight: 600;
}
.build-items {
  font-family: var(--font-mono);
  font-size: 0.9rem;
}
.build-source {
  font-size: 0.75rem;
  color: var(--muted);
  margin-top: 0.75rem;
}

.matchup-row {
  display: grid;
  grid-template-columns: 2.5rem 7.5rem 1fr 4rem;
  gap: 0.75rem;
  padding: 0.6rem 0;
  border-bottom: 1px solid var(--border);
  align-items: baseline;
}
.matchup-row:last-child { border-bottom: 0; }
.matchup-champ { font-weight: 500; }
.matchup-notes { color: var(--muted); font-size: 0.9rem; }
@media (max-width: 520px) {
  .matchup-row { grid-template-columns: 2.5rem 1fr auto; }
  .matchup-row .matchup-notes { grid-column: 1 / -1; padding-left: 3.25rem; }
}

.video-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}
.video {
  border: 1px solid var(--border);
  padding: 0;
}
.video-facade {
  position: relative;
  aspect-ratio: 16 / 9;
  background: #000;
  cursor: pointer;
  overflow: hidden;
  border: 0;
  width: 100%;
  display: block;
  padding: 0;
}
.video-facade img {
  width: 100%; height: 100%;
  object-fit: cover;
  filter: brightness(0.82);
  transition: filter 0.2s ease;
}
.video-facade:hover img { filter: brightness(1); }
.video-facade::after {
  content: '►';
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 2.5rem;
  color: var(--accent);
  text-shadow: 0 0 24px rgba(0,0,0,0.7);
}
.video-meta {
  padding: 0.75rem 1rem;
  font-size: 0.85rem;
}
.video-title { font-weight: 500; margin-bottom: 0.25rem; line-height: 1.35; }
.video-author { color: var(--muted); font-size: 0.8rem; }
.video-note { color: var(--muted); font-size: 0.85rem; margin-top: 0.35rem; }

.hero {
  margin-bottom: 1.5rem;
}
.hero-portrait {
  width: 100%;
  max-height: 220px;
  object-fit: cover;
  object-position: center 25%;
  filter: grayscale(0.45) contrast(1.05);
  margin-bottom: 1rem;
}

.site-footer {
  margin-top: auto;
  padding-top: 2rem;
  border-top: 1px solid var(--border);
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  color: var(--muted);
  font-size: 0.8rem;
}
.site-footer a { color: var(--muted); }
.site-footer a:hover { color: var(--accent); }

.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  background: var(--accent);
  color: #111;
  padding: 0.5rem 1rem;
}
.skip-link:focus { left: 1rem; top: 1rem; z-index: 10; }

@media (max-width: 680px) {
  .site-header { gap: 1rem; }
  .site-nav { gap: 1rem; width: 100%; order: 3; }
}
`;

export const ASSET_VERSION = '1';
