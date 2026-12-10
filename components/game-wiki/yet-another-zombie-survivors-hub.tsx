import Image from 'next/image';
import { ArrowRight, BookOpen, Shield, Skull, Swords, Users } from 'lucide-react';
import type { ArticleLibrary } from '@/lib/game-articles';
import { yazsDeepGuides } from '@/lib/yet-another-zombie-survivors-guides-data';
import { siteUrl } from '@/lib/repo-guide-pages';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import {
  yazsConfig,
  yazsHubHref,
  yazsIcon,
  yazsPaths,
  yazsSurvivorsRoster,
  yazsWikiCategories,
  yazsWikiMeta,
} from './yet-another-zombie-survivors-config';
import styles from './yet-another-zombie-survivors-hub.module.css';

const capsule = '/images/home-prototype/yet-another-zombie-survivors.webp';

const countOf = (slug: string) =>
  yazsWikiCategories.find((c) => c.slug === slug)?.count ?? 0;

const coreTopics = [
  {
    slug: 'survivors',
    title: 'Survivors',
    icon: 'UI_Dialog_Portret_SWAT_Main_4974',
    desc: 'All 9 playable survivors with role tags, recruit conditions, and cross-linked weapons & abilities.',
  },
  {
    slug: 'weapons',
    title: 'Weapons',
    icon: 'UI_Upgrade_Icon_Subicon_Ranger_Weapon_Cr_5372',
    desc: 'All 45 survivor weapons and tier upgrades filterable by survivor and elemental synergy hashtag.',
  },
  {
    slug: 'abilities',
    title: 'Abilities & Evolutions',
    icon: 'UI_Upgrade_Icon_Subicon_Swat_GrenadeTrai_4351',
    desc: 'All 108 active abilities and dual evolutions across all 9 survivors with base-to-evolution links.',
  },
  {
    slug: 'items',
    title: 'Items',
    icon: 'icon_mushroom-boletus_LP_4466',
    desc: '134 in-run items with stack limits, drop weights, behavior types, and achievement unlock links.',
  },
  {
    slug: 'skill-tree',
    title: 'Skill Tree',
    icon: 'SkillBtn_Icon_Engineer_BackpackElectrocu_4423',
    desc: '245 permanent Team & Survivor Skill Tree upgrades with rank gates, point costs, and prerequisites.',
  },
  {
    slug: 'bosses',
    title: 'Bosses & Events',
    icon: 'GameOver_EnemyIcon_ArenaBoss01_4456',
    desc: 'Arena final bosses, mini-bosses, and arena events with freeze/knockback modifiers by arena.',
  },
];

const secondarySlugs = [
  'badges',
  'passives',
  'enemies',
  'arenas',
  'quests',
  'achievements',
];

export function YetAnotherZombieSurvivorsHub({
  library: _library,
}: {
  library?: ArticleLibrary;
}) {
  void _library;
  const secondaryCategories = secondarySlugs
    .map((slug) => yazsWikiCategories.find((c) => c.slug === slug))
    .filter(
      (cat): cat is (typeof yazsWikiCategories)[number] => Boolean(cat),
    );

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Yet Another Zombie Survivors',
        item: siteUrl + yazsHubHref,
      },
    ],
  };

  return (
    <GameWikiShell
      config={yazsConfig}
      activeHref={yazsPaths.overview}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Yet Another Zombie Survivors' },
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
              Yet Another Zombie Survivors Field Guide · Patch{' '}
              {yazsWikiMeta.version}
            </p>
            <h1>Yet Another Zombie Survivors Wiki &amp; Guides</h1>
            <p className={styles.heroLead}>
              Structured player reference built from verified PC v
              {yazsWikiMeta.version} client data: compare all 9 survivors, 45
              weapons, 108 abilities &amp; evolutions, 135 items, 245 Skill Tree
              nodes, bosses, quests, and achievement unlock chains.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryBtn} href={yazsPaths.wiki}>
                <BookOpen size={15} aria-hidden="true" /> Browse Full Wiki (
                {yazsWikiMeta.totalEntries.toLocaleString('en-US')})
              </a>
              <a
                className={styles.secondaryBtn}
                href={`${yazsPaths.wiki}/survivors`}
              >
                <Users size={15} aria-hidden="true" /> Survivors
              </a>
              <a
                className={styles.secondaryBtn}
                href={`${yazsPaths.wiki}/weapons`}
              >
                <Swords size={15} aria-hidden="true" /> Weapons
              </a>
              <a
                className={styles.secondaryBtn}
                href={`${yazsPaths.wiki}/bosses`}
              >
                <Skull size={15} aria-hidden="true" /> Bosses
              </a>
              <a className={styles.secondaryBtn} href={yazsPaths.guides}>
                <Shield size={15} aria-hidden="true" /> Guides (
                {yazsDeepGuides.length})
              </a>
            </div>
          </div>

          <div className={styles.capsuleFrame}>
            <Image
              src={capsule}
              alt="Yet Another Zombie Survivors"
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
              {yazsWikiMeta.totalEntries.toLocaleString('en-US')}
            </span>
            <span className={styles.dataLabel}>Wiki Entries</span>
          </div>
          <div className={styles.dataCell}>
            <span className={styles.dataValue}>{countOf('survivors')}</span>
            <span className={styles.dataLabel}>Survivors</span>
          </div>
          <div className={styles.dataCell}>
            <span className={styles.dataValue}>{countOf('weapons')}</span>
            <span className={styles.dataLabel}>Weapons</span>
          </div>
          <div className={styles.dataCell}>
            <span className={styles.dataValue}>{countOf('abilities')}</span>
            <span className={styles.dataLabel}>Abilities</span>
          </div>
          <div className={styles.dataCell}>
            <span className={styles.dataValue}>{countOf('items')}</span>
            <span className={styles.dataLabel}>Items</span>
          </div>
          <div className={styles.dataCell}>
            <span className={styles.dataValue}>{countOf('achievements')}</span>
            <span className={styles.dataLabel}>Achievements</span>
          </div>
        </section>

        <section className={styles.panel} aria-labelledby="yazs-core-db">
          <div className={styles.sectionHeader}>
            <h2 id="yazs-core-db">Core Database</h2>
            <a className={styles.sectionLink} href={yazsPaths.wiki}>
              All {yazsWikiMeta.totalCategories} categories{' '}
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className={styles.topicGrid}>
            {coreTopics.map((topic) => (
              <a
                key={topic.slug}
                href={`${yazsPaths.wiki}/${topic.slug}`}
                className={styles.topicCard}
              >
                <div className={styles.topicIconBox}>
                  <Image
                    src={yazsIcon(topic.icon)}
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

        <section className={styles.panel} aria-labelledby="yazs-survivors">
          <div className={styles.sectionHeader}>
            <h2 id="yazs-survivors">9 Survivors — Quick Cross-Filter</h2>
            <a
              className={styles.sectionLink}
              href={`${yazsPaths.wiki}/survivors`}
            >
              Compare all survivors{' '}
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className={styles.classGrid}>
            {yazsSurvivorsRoster.map((s) => {
              const q = encodeURIComponent(s.name);
              return (
                <div key={s.name} className={styles.classCard}>
                  <h3 className={styles.className}>{s.name}</h3>
                  <p className={styles.classRole}>{s.role}</p>
                  <div className={styles.classStats}>
                    <a
                      className={styles.classLink}
                      href={`${yazsPaths.wiki}/weapons?group=${q}`}
                    >
                      Weapons
                    </a>
                    <a
                      className={styles.classLink}
                      href={`${yazsPaths.wiki}/abilities?group=${q}`}
                    >
                      Abilities
                    </a>
                    <a
                      className={styles.classLink}
                      href={`${yazsPaths.wiki}/skill-tree?group=${q}`}
                    >
                      Skill Tree
                    </a>
                    <a
                      className={styles.classLink}
                      href={`${yazsPaths.wiki}/quests?group=${q}`}
                    >
                      Quests
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className={styles.panel} aria-labelledby="yazs-systems">
          <div className={styles.sectionHeader}>
            <h2 id="yazs-systems">Upgrades, Bestiary &amp; Unlocks Index</h2>
            <a className={styles.sectionLink} href={yazsPaths.wiki}>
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

        <section className={styles.panel} aria-labelledby="yazs-guides">
          <div className={styles.sectionHeader}>
            <h2 id="yazs-guides">
              Deep Guides (01–
              {String(yazsDeepGuides.length).padStart(2, '0')} · IL2CPP Verified)
            </h2>
            <a className={styles.sectionLink} href={yazsPaths.guides}>
              All {yazsDeepGuides.length} deep guides{' '}
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className={styles.guideGrid}>
            {yazsDeepGuides.map((guide) => (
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
          <strong>Data Provenance:</strong> Built from Yet Another Zombie
          Survivors PC <code>v{yazsWikiMeta.version}</code> (Steam build{' '}
          <code>{yazsWikiMeta.steamBuild}</code>, Unity 2022.3.62f2 IL2CPP) with
          localized strings from <code>I2.Loc.LanguageSourceAsset</code>,
          IL2CPP-traced ability damage formulas (108 abilities / 175 branches),
          and verified combat stats for all 37 enemies &amp; bosses across 475
          scene waves. Internal prototype arenas, targetable props, and raw
          engine components are excluded.
        </p>
      </div>
    </GameWikiShell>
  );
}
