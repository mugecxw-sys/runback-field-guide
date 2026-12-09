import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GameDisclosure } from '@/components/game-disclosure';
import {
  slotboundStageGuides,
  slotboundStagesSteamBuild,
  slotboundStagesVersion,
  type SlotboundStageGuideData,
} from '@/lib/slotbound-stages-data';
import { siteUrl } from '@/lib/repo-guide-pages';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import {
  slotbound,
  slotboundConfig,
  slotboundPaths,
} from './slotbound-config';
import { SlotboundStageWaveTabs } from './slotbound-stage-wave-tabs';
import styles from './slotbound-stages.module.css';

export function SlotboundStagesIndexPage() {
  return (
    <GameWikiShell
      config={slotboundConfig}
      activeHref={slotboundPaths.stages}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: slotbound.title, href: slotboundPaths.overview },
            { label: 'Stages' },
          ]}
        />
      }
    >
      <div className={styles.stages}>
        <section className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>
                Slotbound Campaign Stages · {slotboundStagesVersion}
              </p>
              <a className={styles.backLink} href={slotboundPaths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </a>
            </div>
            <h1>
              Slotbound 6-Stage Campaign Guide: All 360 Waves, Bosses &amp;
              Positioning
            </h1>
            <p className={styles.published}>
              By RUNBACK · Steam Build {slotboundStagesSteamBuild} (
              {slotboundStagesVersion}) Verified
            </p>
            <div className={styles.tldr}>
              <strong>Complete 360-Wave Reference:</strong> Exact initial spawn
              rosters and roll probabilities across Easy (10), Normal (20), and
              Hard (30) for all 6 stages—plus every Boss counterplay rule and
              Split Space Waves 1–4 lane-baiting mechanics.
            </div>
          </header>

          <section className={styles.section}>
            <h2>Universal Campaign Rules &amp; Pacing</h2>
            <div className={styles.ruleGrid}>
              <div className={styles.ruleCard}>
                <h3>Difficulty Milestones</h3>
                <p>
                  <strong>Easy (10):</strong> Fixed check on W5, Boss on W10.{' '}
                  <strong>Normal (20):</strong> Judgement Waves on W5/15, Bosses
                  on W10/20. <strong>Hard (30):</strong> Judgement on W5/15/25,
                  Bosses on W10/20/30. Clear Stage 6 Easy to unlock Endless Mode.
                </p>
              </div>
              <div className={styles.ruleCard}>
                <h3>Judgement Wave Gold Discipline</h3>
                <p>
                  Always bank <strong>250–500 Gold</strong> before Waves 5, 15,
                  and 25. You cap Tactical Interest (+50 Gold) and guarantee 2–3
                  emergency paid spins (100 / 150 / 200 Gold) on must-win waves.
                </p>
              </div>
              <div className={styles.ruleCard}>
                <h3>Boss Positioning Fundamentals</h3>
                <p>
                  Never clump your whole roster against knockback, stun, or
                  piercing bosses. Anchor your main tank upfront, stagger
                  healers off the tank’s line, and carry Escape Cloak / Guardian
                  Blades / Templar shields.
                </p>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2>All 6 Campaign Stages (Select a Stage for Full Wave Tables)</h2>
            <div className={styles.stageGrid}>
              {slotboundStageGuides.map((stage) => (
                <a
                  key={stage.slug}
                  href={`${slotboundPaths.stages}/${stage.slug}`}
                  className={styles.stageCard}
                >
                  <div className={styles.stageCardTop}>
                    <h3>
                      Stage {stage.id}: {stage.name}
                    </h3>
                    <span className={styles.weightTag}>
                      Endless Weight {stage.endlessWeight}
                    </span>
                  </div>
                  <p>{stage.threatSummary}</p>
                  <div className={styles.bossStrip}>
                    {stage.bosses.map((boss) => (
                      <span key={boss.name} className={styles.bossMini}>
                        <Image
                          src={boss.icon}
                          alt=""
                          width={22}
                          height={22}
                          unoptimized
                        />
                        {boss.name}
                      </span>
                    ))}
                  </div>
                  <span className={styles.stageFoot}>
                    View 60 Waves &amp; Boss Counters{' '}
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </section>

          <GameDisclosure
            gameHref={slotboundPaths.overview}
            position="hub"
            className="mt-5"
          />
        </section>
      </div>
    </GameWikiShell>
  );
}

export function SlotboundStageDetailPage({
  stage,
}: {
  stage: SlotboundStageGuideData;
}) {
  const href = `${slotboundPaths.stages}/${stage.slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: `Slotbound Stage ${stage.id}: ${stage.name} — Waves, Bosses & Counters`,
        description: stage.threatSummary,
        datePublished: '2026-12-09T00:00:00.000Z',
        inLanguage: 'en',
        mainEntityOfPage: siteUrl + href,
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
            name: 'Stages',
            item: siteUrl + slotboundPaths.stages,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: `Stage ${stage.id}: ${stage.name}`,
            item: siteUrl + href,
          },
        ],
      },
    ],
  };

  return (
    <GameWikiShell
      config={slotboundConfig}
      activeHref={href}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: slotbound.title, href: slotboundPaths.overview },
            { label: 'Stages', href: slotboundPaths.stages },
            { label: `Stage ${stage.id}: ${stage.name}` },
          ]}
        />
      }
    >
      <article className={styles.stages}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
        <div className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>
                Slotbound Stage {stage.id} · Endless Weight{' '}
                {stage.endlessWeight}
              </p>
              <a className={styles.backLink} href={slotboundPaths.stages}>
                <ArrowLeft size={14} aria-hidden="true" /> All 6 Stages
              </a>
            </div>
            <h1>
              Stage {stage.id}: {stage.name} — Wave Spawns &amp; Boss Guide
            </h1>
            <p className={styles.published}>
              By RUNBACK · Steam Build {slotboundStagesSteamBuild} (
              {slotboundStagesVersion}) Verified
            </p>
            <div className={styles.tldr}>
              <strong>Core Stage Threats:</strong> {stage.threatSummary}
            </div>

            <nav className={styles.stageSwitcher} aria-label="Switch Stage">
              {slotboundStageGuides.map((s) => (
                <a
                  key={s.slug}
                  href={`${slotboundPaths.stages}/${s.slug}`}
                  className={
                    s.slug === stage.slug
                      ? `${styles.stagePill} ${styles.stagePillActive}`
                      : styles.stagePill
                  }
                >
                  {s.id}. {s.name}
                </a>
              ))}
            </nav>
          </header>

          <section className={styles.section}>
            <h2>Stage {stage.id} Bosses &amp; Counterplay (W10 / W20 / W30)</h2>
            <div className={styles.bossGrid}>
              {stage.bosses.map((boss) => (
                <div key={boss.name} className={styles.bossCard}>
                  <div className={styles.bossHead}>
                    <div className={styles.bossIcon}>
                      <Image
                        src={boss.icon}
                        alt=""
                        width={40}
                        height={40}
                        unoptimized
                      />
                    </div>
                    <div className="min-w-0">
                      <span className={styles.bossWave}>{boss.wave}</span>
                      <h3>{boss.name}</h3>
                      <span className={styles.bossStats}>{boss.stats}</span>
                    </div>
                  </div>
                  <p>{boss.counter}</p>
                </div>
              ))}
            </div>
          </section>

          {stage.laneBaiting && (
            <section className={styles.section}>
              <h2>Waves 1–4 Lane-Baiting Technique (Split Space Exclusive)</h2>
              <p className={styles.sectionLead}>
                Without lane-counting allies deployed, Waves 1–4 split randomly
                between Top and Bottom. Deploying units lets you control exact
                spawn lanes by unit count (solo, majority, or tie):
              </p>
              <div className={styles.tableWrap}>
                <table>
                  <thead>
                    <tr>
                      <th>Difficulty</th>
                      <th>Wave</th>
                      <th>Your Deployment</th>
                      <th>Guaranteed Spawn</th>
                      <th>Tactical Tip</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stage.laneBaiting.map((row, idx) => (
                      <tr key={idx}>
                        <td>{row.diff}</td>
                        <td className={styles.waveNum}>{row.wave}</td>
                        <td>{row.condition}</td>
                        <td>{row.result}</td>
                        <td>{row.tip}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <section className={styles.section}>
            <h2>Key Enemies &amp; Mechanics Counterplay</h2>
            <div className={styles.threatGrid}>
              {stage.threats.map((threat) => (
                <div key={threat.name} className={styles.threatCard}>
                  <h3>{threat.name}</h3>
                  <span className={styles.threatStats}>{threat.stats}</span>
                  <p>{threat.counter}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2>Exact Wave-by-Wave Rosters &amp; Probabilities</h2>
            <p className={styles.sectionLead}>
              Fractions (e.g. 1/3, 1/4) show exact roll probabilities for each
              complete initial spawn queue. Boss summons, death splits, and
              phase shifts trigger separately in combat.
            </p>
            <SlotboundStageWaveTabs waves={stage.waves} />
          </section>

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
