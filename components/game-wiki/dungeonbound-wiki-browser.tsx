'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { DungeonboundWikiCategory } from './dungeonbound-config';
import { getDungeonboundWikiArt } from './dungeonbound-wiki-art';
import styles from './dungeonbound-hub.module.css';

const PAGE_SIZE = 36;

const slotLabels: Record<string, string> = {
  WEAPON: 'Weapons',
  HELMET: 'Helmets',
  CHEST: 'Chest',
  PANTS: 'Pants',
  SHIELD: 'Shields',
  NECKLACE: 'Necklaces',
  RING: 'Rings',
  EARRING: 'Earrings',
  TRINKET: 'Trinkets',
};

const slotOrder = Object.keys(slotLabels);

type ContentRecord = Record<string, unknown>;

type DataPayload = {
  entities?: ContentRecord[];
};

function asRecord(value: unknown): ContentRecord {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as ContentRecord)
    : {};
}

function firstText(...values: unknown[]): string {
  for (const value of values) {
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '';
}

function displayLabel(value: string): string {
  return value
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
}

function sourceDataOf(record: ContentRecord): ContentRecord {
  return asRecord(record.sourceData);
}

function recordName(record: ContentRecord): string {
  const source = sourceDataOf(record);
  return firstText(
    record.name,
    record.display_name,
    source.display_name,
    source.name_en,
    source.name,
    source.title,
    record.title,
    record.label,
    record.id,
    record.slug,
  );
}

function recordIcon(record: ContentRecord): string {
  const source = sourceDataOf(record);
  const value = firstText(record.icon, source.icon);
  return value.startsWith('/images/') ? value : '';
}

function recordRarity(record: ContentRecord): string {
  const source = sourceDataOf(record);
  return firstText(record.rarity, source.rarity);
}

function recordCategory(record: ContentRecord): string {
  const source = sourceDataOf(record);
  return firstText(
    record.category,
    source.slot,
    source.category,
    source.type,
    source.band,
  );
}

function recordSlot(record: ContentRecord): string {
  const source = sourceDataOf(record);
  return firstText(record.category, source.slot).toUpperCase();
}

function recordTags(record: ContentRecord): string[] {
  const source = sourceDataOf(record);
  const tags = Array.isArray(record.tags)
    ? record.tags
    : Array.isArray(source.tags)
      ? source.tags
      : [];
  return tags.filter((tag): tag is string => typeof tag === 'string');
}

function recordSummary(record: ContentRecord, kind: string): string {
  if (kind === 'items') return firstText(record.description);

  const source = sourceDataOf(record);
  const directSummary = firstText(
    record.description,
    record.summary,
    record.effect,
    record.text,
    record.subtitle,
    source.description_en,
    source.description,
    source.ability_description,
    source.effect_description,
    source.text,
    source.effect,
    source.subtitle,
  );
  if (directSummary) return directSummary;

  const usefulFields = Object.entries(source).filter(([key, value]) => {
    if (
      /(^id$|_id$|^name|^icon|script|texture|source|version|note|_zh$|_en$|description|text|locator|file|line_|scale|value_parsed)/i.test(
        key,
      )
    ) {
      return false;
    }
    if (typeof value === 'number') return Number.isFinite(value) && value !== 0;
    if (typeof value === 'boolean') return value;
    return Array.isArray(value) && value.length > 0;
  });

  return usefulFields
    .slice(0, 3)
    .map(([key, value]) => {
      const displayedValue = Array.isArray(value)
        ? value.length + ' entries'
        : String(value);
      return displayLabel(key) + ': ' + displayedValue;
    })
    .join(' | ');
}

function recordShape(record: ContentRecord): string {
  const source = sourceDataOf(record);
  const direct = firstText(record.shape, source.shape);
  if (direct) return 'Grid ' + direct;

  const cells = source.shape_cells;
  if (!Array.isArray(cells) || cells.length === 0) return '';
  const coordinates = cells.filter(
    (cell): cell is number[] =>
      Array.isArray(cell) &&
      cell.length >= 2 &&
      typeof cell[0] === 'number' &&
      typeof cell[1] === 'number',
  );
  if (coordinates.length === 0) return '';

  const width = Math.max(...coordinates.map(([x]) => x)) + 1;
  const height = Math.max(...coordinates.map(([, y]) => y)) + 1;
  return 'Grid ' + width + 'x' + height;
}

function recordKey(record: ContentRecord, index: number): string {
  const id = typeof record.id === 'string' ? record.id : '';
  const slug = typeof record.slug === 'string' ? record.slug : '';
  return id || slug || 'record-' + index;
}

function CardDescription({ summary }: { summary: string }) {
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isClipped, setIsClipped] = useState(false);

  useEffect(() => {
    const description = descriptionRef.current;
    if (!description || isExpanded) return;

    function measure(element: HTMLParagraphElement) {
      setIsClipped(element.scrollHeight > element.clientHeight);
    }

    const observer = new ResizeObserver(() => measure(description));
    observer.observe(description);
    return () => observer.disconnect();
  }, [isExpanded, summary]);

  return (
    <>
      <p
        ref={descriptionRef}
        className={
          isExpanded ? styles.itemDescriptionExpanded : styles.itemDescription
        }
      >
        {summary}
      </p>
      {(isClipped || isExpanded) && (
        <button
          type="button"
          className={styles.itemExpandButton}
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </>
  );
}

export function DungeonboundWikiBrowser({
  category,
}: {
  category: DungeonboundWikiCategory;
}) {
  const { kind, file, label } = category;
  const [records, setRecords] = useState<ContentRecord[]>([]);
  const [search, setSearch] = useState('');
  const [activeSlot, setActiveSlot] = useState('ALL');
  const [page, setPage] = useState(0);
  const [loadingRecords, setLoadingRecords] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadDataset() {
      try {
        const response = await fetch('/data/' + file, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('Could not load this content group.');
        const payload = (await response.json()) as DataPayload;
        setRecords(Array.isArray(payload.entities) ? payload.entities : []);
      } catch (cause) {
        if (!controller.signal.aborted) {
          setError(
            cause instanceof Error
              ? cause.message
              : 'Could not load this content group.',
          );
          setRecords([]);
        }
      } finally {
        if (!controller.signal.aborted) setLoadingRecords(false);
      }
    }

    void loadDataset();
    return () => controller.abort();
  }, [file]);

  const itemSlotCounts = useMemo(() => {
    if (kind !== 'items') return [];
    const counts = new Map<string, number>();
    for (const record of records) {
      const slot = recordSlot(record) || 'OTHER';
      counts.set(slot, (counts.get(slot) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .sort(([a], [b]) => {
        const aOrder = slotOrder.indexOf(a);
        const bOrder = slotOrder.indexOf(b);
        return (
          (aOrder < 0 ? slotOrder.length : aOrder) -
          (bOrder < 0 ? slotOrder.length : bOrder)
        );
      })
      .map(([id, count]) => ({
        id,
        label: slotLabels[id] ?? displayLabel(id),
        count,
      }));
  }, [records, kind]);

  const normalizedSearch = search.trim().toLocaleLowerCase();
  const filteredRecords = useMemo(
    () =>
      records.filter((record) => {
        if (
          kind === 'items' &&
          activeSlot !== 'ALL' &&
          (recordSlot(record) || 'OTHER') !== activeSlot
        ) {
          return false;
        }
        if (!normalizedSearch) return true;
        return [
          recordName(record),
          recordSummary(record, kind),
          recordRarity(record),
          displayLabel(recordCategory(record)),
          recordShape(record),
          ...recordTags(record),
        ]
          .join(' ')
          .toLocaleLowerCase()
          .includes(normalizedSearch);
      }),
    [activeSlot, normalizedSearch, records, kind],
  );

  const pageCount = Math.ceil(filteredRecords.length / PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(0, pageCount - 1));
  const firstVisible = currentPage * PAGE_SIZE;
  const shownRecords = filteredRecords.slice(
    firstVisible,
    firstVisible + PAGE_SIZE,
  );
  const totalPages = Math.max(pageCount, 1);

  return (
    <div className={styles.itemBrowser}>
      {records.some(
        (record) => record.iconSource === 'wiki-badge' || !recordIcon(record),
      ) && (
        <p className={styles.itemResultCount}>
          Some entries use Wiki illustrations or badges.
        </p>
      )}
      <label className={styles.itemSearch}>
        <span>Search {label.toLowerCase()}</span>
        <input
          type="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(0);
          }}
          placeholder="Name, effect, rarity, or tag"
        />
      </label>

      {kind === 'items' && itemSlotCounts.length > 0 && (
        <fieldset className={styles.itemFilters}>
          <legend>Filter items by equipment slot</legend>
          <button
            type="button"
            aria-pressed={activeSlot === 'ALL'}
            className={activeSlot === 'ALL' ? styles.itemFilterActive : ''}
            onClick={() => {
              setActiveSlot('ALL');
              setPage(0);
            }}
          >
            All <span>{records.length}</span>
          </button>
          {itemSlotCounts.map(({ id, label, count }) => (
            <button
              key={id}
              type="button"
              aria-pressed={activeSlot === id}
              className={activeSlot === id ? styles.itemFilterActive : ''}
              onClick={() => {
                setActiveSlot(id);
                setPage(0);
              }}
            >
              {label} <span>{count}</span>
            </button>
          ))}
        </fieldset>
      )}

      {error && (
        <p className={styles.itemError} role="alert">
          {error}
        </p>
      )}

      <p className={styles.itemResultCount} aria-live="polite">
        {loadingRecords
          ? 'Loading records...'
          : filteredRecords.length > 0
            ? 'Showing ' +
              (firstVisible + 1) +
              ' to ' +
              Math.min(firstVisible + PAGE_SIZE, filteredRecords.length) +
              ' of ' +
              filteredRecords.length.toLocaleString()
            : '0 results'}
      </p>

      {loadingRecords ? (
        <p className={styles.itemEmptyState}>Loading records...</p>
      ) : filteredRecords.length === 0 ? (
        <p className={styles.itemEmptyState}>
          {error
            ? 'This content group could not be loaded.'
            : 'No matching records.'}
        </p>
      ) : (
        <div className={styles.itemGrid}>
          {shownRecords.map((record, index) => {
            const key = recordKey(record, firstVisible + index);
            const name = recordName(record);
            const gameIcon = recordIcon(record);
            const rarity = recordRarity(record);
            const category = recordCategory(record);
            const shape = recordShape(record);
            const summary = recordSummary(record, kind);
            const isItemPlaceholder = kind === 'items' && !summary;
            const tags = recordTags(record);
            const icon =
              gameIcon ||
              getDungeonboundWikiArt(kind, firstText(record.slug), category);
            const iconLabel =
              record.iconSource === 'wiki-badge'
                ? 'Wiki badge'
                : !gameIcon
                  ? 'Wiki illustration'
                  : '';

            return (
              <article key={key} className={styles.itemCard} aria-label={name}>
                <div className={styles.itemVisual}>
                  {icon ? (
                    <Image
                      src={icon}
                      alt={iconLabel}
                      title={iconLabel || undefined}
                      width={52}
                      height={52}
                      unoptimized
                      className={styles.itemIcon}
                    />
                  ) : kind === 'name-tags' ? (
                    <span
                      className={styles.itemLetterBadge}
                      title="Wiki badge"
                      aria-hidden="true"
                    >
                      {name
                        .split(/\s+/)
                        .slice(0, 3)
                        .map((word) => word[0])
                        .join('')}
                    </span>
                  ) : (
                    <span className={styles.itemIconPlaceholder}>No icon</span>
                  )}
                  {!isItemPlaceholder && rarity && (
                    <span className={styles.itemRarity}>
                      {displayLabel(rarity)}
                    </span>
                  )}
                </div>
                <div className={styles.itemCopy}>
                  <div className={styles.itemHeading}>
                    <h3 title={name}>{name || 'Unnamed record'}</h3>
                  </div>
                  {!isItemPlaceholder && (category || shape) && (
                    <p className={styles.itemCategory}>
                      {category && <span>{displayLabel(category)}</span>}
                      {shape && <span>{shape}</span>}
                    </p>
                  )}
                  {summary && <CardDescription summary={summary} />}
                  {!isItemPlaceholder && tags.length > 0 && (
                    <ul
                      className={styles.itemTags}
                      aria-label={'Tags for ' + name}
                    >
                      {tags.map((tag) => (
                        <li key={tag}>{displayLabel(tag)}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {!loadingRecords && pageCount > 1 && (
        <nav className={styles.itemPager} aria-label="Database pages">
          <button
            type="button"
            disabled={currentPage === 0}
            onClick={() => {
              setPage((current) => Math.max(0, current - 1));
            }}
          >
            Previous
          </button>
          <span>
            Page {currentPage + 1} of {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage >= totalPages - 1}
            onClick={() => {
              setPage((current) => Math.min(totalPages - 1, current + 1));
            }}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
