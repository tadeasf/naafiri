import type { FC } from 'hono/jsx';
import type { RunePage as RunePageData } from '../db/types';

export const RunePageView: FC<{ page: RunePageData }> = ({ page }) => (
  <article class="runepage">
    <div class="runepage-head">
      <span class="runepage-name">{page.name}</span>
      <span class="runepage-keystone">{page.keystone}</span>
      <span class="runepage-trees">
        {page.primary_tree} &middot; {page.secondary_tree}
      </span>
    </div>
    <p class="runepage-when">{page.when_to_use}</p>
    <div class="runepage-cols">
      <div class="runepage-col">
        <h4>{page.primary_tree}</h4>
        <ul>
          {page.primary.map((r) => (
            <li>{r}</li>
          ))}
        </ul>
      </div>
      <div class="runepage-col">
        <h4>{page.secondary_tree}</h4>
        <ul>
          {page.secondary.map((r) => (
            <li>{r}</li>
          ))}
        </ul>
      </div>
    </div>
    {page.shards.length > 0 ? (
      <div class="runepage-shards">Shards: {page.shards.join(' / ')}</div>
    ) : null}
  </article>
);
