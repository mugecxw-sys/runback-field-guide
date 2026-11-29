'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import styles from './cult-of-the-lamb-family-tabs.module.css';

export type TierStat = { label: string; value: string };

export type TierColumn = {
  slug: string;
  name: string;
  description: string;
  icon?: string;
  tier?: number;
  stats: TierStat[];
};

export type FamilyTab = {
  slug: string;
  label: string;
  tiers: TierColumn[];
};

/**
 * 顶部类型切换 + 下方就地显示该类型的升级链，每阶一列。
 * 不做跳转：点类型只切换面板内容。
 */
export function CultOfTheLambFamilyTabs({
  kind,
  label,
  tabs,
}: {
  kind: string;
  label: string;
  tabs: FamilyTab[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = tabs[activeIndex] ?? tabs[0];

  if (!active) return null;

  const move = (delta: number) => {
    const next = (activeIndex + delta + tabs.length) % tabs.length;
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section aria-label={`${label} types`} className={styles.wrap}>
      <div className={styles.tabRow} role="tablist" aria-label={`${label} types`}>
        {tabs.map((tab, index) => (
          <button
            key={tab.slug}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`tab-${kind}-${tab.slug}`}
            aria-selected={index === activeIndex}
            aria-controls={`panel-${kind}-${tab.slug}`}
            tabIndex={index === activeIndex ? 0 : -1}
            className={`${styles.tab} ${index === activeIndex ? styles.tabActive : ''}`}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') {
                event.preventDefault();
                move(1);
              } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                move(-1);
              }
            }}
          >
            <span className={styles.tabLabel}>{tab.label}</span>
            <span className={styles.tabCount}>{tab.tiers.length}</span>
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${kind}-${active.slug}`}
        aria-labelledby={`tab-${kind}-${active.slug}`}
        className={styles.panel}
      >
        <div className={styles.panelHead}>
          <h2 className={styles.panelTitle}>{active.label}</h2>
          <a className={styles.panelLink} href={`/games/cult-of-the-lamb/${kind}/${active.slug}`}>
            Open as page →
          </a>
        </div>

        <ol className={styles.track}>
          {active.tiers.map((tier, index) => (
            <li key={tier.slug} className={styles.step}>
              <article className={styles.card}>
                <header className={styles.cardHead}>
                  <span className={styles.tierBadge}>T{tier.tier ?? index + 1}</span>
                  <div className={styles.cardIcon}>
                    {tier.icon ? (
                      <Image unoptimized src={tier.icon} alt="" width={48} height={48} className={styles.cardIconImg} />
                    ) : (
                      <span className={styles.cardIconEmpty}>—</span>
                    )}
                  </div>
                </header>

                <h3 className={styles.cardName}>
                  <a href={`/games/cult-of-the-lamb/${kind}/${tier.slug}`}>{tier.name}</a>
                </h3>
                <p className={styles.cardDesc}>{tier.description}</p>

                {tier.stats.length > 0 && (
                  <dl className={styles.stats}>
                    {tier.stats.map((stat) => (
                      <div key={stat.label} className={styles.statRow}>
                        <dt>{stat.label}</dt>
                        <dd>{stat.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
