'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import type { NineKingsBoard, NineKingsEntity } from '@/lib/9-kings-databases';
import { getNineKingsIconAsset } from '@/lib/9-kings-image-manifest';
import styles from './9-kings-database-grid.module.css';

const PAGE_SIZE = 36;

function pickPrimaryStats(board: NineKingsBoard, entity: NineKingsEntity): Array<[string, number]> {
  if (!entity.stats) return [];
  const entries = Object.entries(entity.stats);
  const priorityOrder = [
    'hp',
    'kingdomLives',
    'damage',
    'dps',
    'unitCount',
    'xpMultiplier',
    'waveHpPercent',
    'waveDamagePercent',
    'maxRank',
    'maxTakes',
    'triggerYear',
    'poolSize',
    'deckCardCount',
    'baseCardCost',
  ];
  return entries
    .sort((a, b) => {
      const ia = priorityOrder.indexOf(a[0]);
      const ib = priorityOrder.indexOf(b[0]);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a[0].localeCompare(b[0]);
    })
    .slice(0, 3);
}

function formatStatValue(key: string, val: number): string {
  if (/percent/i.test(key)) return `${val}%`;
  if (/multiplier/i.test(key) && key !== 'enemyTroopMultiplier') return `${val}×`;
  return String(val);
}

export function NineKingsDatabaseGrid({ board }: { board: NineKingsBoard }) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedKing, setSelectedKing] = useState('All Kings');
  const [sortAlpha, setSortAlpha] = useState(board.kind !== 'difficulties' && board.kind !== 'achievements');
  const [page, setPage] = useState(1);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(board.entities.map((e) => e.category).filter((c): c is string => Boolean(c))),
    ).sort((a, b) => a.localeCompare(b));
    return ['All', ...unique];
  }, [board.entities]);

  const ownerKings = useMemo(() => {
    const set = new Set<string>();
    for (const e of board.entities) {
      for (const owner of e.kingOwners ?? []) {
        set.add(owner);
      }
    }
    const list = Array.from(set).sort((a, b) => a.localeCompare(b));
    return list.length > 0 ? ['All Kings', ...list] : [];
  }, [board.entities]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = board.entities.filter((e) => {
      if (selectedCategory !== 'All' && e.category !== selectedCategory) return false;
      if (selectedKing !== 'All Kings' && !(e.kingOwners ?? []).includes(selectedKing)) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        (e.category ?? '').toLowerCase().includes(q) ||
        (e.kingOwners ?? []).some((k) => k.toLowerCase().includes(q))
      );
    });
    if (sortAlpha) {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [board.entities, query, selectedCategory, selectedKing, sortAlpha]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className={styles.gridRoot}>
      <div className={styles.controlsBar}>
        <div className={styles.searchRow}>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder={`Filter ${board.label.toLowerCase()} by name, effect, or king...`}
            aria-label={`Search ${board.label}`}
            className={styles.searchInput}
          />

          {ownerKings.length > 0 && (
            <select
              value={selectedKing}
              onChange={(e) => {
                setSelectedKing(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by King"
              className={styles.selectBox}
            >
              {ownerKings.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={() => {
              setSortAlpha((v) => !v);
              setPage(1);
            }}
            className={styles.sortBtn}
          >
            Sort: {sortAlpha ? 'A → Z' : 'In-Game Order'}
          </button>
        </div>

        {categories.length > 2 && (
          <fieldset className={styles.filterPills} aria-label="Category filter">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setPage(1);
                }}
                className={`${styles.pill} ${selectedCategory === cat ? styles.pillActive : ''}`}
              >
                {cat}
              </button>
            ))}
          </fieldset>
        )}
      </div>

      <div className={styles.statusRow}>
        <span>
          Showing {visible.length} of {filtered.length} entries ({board.count} total)
        </span>
        {totalPages > 1 && (
          <span>
            Page {currentPage} / {totalPages}
          </span>
        )}
      </div>

      <div className={styles.cardsGrid}>
        {visible.map((entity) => {
          const iconAsset = getNineKingsIconAsset(entity.icon, `${entity.name} sprite`);
          const previewCardAsset = getNineKingsIconAsset(entity.previewCard, `${entity.name} card`);
          const statChips = pickPrimaryStats(board, entity);

          return (
            <a
              key={entity.slug}
              href={`/games/9-kings/${board.kind}/${entity.slug}`}
              className={styles.entityCard}
            >
              <div>
                {board.kind === 'cards' && iconAsset && (
                  <div className={styles.cardMediaStage} style={{ marginBottom: 12 }}>
                    <Image
                      src={iconAsset.src}
                      alt={iconAsset.alt}
                      width={iconAsset.width}
                      height={iconAsset.height}
                      className={styles.pixelArtContain}
                      unoptimized
                    />
                  </div>
                )}

                {board.kind === 'kings' && (
                  <div className={styles.kingMediaRow} style={{ marginBottom: 12 }}>
                    {previewCardAsset && (
                      <div className={styles.tallMediaStage}>
                        <Image
                          src={previewCardAsset.src}
                          alt={previewCardAsset.alt}
                          width={previewCardAsset.width}
                          height={previewCardAsset.height}
                          className={styles.pixelArtContain}
                          unoptimized
                        />
                      </div>
                    )}
                    <div style={{ minWidth: 0, flex: 1 }}>
                      {iconAsset && (
                        <Image
                          src={iconAsset.src}
                          alt={iconAsset.alt}
                          width={iconAsset.width}
                          height={iconAsset.height}
                          className={styles.pixelArtScaled}
                          style={{ width: 42, height: 42, marginBottom: 8 }}
                          unoptimized
                        />
                      )}
                      <h2 className={styles.entityTitle}>{entity.name}</h2>
                      <div className={styles.entityMetaLine}>
                        {entity.castle && <span>Castle: {entity.castle.name}</span>}
                        {entity.boss && <span>Boss: {entity.boss.stats.hp} HP</span>}
                      </div>
                    </div>
                  </div>
                )}

                {board.kind === 'merchants' && iconAsset && (
                  <div className={styles.kingMediaRow} style={{ marginBottom: 12 }}>
                    <div className={styles.tallMediaStage}>
                      <Image
                        src={iconAsset.src}
                        alt={iconAsset.alt}
                        width={iconAsset.width}
                        height={iconAsset.height}
                        className={styles.pixelArtContain}
                        unoptimized
                      />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <h2 className={styles.entityTitle}>{entity.name}</h2>
                      <div className={styles.entityMetaLine}>
                        <span>{entity.category}</span>
                      </div>
                      <p className={styles.entityDesc}>{entity.description}</p>
                    </div>
                  </div>
                )}

                {(board.kind === 'perks' || board.kind === 'decrees' || board.kind === 'prophecies') && (
                  <div className={styles.compactSpriteRow} style={{ marginBottom: 8 }}>
                    {iconAsset && (
                      <div className={styles.compactSpriteStage}>
                        <Image
                          src={iconAsset.src}
                          alt={iconAsset.alt}
                          width={iconAsset.width}
                          height={iconAsset.height}
                          className={styles.pixelArtContain}
                          unoptimized
                        />
                      </div>
                    )}
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <h2 className={styles.entityTitle}>{entity.name}</h2>
                      <div className={styles.entityMetaLine}>
                        {entity.category && <span>{entity.category}</span>}
                        {entity.family && <span>· {entity.family}</span>}
                      </div>
                    </div>
                  </div>
                )}

                {(board.kind === 'difficulties' || board.kind === 'achievements') && (
                  <div className={styles.compactSpriteRow} style={{ marginBottom: 8 }}>
                    <div className={styles.ordinalBadge} aria-hidden="true">
                      #{entity.stats?.rank ?? entity.stats?.order ?? '•'}
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <h2 className={styles.entityTitle}>{entity.name}</h2>
                      <div className={styles.entityMetaLine}>
                        {entity.category && <span>{entity.category}</span>}
                      </div>
                    </div>
                  </div>
                )}

                {board.kind !== 'kings' &&
                  board.kind !== 'merchants' &&
                  board.kind !== 'perks' &&
                  board.kind !== 'decrees' &&
                  board.kind !== 'prophecies' &&
                  board.kind !== 'difficulties' &&
                  board.kind !== 'achievements' && (
                    <>
                      <h2 className={styles.entityTitle}>{entity.name}</h2>
                      <div className={styles.entityMetaLine}>
                        {entity.rarity && <span>{entity.rarity}</span>}
                        {entity.cardType && <span>· {entity.cardType}</span>}
                        {entity.family && <span>· {entity.family}</span>}
                      </div>
                    </>
                  )}

                {board.kind !== 'merchants' && <p className={styles.entityDesc}>{entity.description}</p>}
              </div>

              {statChips.length > 0 && (
                <div className={styles.statsChips}>
                  {statChips.map(([k, v]) => (
                    <span key={k} className={styles.statChip}>
                      {board.statLabels[k] ?? k}: <strong>{formatStatValue(k, v)}</strong>
                    </span>
                  ))}
                </div>
              )}
            </a>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className={styles.sortBtn}
          >
            ← Prev
          </button>
          <span style={{ fontSize: 13, color: 'var(--nk-grid-muted)' }}>
            Page {currentPage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className={styles.sortBtn}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
