'use client';

import { useState } from 'react';
import type { SlotboundStageWaveRow } from '@/lib/slotbound-stages-data';
import styles from './slotbound-stages.module.css';

type DifficultyKey = 'easy' | 'normal' | 'hard';

const TABS: { key: DifficultyKey; label: string }[] = [
  { key: 'easy', label: 'Easy (10 Waves)' },
  { key: 'normal', label: 'Normal (20 Waves)' },
  { key: 'hard', label: 'Hard (30 Waves)' },
];

export function SlotboundStageWaveTabs({
  waves,
}: {
  waves: {
    easy: SlotboundStageWaveRow[];
    normal: SlotboundStageWaveRow[];
    hard: SlotboundStageWaveRow[];
  };
}) {
  const [diff, setDiff] = useState<DifficultyKey>('hard');
  const rows = waves[diff];

  return (
    <div>
      <div
        className={styles.tabBar}
        role="tablist"
        aria-label="Campaign difficulty"
      >
        {TABS.map((tab) => {
          const active = diff === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setDiff(tab.key)}
              className={
                active ? `${styles.tabBtn} ${styles.tabBtnActive}` : styles.tabBtn
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className={styles.tableWrap}>
        <table>
          <thead>
            <tr>
              <th>Wave</th>
              <th>Initial Enemy Roster &amp; Exact Spawn Odds</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={`${diff}-${row.wave}`}
                className={
                  row.type === 'boss'
                    ? styles.rowBoss
                    : row.type === 'judgement'
                      ? styles.rowJudgement
                      : undefined
                }
              >
                <td className={styles.waveNum}>
                  W{row.wave}
                  {row.type === 'judgement' && (
                    <span className={styles.badgeJudgement}>Judgement</span>
                  )}
                  {row.type === 'boss' && (
                    <span className={styles.badgeBoss}>Boss</span>
                  )}
                </td>
                <td>{row.roster}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
