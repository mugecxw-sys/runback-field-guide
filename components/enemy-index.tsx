'use client';
import Image from 'next/image';
import { useState } from 'react';
import { repoEnemies, type RepoEnemy } from '@/lib/repo-enemies';

function Dossier({ enemy }: { enemy: RepoEnemy }) {
  return (
    <div className="hidden group-open:block md:!block">
      <div className="p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--neutral-edge)]/10 pb-3">
          <div>
            <h2 className="text-2xl font-semibold">{enemy.name}</h2>
            {enemy.alias !== enemy.name && (
              <p className="mt-1 text-xs text-[var(--muted)]">
                Also called: {enemy.alias}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="rounded border border-[var(--neutral-edge)]/20 px-2 py-0.5">
              {enemy.tier}
            </span>
            <span className="rounded border border-[var(--orange)]/30 bg-[var(--orange)]/[0.08] px-2 py-0.5 text-[var(--orange-hover)]">
              Threat {enemy.threat}/5
            </span>
          </div>
        </div>
        <dl className="mt-4 space-y-3">
          {[
            ['Trigger', enemy.trigger],
            ['Recognition', enemy.tell],
            ['Behavior', enemy.behavior],
            ['First response', enemy.counter],
            ['Run decision', enemy.decision],
            [
              'Version note',
              enemy.note ?? 'Exact mechanics and spawn conditions can change.',
            ],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm font-semibold text-[var(--success-text)]">
                {label}
              </dt>
              <dd className="mt-1 leading-7">{value}</dd>
            </div>
          ))}
        </dl>
        <a
          href={enemy.source}
          target="_blank"
          rel="noreferrer"
          className="mt-4 block text-sm text-[var(--orange-hover)] underline"
        >
          Research reference ↗
        </a>
      </div>
    </div>
  );
}

export function EnemyIndex() {
  const [query, setQuery] = useState(''),
    [tier, setTier] = useState('ALL');
  const enemies = repoEnemies.filter(
    (enemy) =>
      (tier === 'ALL' || enemy.tier === tier) &&
      (
        enemy.name +
        ' ' +
        enemy.alias +
        ' ' +
        enemy.trigger +
        ' ' +
        enemy.counter
      )
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <section>
      <div className="mt-6 flex flex-wrap gap-4">
        <label className="min-w-56 flex-1 text-sm">
          Find an enemy
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="mt-2 w-full rounded-lg border border-[var(--neutral-edge)]/20 bg-[var(--surface-raised)] p-3"
          />
        </label>
        <label className="text-sm">
          Difficulty group
          <select
            value={tier}
            onChange={(event) => setTier(event.target.value)}
            className="mt-2 block rounded-lg border border-[var(--neutral-edge)]/20 bg-[var(--surface-raised)] p-3"
          >
            {['ALL', 'DL1', 'DL2', 'DL2*', 'DL3'].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <output
        className="mt-4 block text-sm text-[var(--muted)]"
        aria-live="polite"
        aria-atomic="true"
      >
        {enemies.length} enemies
      </output>
      <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
        {enemies.map((enemy) => (
          <article
            id={enemy.id}
            key={enemy.id}
            className="scroll-mt-6 overflow-hidden rounded-xl border border-[var(--neutral-edge)]/10 bg-[var(--surface-raised)]"
          >
            <Image
              src={`/images/games/repo/enemies/${enemy.id}.webp`}
              alt={`${enemy.name} fan illustration`}
              width={576}
              height={384}
              loading="lazy"
              sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
              className="aspect-[3/2] w-full border-b border-[var(--neutral-edge)]/10 object-contain"
            />
            <details className="group md:[&::details-content]:[content-visibility:visible]">
              <summary
                aria-label={`${enemy.name} dossier`}
                className="cursor-pointer list-none p-5 md:hidden"
              >
                <span className="flex items-center justify-between gap-4">
                  <span>
                    <strong className="block text-lg">{enemy.name}</strong>
                    <span className="mt-1 block text-sm text-[var(--muted)]">
                      {enemy.trigger}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm text-[var(--orange-hover)]">
                    Open dossier
                  </span>
                </span>
              </summary>
              <Dossier enemy={enemy} />
            </details>
          </article>
        ))}
      </div>
      {!enemies.length && (
        <p className="py-8">
          No enemies match. Clear the filters to show all dossiers.
        </p>
      )}
    </section>
  );
}
