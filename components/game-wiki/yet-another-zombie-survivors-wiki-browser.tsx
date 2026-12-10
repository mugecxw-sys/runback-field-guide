'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { getYazsWikiIcon } from '@/lib/yet-another-zombie-survivors-image-manifest';
import type {
  YazsWikiCard,
  YazsWikiCategory,
} from './yet-another-zombie-survivors-config';
import styles from './yet-another-zombie-survivors-wiki.module.css';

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
  return letters || 'YZ';
}

function EntryCard({ card }: { card: YazsWikiCard }) {
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [clipped, setClipped] = useState(false);

  const iconAsset = getYazsWikiIcon(card.icon);

  useEffect(() => {
    const node = summaryRef.current;
    if (!node || expanded) return;
    const measure = () => setClipped(node.scrollHeight > node.clientHeight + 2);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [expanded, card.summary]);

  return (
    <article className={styles.entryCard} aria-label={card.name}>
      <div className={styles.cardVisual}>
        {iconAsset ? (
          <div className={styles.iconFrame}>
            <Image
              src={iconAsset.src}
              alt=""
              width={48}
              height={48}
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
            expanded
              ? `${styles.cardSummary} ${styles.cardSummaryExpanded}`
              : styles.cardSummary
          }
        >
          {card.summary}
        </p>
        {(clipped || expanded) && (
          <button
            type="button"
            className={styles.expandBtn}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
        {card.tags && card.tags.length > 0 && (
          <div className={styles.tagRow}>
            {card.tags.slice(0, 5).map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        )}
        {card.actionHref && card.actionLabel && (
          <a className={styles.actionLink} href={card.actionHref}>
            {card.actionLabel} →
          </a>
        )}
      </div>
    </article>
  );
}

export function YazsWikiBrowser({
  category,
  entries,
}: {
  category: YazsWikiCategory;
  entries: YazsWikiCard[];
}) {
  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState('All');
  const [activeSource, setActiveSource] = useState('All');
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get('q');
    const gParam = params.get('group');
    if (!qParam && !gParam) return;
    const raf = window.requestAnimationFrame(() => {
      if (qParam) setQuery(qParam);
      if (gParam) setActiveGroup(gParam);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const groupCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of entries) {
      if (item.filterGroup) {
        map.set(item.filterGroup, (map.get(item.filterGroup) ?? 0) + 1);
      }
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }, [entries]);

  const sourceCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of entries) {
      for (const src of item.sources ?? []) {
        map.set(src, (map.get(src) ?? 0) + 1);
      }
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }, [entries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      if (activeGroup !== 'All' && item.filterGroup !== activeGroup) {
        return false;
      }
      if (
        activeSource !== 'All' &&
        !(item.sources ?? []).includes(activeSource)
      ) {
        return false;
      }
      if (!q) return true;
      const hay = [
        item.name,
        item.subtitle,
        item.summary,
        item.badge,
        item.filterGroup,
        ...(item.tags ?? []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [entries, query, activeGroup, activeSource]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const hasFilters =
    query.trim() !== '' || activeGroup !== 'All' || activeSource !== 'All';

  const showSourceRow =
    sourceCounts.length > 1 &&
    category.sourceFilterLabel !== category.filterLabel;

  return (
    <div className={styles.browser}>
      <div className={styles.controls}>
        <div className={styles.searchRow}>
          <input
            type="search"
            className={styles.searchInput}
            placeholder={`Filter ${category.label.toLowerCase()} by name, survivor, effect, or tag...`}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            aria-label={`Search ${category.label}`}
          />
          <span className={styles.resultCount}>
            Showing {filtered.length.toLocaleString('en-US')} /{' '}
            {entries.length.toLocaleString('en-US')}
          </span>
          {hasFilters && (
            <button
              type="button"
              className={styles.resetBtn}
              onClick={() => {
                setQuery('');
                setActiveGroup('All');
                setActiveSource('All');
                setPage(1);
              }}
            >
              Reset
            </button>
          )}
        </div>

        {groupCounts.length > 1 && (
          <div className={styles.filterRow}>
            <span className={styles.filterLabel}>
              {category.filterLabel ?? 'Category'}:
            </span>
            <button
              type="button"
              className={
                activeGroup === 'All'
                  ? `${styles.filterChip} ${styles.filterChipActive}`
                  : styles.filterChip
              }
              onClick={() => {
                setActiveGroup('All');
                setPage(1);
              }}
            >
              All ({entries.length})
            </button>
            {groupCounts.map(([grp, cnt]) => (
              <button
                key={grp}
                type="button"
                className={
                  activeGroup === grp
                    ? `${styles.filterChip} ${styles.filterChipActive}`
                    : styles.filterChip
                }
                onClick={() => {
                  setActiveGroup(grp);
                  setPage(1);
                }}
              >
                {grp} ({cnt})
              </button>
            ))}
          </div>
        )}

        {showSourceRow && (
          <div className={styles.filterRow}>
            <span className={styles.filterLabel}>
              {category.sourceFilterLabel ?? 'Filter'}:
            </span>
            <button
              type="button"
              className={
                activeSource === 'All'
                  ? `${styles.filterChip} ${styles.filterChipActive}`
                  : styles.filterChip
              }
              onClick={() => {
                setActiveSource('All');
                setPage(1);
              }}
            >
              Any
            </button>
            {sourceCounts.map(([src, cnt]) => (
              <button
                key={src}
                type="button"
                className={
                  activeSource === src
                    ? `${styles.filterChip} ${styles.filterChipActive}`
                    : styles.filterChip
                }
                onClick={() => {
                  setActiveSource(src);
                  setPage(1);
                }}
              >
                {src} ({cnt})
              </button>
            ))}
          </div>
        )}
      </div>

      {pageItems.length === 0 ? (
        <div className={styles.emptyState}>
          No {category.label.toLowerCase()} matched the current filters.
        </div>
      ) : (
        <div className={styles.entryGrid}>
          {pageItems.map((card) => (
            <EntryCard key={card.slug} card={card} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav className={styles.pagination} aria-label="Pagination">
          <button
            type="button"
            className={styles.pageBtn}
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            ← Previous
          </button>
          <span className={styles.resultCount}>
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            className={styles.pageBtn}
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next →
          </button>
        </nav>
      )}
    </div>
  );
}
