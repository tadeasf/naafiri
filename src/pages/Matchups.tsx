import type { FC } from 'hono/jsx';
import { MatchupRow } from '../components/MatchupRow';
import type { Matchup, Tier } from '../db/types';

const TIER_ORDER: Tier[] = ['S', 'A', 'B', 'C', 'D'];

const TIER_LABEL: Record<Tier, string> = {
  S: 'Free games',
  A: 'Favored',
  B: 'Coinflip',
  C: 'Hard',
  D: 'Dodge if you can',
};

export const Matchups: FC<{ matchups: Matchup[] }> = ({ matchups }) => {
  const grouped = new Map<Tier, Matchup[]>();
  for (const t of TIER_ORDER) grouped.set(t, []);
  for (const m of matchups) grouped.get(m.tier)?.push(m);
  return (
    <>
      <section>
        <h1>Matchups</h1>
        <p class="lede">
          Tiers assume you hit level 6 with ult up. Most matchups don't matter at level 3 — you're
          clearing. The list is opinionated: difficulty is how hard it is to avoid int-ing, not how
          hard it is to win.
        </p>
      </section>
      {TIER_ORDER.map((tier) => {
        const list = grouped.get(tier) ?? [];
        if (list.length === 0) return null;
        return (
          <section>
            <h2>
              <span class={`tier tier-${tier}`}>{tier}</span> — {TIER_LABEL[tier]}
            </h2>
            <div>
              {list.map((m) => (
                <MatchupRow matchup={m} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
};
