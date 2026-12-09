'use client';

import { useMemo, useState } from 'react';
import { slotboundQuestsAchievementsData } from '@/lib/slotbound-quests-achievements-data';
import { slotboundPaths } from './slotbound-config';
import { SlotboundInteractiveShell } from './slotbound-interactive-shell';
import styles from './slotbound-interactive-guide.module.css';

type MainTab = 'quests' | 'achievements' | 'combos';

export function SlotboundQuestsGuide() {
  const [tab, setTab] = useState<MainTab>('quests');
  const [questGrade, setQuestGrade] = useState<'ALL' | 'C' | 'B' | 'A' | 'S'>('ALL');
  const [achCat, setAchCat] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');

  const q = query.trim().toLowerCase();

  const filteredQuests = useMemo(
    () =>
      slotboundQuestsAchievementsData.quests.filter((item) => {
        if (questGrade !== 'ALL' && item.grade !== questGrade) return false;
        if (!q) return true;
        return `${item.name} ${item.grade} ${item.stones} ${item.requirement} ${item.tip}`
          .toLowerCase()
          .includes(q);
      }),
    [questGrade, q],
  );

  const filteredAchs = useMemo(
    () =>
      slotboundQuestsAchievementsData.achievements.filter((item) => {
        if (achCat !== 'ALL' && item.category !== achCat) return false;
        if (!q) return true;
        return `${item.name} ${item.category} ${item.badge} ${item.requirement} ${item.tip || ''}`
          .toLowerCase()
          .includes(q);
      }),
    [achCat, q],
  );

  return (
    <SlotboundInteractiveShell
      activeHref={`${slotboundPaths.guides}/quests-and-achievements`}
      breadcrumbLabel="68 Quests & 64 Achievements"
      eyebrow="Slotbound Guide · Completionist & Achievement Farming"
      title="All 68 Fate Stone Quests & 64 Steam Achievements Farming Guide"
      versionLabel="Steam Build 27012123 (v1.0.4-hotfix2 Verified)"
      tldr="Every C/B/A/S Fate Stone quest sorted by pool difficulty and reroll value—plus all 64 Steam achievements paired into 5 high-efficiency Stage 1 Open Forest combo routes so you can stack up to 7 hard challenges per run."
      meta={[
        { label: 'Fate Stone Quests', value: '68 (20C / 22B / 18A / 8S)' },
        { label: 'Steam Achievements', value: '64 Total (4 Categories)' },
        { label: 'Fastest Farm Map', value: 'Stage 1: Open Forest' },
        { label: 'Multi-Achievement Stacks', value: '5 Golden Combo Routes' },
      ]}
      relatedLinks={[
        { label: 'Quests Database (68)', href: `${slotboundPaths.wiki}/quests` },
        { label: 'Fate Stones Database (15)', href: `${slotboundPaths.wiki}/fate-stones` },
        { label: 'Achievements Database (64)', href: `${slotboundPaths.wiki}/achievements` },
        { label: 'Stages & Wave Guides', href: slotboundPaths.stages },
        { label: 'Odds & Pity Guide', href: `${slotboundPaths.guides}/odds-and-pity` },
        { label: 'Meta Builds & Comps', href: slotboundPaths.builds },
      ]}
    >
      <div className={styles.callout}>
        <span className={styles.calloutLabel}>Verified Steam Terms &amp; Boss Corrections</span>
        <strong>Stage 6 Achievement Name:</strong> Hard Stage 6 clear is localized as{' '}
        <strong>Master of Split Space</strong>.{' '}
        <strong>Stage 1 Combo Bosses:</strong> Wave 10 Boss is <strong>Grimwolf Orc</strong> and Wave 30 Boss is{' '}
        <strong>Orc Arch Shaman</strong>.{' '}
        <strong>David and Goliath:</strong> Unlocks on winning a boss wave while owning{' '}
        <strong>just 1 Normal-grade unit</strong> (keep all other carried units at Advanced+ or run solo Normal for{' '}
        <em>One Against Many</em> + <em>Pride of the Commons</em> simultaneously).
      </div>

      <div className={styles.controlsBar}>
        <div className={styles.tabRow} role="tablist" aria-label="Quests and Achievements Tabs">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'quests'}
            className={`${styles.tabBtn} ${tab === 'quests' ? styles.tabBtnActive : ''}`}
            onClick={() => setTab('quests')}
          >
            68 Fate Stone Quests
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'achievements'}
            className={`${styles.tabBtn} ${tab === 'achievements' ? styles.tabBtnActive : ''}`}
            onClick={() => setTab('achievements')}
          >
            64 Steam Achievements
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'combos'}
            className={`${styles.tabBtn} ${tab === 'combos' ? styles.tabBtnActive : ''}`}
            onClick={() => setTab('combos')}
          >
            5 Multi-Achievement Combo Routes
          </button>
        </div>

        {tab !== 'combos' ? (
          <div className={styles.filterRow}>
            {tab === 'quests' ? (
              <div className={styles.pillRow}>
                {(['ALL', 'C', 'B', 'A', 'S'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    className={`${styles.tabBtn} ${questGrade === g ? styles.tabBtnActive : ''}`}
                    onClick={() => setQuestGrade(g)}
                  >
                    {g === 'ALL' ? 'All Grades (68)' : `Grade ${g}`}
                  </button>
                ))}
              </div>
            ) : (
              <div className={styles.pillRow}>
                {[
                  { id: 'ALL', label: 'All (64)' },
                  { id: 'Stage & Endless', label: 'Stage & Endless (18)' },
                  { id: 'Slot, Stone & Growth', label: 'Slot & Growth (17)' },
                  { id: 'High-Difficulty Challenge', label: 'Challenges (19)' },
                  { id: 'Collection & Lifetime', label: 'Collection (10)' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`${styles.tabBtn} ${achCat === c.id ? styles.tabBtnActive : ''}`}
                    onClick={() => setAchCat(c.id)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                tab === 'quests'
                  ? 'Search quest name, condition, or stone...'
                  : 'Search achievement name or unlock condition...'
              }
              className={styles.searchInput}
              aria-label="Search quests or achievements"
            />
          </div>
        ) : null}

        <div className={styles.countNote}>
          {tab === 'quests'
            ? `Showing ${filteredQuests.length} of ${slotboundQuestsAchievementsData.quests.length} Fate Stone quests`
            : tab === 'achievements'
              ? `Showing ${filteredAchs.length} of ${slotboundQuestsAchievementsData.achievements.length} Steam achievements`
              : 'All 5 fast combo routes target Stage 1 Open Forest after your Economy Meta Tree is online.'}
        </div>
      </div>

      {tab === 'quests' ? (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Grade</th>
                <th>Quest Name &amp; Associated Stones</th>
                <th>Clear Condition</th>
                <th>Reroll / Tempo Advice</th>
              </tr>
            </thead>
            <tbody>
              {filteredQuests.map((qItem) => (
                <tr key={qItem.name}>
                  <td>
                    <span
                      className={`${styles.tierBadge} ${
                        qItem.grade === 'S'
                          ? styles.tierT0
                          : qItem.grade === 'A'
                            ? styles.tierT1
                            : qItem.grade === 'B'
                              ? styles.tierT2
                              : styles.tierT3
                      }`}
                    >
                      Grade {qItem.grade}
                    </span>
                  </td>
                  <td>
                    <a className={styles.entityName} href={qItem.href}>
                      {qItem.name}
                    </a>
                    <div className={styles.entityNote}>{qItem.stones}</div>
                  </td>
                  <td>
                    <strong>{qItem.requirement}</strong>
                  </td>
                  <td>
                    <span className={styles.tagPill}>{qItem.verdict}</span>
                    <div className={styles.entityNote}>{qItem.tip}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {tab === 'achievements' ? (
        <div className={styles.cardsGrid2}>
          {filteredAchs.map((ach) => (
            <article key={ach.name} className={styles.entityCard}>
              <div className={styles.entityIcon}>
                <span className={styles.branchTag}>#{String(ach.index).padStart(2, '0')}</span>
              </div>
              <div className={styles.entityBody}>
                <div className={styles.entityTop}>
                  <a className={styles.entityName} href={ach.href}>
                    {ach.name}
                  </a>
                  <span className={styles.tagPill}>{ach.category}</span>
                  <span className={styles.tagPill}>{ach.badge}</span>
                </div>
                <p className={styles.entityStats}>{ach.requirement}</p>
                {ach.tip ? (
                  <p className={styles.entityNote}>
                    <strong>Tip:</strong> {ach.tip}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {tab === 'combos' ? (
        <div className={styles.lineGrid}>
          {slotboundQuestsAchievementsData.comboRoutes.map((combo) => (
            <section key={combo.id} className={styles.comboCard}>
              <span className={styles.branchTag}>{combo.stage}</span>
              <h3>{combo.title}</h3>
              <div className={styles.pillRow} style={{ marginTop: 8 }}>
                {combo.achievements.map((name) => (
                  <span key={name} className={styles.tagPill}>
                    {name}
                  </span>
                ))}
              </div>
              <ol className={styles.comboList}>
                {combo.steps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      ) : null}
    </SlotboundInteractiveShell>
  );
}
