import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import { slotboundPaths } from './slotbound-config';
import { SlotboundWikiBrowser } from './slotbound-wiki-browser';
import {
  slotboundWikiGroups,
  slotboundWikiMeta,
  slotboundWikiShellConfig,
  type SlotboundWikiCard,
  type SlotboundWikiCategory,
} from './slotbound-wiki-config';
import styles from './slotbound-wiki.module.css';

export function SlotboundWikiDirectoryPage() {
  return (
    <GameWikiShell
      config={slotboundWikiShellConfig}
      activeHref={slotboundPaths.wiki}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Slotbound', href: slotboundPaths.overview },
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
                Slotbound Wiki · Patch {slotboundWikiMeta.version} hotfix{' '}
                {slotboundWikiMeta.hotfix}
              </p>
              <a className={styles.backLink} href={slotboundPaths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </a>
            </div>
            <h1>Slotbound Wiki</h1>
            <p className={styles.lead}>
              Browse all {slotboundWikiMeta.totalCategories} player-facing
              Slotbound categories organized into four sections across{' '}
              {slotboundWikiMeta.totalEntries.toLocaleString('en-US')} compiled
              client entries (internal engine tables and archived catalog
              versions excluded).
            </p>
            <div className={styles.statStrip}>
              <span className={styles.statPill}>
                <strong>{slotboundWikiMeta.totalCategories}</strong> categories
              </span>
              <span className={styles.statPill}>
                <strong>
                  {slotboundWikiMeta.totalEntries.toLocaleString('en-US')}
                </strong>{' '}
                entries
              </span>
              <span className={styles.statPill}>
                Patch <strong>{slotboundWikiMeta.version}</strong>
              </span>
              <span className={styles.statPill}>
                Build <strong>{slotboundWikiMeta.steamBuild}</strong>
              </span>
            </div>
          </header>

          <div className={styles.groupList}>
            {slotboundWikiGroups.map((group) => (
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
                    <a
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

export function SlotboundWikiCategoryPage({
  category,
  entries,
}: {
  category: SlotboundWikiCategory;
  entries: SlotboundWikiCard[];
}) {
  return (
    <GameWikiShell
      config={slotboundWikiShellConfig}
      activeHref={category.href}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Slotbound', href: slotboundPaths.overview },
            { label: 'Wiki', href: slotboundPaths.wiki },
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
              <a className={styles.backLink} href={slotboundPaths.wiki}>
                <ArrowLeft size={14} aria-hidden="true" /> All Wiki Categories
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
                Icons:{' '}
                <strong>
                  {category.iconCoverage.withIcon}/{category.iconCoverage.total}
                </strong>
              </span>
              <span className={styles.statPill}>
                Patch <strong>{slotboundWikiMeta.version}</strong>
              </span>
            </div>
          </header>

          <SlotboundWikiBrowser category={category} entries={entries} />
        </section>
      </div>
    </GameWikiShell>
  );
}
