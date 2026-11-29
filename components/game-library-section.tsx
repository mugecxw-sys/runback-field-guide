'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Search, X } from 'lucide-react';
import styles from './homepage-prototype.module.css';

export type HomeGameLibraryItem = {
  slug: string;
  title: string;
  type: string;
  coverSrc: string;
  metaText: string;
  searchKeywords: string;
};

const DEFAULT_VISIBLE_GAMES = 9;

export function GameLibrarySection({ games }: { games: HomeGameLibraryItem[] }) {
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();
  const tokens = trimmedQuery.toLowerCase().split(/\s+/).filter(Boolean);
  const isFiltering = tokens.length > 0;

  const matchingGames = isFiltering
    ? games.filter((game) => tokens.every((token) => game.searchKeywords.includes(token)))
    : games;
  const visibleGames = isFiltering ? matchingGames : matchingGames.slice(0, DEFAULT_VISIBLE_GAMES);

  return (
    <section id="game-library" className={styles.section} aria-labelledby="library-title">
      <div className={styles.sectionHeading}>
        <div className={styles.libraryHeadingText}>
          <p className={styles.kicker}>FIND YOUR GAME</p>
          <h2 id="library-title">Game Library</h2>
          <p className={styles.libraryIntro}>Choose a game and find builds, mechanics, bosses, and reference guides.</p>
        </div>

        <div className={styles.librarySearchWrap}>
          <label htmlFor="game-library-search" className={styles.srOnly}>
            Search Game Library
          </label>
          <div className={styles.librarySearchBox}>
            <Search size={16} aria-hidden="true" className={styles.librarySearchIcon} />
            <input
              id="game-library-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search games or genres..."
              className={styles.librarySearchInput}
              autoComplete="off"
              spellCheck={false}
            />
            {isFiltering && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear game search"
                className={styles.librarySearchClear}
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>
          <output htmlFor="game-library-search" className={styles.librarySearchHint}>
            {isFiltering
              ? `${matchingGames.length} ${matchingGames.length === 1 ? 'game' : 'games'} found across ${games.length} titles`
              : `Showing ${visibleGames.length} newest of ${games.length} games · Search to filter all`}
          </output>
        </div>
      </div>

      {visibleGames.length > 0 ? (
        <div className={styles.gameGrid}>
          {visibleGames.map((game) => (
            <a href={`/games/${game.slug}`} key={game.slug} className={styles.gameCard}>
              <div className={styles.cover}>
                <Image
                  src={game.coverSrc}
                  alt={`${game.title} cover`}
                  width={460}
                  height={215}
                  loading="lazy"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  unoptimized
                />
              </div>
              <div className={styles.gameInfo}>
                <h3>{game.title}</h3>
                <p>{game.type}</p>
                <div className={styles.gameMeta}>{game.metaText}</div>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className={styles.libraryEmptyState}>
          <p className={styles.libraryEmptyTitle}>No games matched &ldquo;{trimmedQuery}&rdquo;</p>
          <p className={styles.libraryEmptyText}>Try another game title, genre, or keyword, or search across individual guides.</p>
          <div className={styles.libraryEmptyActions}>
            <button type="button" onClick={() => setQuery('')} className={styles.libraryResetBtn}>
              Reset filter
            </button>
            <a href={`/search?q=${encodeURIComponent(trimmedQuery)}`} className={styles.librarySearchAllLink}>
              Search all guides <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
