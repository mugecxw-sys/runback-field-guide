import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import { HadesIIWikiBrowser } from './hades-ii-wiki-browser';
import {
  hadesIIPaths,
  hadesIIWikiConfig,
  hadesIIWikiGroups,
  hadesIIWikiMeta,
  type HadesIIWikiCard,
  type HadesIIWikiCategory,
} from './hades-ii-wiki-config';
import styles from './hades-ii-wiki.module.css';

export function HadesIIWikiDirectoryPage() {
  return (
    <GameWikiShell
      config={hadesIIWikiConfig}
      activeHref={hadesIIPaths.wiki}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Hades II', href: hadesIIPaths.overview },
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
                Hades II Wiki · Pack {hadesIIWikiMeta.version}
              </p>
              <Link className={styles.backLink} href={hadesIIPaths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </Link>
            </div>
            <h1>Hades II Wiki</h1>
            <p className={styles.lead}>
              Browse all {hadesIIWikiMeta.totalCategories} Hades II database
              categories organized into five sections across{' '}
              {hadesIIWikiMeta.totalEntries.toLocaleString('en-US')} compiled
              entries.
            </p>
            <div className={styles.statStrip}>
              <span className={styles.statPill}>
                <strong>{hadesIIWikiMeta.totalCategories}</strong> categories
              </span>
              <span className={styles.statPill}>
                <strong>
                  {hadesIIWikiMeta.totalEntries.toLocaleString('en-US')}
                </strong>{' '}
                entries
              </span>
              <span className={styles.statPill}>
                Pack <strong>{hadesIIWikiMeta.version}</strong>
              </span>
            </div>
          </header>

          <div className={styles.groupList}>
            {hadesIIWikiGroups.map((group) => (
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
                  {group.categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={category.href}
                      className={styles.categoryCard}
                    >
                      <div className={styles.categoryTop}>
                        <h3>{category.label}</h3>
                      </div>
                      <p className={styles.categoryDesc}>
                        {category.description}
                      </p>
                      <div className={styles.categoryFooter}>
                        <span>
                          {category.count.toLocaleString('en-US')} entries
                        </span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </div>
                    </Link>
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

export function HadesIIWikiCategoryPage({
  category,
  entries,
}: {
  category: HadesIIWikiCategory;
  entries: HadesIIWikiCard[];
}) {
  return (
    <GameWikiShell
      config={hadesIIWikiConfig}
      activeHref={category.href}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Hades II', href: hadesIIPaths.overview },
            { label: 'Wiki', href: hadesIIPaths.wiki },
            { label: category.label },
          ]}
        />
      }
    >
      <div className={styles.wiki}>
        <section className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>{category.groupLabel}</p>
              <Link className={styles.backLink} href={hadesIIPaths.wiki}>
                <ArrowLeft size={14} aria-hidden="true" /> All Wiki Categories
              </Link>
            </div>
            <h1>{category.label}</h1>
            <p className={styles.lead}>{category.description}</p>
            <div className={styles.statStrip}>
              <span className={styles.statPill}>
                <strong>{category.count.toLocaleString('en-US')}</strong>{' '}
                entries
              </span>
              <span className={styles.statPill}>
                Icons:{' '}
                <strong>
                  {category.iconCoverage.withIcon}/{category.iconCoverage.total}
                </strong>
              </span>
            </div>
          </header>

          <HadesIIWikiBrowser
            key={category.slug}
            category={category}
            entries={entries}
          />
        </section>
      </div>
    </GameWikiShell>
  );
}
