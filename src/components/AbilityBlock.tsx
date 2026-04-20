import type { FC } from 'hono/jsx';
import type { Ability } from '../db/types';

type Props = {
  ability: Ability;
  patch: string;
};

const toDdragonVersion = (patch: string) =>
  patch.split('.').length >= 3 ? patch : `${patch}.1`;

const ddragonSpellUrl = (patch: string, slug: string, key: Ability['key']) => {
  const version = toDdragonVersion(patch);
  if (key === 'P') {
    return `https://ddragon.leagueoflegends.com/cdn/${version}/img/passive/${slug}`;
  }
  return `https://ddragon.leagueoflegends.com/cdn/${version}/img/spell/${slug}`;
};

export const AbilityBlock: FC<Props> = ({ ability, patch }) => (
  <article class="ability" id={`ability-${ability.key.toLowerCase()}`}>
    <div class="ability-head">
      {ability.icon_slug ? (
        <img
          class="ability-icon"
          src={ddragonSpellUrl(patch, ability.icon_slug, ability.key)}
          alt=""
          width="32"
          height="32"
          loading="lazy"
        />
      ) : null}
      <span class="ability-key">{ability.key}</span>
      <span class="ability-name">{ability.name}</span>
      {ability.cooldowns.length > 0 ? (
        <span class="ability-meta">CD {ability.cooldowns.join(' / ')}s</span>
      ) : null}
    </div>
    <p class="ability-desc">{ability.description}</p>
    {ability.tips.length > 0 ? (
      <div class="ability-tips">
        <h4>How to use</h4>
        <ul class="list-marker">
          {ability.tips.map((t) => (
            <li>{t}</li>
          ))}
        </ul>
      </div>
    ) : null}
  </article>
);
