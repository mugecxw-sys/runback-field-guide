'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { qualityStars } from '@/lib/cult-of-the-lamb-text';
import iconStyles from './cult-of-the-lamb-icons.module.css';
import styles from './cult-of-the-lamb-database-grid.module.css';

export type DatabaseCost = { name: string; slug: string; quantity: number | null };

export type DatabaseCard = {
  slug: string;
  name: string;
  description: string;
  category?: string;
  icon?: string;
  costs?: DatabaseCost[];
  /** 有 costs 时的标题：建筑是 Build cost，料理是 Recipe */
  costsLabel?: string;
  /** 武器阶级（1 起） */
  tier?: number;
  /** 料理等级 0-4 */
  quality?: number;
};

const PAGE_SIZE = 36;
const A_Z = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const initialOf = (name: string) => {
  const ch = name.trim().charAt(0).toUpperCase();
  return /[A-Z]/.test(ch) ? ch : '#';
};

const formatCosts = (costs: DatabaseCost[]) =>
  costs
    .map((cost) => `${cost.quantity === null ? '' : `${cost.quantity} `}${cost.name}`.trim())
    .join(' · ');

function EntryCard({ kind, card }: { kind: string; card: DatabaseCard }) {
  const [open, setOpen] = useState(false);
  const [overflow, setOverflow] = useState(false);
  const cardRef = useRef<HTMLElement | null>(null);

  // 只在收起状态量：收起时若内容高过容器，才需要 More
  useEffect(() => {
    if (open) return;
    const node = cardRef.current;
    if (!node) return;
    const clamped = Array.from(node.querySelectorAll<HTMLElement>('[data-clamp]'));
    setOverflow(
      clamped.some((item) => item.scrollHeight > item.clientHeight + 1 || item.scrollWidth > item.clientWidth + 1),
    );
  }, [open, card.description, card.costs]);

  return (
    <article ref={cardRef} className={`${styles.card} ${open ? styles.cardOpen : ''}`}>
      <div className={styles.cardRow}>
        <div className={styles.cardText}>
          <h3 className={styles.cardName}>
            <a href={`/games/cult-of-the-lamb/${kind}/${card.slug}`}>{card.name}</a>
          </h3>
          {(card.category || card.tier || card.quality !== undefined) && (
            <p className={styles.cardCat}>
              {card.category}
              {card.tier ? `${card.category ? ' · ' : ''}Tier ${card.tier}` : ''}
              {card.quality !== undefined && (
                <span className={styles.cardQuality} aria-label={`Meal quality ${card.quality} of 4`}>
                  {qualityStars(card.quality)}
                </span>
              )}
            </p>
          )}
          <p data-clamp className={open ? styles.cardDescOpen : styles.cardDesc}>
            {card.description}
          </p>
          {card.costs && card.costs.length > 0 && (
            <p data-clamp className={open ? styles.cardCostOpen : styles.cardCost}>
              <span className={styles.costLabel}>{card.costsLabel ?? 'Cost'}</span>
              <span className={styles.costList}>{formatCosts(card.costs)}</span>
            </p>
          )}
        </div>
        <div className={styles.cardIcon} aria-hidden="true">
          {card.icon ? (
            <Image
              unoptimized
              src={card.icon}
              alt=""
              width={64}
              height={64}
              className={`${styles.cardIconImg} ${kind === 'traits' ? iconStyles.invertOnLight : ''}`}
            />
          ) : (
            <span className={styles.cardIconEmpty}>—</span>
          )}
        </div>
      </div>
      <div className={styles.cardFooter}>
        {overflow && (
          <button
            type="button"
            className={styles.cardToggle}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
          >
            {open ? 'Less' : 'More'}
          </button>
        )}
      </div>
    </article>
  );
}

export function CultOfTheLambDatabaseGrid({
  kind,
  label,
  cards,
}: {
  kind: string;
  label: string;
  cards: DatabaseCard[];
}) {
  const [query, setQuery] = useState('');
  const [letter, setLetter] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const letters = useMemo(() => {
    const set = new Set(cards.map((card) => initialOf(card.name)));
    return new Set(A_Z.filter((ch) => set.has(ch)).concat(set.has('#') ? ['#'] : []));
  }, [cards]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((card) => {
      if (letter && initialOf(card.name) !== letter) return false;
      if (!q) return true;
      return card.name.toLowerCase().includes(q) || card.description.toLowerCase().includes(q);
    });
  }, [cards, query, letter]);

  const visible = filtered.slice(0, limit);
  const remaining = filtered.length - visible.length;
  const resetPaging = () => setLimit(PAGE_SIZE);

  return (
    <section aria-label={`${label} filter`}>
      <div className={styles.toolbar}>
        <label className={styles.search}>
          <span className={styles.searchLabel}>Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              resetPaging();
            }}
            placeholder={`Search ${label.toLowerCase()} by name or effect…`}
            className={styles.searchInput}
          />
        </label>
        <p className={styles.count} aria-live="polite">
          {filtered.length} of {cards.length}
        </p>
      </div>

      <fieldset className={styles.abc}>
        <legend className="sr-only">Filter by first letter</legend>
        <button
          type="button"
          className={`${styles.abcItem} ${letter === null ? styles.abcActive : ''}`}
          onClick={() => {
            setLetter(null);
            resetPaging();
          }}
          aria-pressed={letter === null}
        >
          All
        </button>
        {A_Z.map((ch) => {
          const enabled = letters.has(ch);
          return (
            <button
              key={ch}
              type="button"
              disabled={!enabled}
              className={`${styles.abcItem} ${letter === ch ? styles.abcActive : ''}`}
              onClick={() => {
                setLetter(ch);
                resetPaging();
              }}
              aria-pressed={letter === ch}
            >
              {ch}
            </button>
          );
        })}
      </fieldset>

      {visible.length === 0 ? (
        <p className={styles.empty}>Nothing matches “{query}”. Clear the search to see all {cards.length} entries.</p>
      ) : (
        <div className={styles.grid}>
          {visible.map((card) => (
            <EntryCard key={card.slug} kind={kind} card={card} />
          ))}
        </div>
      )}

      {remaining > 0 && (
        <button type="button" className={styles.moreButton} onClick={() => setLimit(limit + PAGE_SIZE * 2)}>
          Show {Math.min(remaining, PAGE_SIZE * 2)} more
        </button>
      )}
    </section>
  );
}
