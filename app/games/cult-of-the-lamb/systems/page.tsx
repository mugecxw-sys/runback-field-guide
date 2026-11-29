import type { Metadata } from 'next';
import systemsData from '@/public/data/cult-of-the-lamb-systems-1.0.0.json';
import { AdSlot, GameWikiShell } from '@/components/game-wiki/game-wiki';
import { cultOfTheLambWikiConfig } from '@/components/game-wiki/cult-of-the-lamb-config';
import { siteUrl } from '@/lib/repo-guide-pages';

const systems = systemsData as typeof systemsData;
const { time, lifespan } = systems;

const formatMinutes = (minutes: number) => {
  const total = Math.round(minutes);
  const hours = Math.floor(total / 60);
  const rest = total % 60;
  if (hours === 0) return `${rest} min`;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
};

const TITLE = 'Cult of the Lamb: day length and follower lifespan';
const DESCRIPTION =
  'A day in Cult of the Lamb lasts 8 minutes of real time. Followers live 20–30 in-game days after joining, which is 160–240 minutes of play. Measured from game version 1.5.26.1059.';

export const metadata: Metadata = {
  title: `${TITLE} | RUNBACK`,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/games/cult-of-the-lamb/systems` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: `${siteUrl}/games/cult-of-the-lamb/systems`,
  },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
};

export default function CultOfTheLambSystemsPage() {
  return (
    <GameWikiShell config={cultOfTheLambWikiConfig} activeHref="/games/cult-of-the-lamb/systems">
      <article className="max-w-4xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--gold)]">Systems</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[var(--heading)] sm:text-4xl">
          Timing and lifespans
        </h1>
        <p className="mt-3 text-sm leading-6 text-[var(--secondary)]">
          How long a day lasts in real time, and how long a follower survives before old age takes them. Measured
          from game version {systems.gameVersion}.
        </p>

        <nav aria-label="On this page" className="mt-5 border-y border-[var(--gold-border)]/20 py-3 text-sm">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[var(--secondary)]">
            <li>
              <a className="hover:text-[var(--orange-hover)] hover:underline" href="#time">
                Day length
              </a>
            </li>
            <li>
              <a className="hover:text-[var(--orange-hover)] hover:underline" href="#lifespan">
                Follower lifespan
              </a>
            </li>
          </ul>
        </nav>

        {/* ---------------- 时间 ---------------- */}
        <section id="time" className="mt-8 scroll-mt-24">
          <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">How long is a day?</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--secondary)]">
            One in-game day runs {time.gameMinutesPerDay} game minutes, and the clock moves at{' '}
            {time.gameMinutesPerRealSecond} game minutes per real second. In practice:
          </p>
          <p className="mt-4 border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3">
            <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--gold)]">
              One full day
            </span>
            <span className="mt-1 block font-mono text-2xl font-semibold text-[var(--heading)]">
              {(time.realSecondsPerDay / 60).toFixed(0)} minutes
            </span>
            <span className="mt-1 block text-xs text-[var(--secondary)]">
              of real time at normal speed — {time.realSecondsPerDay} seconds.
            </span>
          </p>
        </section>

        {/* ---------------- 寿命 ---------------- */}
        <section id="lifespan" className="mt-10 scroll-mt-24 border-t border-[var(--gold-border)]/20 pt-8">
          <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">How long do followers live?</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--secondary)]">
            Each follower joins at a random age and gets a random lifespan on top of it. Age goes up by one every
            in-game day; when it reaches the lifespan the follower turns old and dies.
          </p>

          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="border border-[var(--gold-border)]/25 p-3">
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--gold)]">Age at join</dt>
              <dd className="mt-1 font-mono text-lg text-[var(--heading)]">
                {lifespan.ageAtJoinMin}–{lifespan.ageAtJoinMax}
              </dd>
            </div>
            <div className="border border-[var(--gold-border)]/25 p-3">
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--gold)]">
                Days after joining
              </dt>
              <dd className="mt-1 font-mono text-lg text-[var(--heading)]">
                {lifespan.daysAfterJoinMin}–{lifespan.daysAfterJoinMax}
              </dd>
            </div>
            <div className="border border-[var(--gold-border)]/25 p-3">
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--gold)]">Real time</dt>
              <dd className="mt-1 font-mono text-lg text-[var(--heading)]">
                {formatMinutes(lifespan.realMinutesAfterJoinMin)}–{formatMinutes(lifespan.realMinutesAfterJoinMax)}
              </dd>
            </div>
            <div className="border border-[var(--gold-border)]/25 p-3">
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--gold)]">Age per day</dt>
              <dd className="mt-1 font-mono text-lg text-[var(--heading)]">+{lifespan.agePerDay}</dd>
            </div>
          </dl>

          <ul className="mt-4 space-y-1.5 text-sm leading-6 text-[var(--secondary)]">
            <li>Age increases on waking, once per in-game day.</li>
            <li>
              Followers with the Immortal trait {lifespan.immortalBlocksOldAge ? 'never die of old age' : 'still age out'}.
            </li>
            <li>
              A follower that joins as a child ages {lifespan.childAgeingStep}× faster per day until age{' '}
              {lifespan.childAgeingUntil}.
            </li>
            <li>
              <strong className="text-[var(--heading)]">The exact day of death cannot be known in advance</strong> — the
              lifespan is rolled when the follower joins, so only the range above is knowable.
            </li>
          </ul>

          <h3 className="mt-6 font-serif text-lg font-semibold text-[var(--heading)]">
            Minimum gap between old-age deaths
          </h3>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-[var(--secondary)]">
            The cult can only lose one follower to old age per window of {lifespan.oldAgeGateGameMinutes} game
            minutes, scaled by difficulty.
          </p>
          <div className="mt-3 overflow-x-auto border border-[var(--gold-border)]/25">
            <table className="w-full min-w-[24rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--gold-border)]/25 text-left text-[11px] uppercase tracking-[0.12em] text-[var(--gold-label)]">
                  <th scope="col" className="py-2 pl-3 pr-2 font-bold">
                    Difficulty
                  </th>
                  <th scope="col" className="px-2 py-2 text-right font-bold">
                    Multiplier
                  </th>
                  <th scope="col" className="py-2 pl-2 pr-3 text-right font-bold">
                    Min gap
                  </th>
                </tr>
              </thead>
              <tbody>
                {lifespan.difficultyGates.map((gate) => (
                  <tr key={gate.id} className="border-b border-[var(--neutral-edge)]/10 last:border-b-0">
                    <td className="py-2 pl-3 pr-2 text-[var(--text)]">{gate.name}</td>
                    <td className="px-2 py-2 text-right font-mono text-[var(--secondary)]">×{gate.multiplier}</td>
                    <td className="py-2 pl-2 pr-3 text-right font-mono text-[var(--heading)]">
                      {formatMinutes(gate.gateGameMinutes)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="my-8 border-y border-[var(--gold-border)]/20 py-4" aria-hidden="true">
          <AdSlot variant="inline" />
        </div>

        <p className="text-xs text-[var(--secondary)]">
          Numbers verified against game version {systems.gameVersion}.{' '}
          <a className="underline underline-offset-2" href="/games/cult-of-the-lamb">
            ← Back to the Cult of the Lamb hub
          </a>
        </p>
      </article>
    </GameWikiShell>
  );
}
