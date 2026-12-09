'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import {
  slotboundTierListData,
  type TierRank,
} from '@/lib/slotbound-tierlist-data';
import { slotboundPaths } from './slotbound-config';
import { SlotboundInteractiveShell } from './slotbound-interactive-shell';
import styles from './slotbound-interactive-guide.module.css';

type CategoryTab = 'items' | 'cores' | 'imprints' | 'traits';

function tierClass(tier: TierRank) {
  if (tier === 'T0') return styles.tierT0;
  if (tier === 'T1') return styles.tierT1;
  if (tier === 'T2') return styles.tierT2;
  return styles.tierT3;
}

export function SlotboundTierListGuide() {
  const [category, setCategory] = useState<CategoryTab>('items');
  const [tierFilter, setTierFilter] = useState<'ALL' | TierRank>('ALL');
  const [query, setQuery] = useState<string>('');

  const q = query.trim().toLowerCase();

  const itemsList = useMemo(
    () =>
      slotboundTierListData.items.filter((e) => {
        if (tierFilter !== 'ALL' && e.tier !== tierFilter) return false;
        if (!q) return true;
        return `${e.name} ${e.rarity} ${e.group} ${e.stats} ${e.note}`.toLowerCase().includes(q);
      }),
    [tierFilter, q],
  );

  const coresList = useMemo(
    () =>
      slotboundTierListData.cores.filter((e) => {
        if (tierFilter !== 'ALL' && e.tier !== tierFilter) return false;
        if (!q) return true;
        return `${e.name} ${e.rarity} ${e.group} ${e.trigger} ${e.stats} ${e.note}`.toLowerCase().includes(q);
      }),
    [tierFilter, q],
  );

  const imprintsList = useMemo(
    () =>
      slotboundTierListData.imprints.filter((e) => {
        if (tierFilter !== 'ALL' && e.tier !== tierFilter) return false;
        if (!q) return true;
        return `${e.name} ${e.category} ${e.subtitle} ${e.scaling} ${e.note}`.toLowerCase().includes(q);
      }),
    [tierFilter, q],
  );

  const traitsList = useMemo(
    () =>
      slotboundTierListData.traits.filter((e) => {
        if (tierFilter !== 'ALL' && e.tier !== tierFilter) return false;
        if (!q) return true;
        return `${e.name} ${e.rarity} ${e.source} ${e.stats} ${e.note}`.toLowerCase().includes(q);
      }),
    [tierFilter, q],
  );

  const activeCount =
    category === 'items'
      ? itemsList.length
      : category === 'cores'
        ? coresList.length
        : category === 'imprints'
          ? imprintsList.length
          : traitsList.length;

  return (
    <SlotboundInteractiveShell
      activeHref={`${slotboundPaths.guides}/tier-list`}
      breadcrumbLabel="Items, Cores & Imprints Tier List"
      eyebrow="Slotbound Guide · T0–T3 Tier List & Equipment Index"
      title="Slotbound Tier List (T0–T3): All 63 Items, 48 Cores, 33 Imprints & 32 Traits"
      versionLabel="Steam Build 27012123 (v1.0.4-hotfix2 Verified)"
      tldr="Complete T0–T3 utility tier ratings across every Shop Item (63), Machine Core (48), Lv.1–5 Imprint (33), and Trait (32). Top meta staples remain Burning Heart, Overflowing Chalice, Gold Tooth, Echo Shell, Fortify/Lifesteal/Timeless, and Concentration/Skill Acceleration—while Stage 4–6 & Endless tech relies on Rift Star, Blast Shield, and Antidote Fruit."
      meta={[
        { label: 'Shop Items', value: '63 Total (Full Roster)' },
        { label: 'Machine Cores', value: '48 (22 Default / 26 Tech)' },
        { label: 'Imprints (Lv.1–5)', value: '33 Total' },
        { label: 'Unit Traits', value: '32 Total' },
      ]}
      relatedLinks={[
        { label: 'Items Database (63)', href: `${slotboundPaths.wiki}/items` },
        { label: 'Cores Database (48)', href: `${slotboundPaths.wiki}/cores` },
        { label: 'Imprints Database (33)', href: `${slotboundPaths.wiki}/imprints` },
        { label: 'Traits Database (32)', href: `${slotboundPaths.wiki}/traits` },
        { label: 'Meta Builds & Comps', href: slotboundPaths.builds },
        { label: '155 Units & Awakenings', href: `${slotboundPaths.guides}/units-and-awakenings` },
      ]}
    >
      <div className={styles.callout}>
        <span className={styles.calloutLabel}>Dataset Corrections Verified Against v1.0.4-hotfix2</span>
        <strong>100% Item Coverage:</strong> Includes all <strong>63 Shop Items</strong> (restoring{' '}
        <strong>Escape Cloak</strong> and <strong>Rockfall</strong>, which were omitted from the Chinese draft summary table, and expanding all 8 Training Manuals).{' '}
        <strong>Pierce Imprint:</strong> Live data scales Lv.1→Lv.5 to <strong>35% ATK</strong> (not 45%).{' '}
        <strong>Ash Host Warning:</strong> DoT Imprints like <strong>Ruin</strong> and <strong>Poison</strong> deal 40% less damage against the Endless Ash Host.
      </div>

      <div className={styles.controlsBar}>
        <div className={styles.tabRow} role="tablist" aria-label="Tier List Categories">
          <button
            type="button"
            role="tab"
            aria-selected={category === 'items'}
            className={`${styles.tabBtn} ${category === 'items' ? styles.tabBtnActive : ''}`}
            onClick={() => setCategory('items')}
          >
            Items ({slotboundTierListData.items.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={category === 'cores'}
            className={`${styles.tabBtn} ${category === 'cores' ? styles.tabBtnActive : ''}`}
            onClick={() => setCategory('cores')}
          >
            Cores ({slotboundTierListData.cores.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={category === 'imprints'}
            className={`${styles.tabBtn} ${category === 'imprints' ? styles.tabBtnActive : ''}`}
            onClick={() => setCategory('imprints')}
          >
            Imprints ({slotboundTierListData.imprints.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={category === 'traits'}
            className={`${styles.tabBtn} ${category === 'traits' ? styles.tabBtnActive : ''}`}
            onClick={() => setCategory('traits')}
          >
            Traits ({slotboundTierListData.traits.length})
          </button>
        </div>

        <div className={styles.filterRow}>
          <div className={styles.pillRow} aria-label="Tier filter">
            {(['ALL', 'T0', 'T1', 'T2', 'T3'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                className={`${styles.tabBtn} ${tierFilter === tier ? styles.tabBtnActive : ''}`}
                onClick={() => setTierFilter(tier)}
              >
                {tier === 'ALL' ? 'All Tiers' : tier}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${category} by name, effect, or mechanic...`}
            className={styles.searchInput}
            aria-label="Filter tier list entries"
          />
        </div>

        <div className={styles.countNote}>
          Showing <strong>{activeCount}</strong> entries · Tier criteria: <strong>T0</strong> Define Archetype / Solves Endless Pain Points · <strong>T1</strong> High-Value Core Synergy · <strong>T2</strong> Situational / Stage Counter · <strong>T3</strong> Early Filler / Fodder Only
        </div>
      </div>

      {category === 'items' ? (
        <>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Item Rarity Costs</th>
                  <th>Engineer 2 / 3 Synergy Interaction</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Common (2–3 Essence, max Lv.4)</strong> · <strong>Uncommon (4, max Lv.3)</strong> ·{' '}
                    <strong>Rare (7, max Lv.2)</strong> · <strong>Legendary (10, max Lv.2)</strong>
                  </td>
                  <td>
                    2-Engineer grants Combat Items <strong>+1 Lv</strong>; 3-Engineer pushes ALL items (including Training Manuals) <strong>+1 Lv past normal caps</strong>!
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={styles.cardsGrid2}>
            {itemsList.map((item) => (
              <article key={item.name} className={styles.entityCard}>
                <div className={styles.entityIcon}>
                  <Image src={item.icon} alt="" width={32} height={32} unoptimized />
                </div>
                <div className={styles.entityBody}>
                  <div className={styles.entityTop}>
                    <span className={`${styles.tierBadge} ${tierClass(item.tier)}`}>{item.tier}</span>
                    <a className={styles.entityName} href={item.href}>
                      {item.name}
                    </a>
                    <span className={styles.tagPill}>{item.rarity}</span>
                    <span className={styles.tagPill}>{item.unlock}</span>
                  </div>
                  <p className={styles.entityStats}>{item.stats}</p>
                  <p className={styles.entityNote}>
                    <strong>[{item.group}]</strong> {item.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : null}

      {category === 'cores' ? (
        <div className={styles.cardsGrid2}>
          {coresList.map((core) => (
            <article key={core.name} className={styles.entityCard}>
              <div className={styles.entityIcon}>
                <Image src={core.icon} alt="" width={32} height={32} unoptimized />
              </div>
              <div className={styles.entityBody}>
                <div className={styles.entityTop}>
                  <span className={`${styles.tierBadge} ${tierClass(core.tier)}`}>{core.tier}</span>
                  <a className={styles.entityName} href={core.href}>
                    {core.name}
                  </a>
                  <span className={styles.tagPill}>{core.rarity}</span>
                  <span className={styles.tagPill}>{core.trigger}</span>
                </div>
                <p className={styles.entityStats}>{core.stats}</p>
                <p className={styles.entityNote}>
                  <strong>[{core.group} · {core.unlock}]</strong> {core.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {category === 'imprints' ? (
        <div className={styles.cardsGrid2}>
          {imprintsList.map((imp) => (
            <article key={imp.name} className={styles.entityCard}>
              <div className={styles.entityIcon}>
                <Image src={imp.icon} alt="" width={32} height={32} unoptimized />
              </div>
              <div className={styles.entityBody}>
                <div className={styles.entityTop}>
                  <span className={`${styles.tierBadge} ${tierClass(imp.tier)}`}>{imp.tier}</span>
                  <a className={styles.entityName} href={imp.href}>
                    {imp.name}
                  </a>
                  <span className={styles.tagPill}>{imp.category} · {imp.subtitle}</span>
                </div>
                <p className={styles.entityStats}>{imp.scaling}</p>
                <p className={styles.entityNote}>{imp.note}</p>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {category === 'traits' ? (
        <>
          <div className={styles.callout}>
            <span className={styles.calloutLabel}>Trait Roll &amp; Fodder Mechanics</span>
            Multi-level Traits roll Lv.1–5 at weights <strong>40% / 25% / 18% / 12% / 5%</strong>; fixed Lv.1 Traits roll at 100%. Always feed{' '}
            <strong>Lunchbox</strong>, <strong>Golden Egg</strong>, and <strong>Growth Acceleration</strong> units to your carries instead of keeping them deployed.
          </div>

          <div className={styles.cardsGrid2}>
            {traitsList.map((tr) => (
              <article key={tr.name} className={styles.entityCard}>
                <div className={styles.entityIcon}>
                  <Image src={tr.icon} alt="" width={32} height={32} unoptimized />
                </div>
                <div className={styles.entityBody}>
                  <div className={styles.entityTop}>
                    <span className={`${styles.tierBadge} ${tierClass(tr.tier)}`}>{tr.tier}</span>
                    <a className={styles.entityName} href={tr.href}>
                      {tr.name}
                    </a>
                    <span className={styles.tagPill}>{tr.rarity} · {tr.source}</span>
                  </div>
                  <p className={styles.entityStats}>{tr.stats}</p>
                  <p className={styles.entityNote}>{tr.note}</p>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : null}
    </SlotboundInteractiveShell>
  );
}
