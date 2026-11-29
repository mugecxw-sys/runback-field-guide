import type { Metadata } from 'next';
import { nineKingsWikiConfig } from '@/components/game-wiki/9-kings-config';
import { GameWikiArticleLayout } from '@/components/game-wiki/game-wiki';
import { nineKingsSystemsBoard } from '@/lib/9-kings-databases';
import { buildNineKingsBoardSchema } from '@/lib/9-kings-schema';
import { evaluateKindIndexability } from '@/lib/seo-thresholds';

const systemsSeo = evaluateKindIndexability(nineKingsSystemsBoard);

export const metadata: Metadata = {
  title: '9 Kings Core Systems — Combat Caps, 33-Year Calendar & XP | RUNBACK',
  description:
    'Complete reference of 9 Kings runtime caps, status stack ceilings, card rarity drop weights, 33-year campaign event calendar, Endless Chaos scaling, and King XP Levels 1–9.',
  robots: systemsSeo.indexable ? { index: true, follow: true } : { index: false, follow: true },
  alternates: { canonical: '/games/9-kings/systems' },
};

export default function NineKingsSystemsPage() {
  const schema = buildNineKingsBoardSchema(nineKingsSystemsBoard);
  const entities = nineKingsSystemsBoard.entities;
  const [combatCaps, statusCaps, economy, calendar, endless, xpProg] = entities;

  const formatCards = (stats: Record<string, number> | undefined) =>
    Object.entries(stats ?? {}).map(([k, v]) => ({
      key: k,
      label: nineKingsSystemsBoard.statLabels[k] ?? k,
      value: /percent/i.test(k) ? `${v}%` : /multiplier|speed/i.test(k) ? `${v}×` : String(v),
    }));

  return (
    <GameWikiArticleLayout
      config={nineKingsWikiConfig}
      activeHref="/games/9-kings/systems"
      title="Core Game Systems & Rules"
      description="Verified combat ceilings, status stack limits, card rarity drop weights, the 33-year campaign calendar, Endless Chaos year scaling, and Kingdom XP thresholds."
      reviewedAt={nineKingsSystemsBoard.verifiedAt}
      toc={[
        'Combat & Stat Caps',
        'Status & Plot Limits',
        'Economy, Rarity Weights & Speeds',
        'Campaign Calendar & Year Schedule',
        'Endless Chaos Scaling',
        'King XP Progression',
      ]}
      schema={schema}
      label="Core Systems"
      coverage="6 Mechanics"
      footerNote="RUNBACK · 9 Kings Field Guide"
      breadcrumbItems={[
        { label: 'Home', href: '/' },
        { label: 'Games', href: '/#game-library' },
        { label: '9 Kings', href: '/games/9-kings' },
        { label: 'Core Systems' },
      ]}
    >
      <div className="space-y-10">
        {combatCaps && (
          <section id="combat-stat-caps" className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">Combat &amp; Stat Caps</h2>
            <p className="text-sm text-[var(--body-soft)]">{combatCaps.description}</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {formatCards(combatCaps.stats).map((item) => (
                <div
                  key={item.key}
                  className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3"
                >
                  <p className="text-xs text-[var(--muted)]">{item.label}</p>
                  <p className="mt-1 text-xl font-bold text-[var(--heading)]">{item.value}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {statusCaps && (
          <section id="status-plot-limits" className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">Status &amp; Plot Limits</h2>
            <p className="text-sm text-[var(--body-soft)]">{statusCaps.description}</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {formatCards(statusCaps.stats).map((item) => (
                <div
                  key={item.key}
                  className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3"
                >
                  <p className="text-xs text-[var(--muted)]">{item.label}</p>
                  <p className="mt-1 text-xl font-bold text-[var(--gold-bright)]">{item.value}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {economy && (
          <section id="economy-rarity-weights-speeds" className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">
              Economy, Rarity Weights &amp; Speeds
            </h2>
            <p className="text-sm text-[var(--body-soft)]">{economy.description}</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {formatCards(economy.stats).map((item) => (
                <div
                  key={item.key}
                  className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3"
                >
                  <p className="text-xs text-[var(--muted)]">{item.label}</p>
                  <p className="mt-1 text-xl font-bold text-[var(--heading)]">{item.value}</p>
                </div>
              ))}
            </div>
            {economy.rarityWeights && (
              <div className="rounded-2xl border border-[var(--gold-border)]/25 bg-[var(--surface)] p-4">
                <h3 className="text-sm font-semibold text-[var(--heading)]">Card Rarity Roll Weights</h3>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {economy.rarityWeights.map((rw) => (
                    <div
                      key={rw.rarity}
                      className="rounded-xl border border-[var(--gold-border)]/20 bg-[var(--surface-inset)] px-4 py-2.5"
                    >
                      <p className="text-xs text-[var(--muted)]">{rw.rarity}</p>
                      <p className="text-lg font-bold text-[var(--gold-bright)]">{rw.weight}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {calendar && (
          <section id="campaign-calendar-year-schedule" className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">
              Campaign Calendar &amp; Year Schedule
            </h2>
            <p className="text-sm text-[var(--body-soft)]">{calendar.description}</p>
            {calendar.calendarEvents && (
              <div className="overflow-x-auto rounded-2xl border border-[var(--gold-border)]/25 bg-[var(--surface)]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="border-b border-[var(--gold-border)]/25 bg-[var(--surface-inset)] text-xs uppercase text-[var(--gold-label)]">
                    <tr>
                      <th className="px-4 py-3">Event Type</th>
                      <th className="px-4 py-3">Campaign Years</th>
                      <th className="px-4 py-3">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--gold-border)]/15">
                    {calendar.calendarEvents.map((ev) => (
                      <tr key={ev.event}>
                        <td className="px-4 py-3 font-semibold text-[var(--heading)]">{ev.event}</td>
                        <td className="px-4 py-3 text-[var(--gold-bright)]">
                          {ev.years.length > 0 ? ev.years.map((y) => `Year ${y}`).join(', ') : 'Remaining Years'}
                        </td>
                        <td className="px-4 py-3 text-[var(--body-soft)]">{ev.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {endless && (
          <section id="endless-chaos-scaling" className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">Endless Chaos Scaling</h2>
            <p className="text-sm text-[var(--body-soft)]">{endless.description}</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {formatCards(endless.stats).map((item) => (
                <div
                  key={item.key}
                  className="rounded-xl border border-[var(--gold-border)]/25 bg-[var(--surface)] px-4 py-3"
                >
                  <p className="text-xs text-[var(--muted)]">{item.label}</p>
                  <p className="mt-1 text-xl font-bold text-[var(--heading)]">{item.value}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {xpProg && xpProg.xpTable && (
          <section id="king-xp-progression" className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">King XP Progression</h2>
            <p className="text-sm text-[var(--body-soft)]">{xpProg.description}</p>
            <div className="overflow-x-auto rounded-2xl border border-[var(--gold-border)]/25 bg-[var(--surface)]">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-[var(--gold-border)]/25 bg-[var(--surface-inset)] text-xs uppercase text-[var(--gold-label)]">
                  <tr>
                    <th className="px-4 py-3">King Level</th>
                    <th className="px-4 py-3">XP to Next Level</th>
                    <th className="px-4 py-3">Cumulative XP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--gold-border)]/15">
                  {xpProg.xpTable.map((row) => (
                    <tr key={row.level}>
                      <td className="px-4 py-2.5 font-semibold text-[var(--gold-bright)]">Level {row.level}</td>
                      <td className="px-4 py-2.5">{row.xpToComplete} XP</td>
                      <td className="px-4 py-2.5">{row.cumulativeXp} XP</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </GameWikiArticleLayout>
  );
}
