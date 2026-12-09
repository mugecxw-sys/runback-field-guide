import { ArrowLeft, ArrowRight } from 'lucide-react';
import { lostCastle2DeepGuides } from '@/lib/lost-castle-2-guides-data';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import {
  lostCastle2Config,
  lostCastle2Paths,
  lostCastle2WikiGroups,
  lostCastle2WikiMeta,
  type LostCastle2WikiCard,
  type LostCastle2WikiCategory,
} from './lost-castle-2-config';
import { LostCastle2WikiBrowser } from './lost-castle-2-wiki-browser';
import styles from './lost-castle-2-wiki.module.css';

export function LostCastle2WikiDirectoryPage() {
  return (
    <GameWikiShell
      config={lostCastle2Config}
      activeHref={lostCastle2Paths.wiki}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Lost Castle 2', href: lostCastle2Paths.overview },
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
                Lost Castle 2 Wiki · Data {lostCastle2WikiMeta.version}
              </p>
              <a className={styles.backLink} href={lostCastle2Paths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </a>
            </div>
            <h1>Lost Castle 2 Wiki Database</h1>
            <p className={styles.lead}>
              Browse {lostCastle2WikiMeta.totalEntries.toLocaleString('en-US')}{' '}
              player-facing entries across {lostCastle2WikiMeta.totalCategories}{' '}
              categories. Internal animation clips, raw debug buffs, and
              unlocalized engine records have been filtered out.
            </p>
            <div className={styles.statStrip}>
              <span className={styles.statPill}>
                <strong>{lostCastle2WikiMeta.totalCategories}</strong> categories
              </span>
              <span className={styles.statPill}>
                <strong>
                  {lostCastle2WikiMeta.totalEntries.toLocaleString('en-US')}
                </strong>{' '}
                entries
              </span>
              <span className={styles.statPill}>
                Data <strong>{lostCastle2WikiMeta.version}</strong>
              </span>
            </div>
          </header>

          <div className={styles.groupList}>
            {lostCastle2WikiGroups.map((group) => (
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

export function LostCastle2WikiCategoryPage({
  category,
  entries,
}: {
  category: LostCastle2WikiCategory;
  entries: LostCastle2WikiCard[];
}) {
  return (
    <GameWikiShell
      config={lostCastle2Config}
      activeHref={category.href}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Lost Castle 2', href: lostCastle2Paths.overview },
            { label: 'Wiki', href: lostCastle2Paths.wiki },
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
                {category.groupLabel} · Data {lostCastle2WikiMeta.version}
              </p>
              <a className={styles.backLink} href={lostCastle2Paths.wiki}>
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

          <LostCastle2WikiBrowser category={category} entries={entries} />
        </section>
      </div>
    </GameWikiShell>
  );
}

export function LostCastle2GuidesPage() {
  return (
    <GameWikiShell
      config={lostCastle2Config}
      activeHref={lostCastle2Paths.guides}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Lost Castle 2', href: lostCastle2Paths.overview },
            { label: 'Guides' },
          ]}
        />
      }
    >
      <div className={styles.wiki}>
        <section className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>Lost Castle 2 · Guides</p>
              <a className={styles.backLink} href={lostCastle2Paths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </a>
            </div>
            <h1>Lost Castle 2 Guides</h1>
            <p className={styles.lead}>
              All {lostCastle2DeepGuides.length} data-verified deep guides built
              from DefaultPackage 2026-11-05-1433 and Il2Cpp code verification:
              mechanics, build tags, story, all 9 weapons, bosses, achievements,
              Nightmare 1–5, camp progression, and co-op.
            </p>
          </header>

          <div className={styles.categoryGrid} style={{ marginTop: 16 }}>
            {lostCastle2DeepGuides.map((guide) => (
              <a
                key={guide.slug}
                href={guide.href}
                className={styles.categoryCard}
              >
                <div className={styles.categoryCardTop}>
                  <h3 className={styles.categoryCardTitle}>
                    {guide.shortTitle}
                  </h3>
                  <span className={styles.categoryCardCount}>
                    {guide.category}
                  </span>
                </div>
                <p className={styles.categoryCardDesc}>
                  {guide.description}
                </p>
                <div className={styles.categoryCardFoot}>
                  <span>{guide.chapters.length} chapters</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </GameWikiShell>
  );
}
