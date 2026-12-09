'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { slotboundUnitsGuideData } from '@/lib/slotbound-units-guide-data';
import { slotboundPaths } from './slotbound-config';
import { SlotboundInteractiveShell } from './slotbound-interactive-shell';
import styles from './slotbound-interactive-guide.module.css';

export function SlotboundUnitsGuide() {
  const [sectionView, setSectionView] = useState<'promotions' | 'awakenings'>('promotions');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [awView, setAwView] = useState<'recommended' | 'all177'>('recommended');

  const q = searchQuery.trim().toLowerCase();

  const filteredLines = useMemo(() => {
    return slotboundUnitsGuideData.unitLines.filter((line) => {
      if (classFilter !== 'all' && line.classKey !== classFilter) return false;
      if (!q) return true;
      const hay = [
        line.baseName,
        line.classLabel,
        line.rarity,
        line.branchA.t2Name,
        line.branchA.t3Name,
        line.branchA.faction,
        line.branchA.skillName,
        line.branchA.role,
        line.branchB.t2Name,
        line.branchB.t3Name,
        line.branchB.faction,
        line.branchB.skillName,
        line.branchB.role,
        line.comparison,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [classFilter, q]);

  const filteredPools = useMemo(() => {
    return slotboundUnitsGuideData.classPoolRecommendations.filter((pool) => {
      if (classFilter !== 'all' && pool.classKey !== classFilter) return false;
      return true;
    });
  }, [classFilter]);

  const filteredAllAwakenings = useMemo(() => {
    return slotboundUnitsGuideData.allAwakenings.filter((aw) => {
      if (classFilter !== 'all' && aw.classKey !== classFilter) return false;
      if (!q) return true;
      return (
        aw.code.toLowerCase().includes(q) ||
        aw.name.toLowerCase().includes(q) ||
        aw.summary.toLowerCase().includes(q)
      );
    });
  }, [classFilter, q]);

  return (
    <SlotboundInteractiveShell
      activeHref={`${slotboundPaths.guides}/units-and-awakenings`}
      breadcrumbLabel="155 Units & Awakenings"
      eyebrow="Slotbound Guide · Promotion Trees & Awakening Meta"
      title="All 155 Units Promotion Lineage, Skill Stats & 177 Awakening Guide"
      versionLabel="Steam Build 27012123 (v1.0.4-hotfix2 · catalog=10 Verified)"
      tldr="Every base unit branches permanently at 2★ into two distinct Faction specializations across 31 promotion trees (155 total units). Promotion stops at 3★ (LV 12 / 14 / 18 / 20 / 28 by rarity), after which Absorb LV 30, 60, 100, 160, and 250 unlock up to 5 catalog=10 Awakening slots."
      meta={[
        { label: 'Total Roster', value: '155 Units · 31 Trees' },
        { label: 'Classes Covered', value: 'W · A · S · M · H · D + J' },
        { label: 'Max Promotion', value: '3★ (LV 12–28)' },
        { label: 'Awakening Pool', value: '177 Effects (catalog=10)' },
      ]}
      relatedLinks={[
        { label: 'Units Database (155)', href: `${slotboundPaths.wiki}/units` },
        { label: 'Skills Database (125)', href: `${slotboundPaths.wiki}/skills` },
        { label: 'Awakening Effects (177)', href: `${slotboundPaths.wiki}/awakening-effects` },
        { label: 'Items, Cores & Imprints Tier List', href: `${slotboundPaths.guides}/tier-list` },
        { label: 'Meta Builds & Comps', href: slotboundPaths.builds },
        { label: 'Odds & Pity Guide', href: `${slotboundPaths.guides}/odds-and-pity` },
      ]}
    >
      <div className={styles.callout}>
        <span className={styles.calloutLabel}>Promotion &amp; Localization Notes (Verified v1.0.4-hotfix2)</span>
        Units cap at <strong>3★ Max Promotion</strong>—all 5 Awakening Slots unlock on <strong>3★ units</strong> at Absorb{' '}
        <strong>LV 30 / 60 / 100 / 160 / 250</strong> (requires Meta Upgrade <strong>Dormant Power</strong>). Note two official
        English localization quirks when searching Collection: Mace Soldier’s Branch B Tier-2 Warrior is named{' '}
        <strong>Bowman</strong> (evolving into <strong>Bagg</strong>, Tribe Warrior), and Undead Warrior{' '}
        <strong>Phantom</strong> (from Slayer) is separate from Undead Archer <strong>Mirage</strong> (from Skeleton Archer).
      </div>

      <h2 className={styles.sectionHeading}>Promotion Thresholds &amp; Awakening Milestones</h2>
      <div className={styles.cardsGrid2}>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Rarity Tier</th>
                <th>2★ LV</th>
                <th>3★ LV</th>
                <th>Stat Growth</th>
                <th>Imprints</th>
              </tr>
            </thead>
            <tbody>
              {slotboundUnitsGuideData.thresholdTiers.map((row) => (
                <tr key={row.rarity}>
                  <td><strong>{row.rarity}</strong></td>
                  <td>{row.lv2}</td>
                  <td>{row.lv3}</td>
                  <td>{row.growth}</td>
                  <td>{row.imprints}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Awakening Slot</th>
                <th>Unlock Milestone (Requires Dormant Power)</th>
              </tr>
            </thead>
            <tbody>
              {slotboundUnitsGuideData.awakeningMilestones.map((row) => (
                <tr key={row.slot}>
                  <td><strong>{row.slot}</strong></td>
                  <td>{row.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={styles.controlsBar}>
        <div className={styles.tabRow} role="tablist" aria-label="Unit Guide Views">
          <button
            type="button"
            role="tab"
            aria-selected={sectionView === 'promotions'}
            className={`${styles.tabBtn} ${sectionView === 'promotions' ? styles.tabBtnActive : ''}`}
            onClick={() => setSectionView('promotions')}
          >
            31 Promotion Trees (155 Units)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={sectionView === 'awakenings'}
            className={`${styles.tabBtn} ${sectionView === 'awakenings' ? styles.tabBtnActive : ''}`}
            onClick={() => setSectionView('awakenings')}
          >
            177 Awakening Recommendations (catalog=10)
          </button>
        </div>

        <div className={styles.filterRow}>
          <div className={styles.pillRow} aria-label="Class filter">
            <button
              type="button"
              className={`${styles.tabBtn} ${classFilter === 'all' ? styles.tabBtnActive : ''}`}
              onClick={() => setClassFilter('all')}
            >
              All Classes
            </button>
            {slotboundUnitsGuideData.classes.map((cls) => (
              <button
                key={cls.id}
                type="button"
                className={`${styles.tabBtn} ${classFilter === cls.id ? styles.tabBtnActive : ''}`}
                onClick={() => setClassFilter(cls.id)}
              >
                {cls.label}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              sectionView === 'promotions'
                ? 'Filter unit, skill, faction, or role...'
                : 'Filter awakening code (W17), name, or effect...'
            }
            className={styles.searchInput}
            aria-label="Filter unit guide content"
          />
        </div>

        <div className={styles.countNote}>
          {sectionView === 'promotions'
            ? `Showing ${filteredLines.length} of ${slotboundUnitsGuideData.unitLines.length} promotion lines (${filteredLines.length * 5} units)`
            : awView === 'recommended'
              ? `Showing ${slotboundUnitsGuideData.signaturePicks.length} Signature T0 units & ${filteredPools.length} class tier tables`
              : `Showing ${filteredAllAwakenings.length} of ${slotboundUnitsGuideData.allAwakenings.length} catalog=10 awakening effects`}
        </div>
      </div>

      {sectionView === 'promotions' ? (
        <div className={styles.lineGrid}>
          {filteredLines.map((line) => (
            <section key={line.baseName} className={styles.lineCard}>
              <header className={styles.lineHead}>
                <div className={styles.baseUnit}>
                  <div className={styles.unitIconBox}>
                    <Image src={line.baseIcon} alt="" width={36} height={36} unoptimized />
                  </div>
                  <div>
                    <h3 className={styles.unitTitle}>
                      {line.baseName} <span className={styles.tagPill}>{line.rarity}</span>
                    </h3>
                    <p className={styles.unitStats}>
                      {line.classLabel} · {line.baseStats}
                    </p>
                  </div>
                </div>
                <a className={styles.backLink} href={`${slotboundPaths.wiki}/units?q=${encodeURIComponent(line.baseName)}`}>
                  Inspect Base in Wiki
                </a>
              </header>

              <div className={styles.branchCols}>
                {[
                  { tag: 'Branch A', data: line.branchA },
                  { tag: 'Branch B', data: line.branchB },
                ].map(({ tag, data }) => (
                  <div key={tag} className={styles.branchBox}>
                    <div className={styles.branchLabelRow}>
                      <span className={styles.branchTag}>
                        {tag} · {data.faction}
                      </span>
                      <span className={styles.tagPill}>{data.role}</span>
                    </div>

                    <div className={styles.chainRow}>
                      <div className={styles.chainIcons}>
                        <Image src={data.t2Icon} alt="" width={28} height={28} unoptimized />
                        <span aria-hidden="true">→</span>
                        <Image src={data.t3Icon} alt="" width={32} height={32} unoptimized />
                      </div>
                      <div>
                        <p className={styles.chainNames}>
                          {data.t2Name} → {data.t3Name}
                        </p>
                        <p className={styles.unitStats}>3★: {data.t3Stats}</p>
                      </div>
                    </div>

                    <p className={styles.skillLine}>
                      Skill:{' '}
                      <a href={data.skillHref}>{data.skillName}</a>{' '}
                      <span className={styles.unitStats}>
                        (
                        {data.skillMeta.includes('·')
                          ? data.skillMeta.split('·').slice(1).join('·').trim()
                          : data.skillMeta.replace(data.t3Name, '').trim()}
                        )
                      </span>
                    </p>
                    <p className={styles.branchNote}>{data.skillSummary}</p>
                    <p className={styles.branchNote}>
                      <strong>Pick Note:</strong> {data.verdict}
                    </p>
                  </div>
                ))}
              </div>

              <div className={styles.lineFoot}>
                <strong>Verdict:</strong> {line.comparison}
                {line.disambiguation ? (
                  <div className={styles.disambigNote}>Note: {line.disambiguation}</div>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div>
          <div className={styles.tabRow} style={{ marginTop: 14 }}>
            <button
              type="button"
              className={`${styles.tabBtn} ${awView === 'recommended' ? styles.tabBtnActive : ''}`}
              onClick={() => setAwView('recommended')}
            >
              Curated Signature &amp; Class Tiers
            </button>
            <button
              type="button"
              className={`${styles.tabBtn} ${awView === 'all177' ? styles.tabBtnActive : ''}`}
              onClick={() => setAwView('all177')}
            >
              Full 177 Awakening Index (Lv.1 → Lv.5)
            </button>
          </div>

          {awView === 'recommended' ? (
            <>
              <h2 className={styles.sectionHeading}>Signature Skill-Transform Awakenings (Auto-Pick T0)</h2>
              <div className={styles.cardsGrid2}>
                {slotboundUnitsGuideData.signaturePicks.map((item) => (
                  <article key={item.target} className={styles.entityCard}>
                    <div className={styles.entityBody}>
                      <div className={styles.entityTop}>
                        <span className={`${styles.tierBadge} ${styles.tierT0}`}>{item.tier}</span>
                        <h3 className={styles.entityName}>{item.target}</h3>
                      </div>
                      <p className={styles.entityStats}>
                        {item.effects.map((ef) => `[10:${ef.code}] ${ef.name}`).join(' · ')}
                      </p>
                      <p className={styles.entityNote}>{item.why}</p>
                    </div>
                  </article>
                ))}
              </div>

              <h2 className={styles.sectionHeading}>Shared Class-Pool Tier Matrix (T0 / T1 / Conditional)</h2>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Class Pool</th>
                      <th>T0 Must-Pick</th>
                      <th>T1 Strong Filler</th>
                      <th>Conditional / Caution</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPools.map((pool) => (
                      <tr key={pool.classKey}>
                        <td>
                          <strong>{pool.classLabel}</strong>
                          <div className={styles.entityNote}>{pool.note}</div>
                        </td>
                        <td>
                          {pool.t0.map((x) => (
                            <div key={x.code} style={{ marginBottom: 4 }}>
                              <strong>[{x.code}] {x.name}</strong>
                            </div>
                          ))}
                        </td>
                        <td>
                          {pool.t1.map((x) => (
                            <div key={x.code} style={{ marginBottom: 4 }}>
                              <strong>[{x.code}] {x.name}</strong>
                            </div>
                          ))}
                        </td>
                        <td>
                          {pool.caution.map((x) => (
                            <div key={x.code} style={{ marginBottom: 4 }}>
                              <strong>[{x.code}] {x.name}</strong>
                            </div>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <>
              <h2 className={styles.sectionHeading}>Complete 177 Awakening Effect Index (catalog=10)</h2>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Code</th>
                      <th>Official Name</th>
                      <th>Type</th>
                      <th>Lv.1 → Lv.5 Scaling</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAllAwakenings.map((aw) => (
                      <tr key={aw.code}>
                        <td><code>10:{aw.code}</code></td>
                        <td>
                          <a className={styles.entityName} href={aw.href}>
                            {aw.name}
                          </a>
                        </td>
                        <td><span className={styles.tagPill}>{aw.kind}</span></td>
                        <td>{aw.summary}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}
    </SlotboundInteractiveShell>
  );
}
