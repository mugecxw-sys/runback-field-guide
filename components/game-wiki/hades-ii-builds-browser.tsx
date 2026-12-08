'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import styles from './hades-ii-build.module.css';

export type HadesIIBuildSummaryRow = {
  buildId: string;
  slug: string;
  href: string;
  weaponName: string;
  aspectName: string;
  iconSrc?: string;
  archetypeTag: string;
  coreGods: string[];
  signatureDuo: string;
  tldr: string;
};

export function HadesIIBuildsBrowser({
  items,
}: {
  items: HadesIIBuildSummaryRow[];
}) {
  const weapons = useMemo(
    () => ['All', ...Array.from(new Set(items.map((item) => item.weaponName)))],
    [items],
  );
  const [selectedWeapon, setSelectedWeapon] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedWeapon !== 'All' && item.weaponName !== selectedWeapon) {
        return false;
      }
      if (!q) return true;
      const hay = [
        item.weaponName,
        item.aspectName,
        item.archetypeTag,
        item.coreGods.join(' '),
        item.signatureDuo,
        item.tldr,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [items, selectedWeapon, query]);

  return (
    <div>
      <div className={styles.filterBar}>
        <div
          className={styles.weaponTabs}
          role="tablist"
          aria-label="Filter by Nocturnal Arm"
        >
          {weapons.map((weapon) => {
            const active = selectedWeapon === weapon;
            return (
              <button
                key={weapon}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedWeapon(weapon)}
                className={
                  active
                    ? `${styles.weaponTab} ${styles.weaponTabActive}`
                    : styles.weaponTab
                }
              >
                {weapon}
              </button>
            );
          })}
        </div>
        <div className={styles.searchWrap}>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by weapon, aspect, god, or duo..."
            aria-label="Filter Hades II builds"
            className={styles.searchInput}
          />
        </div>
      </div>

      <p className={styles.filterStatus}>
        Showing {filtered.length} of {items.length} Nocturnal Arms meta builds
      </p>

      {filtered.length === 0 ? (
        <div className={styles.emptyState}>
          No builds match your current filter. Try clearing the search or
          switching back to <strong>All</strong>.
        </div>
      ) : (
        <div className={styles.buildIndexGrid}>
          {filtered.map((item) => (
            <a
              key={item.slug}
              href={item.href}
              className={styles.buildIndexCard}
            >
              <div className={styles.iconBox}>
                {item.iconSrc && (
                  <Image
                    src={item.iconSrc}
                    alt=""
                    width={46}
                    height={46}
                    unoptimized
                  />
                )}
              </div>
              <div className="min-w-0">
                <div className={styles.buildIndexTop}>
                  <h3>
                    {item.weaponName} — {item.aspectName}
                  </h3>
                  <span className={styles.buildIndexTag}>
                    {item.archetypeTag}
                  </span>
                </div>
                <p className={styles.buildIndexGods}>
                  {item.coreGods.join(' + ')} · Duo: {item.signatureDuo}
                </p>
                <p>{item.tldr}</p>
                <span className={styles.buildIndexFoot}>
                  View Build Guide <ArrowRight size={13} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
