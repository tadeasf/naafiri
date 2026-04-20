import type { FC } from 'hono/jsx';
import type { Matchup } from '../db/types';

export const MatchupRow: FC<{ matchup: Matchup }> = ({ matchup }) => {
  const stars = '●'.repeat(matchup.difficulty) + '○'.repeat(5 - matchup.difficulty);
  return (
    <div class="matchup-row">
      <span class={`tier tier-${matchup.tier}`}>{matchup.tier}</span>
      <span class="matchup-champ">{matchup.champion}</span>
      <span class="matchup-notes">{matchup.notes}</span>
      <span class="difficulty" title={`Difficulty ${matchup.difficulty}/5`}>
        {stars}
      </span>
    </div>
  );
};
