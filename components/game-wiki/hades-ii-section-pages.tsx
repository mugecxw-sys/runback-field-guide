import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Compass, Swords } from 'lucide-react';
import { findLibrary, type GameArticle } from '@/lib/game-articles';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import {
  guideAnchorId,
  hadesIIHubHref,
  hadesIIPaths,
  hadesIIWikiCategories,
  hadesIIWikiConfig,
} from './hades-ii-wiki-config';
import styles from './hades-ii-wiki.module.css';

function GuideRow({ article }: { article: GameArticle }) {
  return (
    <a className={styles.sectionLink} href={`${hadesIIHubHref}/${article.slug}`}>
      <span>
        <strong>{article.title}</strong>
        <span>{article.answer}</span>
      </span>
      <ArrowRight size={15} aria-hidden="true" />
    </a>
  );
}

export function HadesIIGuidesPage() {
  const articles = findLibrary('hades-ii')?.articles ?? [];
  const groups = [...new Set(articles.map((a) => a.category))];

  return (
    <GameWikiShell
      config={hadesIIWikiConfig}
      activeHref={hadesIIPaths.guides}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Hades II', href: hadesIIPaths.overview },
            { label: 'Guides' },
          ]}
        />
      }
    >
      <div className={styles.wiki}>
        <section className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>Hades II Guides</p>
              <Link className={styles.backLink} href={hadesIIPaths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </Link>
            </div>
            <h1>
              <BookOpen
                size={24}
                aria-hidden="true"
                style={{ display: 'inline', verticalAlign: '-3px', marginRight: 8 }}
              />
              Guides
            </h1>
            <p className={styles.lead}>
              Practical routes, boon selection rules, Surface unlock steps, and
              32 Fear preparation guides.
            </p>
          </header>

          <div className={styles.sectionGrid}>
            {groups.map((group) => (
              <section
                key={group}
                id={guideAnchorId(group)}
                className={styles.sectionCard}
              >
                <h2>{group}</h2>
                <div className={styles.sectionLinkList}>
                  {articles
                    .filter((article) => article.category === group)
                    .map((article) => (
                      <GuideRow key={article.id} article={article} />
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

export function HadesIIBuildsPage() {
  const articles = findLibrary('hades-ii')?.articles ?? [];
  const buildGuides = articles.filter(
    ({ category }) => category === 'Weapons' || category === 'Fear',
  );
  const buildDatabases = ['weapons', 'aspects', 'hammer-upgrades', 'boons', 'arcana', 'keepsakes']
    .map((slug) => hadesIIWikiCategories.find((c) => c.slug === slug))
    .filter((c): c is (typeof hadesIIWikiCategories)[number] => Boolean(c));

  return (
    <GameWikiShell
      config={hadesIIWikiConfig}
      activeHref={hadesIIPaths.builds}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Hades II', href: hadesIIPaths.overview },
            { label: 'Builds' },
          ]}
        />
      }
    >
      <div className={styles.wiki}>
        <section className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>Hades II Builds</p>
              <Link className={styles.backLink} href={hadesIIPaths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </Link>
            </div>
            <h1>
              <Swords
                size={24}
                aria-hidden="true"
                style={{ display: 'inline', verticalAlign: '-3px', marginRight: 8 }}
              />
              Builds
            </h1>
            <p className={styles.lead}>
              Starting weapon plans, 32 Fear build setups, and the Wiki
              databases you need to assemble a consistent loadout.
            </p>
          </header>

          <div className={styles.sectionStack}>
            <section className={styles.sectionCard}>
              <h2>Build &amp; Fear Guides</h2>
              <div className={styles.sectionLinkList}>
                {buildGuides.map((article) => (
                  <GuideRow key={article.id} article={article} />
                ))}
              </div>
            </section>

            <section className={styles.sectionCard}>
              <h2>Build Reference Databases</h2>
              <div className={styles.categoryGrid}>
                {buildDatabases.map((category) => (
                  <Link
                    key={category.slug}
                    href={category.href}
                    className={styles.categoryCard}
                  >
                    <div className={styles.categoryTop}>
                      <h3>{category.label}</h3>
                    </div>
                    <p className={styles.categoryDesc}>{category.description}</p>
                    <div className={styles.categoryFooter}>
                      <span>{category.count.toLocaleString('en-US')} entries</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </GameWikiShell>
  );
}

export function HadesIIToolsPage() {
  const articles = findLibrary('hades-ii')?.articles ?? [];
  const fearGuides = articles.filter(({ category }) => category === 'Fear');
  const planningDatabases = ['vows', 'chaos-trials', 'arcana', 'keepsakes', 'weapons', 'boons']
    .map((slug) => hadesIIWikiCategories.find((c) => c.slug === slug))
    .filter((c): c is (typeof hadesIIWikiCategories)[number] => Boolean(c));

  return (
    <GameWikiShell
      config={hadesIIWikiConfig}
      activeHref={hadesIIPaths.tools}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Hades II', href: hadesIIPaths.overview },
            { label: 'Tools' },
          ]}
        />
      }
    >
      <div className={styles.wiki}>
        <section className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>Hades II Tools</p>
              <Link className={styles.backLink} href={hadesIIPaths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </Link>
            </div>
            <h1>
              <Compass
                size={24}
                aria-hidden="true"
                style={{ display: 'inline', verticalAlign: '-3px', marginRight: 8 }}
              />
              Tools &amp; Run Planning
            </h1>
            <p className={styles.lead}>
              Plan Fear setups, Oath of the Unseen Vows, and Surface or
              Underworld routes using RUNBACK’s verified data tables.
            </p>
          </header>

          <div className={styles.sectionStack}>
            <section id="run-planning" className={styles.sectionCard}>
              <h2>Run Planning</h2>
              <div className={styles.sectionLinkList}>
                {fearGuides.map((article) => (
                  <GuideRow key={article.id} article={article} />
                ))}
              </div>
            </section>

            <section id="database-lookups" className={styles.sectionCard}>
              <h2>Database Lookups</h2>
              <div className={styles.categoryGrid}>
                {planningDatabases.map((category) => (
                  <Link
                    key={category.slug}
                    href={category.href}
                    className={styles.categoryCard}
                  >
                    <div className={styles.categoryTop}>
                      <h3>{category.label}</h3>
                    </div>
                    <p className={styles.categoryDesc}>{category.description}</p>
                    <div className={styles.categoryFooter}>
                      <span>{category.count.toLocaleString('en-US')} entries</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </GameWikiShell>
  );
}
