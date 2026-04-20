import type { FC } from 'hono/jsx';
import { RunePageView } from '../components/RunePage';
import type { RunePage } from '../db/types';

export const Runes: FC<{ pages: RunePage[] }> = ({ pages }) => (
  <>
    <section>
      <h1>Runes</h1>
      <p class="lede">
        Matchup-specific rune pages do matter on Naafiri, but they matter less than most guides
        pretend. In 80% of games the same Conqueror page is correct; the real variable is whether
        the enemy team gives you solo targets to all-in. Pick the page that answers that question.
      </p>
    </section>
    <section>
      {pages.map((p) => (
        <RunePageView page={p} />
      ))}
    </section>
    <section>
      <h2>Are matchup-specific pages worth it?</h2>
      <p>
        Short answer: not per-champion. Per-team-comp, yes. Ask two questions before you lock runes:
      </p>
      <ul class="list-marker">
        <li>
          Do they have two or more hard engages with displacement (Malphite, Jarvan, K'Sante)? Swap
          your secondary into Resolve for <code>Bone Plating</code> and
          <code> Unflinching</code>.
        </li>
        <li>
          Is there a single squishy carry I can realistically hunt with R? Run the pack-hunting page
          with <code>Hunters</code> runes in secondary.
        </li>
        <li>
          Heavy AP burst or true-damage mage (Vel'Koz, Syndra)? Second Wind + Revitalize beats
          Triumph + Coup de Grace.
        </li>
      </ul>
    </section>
  </>
);
