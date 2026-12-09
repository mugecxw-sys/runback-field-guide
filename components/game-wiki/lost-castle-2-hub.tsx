import Image from 'next/image';
import { ArrowRight, BookOpen, Shield, Skull, Swords } from 'lucide-react';
import type { ArticleLibrary } from '@/lib/game-articles';
import { lostCastle2DeepGuides } from '@/lib/lost-castle-2-guides-data';
import { siteUrl } from '@/lib/repo-guide-pages';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import {
  lostCastle2Config,
  lostCastle2Guides,
  lostCastle2HubHref,
  lostCastle2Icon,
  lostCastle2Paths,
  lostCastle2WeaponClasses,
  lostCastle2WikiCategories,
  lostCastle2WikiMeta,
} from './lost-castle-2-config';
import styles from './lost-castle-2-hub.module.css';

const capsule = '/images/home-prototype/lost-castle-2.webp';

const countOf = (slug: string) =>
  lostCastle2WikiCategories.find((c) => c.slug === slug)?.count ?? 0;

const coreTopics = [
  {
    slug: 'weapons',
    title: 'Weapons',
    icon: 'Icon_BOW_N001',
    desc: 'All 9 weapon classes with Lv.0–5 ATK scaling, verified sub-stats, rarity pools, and linked powers.',
  },
  {
    slug: 'armors',
    title: 'Armors',
    icon: 'Icon_suit_CA_001',
    desc: 'Light, Heavy, and Cloth armor sets with Lv.0–5 Max HP scaling and verified sub-stats.',
  },
  {
    slug: 'skills',
    title: 'Skills',
    icon: 'Gun_001',
    desc: 'Active skills with MP cost, charges, and raw attack-box hit multipliers.',
  },
  {
    slug: 'treasures',
    title: 'Treasures',
    icon: 'Icon_PassiveProps_AbosorbElectricMachine',
    desc: 'Passive treasures filterable by tier and build synergy tags (Fire, Ice, Electric, Crit, Summon, Runes).',
  },
  {
    slug: 'bosses',
    title: 'Bosses',
    icon: 'BossB003_DogP1',
    desc: 'Localized boss encounters with HP, ATK, DEF, Poise, and verified drop categories.',
  },
  {
    slug: 'monsters',
    title: 'Monsters',
    icon: 'MonB020_MutatedGoblinP2',
    desc: 'Enemy bestiary grouped by biome and faction with full base combat stats.',
  },
];

const secondarySlugs = [
  'perks',
  'active-items',
  'potions',
  'alchemy',
  'inscriptions',
  'valuables-and-shards',
  'powers',
  'quests-and-achievements',
  'camp-and-npcs',
];

export function LostCastle2Hub({ library }: { library?: ArticleLibrary }) {
  const guides = library
    ? library.articles.map((a) => ({
        id: a.id,
        slug: a.slug,
        category: a.category,
        label: a.title,
        answer: a.answer,
        href: `${lostCastle2HubHref}/${a.slug}`,
      }))
    : lostCastle2Guides;

  const secondaryCategories = secondarySlugs
    .map((slug) => lostCastle2WikiCategories.find((c) => c.slug === slug))
    .filter(
      (cat): cat is (typeof lostCastle2WikiCategories)[number] => Boolean(cat),
    );

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Lost Castle 2',
        item: siteUrl + lostCastle2HubHref,
      },
    ],
  };

  return (
    <GameWikiShell
      config={lostCastle2Config}
      activeHref={lostCastle2Paths.overview}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Lost Castle 2' },
          ]}
        />
      }
    >
      <div className={styles.hub}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c'),
          }}
        />

        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              Lost Castle 2 Field Guide · Data {lostCastle2WikiMeta.version}
            </p>
            <h1>Lost Castle 2 Wiki &amp; Guides</h1>
            <p className={styles.heroLead}>
              Structured player reference built from verified client data:
              compare all 9 weapon classes with Lv.0–5 upgrade curves, skill
              multipliers, passive treasures, potions, bosses, and progression
              guides.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryBtn} href={lostCastle2Paths.wiki}>
                <BookOpen size={15} aria-hidden="true" /> Browse Full Wiki (
                {lostCastle2WikiMeta.totalEntries.toLocaleString('en-US')})
              </a>
              <a
                className={styles.secondaryBtn}
                href={`${lostCastle2Paths.wiki}/weapons`}
              >
                <Swords size={15} aria-hidden="true" /> Weapons
              </a>
              <a
                className={styles.secondaryBtn}
                href={`${lostCastle2Paths.wiki}/bosses`}
              >
                <Skull size={15} aria-hidden="true" /> Bosses
              </a>
              <a className={styles.secondaryBtn} href={lostCastle2Paths.guides}>
                <Shield size={15} aria-hidden="true" /> Guides ({guides.length})
              </a>
            </div>
          </div>

          <div className={styles.capsuleFrame}>
            <Image
              src={capsule}
              alt="Lost Castle 2"
              width={460}
              height={215}
              unoptimized
              priority
              className={styles.capsuleImg}
            />
          </div>
        </header>

        <section className={styles.dataStrip} aria-label="Database summary">
          <div className={styles.dataCell}>
            <span className={styles.dataValue}>
              {lostCastle2WikiMeta.totalEntries.toLocaleString('en-US')}
            </span>
            <span className={styles.dataLabel}>Wiki Entries</span>
          </div>
          <div className={styles.dataCell}>
            <span className={styles.dataValue}>{countOf('weapons')}</span>
            <span className={styles.dataLabel}>Weapons (9 Classes)</span>
          </div>
          <div className={styles.dataCell}>
            <span className={styles.dataValue}>{countOf('armors')}</span>
            <span className={styles.dataLabel}>Armors</span>
          </div>
          <div className={styles.dataCell}>
            <span className={styles.dataValue}>{countOf('skills')}</span>
            <span className={styles.dataLabel}>Skills</span>
          </div>
          <div className={styles.dataCell}>
            <span className={styles.dataValue}>{countOf('treasures')}</span>
            <span className={styles.dataLabel}>Treasures</span>
          </div>
          <div className={styles.dataCell}>
            <span className={styles.dataValue}>
              {countOf('bosses') + countOf('monsters')}
            </span>
            <span className={styles.dataLabel}>Bosses &amp; Monsters</span>
          </div>
        </section>

        <section className={styles.panel} aria-labelledby="lc2-core-db">
          <div className={styles.sectionHeader}>
            <h2 id="lc2-core-db">Core Database</h2>
            <a className={styles.sectionLink} href={lostCastle2Paths.wiki}>
              All {lostCastle2WikiMeta.totalCategories} categories{' '}
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className={styles.topicGrid}>
            {coreTopics.map((topic) => (
              <a
                key={topic.slug}
                href={`${lostCastle2Paths.wiki}/${topic.slug}`}
                className={styles.topicCard}
              >
                <div className={styles.topicIconBox}>
                  <Image
                    src={lostCastle2Icon(topic.icon)}
                    alt=""
                    width={44}
                    height={44}
                    unoptimized
                    className={styles.topicIcon}
                  />
                </div>
                <div>
                  <div className={styles.topicHead}>
                    <h3 className={styles.topicTitle}>{topic.title}</h3>
                    <span className={styles.topicCount}>
                      {countOf(topic.slug).toLocaleString('en-US')}
                    </span>
                  </div>
                  <p className={styles.topicDesc}>{topic.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className={styles.panel} aria-labelledby="lc2-weapon-classes">
          <div className={styles.sectionHeader}>
            <h2 id="lc2-weapon-classes">9 Weapon Classes — Quick Cross-Filter</h2>
            <a
              className={styles.sectionLink}
              href={`${lostCastle2Paths.wiki}/weapons`}
            >
              Compare all weapons <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className={styles.classGrid}>
            {lostCastle2WeaponClasses.map((wc) => {
              const q = encodeURIComponent(wc.name);
              return (
                <div key={wc.name} className={styles.classCard}>
                  <h3 className={styles.className}>{wc.name}</h3>
                  <div className={styles.classStats}>
                    <a
                      className={styles.classLink}
                      href={`${lostCastle2Paths.wiki}/weapons?group=${q}`}
                    >
                      {wc.count} Weapons
                    </a>
                    <a
                      className={styles.classLink}
                      href={`${lostCastle2Paths.wiki}/skills?group=${q}`}
                    >
                      Skills
                    </a>
                    <a
                      className={styles.classLink}
                      href={`${lostCastle2Paths.wiki}/perks?group=${q}`}
                    >
                      {wc.perks} Perks
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className={styles.panel} aria-labelledby="lc2-systems">
          <div className={styles.sectionHeader}>
            <h2 id="lc2-systems">Items, Powers &amp; World Index</h2>
            <a className={styles.sectionLink} href={lostCastle2Paths.wiki}>
              Full directory <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className={styles.subCatGrid}>
            {secondaryCategories.map((cat) => (
              <a key={cat.slug} href={cat.href} className={styles.subCatCard}>
                <span>{cat.label}</span>
                <span className={styles.subCatCount}>
                  {cat.count.toLocaleString('en-US')}
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className={styles.panel} aria-labelledby="lc2-guides">
          <div className={styles.sectionHeader}>
            <h2 id="lc2-guides">
              Deep Guides (01–{String(lostCastle2DeepGuides.length).padStart(2, '0')} · Data-Verified)
            </h2>
            <a className={styles.sectionLink} href={lostCastle2Paths.guides}>
              All {lostCastle2DeepGuides.length} deep guides{' '}
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className={styles.guideGrid}>
            {lostCastle2DeepGuides.map((guide) => (
              <a
                key={guide.slug}
                href={guide.href}
                className={styles.guideCard}
              >
                <span className={styles.guideCat}>{guide.category}</span>
                <h3 className={styles.guideTitle}>{guide.shortTitle}</h3>
                <p className={styles.guideDesc}>{guide.description}</p>
              </a>
            ))}
          </div>
        </section>

        <p className={styles.provenance}>
          <strong>Data Provenance:</strong> Built from Lost Castle 2{' '}
          <code>DefaultPackage {lostCastle2WikiMeta.rawDataVersion}</code>{' '}
          (active catalog only, 1,238 bundles) with enums (rarity pools,
          sub-stats, armor Max HP, build synergies, drop types) verified against{' '}
          <code>il2cpp</code> metadata. Raw attack multipliers and proven
          calculation order are shown; unclosed defense/reduction terms remain
          unasserted.
        </p>
      </div>
    </GameWikiShell>
  );
}
