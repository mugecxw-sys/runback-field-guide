'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import styles from './brotato-build.module.css';

export type BrotatoBuildSummaryRow = {
  slug: string;
  href: string;
  characterName: string;
  iconSrc?: string;
  pack: string;
  archetypeTag: string;
  tldr: string;
  coreWeapons: string;
  statFocus: string;
};

type PackFilter = 'all' | 'base' | 'abyssal';

export function BrotatoBuildsBrowser({
  items,
}: {
  items: BrotatoBuildSummaryRow[];
}) {
  const [pack, setPack] = useState<PackFilter>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const abyssal = items.filter((b) =>
      b.pack.toLowerCase().includes('abyssal'),
    ).length;
    return {
      all: items.length,
      base: items.length - abyssal,
      abyssal,
    };
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const isAbyssal = item.pack.toLowerCase().includes('abyssal');
      if (pack === 'base' && isAbyssal) return false;
      if (pack === 'abyssal' && !isAbyssal) return false;
      if (!q) return true;
      return (
        item.characterName.toLowerCase().includes(q) ||
        item.archetypeTag.toLowerCase().includes(q) ||
        item.coreWeapons.toLowerCase().includes(q) ||
        item.statFocus.toLowerCase().includes(q) ||
        item.tldr.toLowerCase().includes(q)
      );
    });
  }, [items, pack, query]);

  return (
    <>
      <section className={styles.blockSection}>
        <h2 className={styles.blockHeading}>
          Character Build Guides ({items.length})
        </h2>

        <div className={styles.filterBar}>
          <div
            className={styles.packTabs}
            role="tablist"
            aria-label="Filter Brotato builds by expansion"
          >
            <button
              type="button"
              role="tab"
              aria-selected={pack === 'all'}
              className={`${styles.packTab} ${
                pack === 'all' ? styles.packTabActive : ''
              }`}
              onClick={() => setPack('all')}
            >
              All Characters ({counts.all})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={pack === 'base'}
              className={`${styles.packTab} ${
                pack === 'base' ? styles.packTabActive : ''
              }`}
              onClick={() => setPack('base')}
            >
              Base Game ({counts.base})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={pack === 'abyssal'}
              className={`${styles.packTab} ${
                pack === 'abyssal' ? styles.packTabActive : ''
              }`}
              onClick={() => setPack('abyssal')}
            >
              Abyssal Terrors ({counts.abyssal})
            </button>
          </div>

          <div className={styles.searchWrap}>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by character, weapon, archetype..."
              aria-label="Search Brotato character builds"
              className={styles.searchInput}
            />
          </div>
        </div>

        <p className={styles.filterStatus}>
          Showing {filtered.length} of {items.length} builds
          {query.trim() ? ` matching “${query.trim()}”` : ''}
        </p>

        {filtered.length === 0 ? (
          <div className={styles.emptyState}>
            No character builds matched your filter. Try clearing the search box
            or switching to All Characters.
          </div>
        ) : (
          <div className={styles.buildIndexGrid}>
            {filtered.map((b) => (
              <Link key={b.slug} href={b.href} className={styles.buildIndexCard}>
                <div className={styles.heroIconFrame}>
                  {b.iconSrc && (
                    <Image
                      src={b.iconSrc}
                      alt=""
                      width={48}
                      height={48}
                      unoptimized
                    />
                  )}
                </div>
                <div>
                  <div className={styles.buildIndexTop}>
                    <h3>{b.characterName}</h3>
                    <span className={styles.buildIndexTag}>{b.archetypeTag}</span>
                  </div>
                  <p>{b.tldr}</p>
                  <span className={styles.buildIndexFoot}>
                    Open build guide <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className={styles.blockSection}>
        <h2 className={styles.blockHeading}>
          Build Archetype Quick Comparison ({filtered.length})
        </h2>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th>Character</th>
                <th>Pack</th>
                <th>Archetype</th>
                <th>Core Weapons</th>
                <th>Primary Stat Focus</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.slug}>
                  <td>
                    <Link href={b.href} className={styles.backLink}>
                      {b.characterName}
                    </Link>
                  </td>
                  <td>{b.pack}</td>
                  <td>{b.archetypeTag}</td>
                  <td>{b.coreWeapons}</td>
                  <td>{b.statFocus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
