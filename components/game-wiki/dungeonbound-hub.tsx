import Image from 'next/image';
import { siteUrl } from '@/lib/repo-guide-pages';
import { BookOpen, Castle, ChevronRight, Swords, Users } from 'lucide-react';
import {
  dungeonbound,
  dungeonboundConfig,
  dungeonboundPaths,
} from './dungeonbound-config';
import { GameWikiShell } from './game-wiki';
import styles from './dungeonbound-hub.module.css';

const art = '/images/games/dungeonbound/hub';
const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    {
      '@type': 'ListItem',
      position: 2,
      name: dungeonbound.title,
      item: siteUrl + dungeonboundConfig.hubHref,
    },
  ],
};

const topics = [
  {
    href: `${dungeonboundPaths.wiki}/items`,
    title: 'Items',
    image: `${art}/items.webp`,
    description: 'Gear shapes, effects, and inventory placement.',
  },
  {
    href: `${dungeonboundPaths.guides}#forge-guide`,
    title: 'Forge',
    image: `${art}/forge.webp`,
    description: 'Fuse two pieces of gear to combine their powers.',
  },
  {
    href: `${dungeonboundPaths.wiki}/roguelite-characters`,
    title: 'Heroes',
    image: `${art}/heroes.webp`,
    description: 'Heroes and the gear they start with.',
  },
  {
    href: `${dungeonboundPaths.wiki}/enemies`,
    title: 'Enemies',
    image: '/images/games/dungeonbound/wiki-art/encounter.webp',
    description: 'Look up enemies and their combat stats.',
  },
];

const guides = [
  {
    href: `${dungeonboundPaths.guides}#inventory-guide`,
    title: 'Item System Overview',
    image: 'items',
    description: 'Make room for new gear and check what changes when it moves.',
  },
  {
    href: `${dungeonboundPaths.guides}#forge-guide`,
    title: 'Forge Guide',
    image: 'forge',
    description: 'How gear fusion works and what to check before you fuse.',
  },
];

const modes = [
  {
    title: 'Campaign',
    description: 'Play solo or in online co-op.',
    icon: Users,
  },
  {
    title: 'Climb',
    description:
      'Battle builds left by other players, matched to the strength of your board.',
    icon: Swords,
  },
];

export function DungeonboundHub() {
  return (
    <GameWikiShell
      config={dungeonboundConfig}
      activeHref={dungeonboundConfig.hubHref}
    >
      <div className={styles.hub}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c'),
          }}
        />
        <header id="overview" className={styles.hero}>
          <Image
            src={`${art}/corridor.webp`}
            alt=""
            fill
            unoptimized
            priority
            className={styles.heroArt}
          />
          <div className={styles.heroCopy}>
            <h1>Dungeonbound</h1>
            <p>
              A pixel-art roguelike autobattler where the gear you pack and
              where you place it shape the fight.
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href={dungeonboundPaths.guides}>
                Start with Guides <ChevronRight aria-hidden="true" size={15} />
              </a>
              <a href={`${dungeonboundPaths.wiki}/items`}>
                Browse Items <ChevronRight aria-hidden="true" size={15} />
              </a>
            </div>
          </div>
        </header>

        <nav className={styles.topics} aria-label="Dungeonbound topics">
          {topics.map(({ href, title, image, description }) => (
            <a key={href} href={href} className={styles.topic}>
              <Image src={image} alt="" width={88} height={80} unoptimized />
              <span>
                <strong>{title}</strong>
                <span>{description}</span>
              </span>
              <ChevronRight aria-hidden="true" size={14} />
            </a>
          ))}
        </nav>

        <div className={styles.spread}>
          <section
            className={styles.panel}
            aria-labelledby="dungeonbound-overview"
          >
            <h2 id="dungeonbound-overview">
              <Castle aria-hidden="true" />
              How a Run Works
            </h2>
            <div className={styles.overviewBody}>
              <Image
                src={`${art}/gate.webp`}
                alt=""
                width={320}
                height={202}
                unoptimized
              />
              <ol className={styles.steps}>
                <li>
                  <strong>Pack your grid.</strong> Start with your hero’s gear
                  and check which effects depend on placement.
                </li>
                <li>
                  <strong>Fuse gear.</strong> At the forge, combine two items
                  and check how the result fits.
                </li>
                <li>
                  <strong>Watch the fight.</strong> Use the result to decide
                  what to move or replace before the next battle.
                </li>
              </ol>
            </div>
            <ul className={styles.modes}>
              {modes.map(({ title, description, icon: Icon }) => (
                <li key={title}>
                  <Icon aria-hidden="true" size={17} />
                  <span>
                    <strong>{title}</strong>
                    {description}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section
            className={styles.panel}
            aria-labelledby="dungeonbound-recommended"
          >
            <h2 id="dungeonbound-recommended">
              <BookOpen aria-hidden="true" />
              Start Here
            </h2>
            <ul className={styles.recommendations}>
              {guides.map(({ href, title, image, description }) => (
                <li key={href}>
                  <a href={href}>
                    <Image
                      src={`${art}/${image}.webp`}
                      alt=""
                      width={88}
                      height={80}
                      unoptimized
                    />
                    <span>
                      <strong>{title}</strong>
                      <span>{description}</span>
                    </span>
                    <ChevronRight aria-hidden="true" size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <a className={styles.source} href={dungeonbound.sourceHref}>
          Dungeonbound on Steam <ChevronRight aria-hidden="true" size={14} />
        </a>
      </div>
    </GameWikiShell>
  );
}
