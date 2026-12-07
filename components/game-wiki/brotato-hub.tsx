import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Crosshair,
  Layers,
  Package,
  Skull,
  Swords,
  Trophy,
  Users,
} from 'lucide-react';
import { GameDisclosure } from '@/components/game-disclosure';
import type { ArticleLibrary, GameArticle } from '@/lib/game-articles';
import { siteUrl } from '@/lib/repo-guide-pages';
import { GameWikiShell } from './game-wiki';
import {
  brotatoHubHref,
  brotatoPaths,
  brotatoWikiCategories,
  brotatoWikiConfig,
  brotatoWikiMeta,
} from './brotato-config';
import styles from './brotato-hub.module.css';

const capsule = '/images/home-prototype/brotato.webp';
const arenaBg = '/images/brotato/mage/BRT-MAGE-02.webp';

const topics = [
  {
    title: 'Characters',
    copy: 'Browse all 74 playable potatoes, starting gear, and unique run modifiers.',
    image: '/images/brotato/golem/GOL-01.webp',
    href: `${brotatoPaths.wiki}/characters`,
  },
  {
    title: 'Weapons',
    copy: 'Compare all 95 Melee and Ranged weapons, Tier I–IV scaling, and classes.',
    image: '/images/brotato/arms-dealer/BRT-ARMS-03.webp',
    href: `${brotatoPaths.wiki}/weapons`,
  },
  {
    title: 'Items',
    copy: 'Look up all 294 passive items, stat modifiers, stack limits, and base costs.',
    image: '/images/brotato/lich/LCH-02.webp',
    href: `${brotatoPaths.wiki}/items`,
  },
  {
    title: 'Enemies',
    copy: 'Inspect all 123 Standard, Elite, and Boss threats with Wave 20 HP scaling.',
    image: '/images/brotato/arms-dealer/BRT-ARMS-01.webp',
    href: `${brotatoPaths.wiki}/enemies`,
  },
  {
    title: 'Endless Mode',
    copy: 'Continue beyond Wave 20 and prepare your sustain, economy, and damage coverage.',
    image: '/images/brotato/cyborg/CYB-02.webp',
    href: brotatoPaths.endless,
  },
];

const quickSystems = [
  { slug: 'characters', title: 'Characters', icon: Users },
  { slug: 'weapons', title: 'Weapons', icon: Swords },
  { slug: 'weapon-classes', title: 'Weapon Classes', icon: Layers },
  { slug: 'items', title: 'Items', icon: Package },
  { slug: 'enemies', title: 'Enemies', icon: Skull },
  { slug: 'challenges', title: 'Challenges', icon: Trophy },
];

const coreWikiSlugs = [
  'characters',
  'weapons',
  'items',
  'enemies',
  'challenges',
  'weapon-classes',
];

const starterSlugs = ['builds', 'luck', 'enemies', 'endless'];

function ArenaRule() {
  return (
    <span className={styles.arenaRule} aria-hidden="true">
      <span />
      <Crosshair size={16} strokeWidth={1.6} />
      <span />
    </span>
  );
}

function ArticleLink({ article }: { article: GameArticle }) {
  return (
    <a className={styles.articleLink} href={`${brotatoHubHref}/${article.slug}`}>
      <span>{article.title}</span>
      <ArrowRight size={15} aria-hidden="true" />
    </a>
  );
}

export function BrotatoHub({ library }: { library: ArticleLibrary }) {
  const guideArticles = library.articles.filter(
    (a) => a.category !== 'Wiki' && a.category !== 'Builds',
  );
  const bySlug = new Map(library.articles.map((article) => [article.slug, article]));
  const starterGuides = starterSlugs
    .map((slug) => bySlug.get(slug))
    .filter((article): article is GameArticle => Boolean(article));
  const coreCategories = coreWikiSlugs
    .map((slug) => brotatoWikiCategories.find((cat) => cat.slug === slug))
    .filter((cat): cat is (typeof brotatoWikiCategories)[number] =>
      Boolean(cat),
    );

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: library.title,
        item: siteUrl + brotatoHubHref,
      },
    ],
  };

  return (
    <GameWikiShell config={brotatoWikiConfig} activeHref={brotatoPaths.overview}>
      <div className={styles.hub}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c'),
          }}
        />

        <header id="overview" className={styles.hero}>
          <Image
            src={arenaBg}
            alt=""
            width={1920}
            height={1080}
            unoptimized
            priority
            className={styles.arenaBg}
          />
          <div className={styles.heroWash} aria-hidden="true" />
          <div className={styles.portrait}>
            <Image
              src={capsule}
              alt="Brotato"
              width={460}
              height={215}
              unoptimized
              priority
            />
          </div>
          <div className={styles.heroCopy}>
            <ArenaRule />
            <h1>
              Bro<span>tato</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Guide, Wiki, and Builds for Brotato
            </p>
            <p className={styles.heroDescription}>
              Survive 20 alien waves with up to six auto-firing weapons, look up
              every character, weapon, item, enemy, and unlock from Patch{' '}
              {brotatoWikiMeta.version}, and plan runs into Endless mode.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.heroLink} href={brotatoPaths.wiki}>
                Explore the Wiki <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className={styles.heroLinkSecondary} href={brotatoPaths.guides}>
                Read Guides <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </header>

        <nav className={styles.topics} aria-label="Brotato featured topics">
          {topics.map((topic) => (
            <Link className={styles.card} key={topic.title} href={topic.href}>
              <span className={styles.cardArt}>
                <Image
                  src={topic.image}
                  alt=""
                  width={640}
                  height={360}
                  unoptimized
                />
              </span>
              <div className={styles.cardCopy}>
                <h2>{topic.title}</h2>
                <p>{topic.copy}</p>
                <ArrowRight size={15} aria-hidden="true" />
              </div>
            </Link>
          ))}
        </nav>

        <nav className={styles.systemBar} aria-label="Quick Wiki systems">
          <span className={styles.systemBarLabel}>Systems in the Wiki</span>
          <ul>
            {quickSystems.map(({ slug, title, icon: Icon }) => (
              <li key={slug}>
                <Link href={`${brotatoPaths.wiki}/${slug}`}>
                  <Icon size={15} strokeWidth={1.6} aria-hidden="true" />
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.overviewSpread}>
          <section
            className={styles.panel}
            aria-labelledby="brotato-run-loop-title"
          >
            <h2 id="brotato-run-loop-title" className={styles.panelTitle}>
              <Compass size={19} aria-hidden="true" /> How a Run Works
            </h2>
            <ol className={styles.steps}>
              <li>
                <strong>Pick a Potato &amp; Starting Weapon.</strong> Each
                character rewrites the core rules—from Arms Dealer destroying
                weapons every shop to Golem blocking all in-wave healing.
              </li>
              <li>
                <strong>Survive 20 Timed Waves.</strong> Auto-fire up to six
                weapons at once, read enemy movement patterns, and gather
                materials and loot crates before the wave clock runs out.
              </li>
              <li>
                <strong>Draft Upgrades &amp; Shop Between Waves.</strong>{' '}
                Balance offensive scaling (Melee, Ranged, Elemental,
                Engineering) with Max HP, Armor, Dodge, and sustain—then decide
                whether to stop at Wave 20 or push into Endless.
              </li>
            </ol>
            <div className={styles.routeGrid}>
              <div className={styles.routeCard}>
                <strong>Standard Run · Waves 1–20</strong>
                <span>
                  Danger 0–5 &amp; Nightmare · Escalating elites &amp; bosses ·
                  Clear Wave 20 for character unlocks
                </span>
              </div>
              <div className={styles.routeCard}>
                <strong>Endless Mode · Wave 21+</strong>
                <span>
                  Optional post-Wave 20 continuation · High scaling · Economy
                  &amp; sustain check
                </span>
              </div>
            </div>
          </section>

          <section
            className={styles.panel}
            aria-labelledby="brotato-start-here-title"
          >
            <h2 id="brotato-start-here-title" className={styles.panelTitle}>
              <BookOpen size={19} aria-hidden="true" /> Start Here
            </h2>
            <div className={styles.linkList}>
              {starterGuides.map((article) => (
                <ArticleLink key={article.id} article={article} />
              ))}
            </div>
            <Link className={styles.panelMore} href={brotatoPaths.guides}>
              Browse all {guideArticles.length} guides{' '}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </section>
        </div>

        <section
          className={styles.databaseSection}
          aria-labelledby="brotato-database-title"
        >
          <div className={styles.databaseHeader}>
            <h2 id="brotato-database-title">
              <Crosshair size={20} aria-hidden="true" /> Core Wiki Databases
            </h2>
            <Link className={styles.panelMore} href={brotatoPaths.wiki}>
              All {brotatoWikiMeta.totalCategories} categories (
              {brotatoWikiMeta.totalEntries.toLocaleString('en-US')} entries){' '}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.databaseGrid}>
            {coreCategories.map((category) => (
              <Link
                key={category.slug}
                href={category.href}
                className={styles.databaseCard}
              >
                <div className={styles.databaseCardTop}>
                  <h3>{category.label}</h3>
                  <span>{category.count.toLocaleString('en-US')}</span>
                </div>
                <p>{category.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <GameDisclosure
          gameHref={brotatoHubHref}
          position="hub"
          className="mt-6"
        />
      </div>
    </GameWikiShell>
  );
}
