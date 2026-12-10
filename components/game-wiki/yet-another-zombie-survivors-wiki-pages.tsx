import { ArrowLeft, ArrowRight } from 'lucide-react';
import { yazsDeepGuides } from '@/lib/yet-another-zombie-survivors-guides-data';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import {
  yazsConfig,
  yazsPaths,
  yazsWikiGroups,
  yazsWikiMeta,
  type YazsWikiCard,
  type YazsWikiCategory,
} from './yet-another-zombie-survivors-config';
import { YazsWikiBrowser } from './yet-another-zombie-survivors-wiki-browser';
import styles from './yet-another-zombie-survivors-wiki.module.css';

export function YazsWikiDirectoryPage() {
  return (
    <GameWikiShell
      config={yazsConfig}
      activeHref={yazsPaths.wiki}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            {
              label: 'Yet Another Zombie Survivors',
              href: yazsPaths.overview,
            },
            { label: 'Wiki' },
          ]}
        />
      }
    >
      <div className={styles.wiki}>
        <section className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>
                Yet Another Zombie Survivors Wiki · Patch {yazsWikiMeta.version}
              </p>
              <a className={styles.backLink} href={yazsPaths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </a>
            </div>
            <h1>Yet Another Zombie Survivors Wiki Database</h1>
            <p className={styles.lead}>
              Browse {yazsWikiMeta.totalEntries.toLocaleString('en-US')}{' '}
              player-facing entries across {yazsWikiMeta.totalCategories}{' '}
              categories. Prototype dev arenas, internal targetable props, and
              raw Unity engine components have been excluded.
            </p>
            <div className={styles.statStrip}>
              <span className={styles.statPill}>
                <strong>{yazsWikiMeta.totalCategories}</strong> categories
              </span>
              <span className={styles.statPill}>
                <strong>
                  {yazsWikiMeta.totalEntries.toLocaleString('en-US')}
                </strong>{' '}
                entries
              </span>
              <span className={styles.statPill}>
                Patch <strong>{yazsWikiMeta.version}</strong>
              </span>
            </div>
          </header>

          <div className={styles.groupList}>
            {yazsWikiGroups.map((group) => (
              <section
                key={group.id}
                id={group.id}
                className={styles.groupSection}
                aria-labelledby={`group-${group.id}`}
              >
                <div className={styles.groupHeader}>
                  <h2 id={`group-${group.id}`}>{group.label}</h2>
                  <span className={styles.groupMeta}>
                    {group.categories.length} categories
                  </span>
                </div>
                <div className={styles.categoryGrid}>
                  {group.categories.map((cat) => (
                    <a
                      key={cat.slug}
                      href={cat.href}
                      className={styles.categoryCard}
                    >
                      <div className={styles.categoryCardTop}>
                        <h3 className={styles.categoryCardTitle}>{cat.label}</h3>
                        <span className={styles.categoryCardCount}>
                          {cat.count.toLocaleString('en-US')}
                        </span>
                      </div>
                      <p className={styles.categoryCardDesc}>
                        {cat.description}
                      </p>
                      <div className={styles.categoryCardFoot}>
                        <span>
                          Icons {cat.iconCoverage.withIcon}/
                          {cat.iconCoverage.total}
                        </span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>
      </div>
    </GameWikiShell>
  );
}

export function YazsWikiCategoryPage({
  category,
  entries,
}: {
  category: YazsWikiCategory;
  entries: YazsWikiCard[];
}) {
  return (
    <GameWikiShell
      config={yazsConfig}
      activeHref={category.href}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            {
              label: 'Yet Another Zombie Survivors',
              href: yazsPaths.overview,
            },
            { label: 'Wiki', href: yazsPaths.wiki },
            { label: category.label },
          ]}
        />
      }
    >
      <div className={styles.wiki}>
        <section className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>
                {category.groupLabel} · Patch {yazsWikiMeta.version}
              </p>
              <a className={styles.backLink} href={yazsPaths.wiki}>
                <ArrowLeft size={14} aria-hidden="true" /> All Categories
              </a>
            </div>
            <h1>{category.label}</h1>
            <p className={styles.lead}>{category.description}</p>
            <div className={styles.statStrip}>
              <span className={styles.statPill}>
                <strong>{category.count.toLocaleString('en-US')}</strong>{' '}
                entries
              </span>
              <span className={styles.statPill}>
                Icons{' '}
                <strong>
                  {category.iconCoverage.withIcon}/{category.iconCoverage.total}
                </strong>
              </span>
            </div>
          </header>

          <YazsWikiBrowser category={category} entries={entries} />
        </section>
      </div>
    </GameWikiShell>
  );
}

export function YazsGuidesPage() {
  return (
    <GameWikiShell
      config={yazsConfig}
      activeHref={yazsPaths.guides}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            {
              label: 'Yet Another Zombie Survivors',
              href: yazsPaths.overview,
            },
            { label: 'Guides' },
          ]}
        />
      }
    >
      <div className={styles.wiki}>
        <section className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>
                Yet Another Zombie Survivors · Patch {yazsWikiMeta.version} Deep Guides
              </p>
              <a className={styles.backLink} href={yazsPaths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </a>
            </div>
            <h1>Data-Verified Deep Guides (01–07)</h1>
            <p className={styles.lead}>
              IL2CPP-verified guides covering all 9 survivors, 108 ability
              formulas, 8 calibrated squad builds, 37 enemy/boss panels across
              475 waves, the 33 T0 item unlock roadmap, and One-Hit challenge
              clears.
            </p>
          </header>

          <div className={styles.groupList}>
            <section className={styles.groupSection} aria-labelledby="yazs-deep-list">
              <div className={styles.groupHeader}>
                <h2 id="yazs-deep-list">v1.0.2 Deep Guides</h2>
                <span className={styles.groupMeta}>
                  {yazsDeepGuides.length} guides
                </span>
              </div>
              <div className={styles.categoryGrid}>
                {yazsDeepGuides.map((guide) => (
                  <a
                    key={guide.slug}
                    href={guide.href}
                    className={styles.categoryCard}
                  >
                    <div className={styles.categoryCardTop}>
                      <h3 className={styles.categoryCardTitle}>
                        {guide.shortTitle}
                      </h3>
                    </div>
                    <p className={styles.categoryCardDesc}>
                      {guide.description}
                    </p>
                    <div className={styles.categoryCardFoot}>
                      <span>{guide.category}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </div>
                  </a>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </GameWikiShell>
  );
}
