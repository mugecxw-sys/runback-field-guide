import Image from 'next/image';
import {
  BookOpen,
  Boxes,
  Clock,
  ChevronRight,
  Crown,
  Database,
  Ghost,
  Map as MapIcon,
  Star,
} from 'lucide-react';
import { AdSlot, GameWikiShell } from './game-wiki';
import { cultOfTheLambWikiConfig } from './cult-of-the-lamb-config';
import styles from './cult-of-the-lamb-hub.module.css';
import { articleLibraries } from '@/lib/game-articles';
import { cultOfTheLambBoardIndex } from '@/lib/cult-of-the-lamb-databases';

const library = articleLibraries.find((game) => game.slug === 'cult-of-the-lamb');
const articles = library?.articles ?? [];
const articleBySlug = new Map(articles.map((article) => [article.slug, article]));

const HUB_ICON = '/images/games/cult-of-the-lamb/hub';

/* ------------------------------------------------------------------ 数据 */

const route: { slug: string; step: string; title: string; description: string; art: string }[] = [
  {
    slug: 'beginner-guide-your-first-sustainable-cult',
    step: 'STAGE 01',
    title: 'Early game',
    description: 'Establish the cult, learn the core systems, survive the first crusade.',
    art: 'stage-1.webp',
  },
  {
    slug: 'follower-traits-who-should-work-worship-and-gain-loyalty',
    step: 'STAGE 02',
    title: 'Followers',
    description: 'Traits, work assignments and the loyalty loop that keeps faith up.',
    art: 'stage-2.webp',
  },
  {
    slug: 'base-layout-farms-beds-sanitation-and-expansion',
    step: 'STAGE 03',
    title: 'Base',
    description: 'Farms, beds and sanitation, then where to expand without choking the layout.',
    art: 'stage-3.webp',
  },
  {
    slug: 'ritual-choices-hunger-faith-and-follower-recovery',
    step: 'STAGE 04',
    title: 'Rituals',
    description: 'Which rituals pay back hunger, faith and follower recovery.',
    art: 'stage-4.webp',
  },
  {
    slug: 'woolhaven-followers-winter-traits-and-snowlamb-care',
    step: 'STAGE 05',
    title: 'Woolhaven',
    description: 'Winter followers, snowlambs and the cold-weather economy.',
    art: 'stage-5.webp',
  },
].filter((item) => articleBySlug.has(item.slug));

const liveByKind = new Map(cultOfTheLambBoardIndex.map((board) => [board.kind, board]));

type SysTile = {
  name: string;
  meta: string;
  href?: string;
  icon?: string;
  Glyph?: typeof Ghost;
  wide?: boolean;
};

const sysTile = (kind: string, name: string, icon: string): SysTile => {
  const board = liveByKind.get(kind);
  return board
    ? { name, meta: `${board.count} entries`, href: `/games/cult-of-the-lamb/${kind}`, icon }
    : { name, meta: 'In progress', icon };
};

const sysTiles: SysTile[] = [
  sysTile('structures', 'Buildings', `${HUB_ICON}/structures.webp`),
  sysTile('items', 'Resources', `${HUB_ICON}/items.webp`),
  sysTile('traits', 'Followers', `${HUB_ICON}/traits.webp`),
  sysTile('doctrines', 'Doctrines', `${HUB_ICON}/doctrines.webp`),
  sysTile('rituals', 'Rituals', `${HUB_ICON}/rituals.webp`),
  sysTile('weapons', 'Weapons', `${HUB_ICON}/weapons.webp`),
  sysTile('curses', 'Curses', `${HUB_ICON}/curses.webp`),
  sysTile('tarot', 'Tarot cards', `${HUB_ICON}/tarot.webp`),
  sysTile('relics', 'Relics', `${HUB_ICON}/relics.webp`),
  sysTile('fleece', 'Fleece', `${HUB_ICON}/fleece.webp`),
  {
    name: 'Timing & lifespans',
    meta: 'Day length, old age, cooldowns',
    href: '/games/cult-of-the-lamb/systems',
    Glyph: Clock,
  },
  {
    name: 'Other content',
    meta: `${liveByKind.get('others')?.count ?? 0} entries`,
    href: '/games/cult-of-the-lamb/others',
    Glyph: Boxes,
  },
];

/**
 * 这三块在当前 build 里没有可用数据，所以不做成入口（避免长期挂 "In progress"）：
 *  - Enemies / Bosses：enemies 表 123 行里只有 2 个名字、0 条描述、0 个 2D 图标
 *  - Crusades：只有 so_MapConfig / so_NodeBlueprint 的关卡配置，没有玩家可读文本
 */
const uncoveredSystems = [
  { name: 'Enemies', reason: 'no name or description text in this build' },
  { name: 'Bosses', reason: 'same enemy records, same gap' },
  { name: 'Crusades', reason: 'only raw level config, no readable text' },
];

const thumbByCategory: Record<string, string> = {
  Start: `${HUB_ICON}/items.webp`,
  Followers: `${HUB_ICON}/traits.webp`,
  Base: `${HUB_ICON}/structures.webp`,
  Rituals: `${HUB_ICON}/rituals.webp`,
  Woolhaven: `${HUB_ICON}/fleece.webp`,
  Resources: `${HUB_ICON}/tarot.webp`,
  Troubleshooting: `${HUB_ICON}/doctrines.webp`,
};

const featured = [...articles]
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  .slice(0, 4);

function Panel({
  icon,
  title,
  sub,
  action,
  id,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  sub?: string;
  action?: { href: string; label: string };
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={styles.panel} aria-labelledby={id}>
      <header className={styles.panelHead}>
        <span className={styles.panelIcon} aria-hidden="true">
          {icon}
        </span>
        <h2 id={id} className={styles.panelTitle}>
          {title}
        </h2>
        {sub && <p className={styles.panelSub}>{sub}</p>}
        {action && (
          <a className={styles.panelAction} href={action.href}>
            {action.label}
          </a>
        )}
      </header>
      <div className={styles.panelBody}>{children}</div>
    </section>
  );
}

export function CultOfTheLambHub() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Cult of the Lamb Guides & Wiki',
    description:
      'Guides and a source-backed database for Cult of the Lamb: followers, rituals, base building, resources and Woolhaven.',
  };

  return (
    <GameWikiShell config={cultOfTheLambWikiConfig} activeHref="/games/cult-of-the-lamb">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <div className={styles.hub}>
        <section className={styles.hero} aria-labelledby="cotl-title">
          <div className={styles.heroBg} aria-hidden="true">
            <Image unoptimized priority src={`${HUB_ICON}/hero.webp`} alt="" width={1600} height={620} className={styles.heroBgImg} />
          </div>
          <div className={styles.heroVeil} aria-hidden="true" />
          <div className={styles.heroInner}>
            <p className={styles.heroEyebrow}>RUNBACK · Roguelike field guide</p>
            <h1 id="cotl-title" className={styles.heroTitle}>
              Cult of the Lamb
            </h1>
            <p className={styles.heroSub}>Complete Guide &amp; Wiki</p>
            <p className={styles.heroTagline}>
              Build a cult worth following, keep it fed and faithful, and take the fight to the Bishops.
              Everything below is checked against game version 1.5.26.1059 — not a preview stream.
            </p>
            <div className={styles.heroChips}>
              <a className={`${styles.chip} ${styles.chipActive}`} href="#all-guides">
                <BookOpen size={13} strokeWidth={1.8} /> Full guide
              </a>
              <span className={styles.chip}>
                <Crown size={13} strokeWidth={1.8} /> Game data verified
              </span>
              <a className={styles.chip} href="#cotl-route">
                <MapIcon size={13} strokeWidth={1.8} /> Progression route
              </a>
              <a className={styles.chip} href="/games/cult-of-the-lamb/woolhaven-followers-winter-traits-and-snowlamb-care">
                <Ghost size={13} strokeWidth={1.8} /> Woolhaven
              </a>
            </div>
          </div>
        </section>

        {route.length > 0 && (
          <div className="mt-3">
            <Panel
              id="cotl-route"
              icon={<MapIcon size={15} strokeWidth={1.8} />}
              title="Game progression roadmap"
              sub="From a small cult to a true deity"
              action={{ href: '#all-guides', label: 'View all guides →' }}
            >
              <div className={styles.routeGrid}>
                {route.map((item) => (
                  <a key={item.slug} className={styles.routeCard} href={`/games/cult-of-the-lamb/${item.slug}`}>
                    <div className={styles.routeArt}>
                      <Image unoptimized src={`${HUB_ICON}/${item.art}`} alt="" width={480} height={240} className={styles.routeArtImg} />
                      <span className={styles.routeChevron} aria-hidden="true">
                        ›
                      </span>
                    </div>
                    <div className={styles.routeBody}>
                      <span className={styles.routeStep}>{item.step}</span>
                      <p className={styles.routeTitle}>{item.title}</p>
                      <p className={styles.routeDesc}>{item.description}</p>
                    </div>
                  </a>
                ))}
              </div>
            </Panel>
          </div>
        )}

        <div className="my-3 border-y border-[var(--cotl-line)] py-3" aria-hidden="true">
          <AdSlot variant="inline" />
        </div>
        <div className={`${styles.columns} mt-3`}>
          <Panel
            id="cotl-database"
            icon={<Database size={15} strokeWidth={1.8} />}
            title="Game systems & database"
            sub="Entities extracted from the game files"
          >
            <div className={styles.sysGrid}>
              {sysTiles.map((entry) => {
                const body = (
                  <>
                    <span className={styles.sysIconWrap} aria-hidden="true">
                      {entry.icon ? (
                        <Image unoptimized src={entry.icon} alt="" width={26} height={26} className={styles.sysIcon} />
                      ) : entry.Glyph ? (
                        <entry.Glyph size={17} strokeWidth={1.5} className={styles.sysGlyph} />
                      ) : null}
                    </span>
                    <span className={styles.sysBody}>
                      <span className={styles.sysName}>{entry.name}</span>
                      <span className={styles.sysMeta}>{entry.meta}</span>
                    </span>
                  </>
                );
                const wideStyle = entry.wide ? { gridColumn: 'span 2' } : undefined;
                return entry.href ? (
                  <a key={entry.name} className={styles.sysTile} href={entry.href} style={wideStyle}>
                    {body}
                  </a>
                ) : (
                  <div
                    key={entry.name}
                    className={`${styles.sysTile} ${styles.sysPending}`}
                    style={wideStyle}
                    aria-disabled="true"
                  >
                    {body}
                  </div>
                );
              })}
            </div>

            <p className={styles.sysNote}>
              Not covered yet:{' '}
              {uncoveredSystems.map((system) => `${system.name} (${system.reason})`).join(' · ')}.
            </p>
          </Panel>

          <Panel
            id="cotl-featured"
            icon={<Star size={15} strokeWidth={1.8} />}
            title="Featured guides"
            action={{ href: '#all-guides', label: 'All →' }}
          >
            <div className={styles.featuredList}>
              {featured.map((article) => (
                <a
                  key={article.slug}
                  className={styles.featuredRow}
                  href={`/games/cult-of-the-lamb/${article.slug}`}
                >
                  <span className={styles.featuredThumb} aria-hidden="true">
                    <Image
                      unoptimized
                      src={thumbByCategory[article.category] ?? `${HUB_ICON}/tarot.webp`}
                      alt=""
                      width={34}
                      height={34}
                      className={styles.featuredThumbImg}
                    />
                  </span>
                  <span className={styles.featuredBody}>
                    <span className={styles.featuredTitle}>{article.title}</span>
                    <span className={styles.featuredMeta}>{article.category}</span>
                  </span>
                  <ChevronRight size={14} strokeWidth={2} className={styles.featuredArrow} aria-hidden="true" />
                </a>
              ))}
            </div>
          </Panel>
        </div>

        <div className="mt-3">
          <Panel
            id="all-guides"
            icon={<BookOpen size={15} strokeWidth={1.8} />}
            title="All guides (A–Z)"
            sub={`${articles.length} published guides`}
          >
            <div className={styles.allGrid}>
              {[...articles]
                .sort((a, b) => a.title.localeCompare(b.title))
                .map((article) => (
                  <a key={article.slug} className={styles.allRow} href={`/games/cult-of-the-lamb/${article.slug}`}>
                    <span>{article.title}</span>
                    <span className={styles.allRowCat}>{article.category}</span>
                  </a>
                ))}
            </div>
          </Panel>
        </div>
      </div>
    </GameWikiShell>
  );
}
