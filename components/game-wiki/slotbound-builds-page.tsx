import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GameDisclosure } from '@/components/game-disclosure';
import {
  slotboundBuildsData,
  type SlotboundArchetypeBuild,
} from '@/lib/slotbound-builds-data';
import { siteUrl } from '@/lib/repo-guide-pages';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import {
  slotbound,
  slotboundConfig,
  slotboundPaths,
} from './slotbound-config';
import styles from './slotbound-builds.module.css';

function ArchetypeBlock({ build }: { build: SlotboundArchetypeBuild }) {
  return (
    <article id={build.id} className={styles.archetypePanel}>
      <header className={styles.archetypeTop}>
        <div>
          <span className={styles.tierPill}>{build.tierTag}</span>
          <h3>{build.title}</h3>
          <p className={styles.archetypeSubtitle}>{build.subtitle}</p>
        </div>
        <div className={styles.factionChips}>
          {build.factions.map((f) => (
            <a key={f.name} href={f.href} className={styles.factionChip}>
              <Image src={f.icon} alt="" width={18} height={18} unoptimized />
              <span>{f.name}</span>
            </a>
          ))}
        </div>
      </header>

      <div className={styles.loopBox}>
        <strong>Core Loop:</strong> {build.coreLoop}
      </div>

      <h4 className={styles.subLabel}>Core Roster &amp; Promotion Lines</h4>
      <div className={styles.rosterGrid}>
        {build.roster.map((unit) => (
          <a key={unit.line} href={unit.href} className={styles.unitRow}>
            <div className={styles.iconBox}>
              <Image
                src={unit.icon}
                alt=""
                width={36}
                height={36}
                unoptimized
              />
            </div>
            <div className="min-w-0">
              <div className={styles.unitMeta}>
                <span className={styles.unitRole}>{unit.role}</span>
                <span className={styles.unitGrade}>{unit.grade}</span>
              </div>
              <h4>{unit.line}</h4>
              <p>{unit.note}</p>
            </div>
          </a>
        ))}
      </div>

      <h4 className={styles.subLabel}>Key Cores &amp; Shop Items</h4>
      <div className={styles.gearGrid}>
        {build.gear.map((item) => (
          <a key={item.name} href={item.href} className={styles.gearCard}>
            <div className={styles.gearIcon}>
              <Image
                src={item.icon}
                alt=""
                width={32}
                height={32}
                unoptimized
              />
            </div>
            <div className="min-w-0">
              <span className={styles.gearTag}>{item.tag}</span>
              <h4>{item.name}</h4>
              <p>{item.desc}</p>
            </div>
          </a>
        ))}
      </div>

      <h4 className={styles.subLabel}>Imprints &amp; Traits Priority</h4>
      <div className={styles.priorityGrid}>
        {build.priorities.map((p) => (
          <div key={p.label} className={styles.priorityBox}>
            <strong>{p.label}</strong>
            <p>{p.text}</p>
          </div>
        ))}
      </div>

      <div className={styles.calloutGrid}>
        <div className={styles.calloutGood}>
          <strong>Power Spike &amp; Tempo:</strong> {build.tempo}
        </div>
        <div className={styles.calloutWarn}>
          <strong>Weaknesses &amp; Counterplay:</strong> {build.counterplay}
        </div>
      </div>
    </article>
  );
}

export function SlotboundBuildsPageView() {
  const data = slotboundBuildsData;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: data.title,
        description: data.description,
        datePublished: data.publishedAt,
        inLanguage: 'en',
        mainEntityOfPage: siteUrl + slotboundPaths.builds,
        author: {
          '@type': 'Organization',
          name: 'RUNBACK',
          url: siteUrl + '/about',
        },
        publisher: {
          '@type': 'Organization',
          '@id': siteUrl + '/#organization',
          name: 'RUNBACK',
          url: siteUrl,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: slotbound.title,
            item: siteUrl + slotboundPaths.overview,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Builds',
            item: siteUrl + slotboundPaths.builds,
          },
        ],
      },
    ],
  };

  return (
    <GameWikiShell
      config={slotboundConfig}
      activeHref={slotboundPaths.builds}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: slotbound.title, href: slotboundPaths.overview },
            { label: 'Builds' },
          ]}
        />
      }
    >
      <article className={styles.builds}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
        <div className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>{data.eyebrow}</p>
              <a className={styles.backLink} href={slotboundPaths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </a>
            </div>
            <h1>{data.title}</h1>
            <p className={styles.published}>
              By RUNBACK · Published{' '}
              <time dateTime={data.publishedAt}>
                {data.publishedAt.slice(0, 10)}
              </time>{' '}
              · {data.versionLabel}
            </p>

            <div className={styles.tldr}>
              <strong>Meta Summary:</strong> {data.tldr}
            </div>

            <nav className={styles.tocStrip} aria-label="Builds sections">
              <a href="#foundation" className={styles.tocPill}>
                <span className={styles.tocNum}>01</span> Build Triangle
              </a>
              {data.archetypes.map((a, idx) => (
                <a key={a.id} href={`#${a.id}`} className={styles.tocPill}>
                  <span className={styles.tocNum}>0{idx + 2}</span> {a.navLabel}
                </a>
              ))}
              <a href="#variant-comps" className={styles.tocPill}>
                <span className={styles.tocNum}>05</span> Variant Comps
              </a>
              <a href="#faction-tier-list" className={styles.tocPill}>
                <span className={styles.tocNum}>06</span> 10 Factions Tier List
              </a>
              <a href="#imprint-priority" className={styles.tocPill}>
                <span className={styles.tocNum}>07</span> 33 Imprints Priority
              </a>
            </nav>
          </header>

          <section id="foundation" className={styles.section}>
            <h2 className={styles.sectionTitle}>
              The Team-Building Triangle: Symbols, Promotions &amp; Synergies
            </h2>
            <p className={styles.sectionLead}>
              Every high-winrate Slotbound composition balances three interlocking
              constraints from Wave 1 through Endless Mode.
            </p>
            <div className={styles.pillarGrid}>
              {data.pillars.map((p) => (
                <div key={p.title} className={styles.pillarCard}>
                  <span className={styles.pillarTag}>{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              Top 3 Meta Archetypes (Campaign &amp; Endless)
            </h2>
            <p className={styles.sectionLead}>
              Verified promotion lines, Core &amp; Shop Item engines, Imprint
              priorities, and stage-specific counterplay for v1.0.4-hotfix2.
            </p>
            {data.archetypes.map((build) => (
              <ArchetypeBlock key={build.id} build={build} />
            ))}
          </section>

          <section id="variant-comps" className={styles.section}>
            <h2 className={styles.sectionTitle}>
              Two Advanced Variant Compositions
            </h2>
            <p className={styles.sectionLead}>
              Situational pivots designed for dense horde waves, high-HP bosses,
              and late Endless affixes.
            </p>
            <div className={styles.variantGrid}>
              {data.variants.map((v) => (
                <div key={v.title} className={styles.variantCard}>
                  <span className={styles.tierPill}>{v.tag}</span>
                  <h3>{v.title}</h3>
                  <p className={styles.variantSkeleton}>{v.skeleton}</p>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="faction-tier-list" className={styles.section}>
            <h2 className={styles.sectionTitle}>
              All 10 Faction Synergies: Thresholds &amp; Tier Ratings
            </h2>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>Faction</th>
                    <th>Units</th>
                    <th>Thresholds</th>
                    <th>Synergy Effect</th>
                    <th>Tier &amp; Role</th>
                  </tr>
                </thead>
                <tbody>
                  {data.factionsTable.map((row) => (
                    <tr key={row.name}>
                      <td>
                        <a
                          href={`${slotboundPaths.wiki}/factions?q=${encodeURIComponent(row.name)}`}
                          className={styles.factionCell}
                        >
                          <Image
                            src={row.icon}
                            alt=""
                            width={22}
                            height={22}
                            unoptimized
                          />
                          <span>{row.name}</span>
                        </a>
                      </td>
                      <td>{row.count}</td>
                      <td>{row.thresholds}</td>
                      <td>{row.effect}</td>
                      <td>
                        <span
                          className={
                            row.tier === 'T0'
                              ? styles.tierT0
                              : row.tier === 'T1'
                                ? styles.tierT1
                                : styles.tierT2
                          }
                        >
                          {row.tier}
                        </span>{' '}
                        · {row.role}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="imprint-priority" className={styles.section}>
            <h2 className={styles.sectionTitle}>
              All 33 Imprints: Grab Priority by Role
            </h2>
            <p className={styles.sectionLead}>
              Imprint slots scale strictly by unit grade: Normal (1) · Advanced
              (2) · Rare/Special (3) · Legendary (4) · Prism (5).
            </p>
            <div className={styles.imprintGrid}>
              {data.imprintTiers.map((tier) => (
                <div key={tier.title} className={styles.imprintCard}>
                  <h3>{tier.title}</h3>
                  <p>{tier.text}</p>
                </div>
              ))}
            </div>
          </section>

          <nav
            className={styles.relatedStrip}
            aria-label="Explore more Slotbound resources"
          >
            <h2>Explore More Slotbound Guides &amp; Databases</h2>
            <div className={styles.relatedLinks}>
              <a href={`${slotboundPaths.guides}/tier-list`}>
                Items, Cores &amp; Imprints Tier List{' '}
                <ArrowRight size={13} aria-hidden="true" />
              </a>
              <a href={`${slotboundPaths.guides}/units-and-awakenings`}>
                155 Units &amp; Awakenings{' '}
                <ArrowRight size={13} aria-hidden="true" />
              </a>
              <a href={`${slotboundPaths.guides}/beginner-guide`}>
                Beginner &amp; Tech Tree Guide{' '}
                <ArrowRight size={13} aria-hidden="true" />
              </a>
              <a href={`${slotboundPaths.wiki}/factions`}>
                Factions Wiki <ArrowRight size={13} aria-hidden="true" />
              </a>
              <a href={`${slotboundPaths.wiki}/imprints`}>
                Imprints Wiki (33) <ArrowRight size={13} aria-hidden="true" />
              </a>
              <a href={`${slotboundPaths.wiki}/cores`}>
                Cores Wiki <ArrowRight size={13} aria-hidden="true" />
              </a>
            </div>
          </nav>

          <GameDisclosure
            gameHref={slotboundPaths.overview}
            position="hub"
            className="mt-5"
          />
        </div>
      </article>
    </GameWikiShell>
  );
}
