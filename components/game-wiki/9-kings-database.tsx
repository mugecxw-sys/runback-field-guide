import Image from 'next/image';
import {
  nineKingsCardsBoard,
  type NineKingsBoard,
  type NineKingsEntity,
} from '@/lib/9-kings-databases';
import { getNineKingsIconAsset } from '@/lib/9-kings-image-manifest';
import { toNineKingsAnchor } from '@/lib/9-kings-schema';

const KING_SLUG_BY_NAME: Record<string, string> = {
  'King of Blood': 'king-of-blood',
  'King of Greed': 'king-of-greed',
  'King of Nature': 'king-of-nature',
  'King of Nothing': 'king-of-nothing',
  'King of Progress': 'king-of-progress',
  'King of Spells': 'king-of-spells',
  'King of Stone': 'king-of-stone',
};

const MERCHANT_SLUG_BY_NAME: Record<string, string> = {
  Architect: 'architect',
  Sage: 'sage',
  Warmonger: 'warmonger',
};

const cardSpriteBySlug = new Map(
  nineKingsCardsBoard.entities.map((c) => [c.slug, c.icon]),
);

function formatStatValue(key: string, value: number): string {
  if (/percent/i.test(key)) return `${value}%`;
  if (/multiplier/i.test(key) && key !== 'enemyTroopMultiplier') return `${value}×`;
  return String(value);
}

const EMBEDDED_STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  damage: 'Damage',
  hitsPerSecond: 'Hits / Sec',
  dps: 'DPS',
  moveSpeed: 'Move Speed',
  attackRange: 'Attack Range',
  unitCount: 'Squad Size',
  critChancePercent: 'Crit Chance %',
  critMultiplier: 'Crit Multiplier',
  maxLevel: 'Max Level',
};

export function NineKingsEntityArticle({
  board,
  entity,
}: {
  board: NineKingsBoard;
  entity: NineKingsEntity;
}) {
  const iconAsset = getNineKingsIconAsset(entity.icon, `${entity.name} artwork`);
  const previewCardAsset = getNineKingsIconAsset(entity.previewCard, `${entity.name} preview card`);
  const statEntries = Object.entries(entity.stats ?? {});

  const spriteScale = iconAsset ? (iconAsset.height > 120 ? 1.4 : 2) : 2;
  const displayWidth = iconAsset ? Math.round(iconAsset.width * spriteScale) : 0;
  const displayHeight = iconAsset ? Math.round(iconAsset.height * spriteScale) : 0;

  return (
    <div className="space-y-8">
      <section
        id="overview"
        className="scroll-mt-6 rounded-2xl border border-[var(--gold-border)]/30 bg-[var(--surface)] p-5 sm:p-6"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          {(previewCardAsset || iconAsset) && (
            <div className="flex shrink-0 items-center gap-3">
              {previewCardAsset && (
                <div className="flex items-center justify-center rounded-xl border border-[var(--gold-border)]/35 bg-[var(--surface-inset)] p-2">
                  <Image
                    src={previewCardAsset.src}
                    alt={previewCardAsset.alt}
                    width={previewCardAsset.width}
                    height={previewCardAsset.height}
                    style={{
                      imageRendering: 'pixelated',
                      width: Math.round(previewCardAsset.width * 1.15),
                      height: Math.round(previewCardAsset.height * 1.15),
                    }}
                    unoptimized
                  />
                </div>
              )}
              {iconAsset && (
                <div className="flex items-center justify-center rounded-xl border border-[var(--gold-border)]/35 bg-[var(--surface-inset)] p-3">
                  <Image
                    src={iconAsset.src}
                    alt={iconAsset.alt}
                    width={iconAsset.width}
                    height={iconAsset.height}
                    style={{
                      imageRendering: 'pixelated',
                      width: displayWidth,
                      height: displayHeight,
                    }}
                    unoptimized
                  />
                </div>
              )}
            </div>
          )}

          <div className="min-w-0 flex-1 space-y-4">
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-[var(--gold-border)]/35 bg-[var(--surface-inset)] px-3 py-1 font-semibold text-[var(--gold-bright)]">
                {board.label}
              </span>
              {entity.rarity && (
                <span className="rounded-full border border-[var(--gold-border)]/35 bg-[var(--gold-label)]/10 px-3 py-1 font-semibold text-[var(--gold-text)]">
                  {entity.rarity}
                </span>
              )}
              {entity.cardType && (
                <span className="rounded-full border border-[var(--neutral-edge)]/20 bg-[var(--surface-inset)] px-3 py-1 text-[var(--body-soft)]">
                  {entity.cardType}
                </span>
              )}
              {entity.limitlessLevels && (
                <span className="rounded-full border border-[var(--success)]/35 bg-[var(--success)]/10 px-3 py-1 font-semibold text-[var(--success-soft)]">
                  Unlimited Leveling
                </span>
              )}
              {entity.repeatable !== undefined && (
                <span className="rounded-full border border-[var(--neutral-edge)]/20 bg-[var(--surface-inset)] px-3 py-1 text-[var(--body-soft)]">
                  {entity.repeatable ? 'Repeatable' : 'Unique Pick'}
                </span>
              )}
            </div>

            <p className="text-base leading-7 text-[var(--heading)]">{entity.description}</p>

            {entity.plotTooltip && (
              <p className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface-inset)] px-4 py-3 text-sm text-[var(--body-soft)]">
                <strong className="text-[var(--gold-bright)]">Plot Marker Tooltip:</strong> {entity.plotTooltip}
              </p>
            )}

            {entity.unlockCondition && (
              <p className="text-sm text-[var(--body-soft)]">
                <strong className="text-[var(--heading)]">Unlock Requirement:</strong> {entity.unlockCondition}
              </p>
            )}

            {entity.kingOwners && entity.kingOwners.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-[var(--muted)]">Affiliation:</span>
                {entity.kingOwners.map((owner) => {
                  const kSlug = KING_SLUG_BY_NAME[owner];
                  return kSlug ? (
                    <a
                      key={owner}
                      href={`/games/9-kings/kings/${kSlug}`}
                      className="rounded-lg border border-[var(--gold-border)]/30 bg-[var(--surface-inset)] px-2.5 py-1 font-semibold text-[var(--gold-bright)] hover:border-[var(--orange-text)]"
                    >
                      {owner}
                    </a>
                  ) : (
                    <span
                      key={owner}
                      className="rounded-lg border border-[var(--neutral-edge)]/20 bg-[var(--surface-inset)] px-2.5 py-1 text-[var(--body-soft)]"
                    >
                      {owner}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {statEntries.length > 0 && (
        <section id="in-game-statistics" className="scroll-mt-6 space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">In-Game Statistics</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {statEntries.map(([key, val]) => (
              <div
                key={key}
                className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                  {board.statLabels[key] ?? key}
                </p>
                <p className="mt-1 text-xl font-bold text-[var(--heading)]">{formatStatValue(key, val)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {entity.combatProfile && (
        <section id="combat-mechanics" className="scroll-mt-6 space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">Combat Mechanics</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {entity.combatProfile.rangeType && (
              <div className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3">
                <p className="text-xs text-[var(--muted)]">Engagement</p>
                <p className="mt-1 font-semibold text-[var(--heading)]">{entity.combatProfile.rangeType}</p>
              </div>
            )}
            {entity.combatProfile.attackDelaySeconds !== undefined && (
              <div className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3">
                <p className="text-xs text-[var(--muted)]">Base Attack Interval</p>
                <p className="mt-1 font-semibold text-[var(--heading)]">
                  {entity.combatProfile.attackDelaySeconds}s
                </p>
              </div>
            )}
            {entity.combatProfile.targetMode && (
              <div className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3">
                <p className="text-xs text-[var(--muted)]">Targeting</p>
                <p className="mt-1 font-semibold text-[var(--heading)]">{entity.combatProfile.targetMode}</p>
              </div>
            )}
            {entity.combatProfile.lifeStealPercent !== undefined && (
              <div className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3">
                <p className="text-xs text-[var(--muted)]">Life Steal</p>
                <p className="mt-1 font-semibold text-[var(--heading)]">
                  {entity.combatProfile.lifeStealPercent}%
                </p>
              </div>
            )}
            {entity.combatProfile.freezeStacks !== undefined && (
              <div className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3">
                <p className="text-xs text-[var(--muted)]">Innate Freeze</p>
                <p className="mt-1 font-semibold text-[var(--heading)]">{entity.combatProfile.freezeStacks}</p>
              </div>
            )}
            {entity.combatProfile.staticStacks !== undefined && (
              <div className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3">
                <p className="text-xs text-[var(--muted)]">Innate Static</p>
                <p className="mt-1 font-semibold text-[var(--heading)]">{entity.combatProfile.staticStacks}</p>
              </div>
            )}
            {entity.combatProfile.steelCoatStacks !== undefined && (
              <div className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3">
                <p className="text-xs text-[var(--muted)]">Innate Steel Coat</p>
                <p className="mt-1 font-semibold text-[var(--heading)]">{entity.combatProfile.steelCoatStacks}</p>
              </div>
            )}
            {entity.combatProfile.venomStacks !== undefined && (
              <div className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3">
                <p className="text-xs text-[var(--muted)]">Innate Venom</p>
                <p className="mt-1 font-semibold text-[var(--heading)]">{entity.combatProfile.venomStacks}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {entity.levelStats && entity.levelStats.length > 0 && (
        <section id="level-1-3-scaling" className="scroll-mt-6 space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">Level 1–3 Scaling</h2>
          <div className="overflow-x-auto rounded-2xl border border-[var(--gold-border)]/25 bg-[var(--surface)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-[var(--gold-border)]/25 bg-[var(--surface-inset)] text-xs uppercase text-[var(--gold-label)]">
                <tr>
                  <th className="px-4 py-3">Level</th>
                  {entity.levelStats.some((l) => l.hp !== undefined && l.hp !== null) && <th className="px-4 py-3">HP</th>}
                  {entity.levelStats.some((l) => l.damage !== undefined && l.damage !== null) && (
                    <th className="px-4 py-3">Damage</th>
                  )}
                  {entity.levelStats.some((l) => l.hitsPerSecond !== undefined && l.hitsPerSecond !== null) && (
                    <th className="px-4 py-3">Hits / Sec</th>
                  )}
                  {entity.levelStats.some((l) => l.dps !== undefined && l.dps !== null) && (
                    <th className="px-4 py-3">Single DPS</th>
                  )}
                  {entity.levelStats.some((l) => l.unitCount !== undefined) && <th className="px-4 py-3">Squad Size</th>}
                  {entity.levelStats.some((l) => l.squadHp !== undefined) && <th className="px-4 py-3">Squad HP</th>}
                  {entity.levelStats.some((l) => l.squadDps !== undefined) && <th className="px-4 py-3">Squad DPS</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--gold-border)]/15">
                {entity.levelStats.map((lvl) => (
                  <tr key={lvl.level}>
                    <td className="px-4 py-3 font-semibold text-[var(--gold-bright)]">Level {lvl.level}</td>
                    {entity.levelStats!.some((l) => l.hp !== undefined && l.hp !== null) && (
                      <td className="px-4 py-3">{lvl.hp ?? '—'}</td>
                    )}
                    {entity.levelStats!.some((l) => l.damage !== undefined && l.damage !== null) && (
                      <td className="px-4 py-3">{lvl.damage ?? '—'}</td>
                    )}
                    {entity.levelStats!.some((l) => l.hitsPerSecond !== undefined && l.hitsPerSecond !== null) && (
                      <td className="px-4 py-3">{lvl.hitsPerSecond ?? '—'}</td>
                    )}
                    {entity.levelStats!.some((l) => l.dps !== undefined && l.dps !== null) && (
                      <td className="px-4 py-3">{lvl.dps ?? '—'}</td>
                    )}
                    {entity.levelStats!.some((l) => l.unitCount !== undefined) && (
                      <td className="px-4 py-3">{lvl.unitCount ?? '—'}</td>
                    )}
                    {entity.levelStats!.some((l) => l.squadHp !== undefined) && (
                      <td className="px-4 py-3">{lvl.squadHp ?? '—'}</td>
                    )}
                    {entity.levelStats!.some((l) => l.squadDps !== undefined) && (
                      <td className="px-4 py-3">{lvl.squadDps ?? '—'}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {entity.summons && (
        <section
          id={toNineKingsAnchor(entity.summons.name)}
          className="scroll-mt-6 space-y-4 rounded-2xl border border-[var(--gold-border)]/35 bg-[var(--surface)] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gold-label)]">
                Summoned Combat Entity
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[var(--heading)]">
                {entity.summons.name}
                {entity.summons.initialCount ? ` (${entity.summons.initialCount} initial)` : ''}
              </h2>
            </div>
            {entity.summons.linkedCardSlug && (
              <a
                href={`/games/9-kings/cards/${entity.summons.linkedCardSlug}`}
                className="rounded-lg border border-[var(--gold-border)]/40 bg-[var(--surface-inset)] px-3 py-1.5 text-xs font-semibold text-[var(--gold-bright)] hover:border-[var(--orange-text)]"
              >
                View Playable Card →
              </a>
            )}
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            {entity.summons.icon && (() => {
              const sIcon = getNineKingsIconAsset(entity.summons.icon, `${entity.summons.name} sprite`);
              return sIcon ? (
                <div className="flex shrink-0 items-center justify-center rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface-inset)] p-2">
                  <Image
                    src={sIcon.src}
                    alt={sIcon.alt}
                    width={sIcon.width}
                    height={sIcon.height}
                    style={{ imageRendering: 'pixelated', width: sIcon.width * 2, height: sIcon.height * 2 }}
                    unoptimized
                  />
                </div>
              ) : null;
            })()}
            <div className="space-y-2 text-sm text-[var(--body-soft)]">
              {entity.summons.trigger && (
                <p>
                  <strong className="text-[var(--heading)]">Trigger:</strong> {entity.summons.trigger}
                </p>
              )}
              {entity.summons.description && <p>{entity.summons.description}</p>}
            </div>
          </div>

          {entity.summons.stats && Object.keys(entity.summons.stats).length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Object.entries(entity.summons.stats).map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-xl border border-[var(--gold-border)]/20 bg-[var(--surface-inset)] px-3.5 py-2.5"
                >
                  <p className="text-[11px] uppercase text-[var(--muted)]">
                    {EMBEDDED_STAT_LABELS[k] ?? k}
                  </p>
                  <p className="mt-0.5 text-base font-bold text-[var(--heading)]">{formatStatValue(k, v)}</p>
                </div>
              ))}
            </div>
          )}

          {entity.summons.levelStats && entity.summons.levelStats.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-[var(--gold-border)]/20 bg-[var(--surface-inset)]">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="border-b border-[var(--gold-border)]/20 text-[var(--gold-label)] uppercase">
                  <tr>
                    <th className="px-3 py-2">Level</th>
                    {entity.summons.levelStats.some((l) => l.hp !== undefined && l.hp !== null) && (
                      <th className="px-3 py-2">HP</th>
                    )}
                    {entity.summons.levelStats.some((l) => l.damage !== undefined && l.damage !== null) && (
                      <th className="px-3 py-2">Damage</th>
                    )}
                    {entity.summons.levelStats.some((l) => l.hitsPerSecond !== undefined && l.hitsPerSecond !== null) && (
                      <th className="px-3 py-2">Hits/s</th>
                    )}
                    {entity.summons.levelStats.some((l) => l.dps !== undefined && l.dps !== null) && (
                      <th className="px-3 py-2">DPS</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--gold-border)]/15">
                  {entity.summons.levelStats.map((lvl) => (
                    <tr key={lvl.level}>
                      <td className="px-3 py-2 font-semibold text-[var(--gold-bright)]">Level {lvl.level}</td>
                      {entity.summons!.levelStats!.some((l) => l.hp !== undefined && l.hp !== null) && (
                        <td className="px-3 py-2">{lvl.hp ?? '—'}</td>
                      )}
                      {entity.summons!.levelStats!.some((l) => l.damage !== undefined && l.damage !== null) && (
                        <td className="px-3 py-2">{lvl.damage ?? '—'}</td>
                      )}
                      {entity.summons!.levelStats!.some((l) => l.hitsPerSecond !== undefined && l.hitsPerSecond !== null) && (
                        <td className="px-3 py-2">{lvl.hitsPerSecond ?? '—'}</td>
                      )}
                      {entity.summons!.levelStats!.some((l) => l.dps !== undefined && l.dps !== null) && (
                        <td className="px-3 py-2">{lvl.dps ?? '—'}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {entity.transformsInto && (
        <section
          id={toNineKingsAnchor(`${entity.transformsInto.name} Stats`)}
          className="scroll-mt-6 space-y-4 rounded-2xl border border-[var(--gold-border)]/35 bg-[var(--surface)] p-5 sm:p-6"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gold-label)]">
              {entity.transformsInto.category}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[var(--heading)]">
              {entity.transformsInto.name} Stats
            </h2>
            <p className="mt-2 text-sm text-[var(--body-soft)]">{entity.transformsInto.description}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Object.entries(entity.transformsInto.stats).map(([k, v]) => (
              <div
                key={k}
                className="rounded-xl border border-[var(--gold-border)]/20 bg-[var(--surface-inset)] px-3.5 py-2.5"
              >
                <p className="text-[11px] uppercase text-[var(--muted)]">{EMBEDDED_STAT_LABELS[k] ?? k}</p>
                <p className="mt-0.5 text-base font-bold text-[var(--heading)]">{formatStatValue(k, v)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {entity.kind === 'kings' && (
        <>
          {entity.castle && (
            <section id="starting-castle-opening-slots" className="scroll-mt-6 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">
                Starting Castle &amp; Opening Slots
              </h2>
              <div className="rounded-2xl border border-[var(--gold-border)]/25 bg-[var(--surface)] p-5">
                <p className="text-sm text-[var(--body-soft)]">
                  Headquarters Card:{' '}
                  <a
                    href={`/games/9-kings/cards/${entity.castle.slug}`}
                    className="font-semibold text-[var(--gold-bright)] underline-offset-4 hover:underline"
                  >
                    {entity.castle.name} →
                  </a>
                </p>
                {entity.startingCardSlots && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {(
                      [
                        ['Slot 1', entity.startingCardSlots.slot1],
                        ['Slot 2', entity.startingCardSlots.slot2],
                        ['Slot 3', entity.startingCardSlots.slot3],
                      ] as const
                    ).map(([slotLabel, items]) => (
                      <div
                        key={slotLabel}
                        className="rounded-xl border border-[var(--gold-border)]/20 bg-[var(--surface-inset)] p-3.5"
                      >
                        <p className="text-xs font-bold uppercase tracking-wide text-[var(--gold-label)]">
                          {slotLabel}
                        </p>
                        <ul className="mt-2 space-y-1.5 text-sm">
                          {items.map((item) => (
                            <li key={item.slug}>
                              <a
                                href={`/games/9-kings/cards/${item.slug}`}
                                className="font-medium text-[var(--heading)] hover:text-[var(--orange-hover)]"
                              >
                                {item.name}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {entity.deckPool && entity.deckPool.length > 0 && (
            <section
              id={toNineKingsAnchor(`Kingdom Deck Pool (${entity.deckPool.length} Cards)`)}
              className="scroll-mt-6 space-y-3"
            >
              <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">
                Kingdom Deck Pool ({entity.deckPool.length} Cards)
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {entity.deckPool.map((cardRef) => {
                  const sprite = getNineKingsIconAsset(cardSpriteBySlug.get(cardRef.slug), cardRef.name);
                  return (
                    <a
                      key={cardRef.slug}
                      href={`/games/9-kings/cards/${cardRef.slug}`}
                      className="flex items-center gap-3 rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] p-3 transition-colors hover:border-[var(--orange-text)]"
                    >
                      {sprite && (
                        <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border border-[var(--gold-border)]/20 bg-[var(--surface-inset)] p-1">
                          <Image
                            src={sprite.src}
                            alt={sprite.alt}
                            width={sprite.width}
                            height={sprite.height}
                            style={{ imageRendering: 'pixelated', width: '100%', height: '100%', objectFit: 'contain' }}
                            unoptimized
                          />
                        </div>
                      )}
                      <span className="font-semibold text-[var(--heading)]">{cardRef.name}</span>
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          {entity.boss && (
            <section
              id={toNineKingsAnchor(entity.boss.name)}
              className="scroll-mt-6 space-y-4 rounded-2xl border border-[var(--gold-border)]/35 bg-[var(--surface)] p-5 sm:p-6"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gold-label)]">
                  Year 33 Boss Encounter · {entity.boss.rangeType}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[var(--heading)]">{entity.boss.name}</h2>
                <p className="mt-2 text-sm text-[var(--body-soft)]">{entity.boss.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {Object.entries(entity.boss.stats).map(([k, v]) => (
                  <div
                    key={k}
                    className="rounded-xl border border-[var(--gold-border)]/20 bg-[var(--surface-inset)] px-3.5 py-2.5"
                  >
                    <p className="text-[11px] uppercase text-[var(--muted)]">
                      {EMBEDDED_STAT_LABELS[k] ?? k}
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-[var(--heading)]">{formatStatValue(k, v)}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {entity.enemyWaveUnits && entity.enemyWaveUnits.length > 0 && (
            <section
              id={toNineKingsAnchor(`Opposing Wave Variants (${entity.enemyWaveUnits.length})`)}
              className="scroll-mt-6 space-y-3"
            >
              <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">
                Opposing Wave Variants ({entity.enemyWaveUnits.length})
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {entity.enemyWaveUnits.map((unit) => (
                  <div
                    key={unit.name}
                    className="rounded-xl border border-[var(--gold-border)]/20 bg-[var(--surface)] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-sm text-[var(--heading)]">{unit.name}</strong>
                      <span className="text-xs text-[var(--gold-label)]">{unit.rangeType}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs text-[var(--body-soft)]">
                      {Object.entries(unit.stats).map(([k, v]) => (
                        <span
                          key={k}
                          className="rounded border border-[var(--gold-border)]/20 bg-[var(--surface-inset)] px-2 py-0.5"
                        >
                          {EMBEDDED_STAT_LABELS[k] ?? k}: <strong className="text-[var(--heading)]">{v}</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {entity.kind === 'merchants' && (
        <div className="space-y-6">
          {entity.normalCards && entity.normalCards.length > 0 && (
            <section id="standard-card-pool" className="scroll-mt-6 space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">
                Standard Card Pool ({entity.normalCards.length})
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {entity.normalCards.map((cardRef) => {
                  const sprite = getNineKingsIconAsset(cardSpriteBySlug.get(cardRef.slug), cardRef.name);
                  return (
                    <a
                      key={cardRef.slug}
                      href={`/games/9-kings/cards/${cardRef.slug}`}
                      className="flex items-center gap-3 rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] p-3 hover:border-[var(--orange-text)]"
                    >
                      {sprite && (
                        <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border border-[var(--gold-border)]/20 bg-[var(--surface-inset)] p-1">
                          <Image
                            src={sprite.src}
                            alt={sprite.alt}
                            width={sprite.width}
                            height={sprite.height}
                            style={{ imageRendering: 'pixelated', width: '100%', height: '100%', objectFit: 'contain' }}
                            unoptimized
                          />
                        </div>
                      )}
                      <span className="font-semibold text-[var(--heading)]">{cardRef.name}</span>
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          {entity.specialCards && entity.specialCards.length > 0 && (
            <section id="special-rare-offerings" className="scroll-mt-6 space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">
                Special Rare Offerings ({entity.specialCards.length})
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {entity.specialCards.map((cardRef) => {
                  const sprite = getNineKingsIconAsset(cardSpriteBySlug.get(cardRef.slug), cardRef.name);
                  return (
                    <a
                      key={cardRef.slug}
                      href={`/games/9-kings/cards/${cardRef.slug}`}
                      className="flex items-center gap-3 rounded-xl border border-[var(--gold-border)]/35 bg-[var(--surface)] p-3 hover:border-[var(--orange-text)]"
                    >
                      {sprite && (
                        <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border border-[var(--gold-border)]/25 bg-[var(--surface-inset)] p-1">
                          <Image
                            src={sprite.src}
                            alt={sprite.alt}
                            width={sprite.width}
                            height={sprite.height}
                            style={{ imageRendering: 'pixelated', width: '100%', height: '100%', objectFit: 'contain' }}
                            unoptimized
                          />
                        </div>
                      )}
                      <span className="font-semibold text-[var(--gold-bright)]">{cardRef.name}</span>
                    </a>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}

      {entity.acquisition && entity.acquisition.length > 0 && (
        <section id="where-to-acquire" className="scroll-mt-6 space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">Where to Acquire</h2>
          <div className="flex flex-wrap gap-2.5">
            {entity.acquisition.map((src) => {
              const cleanBase = src.replace(/\s*\(Special\)$/i, '');
              const merchantSlug = MERCHANT_SLUG_BY_NAME[cleanBase];
              return merchantSlug ? (
                <a
                  key={src}
                  href={`/games/9-kings/merchants/${merchantSlug}`}
                  className="rounded-xl border border-[var(--gold-border)]/30 bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--gold-bright)] hover:border-[var(--orange-text)]"
                >
                  {src} →
                </a>
              ) : (
                <span
                  key={src}
                  className="rounded-xl border border-[var(--neutral-edge)]/20 bg-[var(--surface)] px-4 py-2 text-sm text-[var(--body-soft)]"
                >
                  {src}
                </span>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
