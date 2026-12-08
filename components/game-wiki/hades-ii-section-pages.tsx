import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Download,
  Swords,
  Wrench,
} from 'lucide-react';
import { findLibrary, type GameArticle } from '@/lib/game-articles';
import {
  hadesIIBuilds,
  hadesIIBuildsFaq,
  hadesIIBuildsVersion,
} from '@/lib/hades-ii-builds-data';
import { getHadesIIWikiIcon } from '@/lib/hades-ii-image-manifest';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import {
  HadesIIBuildsBrowser,
  type HadesIIBuildSummaryRow,
} from './hades-ii-builds-browser';
import {
  guideAnchorId,
  hadesIIHubHref,
  hadesIIPaths,
  hadesIIWikiCategories,
  hadesIIWikiConfig,
} from './hades-ii-wiki-config';
import buildStyles from './hades-ii-build.module.css';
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

  const buildSummaryRows: HadesIIBuildSummaryRow[] = hadesIIBuilds.map((b) => {
    const iconAsset =
      getHadesIIWikiIcon(b.aspectIcon) ?? getHadesIIWikiIcon(b.weaponIcon);
    return {
      buildId: b.buildId,
      slug: b.slug,
      href: b.href,
      weaponName: b.weaponName,
      aspectName: b.aspectName,
      iconSrc: iconAsset?.src,
      archetypeTag: b.archetypeTag,
      coreGods: b.coreGods,
      signatureDuo: b.signatureDuo,
      tldr: b.tldr,
    };
  });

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
              <p className={styles.eyebrow}>
                Hades II Builds · {hadesIIBuildsVersion}
              </p>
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
              Hades II Best Builds ({hadesIIBuilds.length} Aspects · 6 Nocturnal Arms)
            </h1>
            <p className={styles.lead}>
              Complete meta loadouts for all {hadesIIBuilds.length} Aspects
              across all 6 Nocturnal Arms in {hadesIIBuildsVersion} — with Boon
              priorities, Daedalus Hammers, 30-Grasp Arcana, Selene Hex
              synergies, and Region 1–4 Keepsake paths for Underworld and
              Surface runs.
            </p>
          </header>

          <div className={styles.sectionStack}>
            <div className={buildStyles.build}>
              <section className={buildStyles.blockSection} style={{ marginTop: 0 }}>
                <h2 className={buildStyles.blockHeading}>
                  Nocturnal Arms Meta Builds ({hadesIIBuildsVersion})
                </h2>
                <HadesIIBuildsBrowser items={buildSummaryRows} />
              </section>

              <section className={buildStyles.blockSection}>
                <h2 className={buildStyles.blockHeading}>
                  Quick Navigation Index
                </h2>
                <div className={buildStyles.tableWrap}>
                  <table>
                    <thead>
                      <tr>
                        <th>Weapon &amp; Aspect</th>
                        <th>Archetype</th>
                        <th>Core Gods</th>
                        <th>Signature Duo / Legendary</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hadesIIBuilds.map((build) => (
                        <tr key={build.slug}>
                          <td>
                            <a
                              href={build.href}
                              className={buildStyles.backLink}
                            >
                              {build.weaponName} — {build.aspectName}
                            </a>
                          </td>
                          <td>{build.archetypeTag}</td>
                          <td>{build.coreGods.join(' + ')}</td>
                          <td>{build.signatureDuo}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className={buildStyles.blockSection}>
                <h2 className={buildStyles.blockHeading}>
                  Frequently Asked Questions
                </h2>
                <div className={buildStyles.faqList}>
                  {hadesIIBuildsFaq.map((item) => (
                    <div key={item.question} className={buildStyles.faqItem}>
                      <h3>{item.question}</h3>
                      <p>{item.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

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
              Download our standalone single-player Sandbox Trainer (Plus 14) or
              plan Fear setups, Oath of the Unseen Vows, and Surface or
              Underworld routes using RUNBACK’s verified data tables.
            </p>
          </header>

          <div className={styles.sectionStack}>
            <section id="sandbox-trainer" className={styles.sectionCard}>
              <h2>
                <Wrench
                  size={17}
                  aria-hidden="true"
                  style={{ display: 'inline', verticalAlign: '-2px', marginRight: 7 }}
                />
                Standalone Desktop Tool
              </h2>
              <div className="border border-[var(--stroke)] bg-[var(--surface)] p-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--mint)]">
                      Single-Player Windows Utility · v2.1.0 · Verified Build 143476
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-bold text-[var(--ink)]">
                      Hades II Sandbox Trainer (Plus 14)
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-xs leading-5 text-[var(--soft)]">
                      Test 32 Fear encounters, Boon synergies, and weapon routes
                      with 14 global hotkeys—God Mode, Infinite Health &amp;
                      Mana, Movement/Game Speed, 100% Crit, One-Hit Kill,
                      Damage/Defense Multipliers, plus Gold, Resource, and Reroll
                      editors. Ships as a single executable with built-in
                      ReturnOfModding setup, English/Chinese UI, and automatic
                      ~3-second vanilla restore on close.
                    </p>
                    <div className={styles.statStrip}>
                      <span className={styles.statPill}>
                        <strong>14</strong> Hotkeys
                      </span>
                      <span className={styles.statPill}>
                        <strong>3.73 MB</strong> ZIP (R2 CDN)
                      </span>
                      <span className={styles.statPill}>
                        <strong>EN / 中文</strong> Bilingual UI
                      </span>
                      <span className={styles.statPill}>
                        <strong>~3s</strong> Auto-Restore
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <Link
                      href={hadesIIPaths.sandboxTrainer}
                      className="inline-flex min-h-10 items-center gap-1.5 border border-[var(--mint)] bg-[var(--over)] px-4 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--inset)]"
                    >
                      Guide &amp; 14 Hotkeys
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <a
                      href="https://media.roguelikegame.org/downloads/hades-ii/Hades-II-Sandbox-Trainer-Plus14-v2.1.0.zip"
                      download="Hades-II-Sandbox-Trainer-Plus14-v2.1.0.zip"
                      className="inline-flex min-h-10 items-center gap-1.5 border border-[var(--stroke)] bg-[var(--inset)] px-4 text-xs font-semibold text-[var(--soft)] transition-colors hover:border-[var(--mint)] hover:text-[var(--ink)]"
                    >
                      <Download size={14} aria-hidden="true" />
                      Download v2.1.0 ZIP
                    </a>
                  </div>
                </div>
              </div>
            </section>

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
