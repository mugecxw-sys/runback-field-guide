'use client';

import Image from 'next/image';
import { useId, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import styles from './homepage-prototype.module.css';

export type HomeGameCard = {
  slug: string;
  title: string;
  subtitle: string;
  meta: string;
  cover: string;
};

const PAGE_SIZE = 8;
const MAX_SUGGESTIONS = 6;

// "hades" -> Hades II, "repo" -> R.E.P.O., "void breaker" -> VOID/BREAKER.
const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '');

export function HomeGameCardLink({ game }: { game: HomeGameCard }) {
  return (
    <a href={`/games/${game.slug}`} className={styles.gameCard}>
      <div className={styles.cover}><Image src={game.cover} alt={`${game.title} cover`} width={460} height={215} loading="lazy" sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw" unoptimized /></div>
      <div className={styles.gameInfo}><h3>{game.title}</h3><p>{game.subtitle}</p><div className={styles.gameMeta}>{game.meta}</div></div>
    </a>
  );
}

function GameSearch({ games }: { games: HomeGameCard[] }) {
  const listId = useId();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const matches = useMemo(() => {
    const q = normalize(query);
    if (!q) return [];
    return games.filter((game) => normalize(game.title).includes(q) || normalize(game.slug).includes(q)).slice(0, MAX_SUGGESTIONS);
  }, [games, query]);

  const showList = open && matches.length > 0;

  return (
    <div className={styles.librarySearch}>
      <Search size={16} strokeWidth={1.9} aria-hidden="true" className={styles.librarySearchIcon} />
      <input
        type="search"
        value={query}
        placeholder="Search games"
        aria-label="Search games"
        aria-controls={listId}
        autoComplete="off"
        onChange={(event) => { setQuery(event.target.value); setActive(0); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(event) => {
          if (!showList) return;
          if (event.key === 'ArrowDown') { event.preventDefault(); setActive((i) => (i + 1) % matches.length); }
          else if (event.key === 'ArrowUp') { event.preventDefault(); setActive((i) => (i - 1 + matches.length) % matches.length); }
          else if (event.key === 'Enter') { event.preventDefault(); window.location.href = `/games/${matches[active].slug}`; }
          else if (event.key === 'Escape') { setOpen(false); }
        }}
      />
      {showList && (
        <ul id={listId} aria-label="Matching games" className={styles.librarySuggestions}>
          {matches.map((game, index) => (
            <li key={game.slug}>
              <a
                href={`/games/${game.slug}`}
                className={index === active ? styles.suggestionActive : undefined}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActive(index)}
              >
                <Image src={game.cover} alt="" width={64} height={30} unoptimized />
                <span><strong>{game.title}</strong><small>{game.subtitle}</small></span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function HomeGameLibrary({ games }: { games: HomeGameCard[] }) {
  const [page, setPage] = useState(0);
  const pageCount = Math.max(1, Math.ceil(games.length / PAGE_SIZE));
  const visible = games.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section id="game-library" className={styles.section} aria-labelledby="library-title">
      <div className={`${styles.sectionHeading} ${styles.libraryHeading}`}>
        <div><p className={styles.kicker}>FIND YOUR GAME</p><h2 id="library-title">Game Library</h2><p className={styles.libraryIntro}>Choose a game and find builds, mechanics, bosses, and reference guides.</p></div>
        <GameSearch games={games} />
      </div>
      <div className={styles.gameGrid}>
        {visible.map((game) => <HomeGameCardLink game={game} key={game.slug} />)}
      </div>
      {pageCount > 1 && (
        <div className={styles.libraryPager}>
          <button type="button" onClick={() => setPage((p) => p - 1)} disabled={page === 0} aria-label="Previous games"><ChevronLeft size={18} aria-hidden="true" /></button>
          <span aria-live="polite">{page + 1} / {pageCount}</span>
          <button type="button" onClick={() => setPage((p) => p + 1)} disabled={page >= pageCount - 1} aria-label="Next games"><ChevronRight size={18} aria-hidden="true" /></button>
        </div>
      )}
    </section>
  );
}
