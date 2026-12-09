import Image from 'next/image';
import type { Metadata } from 'next';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Boxes,
  Gem,
  Map,
  ScanFace,
  SlidersHorizontal,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  GameBreadcrumb,
  GameShell,
  AdSlot,
} from '@/components/game-wiki/game-wiki';
import { GameDisclosure } from '@/components/game-disclosure';
import { siteUrl } from '@/lib/repo-guide-pages';
import {
  about,
  bestiary,
  crew,
  designs,
  enemyCount,
  featured,
  headman,
  existingHub,
  official,
  previewPath,
  quickStart,
  sections,
  subjects,
  type Version,
} from './repo-hub/content';
import { Scene } from './repo-hub/scene';
import './repo-hub/styles.css';

export function previewMetadata(version: Version): Metadata {
  return {
    title: 'R.E.P.O. — ' + designs[version] + ' | RUNBACK Design Preview',
    description:
      'A R.E.P.O. field guide to first runs, monster encounters and safe extraction.',
    robots: { index: false, follow: false },
    alternates: { canonical: '/games/repo' },
  };
}
const icons = [ScanFace, Gem, Wrench, Map, SlidersHorizontal];
const intro =
  'Find the valuables. Keep them intact. Get the crew back to the truck.';

function Hero({ version }: { version: Version }) {
  if (version === 'v3')
    return (
      <header className="rp-hero case-hero" id="overview">
        <div className="case-title">
          <p className="rp-kicker">R.E.P.O. / Field archive</p>
          <h1>
            <span className="sr-only">R.E.P.O. </span>Horror
            <br />
            <i>Case Files</i>
          </h1>
          <p className="rp-intro">
            Field notes on haunted rooms, fragile cargo and the things that
            follow you home.
          </p>
          <a className="rp-action" href="#monsters">
            Inspect the sighting <ArrowRight />
          </a>
        </div>
        <figure className="rp-print">
          <Scene name="headman" eager />
          <figcaption>
            Doorway encounter <span>Headman</span>
          </figcaption>
        </figure>
      </header>
    );

  if (version === 'v2')
    return (
      <header className="rp-hero depot-hero" id="overview">
        <div className="depot-sign">
          <p className="rp-kicker">
            <Boxes /> Crew field manual
          </p>
          <h1>R.E.P.O.</h1>
          <p className="depot-title">Salvage Depot</p>
          <p className="rp-intro">{intro}</p>
          <a className="rp-action" href="#quick-start">
            Plan your first haul <ArrowRight />
          </a>
        </div>
        <figure>
          <Scene name="cargo" eager />
          <figcaption>
            Valuable handling <span>Co-op recovery</span>
          </figcaption>
        </figure>
      </header>
    );

  return (
    <header id="overview" className="rp-hero terminal-hero">
      <div className="terminal-bar">
        <span>
          <Terminal /> Extraction Terminal
        </span>
        <span className="signal">Field reference</span>
      </div>
      <div className="terminal-body">
        <Scene name="crew" eager />
        <div className="terminal-copy">
          <p className="rp-kicker">Co-op horror / Field guide</p>
          <h1>R.E.P.O.</h1>
          <p className="rp-intro">{intro}</p>
          <a className="rp-action" href="#wiki">
            Open Wiki Index <ArrowRight />
          </a>
        </div>
      </div>
    </header>
  );
}

function QuickStart() {
  return (
    <section id="quick-start" className="rp-quick">
      <h2>Quick Start</h2>
      <ol>
        {quickStart.map((entry, i) => (
          <li key={entry.href}>
            <a href={entry.href}>
              <span className="rp-num">0{i + 1}</span>
              {entry.title}
              <ArrowRight />
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

function WikiIndex() {
  return (
    <section id="wiki" className="rp-section rp-wiki">
      <h2>Wiki Index</h2>
      <div className="rp-directory">
        {subjects.map((item, i) => {
          const Icon = icons[i];
          return (
            <a key={item.title} href={item.href}>
              <Icon className="rp-symbol" />
              <span>
                <strong>{item.title}</strong>
                <small>{item.detail}</small>
              </span>
              <ArrowUpRight className="rp-arrow" />
            </a>
          );
        })}
      </div>
    </section>
  );
}

function Guides({
  version,
  preserveAnchor = false,
}: {
  version: Version;
  preserveAnchor?: boolean;
}) {
  const [first, ...others] = featured;
  return (
    <section id="guides" className="rp-section rp-guides">
      <h2 id={preserveAnchor ? 'essential-guides' : undefined}>
        {version === 'v3' ? 'Survival Manual' : 'Featured Guides'}
      </h2>
      <div className="rp-guides-inner">
        <a href={first.href} className="rp-feature">
          <Image
            sizes="(max-width: 700px) 100vw, 480px"
            src="/images/repo/extraction-guide/REPO-QUOTA-01.webp"
            width={1920}
            height={1080}
            loading="lazy"
            alt="Valuables beneath the quota display at an extraction point."
          />
          <div>
            <span className="rp-kicker">Extraction guide</span>
            <h3>{first.title}</h3>
            <p>{first.detail}</p>
            <ArrowRight className="rp-arrow" />
          </div>
        </a>
        <ul className="rp-guide-list">
          {others.map((entry) => (
            <li key={entry.href}>
              <a href={entry.href}>
                <BookOpen />
                <span>
                  <small>{entry.detail}</small>
                  <strong>{entry.title}</strong>
                </span>
                <ArrowUpRight className="rp-arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Monsters({ illustrated = false }: { illustrated?: boolean }) {
  return (
    <section id="monsters" className="rp-section rp-monsters">
      <div className="rp-section-head">
        <h2>Monsters</h2>
        <a href={bestiary}>
          All {enemyCount} dossiers <ArrowRight />
        </a>
      </div>
      <div className="rp-record">
        <figure>
          {illustrated ? (
            <Image
              src="/images/games/repo/enemies/headman.webp"
              alt="Headman fan illustration"
              width={576}
              height={384}
              sizes="(max-width: 700px) 100vw, 380px"
              loading="lazy"
              className="rp-monster-illustration"
            />
          ) : (
            <Scene name="headman" />
          )}
          <figcaption>
            {illustrated ? 'Fan illustration' : 'Identification detail'} /{' '}
            {headman.alias}
          </figcaption>
        </figure>
        <div className="rp-record-text">
          <p className="rp-kicker">Sighting record</p>
          <h3>{headman.name}</h3>
          <dl>
            <div>
              <dt>Recognition</dt>
              <dd>{headman.tell}</dd>
            </div>
            <div>
              <dt>Response</dt>
              <dd>
                Break line of sight around a corner. Keep your escape route
                clear.
              </dd>
            </div>
          </dl>
          <a href={bestiary + '#' + headman.id}>
            Open dossier <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
function Planning() {
  return (
    <div className="rp-planning">
      <section id="builds">
        <h2>Builds</h2>
        <p>
          Plan crew roles and upgrade priorities. Dedicated build presets are
          not published.
        </p>
        <a href={crew.roles}>
          Compare team roles <ArrowRight />
        </a>
      </section>
      <section id="tools">
        <h2>Tools</h2>
        <p>
          Choose a role and the problem your crew faced to compare your next
          upgrades.
        </p>
        <a href={crew.planner}>
          Open upgrade planner <ArrowRight />
        </a>
      </section>
    </div>
  );
}

function DesignLinks({ version }: { version: Version }) {
  return (
    <nav className="rp-compare" aria-label="Design previews">
      <p className="rp-kicker">Compare previews</p>
      {(Object.keys(designs) as Version[]).map((key) => (
        <a
          key={key}
          href={previewPath(key)}
          aria-current={key === version ? 'page' : undefined}
        >
          <b>{key.toUpperCase()}</b>
          {designs[key]}
        </a>
      ))}
    </nav>
  );
}

function RelatedGuides() {
  return (
    <div className="rp-related">
      <section id="solo-guides">
        <h2>Solo Guides</h2>
        <p>
          Dedicated solo guides are in development. For your first run, start
          with the controls and extraction checklist.
        </p>
        <a href={quickStart[0].href}>
          Read the first run guide <ArrowRight />
        </a>
      </section>
      <section id="multiplayer">
        <h2>Multiplayer</h2>
        <a href={crew.roles}>
          Player count &amp; team roles <ArrowRight />
        </a>
        <a href={existingHub.crossplay}>
          Console &amp; crossplay status <ArrowRight />
        </a>
      </section>
      {existingHub.patchNotes && (
        <section id="updates">
          <h2>Updates</h2>
          <a href={existingHub.patchNotes}>
            Read the covered patch notes <ArrowRight />
          </a>
        </section>
      )}
    </div>
  );
}

export function RepoHub({ preview }: { preview?: Version } = {}) {
  const version = preview ?? 'v2';
  const breadcrumb = [
    { label: 'Home', href: '/' },
    { label: 'Games', href: '/#game-library' },
    { label: 'R.E.P.O.', href: preview ? '/games/repo' : undefined },
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'R.E.P.O.',
        item: siteUrl + '/games/repo',
      },
    ],
  };
  const config = {
    gameName: 'R.E.P.O.',
    hubHref: '/games/repo',
    version: 'Wiki & field guides',
    officialHref: official,
    showAboutLink: false,
    navigationSections: [
      {
        label: 'GAME HUB',
        links: sections.map((label) => ({
          label,
          href: '#' + label.toLowerCase(),
        })),
      },
      {
        label: 'FIELD REFERENCE',
        links: subjects.map((item) => ({ label: item.title, href: item.href })),
      },
    ],
  };
  return (
    <div className={'rp rp-' + version}>
      <GameShell
        config={config}
        activeHref="#overview"
        breadcrumb={
          <GameBreadcrumb
            items={
              preview
                ? [...breadcrumb, { label: designs[version] }]
                : breadcrumb
            }
          />
        }
        rightRail={
          <>
            {preview && <DesignLinks version={version} />}
            <div className="rp-facts">
              <p className="rp-kicker">Game info</p>
              <dl>
                <dt>Developer</dt>
                <dd>semiwork</dd>
                <dt>Players</dt>
                <dd>1–6 players</dd>
                <dt>Genre</dt>
                <dd>Co-op horror</dd>
              </dl>
            </div>
            <div className="rp-ad-box">
              <AdSlot variant="box" />
            </div>
          </>
        }
      >
        <article className="rp-article">
          {!preview && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
              }}
            />
          )}
          <Hero version={version} />
          {version === 'v1' && (
            <>
              <div className="terminal-grid">
                <WikiIndex />
                <QuickStart />
              </div>
              <Guides version={version} />
              <Monsters />
            </>
          )}
          {version === 'v2' && (
            <>
              <QuickStart />
              <Guides version={version} preserveAnchor={!preview} />
              <WikiIndex />
              <Monsters illustrated />
            </>
          )}
          {version === 'v3' && (
            <>
              <div className="case-grid">
                <Monsters />
                <WikiIndex />
              </div>
              <QuickStart />
              <Guides version={version} />
            </>
          )}
          <Planning />
          {!preview && <RelatedGuides />}
          <div className="rp-ad-inline">
            <AdSlot variant="inline" />
          </div>
          <section className="rp-about">
            <h2>About R.E.P.O.</h2>
            <p>{about}</p>
            <GameDisclosure gameHref="/games/repo" position="footer" />
          </section>
          {preview && (
            <div className="rp-mobile-compare">
              <DesignLinks version={version} />
            </div>
          )}
        </article>
      </GameShell>
    </div>
  );
}
