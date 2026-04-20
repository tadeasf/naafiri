import type { FC } from 'hono/jsx';
import type { Identity, SiteMeta } from '../db/types';

type HomeProps = {
  identity: Identity;
  meta: SiteMeta;
};

export const Home: FC<HomeProps> = ({ identity, meta }) => (
  <>
    <section class="hero">
      <img
        class="hero-portrait"
        src="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Naafiri_0.jpg"
        alt="Naafiri splash art"
        width="1215"
        height="220"
        loading="eager"
      />
      <h1>Naafiri, the Hound of a Hundred Bites</h1>
      <p class="lede">
        A pack-hunter assassin jungler who snowballs through repeated short skirmishes, picks solo
        targets with her ultimate, and falls off hard if forced to trade into CC-heavy teams. This
        guide is kept short on purpose — everything you need to play her in {meta.patch}, nothing
        you don't.
      </p>
      <div>
        <span class="tag accent">Assassin</span>
        <span class="tag">Jungle</span>
        <span class="tag">AD</span>
        <span class="tag">Melee</span>
      </div>
    </section>

    <section>
      <h2>Identity</h2>
      <div class="s-w">
        <div>
          <h3>Strengths</h3>
          <ul class="list-marker">
            {identity.strengths.map((s) => (
              <li>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Weaknesses</h3>
          <ul class="list-marker">
            {identity.weaknesses.map((w) => (
              <li>{w}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section>
      <h2>Role in a team comp</h2>
      <ul class="list-marker">
        {identity.compRole.map((r) => (
          <li>{r}</li>
        ))}
      </ul>
    </section>

    <section>
      <h2>How to use this guide</h2>
      <p>
        Start with <a href="/abilities">abilities</a> to understand the packmates mechanic and
        combos, then pick <a href="/runes">runes</a> and a <a href="/builds">build</a> for the game
        you're going into, consult <a href="/matchups">matchups</a> for picks you haven't faced
        before, and watch a couple of recent <a href="/videos">videos</a> to see how OTPs pathfind
        and pick fights.
      </p>
    </section>
  </>
);
