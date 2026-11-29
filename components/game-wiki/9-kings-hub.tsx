import Image from 'next/image';
import { nineKingsCurrentGameVersion } from '@/lib/9-kings-current-version';
import {
  nineKingsBoards,
  nineKingsCardsBoard,
  nineKingsIndex,
  nineKingsKingsBoard,
  type NineKingsDatabaseKind,
} from '@/lib/9-kings-databases';
import { getNineKingsIconAsset } from '@/lib/9-kings-image-manifest';
import { buildNineKingsHubSchema, nineKingsJsonLdString } from '@/lib/9-kings-schema';
import { nineKingsWikiConfig } from './9-kings-config';
import { AdSlot, GameWikiShell } from './game-wiki';
import styles from './9-kings-hub.module.css';

interface BoardCardMeta {
  eyebrow: string;
  blurb: string;
  previewSlug?: string;
  emblem?: string;
}

const BOARD_BLURBS: Record<NineKingsDatabaseKind, BoardCardMeta> = {
  cards: {
    eyebrow: 'Deck & Structures',
    blurb: 'All 67 playable Troops, Towers, Buildings, Castles, Spells, and Enchantments with Level 1–3 scaling and inline summon stats.',
    previewSlug: 'archer',
  },
  kings: {
    eyebrow: 'Royal Factions',
    blurb: 'All 7 playable Kings with starting Castles, opening deck slots, full draft pools, and embedded Final Boss combat stats.',
    previewSlug: 'king-of-blood',
  },
  perks: {
    eyebrow: 'King Upgrades',
    blurb: 'All 27 King & Universal Perks unlocked through Kingdom XP Levels 1–9, with per-rank effects and max ranks.',
    previewSlug: 'fortifier',
  },
  decrees: {
    eyebrow: 'Royal Council',
    blurb: '46 active Royal Decrees drafted during council years, including repeatable pick caps and Frog transformation stats.',
    previewSlug: 'abracadabra',
  },
  merchants: {
    eyebrow: 'Shop Pools',
    blurb: 'Architect, Sage, and Warmonger pools, dynamic gold pricing, reroll steps, and 2% special slot odds.',
    previewSlug: 'architect',
  },
  difficulties: {
    eyebrow: '25 Ranks',
    blurb: 'Peasant through King IX IX difficulty scaling: XP multipliers, extra enemy squads, and per-wave HP/damage boosts.',
    emblem: 'IX',
  },
  achievements: {
    eyebrow: 'Run Challenges',
    blurb: 'All 13 unlockable Steam achievements with verified descriptions and progression order.',
    emblem: '13',
  },
  prophecies: {
    eyebrow: 'Year 7 & 17',
    blurb: 'All 5 Prophet Blessings offered on Year 7 and resolved on Year 17 across targeted plots or the whole kingdom.',
    previewSlug: 'baby-boom',
  },
  systems: {
    eyebrow: 'Engine Rules',
    blurb: 'Combat caps (499 allied units, 999,999 HP), status stack limits, card rarity weights, 33-year schedule, Endless Chaos loop, and XP table.',
    emblem: '33Y',
  },
};

const DECK_ROYALTY_KINDS: NineKingsDatabaseKind[] = ['cards', 'kings', 'perks', 'decrees'];
const PROGRESSION_KINDS: NineKingsDatabaseKind[] = ['merchants', 'difficulties', 'achievements'];
const SYSTEM_KINDS: NineKingsDatabaseKind[] = ['systems', 'prophecies'];

const SHOWCASE_SLUGS = [
  'archer',
  'paladin',
  'boar',
  'executioner',
  'mercenary',
  'ballista',
  'pagoda',
  'mycelium',
];

export function NineKingsHub() {
  const schema = buildNineKingsHubSchema(nineKingsIndex.total);
  const showcaseCards = SHOWCASE_SLUGS.map((slug) =>
    nineKingsCardsBoard.entities.find((c) => c.slug === slug),
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const boardByKind = new Map(nineKingsBoards.map((b) => [b.kind, b]));

  const renderBoardCard = (kind: NineKingsDatabaseKind) => {
    const board = boardByKind.get(kind);
    if (!board) return null;
    const meta = BOARD_BLURBS[kind];
    const sampleEntity =
      board.entities.find((e) => e.slug === meta.previewSlug) ??
      board.entities.find((e) => Boolean(e.icon));
    const iconAsset = getNineKingsIconAsset(sampleEntity?.icon, `${board.label} emblem`);

    return (
      <a key={board.kind} href={`/games/9-kings/${board.kind}`} className={styles.boardCard}>
        <div className={styles.boardTop}>
          <div>
            <p className={styles.boardBadge}>{meta.eyebrow}</p>
            <h3 className={styles.boardTitle}>{board.label}</h3>
            <p className={styles.boardDesc}>{meta.blurb}</p>
          </div>
          {iconAsset ? (
            <div className={styles.spriteThumb}>
              <Image
                src={iconAsset.src}
                alt={iconAsset.alt}
                width={iconAsset.width}
                height={iconAsset.height}
                style={{ imageRendering: 'pixelated' }}
                className={styles.pixelSprite}
                unoptimized
              />
            </div>
          ) : (
            <div className={styles.emblemThumb} aria-hidden="true">
              {meta.emblem ?? board.count}
            </div>
          )}
        </div>
        <div className={styles.boardFoot}>
          <span>{board.count} verified entries</span>
          <span>Browse →</span>
        </div>
      </a>
    );
  };

  return (
    <GameWikiShell config={nineKingsWikiConfig} activeHref="/games/9-kings">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: nineKingsJsonLdString(schema) }}
      />
      <div className={styles.hub}>
        <section className={styles.heroCanvas} aria-label="9 Kings overview">
          <Image
            src="/images/games/9-kings/hub/hero.webp"
            alt="Gothic obsidian citadel of 9 Kings beneath a glowing eclipse"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1100px"
            className={styles.heroImg}
            unoptimized
          />
          <div aria-hidden="true" className={styles.heroVeil} />
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              RUNBACK Field Guide · v{nineKingsCurrentGameVersion} · {nineKingsIndex.total} Verified Entries
            </span>
            <h1 className={styles.heroTitle}>9 Kings Wiki &amp; Complete Database</h1>
            <p className={styles.heroDesc}>
              Verified in-game numbers for all 67 playable cards, 7 active Kings and their final bosses, 27 Perks, 46
              Royal Decrees, Prophecies, Merchant shop odds, 25 Difficulty Ranks, and Core Runtime Caps.
            </p>
            <div className={styles.heroActions}>
              <a href="/games/9-kings/cards" className={styles.primaryBtn}>
                Browse All 67 Cards →
              </a>
              <a href="/games/9-kings/systems" className={styles.secondaryBtn}>
                Core Systems &amp; Caps
              </a>
            </div>
            <div className={styles.heroMeta}>
              <span>• Crisp 63×49 original card sprites</span>
              <span>• Summon &amp; Boss stats embedded directly on pages</span>
              <span>• 7 playable Kings active (2 upcoming stubs excluded)</span>
            </div>
          </div>
        </section>

        <section className={styles.pillarsRow} aria-label="Quick field reference highlights">
          <a href="/games/9-kings/cards" aria-label="Browse 67 Playable Cards" className={styles.pillarCard}>
            <div>
              <p className={styles.pillarEyebrow}>Database</p>
              <h2 className={styles.pillarTitle}>67 Playable Cards</h2>
              <p className={styles.pillarDesc}>
                Troop HP, attack delay, hits/sec, DPS, squad counts, Level 1–3 scaling tables, plus inline Summon units.
              </p>
            </div>
          </a>
          <a href="#progression" aria-label="Inspect Shops, Difficulties, and Achievements" className={styles.pillarCard}>
            <div>
              <p className={styles.pillarEyebrow}>Shops &amp; Progression</p>
              <h2 className={styles.pillarTitle}>Merchants &amp; 25 Ranks</h2>
              <p className={styles.pillarDesc}>
                Architect, Sage, and Warmonger pools (30g +15g step, 2% special slot), achievements, and King IX IX scaling.
              </p>
            </div>
          </a>
          <a href="/games/9-kings/systems" aria-label="Read Core Game Systems and 33-Year Calendar" className={styles.pillarCard}>
            <div>
              <p className={styles.pillarEyebrow}>Systems</p>
              <h2 className={styles.pillarTitle}>Caps &amp; 33-Year Calendar</h2>
              <p className={styles.pillarDesc}>
                499 allied unit cap, 999,999 HP cap, Year 17 Blessings, and the repeating 11-year Endless Chaos cycle.
              </p>
            </div>
          </a>
        </section>

        <AdSlot variant="inline" />

        <div className={styles.mainGrid}>
          <div className={styles.mainLeftCol}>
            <section id="databases" className={styles.sectionGroup} aria-labelledby="heading-deck-royalty">
              <div className={styles.panelHeading}>
                <h2 id="heading-deck-royalty">Deck &amp; Royalty Database</h2>
                <span>4 core card &amp; ruler pools</span>
              </div>
              <div className={styles.boardGrid}>{DECK_ROYALTY_KINDS.map((k) => renderBoardCard(k))}</div>
            </section>

            <section id="progression" className={styles.sectionGroup} aria-labelledby="heading-progression">
              <div className={styles.panelHeading}>
                <h2 id="heading-progression">Shops &amp; Progression</h2>
                <span>Merchants, difficulty scaling &amp; milestones</span>
              </div>
              <div className={styles.boardGridThree}>{PROGRESSION_KINDS.map((k) => renderBoardCard(k))}</div>
            </section>

            <section id="systems" className={styles.sectionGroup} aria-labelledby="heading-systems">
              <div className={styles.panelHeading}>
                <h2 id="heading-systems">Game Systems &amp; Rules</h2>
                <span>Combat ceilings, 33-year schedule &amp; prophecies</span>
              </div>
              <div className={styles.systemsGrid}>{SYSTEM_KINDS.map((k) => renderBoardCard(k))}</div>
            </section>
          </div>

          <aside id="kings-roster" className={styles.spotlightPanel} aria-label="7 Playable Kings directory">
            <div className={styles.panelHeading}>
              <h2>Playable Kings</h2>
              <span>7 Active Monarchs</span>
            </div>
            <div className={styles.kingsList}>
              {nineKingsKingsBoard.entities.map((king) => {
                const faceAsset = getNineKingsIconAsset(king.icon, `${king.name} portrait`);
                const accent = king.themeColors?.primary ?? '#d4a259';
                const bossHp = king.boss?.stats?.hp;
                const bossDmg = king.boss?.stats?.damage;

                return (
                  <a
                    key={king.slug}
                    href={`/games/9-kings/kings/${king.slug}`}
                    className={styles.kingItem}
                  >
                    <div className={styles.kingFaceBox} style={{ borderColor: accent }}>
                      {faceAsset && (
                        <Image
                          src={faceAsset.src}
                          alt={faceAsset.alt}
                          width={faceAsset.width}
                          height={faceAsset.height}
                          style={{ imageRendering: 'pixelated', width: 44, height: 44 }}
                          unoptimized
                        />
                      )}
                    </div>
                    <div className={styles.kingInfo}>
                      <div className={styles.kingNameRow}>
                        <span className={styles.kingDot} style={{ backgroundColor: accent }} />
                        <span className={styles.kingName}>{king.name}</span>
                      </div>
                      <p className={styles.kingMeta}>
                        Castle: {king.castle?.name ?? 'Castle'} · {king.deckPool?.length ?? 9} Deck Cards
                        {bossHp !== undefined && bossDmg !== undefined
                          ? ` · Boss ${bossHp} HP / ${bossDmg} DMG`
                          : ''}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
            <p className={styles.kingsNote}>
              Why 7 instead of 9? In the current game data, 7 Kings are playable while{' '}
              <strong>King of Nomads</strong> and <strong>King of Time</strong> remain unimplemented non-playable
              stubs without castles or exclusive cards.
            </p>
          </aside>
        </div>

        <section id="featured-cards" className={styles.showcaseSection} aria-label="Featured card illustrations">
          <div className={styles.panelHeading}>
            <h2>Iconic Cards &amp; Summoners</h2>
            <a href="/games/9-kings/cards" style={{ fontSize: 13, fontWeight: 600, color: 'var(--nk-gold)' }}>
              View all 67 cards →
            </a>
          </div>
          <div className={styles.cardStrip}>
            {showcaseCards.map((card) => {
              const sprite = getNineKingsIconAsset(card.icon, `${card.name} card art`);
              return (
                <a key={card.slug} href={`/games/9-kings/cards/${card.slug}`} className={styles.miniCard}>
                  <div className={styles.miniArtBox}>
                    {sprite && (
                      <Image
                        src={sprite.src}
                        alt={sprite.alt}
                        width={sprite.width}
                        height={sprite.height}
                        style={{ imageRendering: 'pixelated' }}
                        className={styles.miniArt}
                        unoptimized
                      />
                    )}
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                      <strong style={{ fontSize: 14, color: 'var(--nk-heading)' }}>{card.name}</strong>
                      <span style={{ fontSize: 11, color: 'var(--nk-gold)' }}>{card.cardType}</span>
                    </div>
                    <p style={{ marginTop: 4, fontSize: 12, color: 'var(--nk-muted)' }}>
                      {card.family ?? card.rarity}
                      {card.stats?.damage !== undefined ? ` · ${card.stats.damage} DMG` : ''}
                      {card.stats?.hp !== undefined ? ` · ${card.stats.hp} HP` : ''}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        <div className={styles.disclosureNote}>
          <strong>Database Scope:</strong> Figures reflect actual in-game gameplay values with unused cloned template defaults suppressed. Summon unit stats (Imp, Demon, Sporeling, Wall Segment, Stronghold Tower) are embedded directly on their parent Cards, Frog stats are embedded on Abracadabra, and Final Boss combat numbers live on each King&apos;s page rather than separate list pages.
        </div>
      </div>
    </GameWikiShell>
  );
}
