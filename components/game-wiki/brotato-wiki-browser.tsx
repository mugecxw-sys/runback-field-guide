'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { getBrotatoWikiIcon } from '@/lib/brotato-image-manifest';
import type { BrotatoWikiCard, BrotatoWikiCategory } from './brotato-config';
import styles from './brotato-wiki.module.css';

const PAGE_SIZE = 36;

function monogramOf(name: string): string {
  const letters = name
    .replace(/[^A-Za-z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');
  return letters || 'BR';
}

function EntryCard({ card }: { card: BrotatoWikiCard }) {
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [clipped, setClipped] = useState(false);

  const iconAsset = getBrotatoWikiIcon(card.icon ?? undefined);

  useEffect(() => {
    const node = summaryRef.current;
    if (!node || expanded) return;

    const measure = () => {
      setClipped(node.scrollHeight > node.clientHeight + 2);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [expanded, card.summary]);

  return (
    <article
      className={
        expanded
          ? `${styles.entryCard} ${styles.entryCardExpanded}`
          : styles.entryCard
      }
      aria-label={card.name}
    >
      <div className={styles.cardVisual}>
        {iconAsset ? (
          <div className={styles.iconFrame}>
            <Image
              src={iconAsset.src}
              alt=""
              width={64}
              height={64}
              unoptimized
              className={styles.cardIcon}
            />
          </div>
        ) : (
          <div className={styles.emblemBadge} aria-hidden="true">
            <span className={styles.emblemTop}>
              {card.emblem?.top ?? monogramOf(card.name)}
            </span>
            {card.emblem?.bottom && (
              <span className={styles.emblemBottom}>{card.emblem.bottom}</span>
            )}
          </div>
        )}
        {card.badge && (
          <span className={styles.cardBadge} title={card.badge}>
            {card.badge}
          </span>
        )}
      </div>

      <div className={styles.cardCopy}>
        <h3 className={styles.cardTitle} title={card.name}>
          {card.name}
        </h3>
        {card.subtitle && (
          <p className={styles.cardSubtitle} title={card.subtitle}>
            {card.subtitle}
          </p>
        )}
        <p
          ref={summaryRef}
          className={
            expanded ? styles.cardSummaryExpanded : styles.cardSummary
          }
        >
          {card.summary}
        </p>
        <div className={styles.cardFooter}>
          {card.tags && card.tags.length > 0 ? (
            <ul className={styles.tagList} aria-label={`Tags for ${card.name}`}>
              {card.tags.map((tag) => (
                <li key={tag} title={tag}>
                  {tag}
                </li>
              ))}
            </ul>
          ) : (
            <span />
          )}
          {card.actionHref && card.actionLabel && !(clipped || expanded) && (
            <Link className={styles.cardActionLink} href={card.actionHref}>
              {card.actionLabel} →
            </Link>
          )}
          {(clipped || expanded) && (
            <button
              type="button"
              className={styles.expandButton}
              aria-expanded={expanded}
              onClick={() => setExpanded((current) => !current)}
            >
              {expanded ? 'Show less' : 'Show more'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

const subscribeNoop = () => () => {};
const readUrlSource = () =>
  typeof window === 'undefined'
    ? ''
    : (new URLSearchParams(window.location.search).get('source') ?? '');
const readServerSource = () => '';

export function BrotatoWikiBrowser({
  category,
  entries,
}: {
  category: BrotatoWikiCategory;
  entries: BrotatoWikiCard[];
}) {
  const urlSource = useSyncExternalStore(
    subscribeNoop,
    readUrlSource,
    readServerSource,
  );
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [page, setPage] = useState(0);

  const filterBuckets = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of entries) {
      if (!entry.filterGroup) continue;
      counts.set(entry.filterGroup, (counts.get(entry.filterGroup) ?? 0) + 1);
    }
    if (counts.size < 2) return [];
    const tierOrder = ['Common', 'Uncommon', 'Rare', 'Legendary'];
    return Array.from(counts.entries())
      .sort(([a], [b]) => {
        const ai = tierOrder.indexOf(a);
        const bi = tierOrder.indexOf(b);
        if (ai !== -1 && bi !== -1) return ai - bi;
        return a.localeCompare(b);
      })
      .map(([label, count]) => ({ label, count }));
  }, [entries]);

  const sourceBuckets = useMemo(() => {
    if (!category.sourceFilterLabel) return [];
    const counts = new Map<string, number>();
    for (const entry of entries) {
      for (const src of entry.sources ?? []) {
        counts.set(src, (counts.get(src) ?? 0) + 1);
      }
    }
    if (counts.size < 2) return [];
    return Array.from(counts.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([label, count]) => ({ label, count }));
  }, [category.sourceFilterLabel, entries]);

  const activeSource =
    selectedSource ??
    (urlSource && sourceBuckets.some((b) => b.label === urlSource)
      ? urlSource
      : 'ALL');
  const activeFilter =
    selectedFilter ??
    (urlSource &&
    !sourceBuckets.some((b) => b.label === urlSource) &&
    filterBuckets.some((b) => b.label === urlSource)
      ? urlSource
      : 'ALL');

  const normalizedSearch = search.trim().toLowerCase();

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      if (activeFilter !== 'ALL' && entry.filterGroup !== activeFilter) {
        return false;
      }
      if (
        activeSource !== 'ALL' &&
        !(entry.sources ?? []).includes(activeSource)
      ) {
        return false;
      }
      if (!normalizedSearch) return true;
      return [
        entry.name,
        entry.badge,
        entry.subtitle,
        entry.summary,
        ...(entry.tags ?? []),
        ...(entry.sources ?? []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(normalizedSearch);
    });
  }, [activeFilter, activeSource, entries, normalizedSearch]);

  const pageCount = Math.ceil(filteredEntries.length / PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(0, pageCount - 1));
  const firstVisible = currentPage * PAGE_SIZE;
  const shownEntries = filteredEntries.slice(
    firstVisible,
    firstVisible + PAGE_SIZE,
  );
  const totalPages = Math.max(pageCount, 1);

  return (
    <div className={styles.browser}>
      <div className={styles.controls}>
        <label className={styles.searchField}>
          <span>Search {category.label}</span>
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(0);
            }}
            placeholder={`Filter ${category.label.toLowerCase()} by name, stat, class, or effect...`}
          />
        </label>
        <p className={styles.resultCount} aria-live="polite">
          {filteredEntries.length > 0
            ? `Showing ${firstVisible + 1} to ${Math.min(
                firstVisible + PAGE_SIZE,
                filteredEntries.length,
              )} of ${filteredEntries.length.toLocaleString('en-US')}`
            : '0 results'}
        </p>
      </div>

      {filterBuckets.length > 0 && (
        <fieldset className={styles.filters}>
          <legend>{category.filterLabel ?? 'Filter entries'}</legend>
          <button
            type="button"
            aria-pressed={activeFilter === 'ALL'}
            className={
              activeFilter === 'ALL'
                ? `${styles.filterButton} ${styles.filterButtonActive}`
                : styles.filterButton
            }
            onClick={() => {
              setSelectedFilter('ALL');
              setPage(0);
            }}
          >
            All <span>{entries.length}</span>
          </button>
          {filterBuckets.map(({ label, count }) => (
            <button
              key={label}
              type="button"
              aria-pressed={activeFilter === label}
              className={
                activeFilter === label
                  ? `${styles.filterButton} ${styles.filterButtonActive}`
                  : styles.filterButton
              }
              onClick={() => {
                setSelectedFilter(label);
                setPage(0);
              }}
            >
              {label} <span>{count}</span>
            </button>
          ))}
        </fieldset>
      )}

      {sourceBuckets.length > 0 && (
        <fieldset className={styles.filters}>
          <legend>{category.sourceFilterLabel}</legend>
          <button
            type="button"
            aria-pressed={activeSource === 'ALL'}
            className={
              activeSource === 'ALL'
                ? `${styles.filterButton} ${styles.filterButtonActive}`
                : styles.filterButton
            }
            onClick={() => {
              setSelectedSource('ALL');
              setPage(0);
            }}
          >
            All <span>{entries.length}</span>
          </button>
          {sourceBuckets.map(({ label, count }) => (
            <button
              key={label}
              type="button"
              aria-pressed={activeSource === label}
              className={
                activeSource === label
                  ? `${styles.filterButton} ${styles.filterButtonActive}`
                  : styles.filterButton
              }
              onClick={() => {
                setSelectedSource(label);
                setPage(0);
              }}
            >
              {label} <span>{count}</span>
            </button>
          ))}
        </fieldset>
      )}

      {filteredEntries.length === 0 ? (
        <p className={styles.emptyState}>
          No entries match your current filter.
        </p>
      ) : (
        <div className={styles.cardGrid}>
          {shownEntries.map((card) => (
            <EntryCard key={card.slug} card={card} />
          ))}
        </div>
      )}

      {pageCount > 1 && (
        <nav className={styles.pager} aria-label={`${category.label} pages`}>
          <button
            type="button"
            disabled={currentPage === 0}
            onClick={() => setPage((current) => Math.max(0, current - 1))}
          >
            Previous
          </button>
          <span>
            Page {currentPage + 1} of {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage >= totalPages - 1}
            onClick={() =>
              setPage((current) => Math.min(totalPages - 1, current + 1))
            }
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
