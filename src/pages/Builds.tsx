import type { FC } from 'hono/jsx';
import { BuildTable } from '../components/BuildTable';
import type { Build } from '../db/types';

export const Builds: FC<{ builds: Build[] }> = ({ builds }) => (
  <>
    <section>
      <h1>Builds</h1>
      <p class="lede">
        Two builds do 95% of the work: full-assassin Lethality when there's a squishy carry to
        delete, and a Bruiser Profane / Black Cleaver path when the enemy team is front-loaded and
        you need to skirmish through it. Everything else is a variation of one of those.
      </p>
    </section>
    <section>
      <h2>When to pick which</h2>
      <ul class="list-marker">
        <li>
          <strong>Assassin</strong> — 2+ squishies you can reach, no peel, your team has engage.
          You're the finisher, not the initiator.
        </li>
        <li>
          <strong>Bruiser</strong> — Their team is 3+ tanks/bruisers, or you're behind and need to
          survive long enough for packmates to do work. Lose burst, gain uptime.
        </li>
        <li>
          <strong>Hybrid</strong> — Profane + Opportunity covers most games where you're unsure; you
          keep burst and pick up enough HP to not evaporate to a stray Q.
        </li>
      </ul>
    </section>
    <section>
      {builds.map((b) => (
        <BuildTable build={b} />
      ))}
    </section>
  </>
);
