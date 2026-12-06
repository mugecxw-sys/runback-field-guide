import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Flame,
  Gem,
  Moon,
  PawPrint,
  Sparkles,
  Swords,
} from 'lucide-react';
import { GameDisclosure } from '@/components/game-disclosure';
import type { ArticleLibrary, GameArticle } from '@/lib/game-articles';
import { siteUrl } from '@/lib/repo-guide-pages';
import { GameWikiShell } from './game-wiki';
import {
  hadesIIHubHref,
  hadesIIPaths,
  hadesIIWikiCategories,
  hadesIIWikiConfig,
  hadesIIWikiMeta,
} from './hades-ii-wiki-config';
import styles from './hades-ii-hub.module.css';

const art = '/images/games/hades-ii/hub';
const capsule = '/images/home-prototype/hades-ii.webp';

const topics = [
  {
    title: 'Melinoë',
    copy: 'Cast, Magick, Arcana, and permanent progress for your opening runs.',
    image: capsule,
    articleId: 'P0-1',
  },
  {
    title: 'Crossroads',
    copy: 'Cauldron incantations, sealed wards, and between-run upgrades.',
    image: `${art}/crossroads.webp`,
    articleId: 'P0-9',
  },
  {
    title: 'Underworld & Surface',
    copy: 'Unlock the Surface route and prepare for both four-region paths.',
    image: `${art}/routes.webp`,
    articleId: 'P0-8',
  },
  {
    title: 'Boons',
    copy: 'Browse 242 Core, Olympian, Duo, Legendary, and Chaos blessings.',
    image: `${art}/boons.webp`,
    href: `${hadesIIPaths.wiki}/boons`,
  },
  {
    title: 'Nocturnal Arms',
    copy: 'Compare all six Nocturnal Arms, Aspects, and Hammer upgrades.',
    image: `${art}/arms.webp`,
    href: `${hadesIIPaths.wiki}/weapons`,
  },
];

const quickSystems = [
  { slug: 'arcana', title: 'Arcana', icon: Sparkles },
  { slug: 'keepsakes', title: 'Keepsakes', icon: Gem },
  { slug: 'familiars', title: 'Familiars', icon: PawPrint },
  { slug: 'incantations', title: 'Incantations', icon: Flame },
  { slug: 'aspects', title: 'Aspects', icon: Swords },
  { slug: 'hexes', title: 'Hexes', icon: Moon },
];

const coreWikiSlugs = [
  'weapons',
  'aspects',
  'hammer-upgrades',
  'keepsakes',
  'boons',
  'resources',
];

const starterGuideIds = ['P0-1', 'P0-2', 'P0-8', 'P0-5'];

function MoonRule() {
  return (
    <span className={styles.moonRule} aria-hidden="true">
      <span />
      <Moon size={16} strokeWidth={1.5} />
      <span />
    </span>
  );
}

function ArticleLink({ article }: { article: GameArticle }) {
  return (
    <a className={styles.articleLink} href={`${hadesIIHubHref}/${article.slug}`}>
      <span>{article.title}</span>
      <ArrowRight size={15} aria-hidden="true" />
    </a>
  );
}

export function HadesIIHub({ library }: { library: ArticleLibrary }) {
  const { articles } = library;
  const byId = new Map(articles.map((article) => [article.id, article]));
  const starterGuides = starterGuideIds
    .map((id) => byId.get(id))
    .filter((article): article is GameArticle => Boolean(article));
  const coreCategories = coreWikiSlugs
    .map((slug) => hadesIIWikiCategories.find((cat) => cat.slug === slug))
    .filter((cat): cat is (typeof hadesIIWikiCategories)[number] =>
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
        item: siteUrl + hadesIIHubHref,
      },
    ],
  };

  return (
    <GameWikiShell config={hadesIIWikiConfig} activeHref={hadesIIPaths.overview}>
      <div className={styles.hub}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c'),
          }}
        />
        <header id="overview" className={styles.hero}>
          <Image
            src={`${art}/moonlit-forest.webp`}
            alt=""
            width={1536}
            height={1024}
            unoptimized
            priority
            className={styles.forest}
          />
          <div className={styles.heroWash} aria-hidden="true" />
          <div className={styles.portrait}>
            <Image
              src={capsule}
              alt="Melinoë"
              width={460}
              height={215}
              unoptimized
              priority
            />
          </div>
          <div className={styles.heroCopy}>
            <MoonRule />
            <h1>
              Hades <span>II</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Guide, Wiki, and Builds for Hades II
            </p>
            <p className={styles.heroDescription}>
              Prepare Melinoë at the Crossroads, plan your route through the
              Underworld or Surface, and look up every weapon, boon, keepsake,
              and incantation.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.heroLink} href={hadesIIPaths.wiki}>
                Explore the Wiki <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className={styles.heroLinkSecondary} href={hadesIIPaths.guides}>
                Read Guides <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </header>

        <nav className={styles.topics} aria-label="Hades II featured topics">
          {topics.map((topic) => {
            const article = topic.articleId
              ? byId.get(topic.articleId)
              : undefined;
            const href =
              topic.href ??
              (article ? `${hadesIIHubHref}/${article.slug}` : hadesIIPaths.wiki);
            return (
              <Link className={styles.card} key={topic.title} href={href}>
                <span
                  className={
                    topic.image === capsule
                      ? styles.cardPortrait
                      : styles.cardArt
                  }
                >
                  <Image
                    src={topic.image}
                    alt=""
                    width={topic.image === capsule ? 460 : 576}
                    height={topic.image === capsule ? 215 : 381}
                    unoptimized
                  />
                </span>
                <div className={styles.cardCopy}>
                  <h2>{topic.title}</h2>
                  <p>{topic.copy}</p>
                  <ArrowRight size={15} aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </nav>

        <nav className={styles.systemBar} aria-label="Quick Wiki systems">
          <span className={styles.systemBarLabel}>Systems in the Wiki</span>
          <ul>
            {quickSystems.map(({ slug, title, icon: Icon }) => (
              <li key={slug}>
                <Link href={`${hadesIIPaths.wiki}/${slug}`}>
                  <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.overviewSpread}>
          <section
            className={styles.panel}
            aria-labelledby="hades-run-loop-title"
          >
            <h2 id="hades-run-loop-title" className={styles.panelTitle}>
              <Compass size={19} aria-hidden="true" /> How a Night Works
            </h2>
            <ol className={styles.steps}>
              <li>
                <strong>Prepare at the Crossroads.</strong> Choose your
                Nocturnal Arm, Weapon Aspect, Keepsake, Familiar, and Arcana
                loadout within your Grasp limit.
              </li>
              <li>
                <strong>Pick Underworld or Surface.</strong> Each route spans
                four distinct regions capped by a Guardian encounter.
              </li>
              <li>
                <strong>Build around Boons and Hammers.</strong> Pair core
                Olympian Boons with Daedalus Hammer upgrades and Selene Hexes
                before escalating Fear with the Oath of the Unseen.
              </li>
            </ol>
            <div className={styles.routeGrid}>
              <div className={styles.routeCard}>
                <strong>Underworld Route</strong>
                <span>Erebus → Oceanus → Fields of Mourning → Tartarus</span>
              </div>
              <div className={styles.routeCard}>
                <strong>Surface Route</strong>
                <span>
                  City of Ephyra → Rift of Thessaly → Mount Olympus → The Summit
                </span>
              </div>
            </div>
          </section>

          <section
            className={styles.panel}
            aria-labelledby="hades-start-here-title"
          >
            <h2 id="hades-start-here-title" className={styles.panelTitle}>
              <BookOpen size={19} aria-hidden="true" /> Start Here
            </h2>
            <div className={styles.linkList}>
              {starterGuides.map((article) => (
                <ArticleLink key={article.id} article={article} />
              ))}
            </div>
            <Link className={styles.panelMore} href={hadesIIPaths.guides}>
              Browse all {articles.length} guides{' '}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </section>
        </div>

        <section
          className={styles.databaseSection}
          aria-labelledby="hades-database-title"
        >
          <div className={styles.databaseHeader}>
            <h2 id="hades-database-title">
              <Moon size={20} aria-hidden="true" /> Core Wiki Databases
            </h2>
            <Link className={styles.panelMore} href={hadesIIPaths.wiki}>
              All {hadesIIWikiMeta.totalCategories} categories (
              {hadesIIWikiMeta.totalEntries.toLocaleString('en-US')} entries){' '}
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
          gameHref={hadesIIHubHref}
          position="hub"
          className="mt-6"
        />
      </div>
    </GameWikiShell>
  );
}
