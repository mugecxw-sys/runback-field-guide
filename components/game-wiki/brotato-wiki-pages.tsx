import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import { BrotatoWikiBrowser } from './brotato-wiki-browser';
import {
  brotatoPaths,
  brotatoWikiConfig,
  brotatoWikiGroups,
  brotatoWikiMeta,
  type BrotatoWikiCard,
  type BrotatoWikiCategory,
} from './brotato-config';
import styles from './brotato-wiki.module.css';

export function BrotatoWikiDirectoryPage() {
  return (
    <GameWikiShell
      config={brotatoWikiConfig}
      activeHref={brotatoPaths.wiki}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Brotato', href: brotatoPaths.overview },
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
                Brotato Wiki · Patch {brotatoWikiMeta.version}
              </p>
              <Link className={styles.backLink} href={brotatoPaths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </Link>
            </div>
            <h1>Brotato Wiki</h1>
            <p className={styles.lead}>
              Browse all {brotatoWikiMeta.totalCategories} Brotato database
              categories organized into four sections across{' '}
              {brotatoWikiMeta.totalEntries.toLocaleString('en-US')} compiled
              entries from Patch {brotatoWikiMeta.version}.
            </p>
            <div className={styles.statStrip}>
              <span className={styles.statPill}>
                <strong>{brotatoWikiMeta.totalCategories}</strong> categories
              </span>
              <span className={styles.statPill}>
                <strong>
                  {brotatoWikiMeta.totalEntries.toLocaleString('en-US')}
                </strong>{' '}
                entries
              </span>
              <span className={styles.statPill}>
                Patch <strong>{brotatoWikiMeta.version}</strong>
              </span>
            </div>
          </header>

          <div className={styles.groupList}>
            {brotatoWikiGroups.map((group) => (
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

const weaponBuildLinks = [
  { label: 'Build Paths', href: brotatoPaths.builds },
  { label: 'Apprentice', href: brotatoPaths.apprentice },
  { label: 'Arms Dealer', href: brotatoPaths.armsDealer },
  { label: 'Cyborg', href: brotatoPaths.cyborg },
  { label: 'Golem', href: brotatoPaths.golem },
  { label: 'Lich', href: brotatoPaths.lich },
  { label: 'Mage', href: brotatoPaths.mage },
];

export function BrotatoWikiCategoryPage({
  category,
  entries,
}: {
  category: BrotatoWikiCategory;
  entries: BrotatoWikiCard[];
}) {
  return (
    <GameWikiShell
      config={brotatoWikiConfig}
      activeHref={category.href}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Brotato', href: brotatoPaths.overview },
            { label: 'Wiki', href: brotatoPaths.wiki },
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
              <Link className={styles.backLink} href={brotatoPaths.wiki}>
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
            {category.slug === 'weapons' && (
              <p className={styles.guideNote}>
                Tested build routes:{' '}
                {weaponBuildLinks.map((item, idx) => (
                  <span key={item.href}>
                    {idx > 0 && ' · '}
                    <Link href={item.href}>{item.label}</Link>
                  </span>
                ))}
              </p>
            )}
          </header>

          <BrotatoWikiBrowser
            key={category.slug}
            category={category}
            entries={entries}
          />
        </section>
      </div>
    </GameWikiShell>
  );
}
