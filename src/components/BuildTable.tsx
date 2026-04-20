import type { FC } from 'hono/jsx';
import type { Build } from '../db/types';

const styleLabel: Record<Build['style'], string> = {
  assassin: 'Assassin',
  bruiser: 'Bruiser',
  hybrid: 'Hybrid',
};

export const BuildTable: FC<{ build: Build }> = ({ build }) => (
  <article class="build">
    <div class="build-head">
      <span class="build-label">
        <span class="tag accent">{styleLabel[build.style]}</span>
        {build.label}
      </span>
      {build.wr_percent !== null ? (
        <span class="build-wr">WR {build.wr_percent.toFixed(1)}%</span>
      ) : null}
    </div>
    <p class="build-when">{build.when_to_pick}</p>
    <div class="build-section">
      <h4>Starting items</h4>
      <div class="build-items">{build.starting_items.join(' → ')}</div>
    </div>
    <div class="build-section">
      <h4>Core items</h4>
      <div class="build-items">{build.core_items.join(' → ')}</div>
    </div>
    <div class="build-section">
      <h4>Boots</h4>
      <div class="build-items">{build.boots}</div>
    </div>
    {build.situational_items.length > 0 ? (
      <div class="build-section">
        <h4>Situational</h4>
        <div class="build-items">{build.situational_items.join(', ')}</div>
      </div>
    ) : null}
    <div class="build-source">
      Source: {build.source} · updated {build.updated_at}
    </div>
  </article>
);
