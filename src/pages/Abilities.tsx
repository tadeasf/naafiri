import type { FC } from 'hono/jsx';
import { AbilityBlock } from '../components/AbilityBlock';
import type { Ability, ComboRow, SiteMeta } from '../db/types';

type Props = {
  abilities: Ability[];
  combos: ComboRow[];
  meta: SiteMeta;
};

export const Abilities: FC<Props> = ({ abilities, combos, meta }) => (
  <>
    <section>
      <h1>Abilities</h1>
      <p class="lede">
        Naafiri's whole kit revolves around keeping her packmates alive. Every line below is about
        maximising pack uptime — because one Naafiri is a wet noodle and four Naafiris is a shotgun.
      </p>
    </section>

    <section>
      <h2>Spells</h2>
      {abilities.map((a) => (
        <AbilityBlock ability={a} patch={meta.patch} />
      ))}
    </section>

    <section class="combo-group">
      <h2>Combos</h2>
      {combos.map((c) => (
        <div class="combo">
          <div class="combo-seq">
            <span class="combo-name">{c.name}</span>
            {c.sequence}
          </div>
          <div class="combo-desc">{c.when_to_use}</div>
        </div>
      ))}
    </section>
  </>
);
