import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GameDisclosure } from '@/components/game-disclosure';
import { getBrotatoWikiIcon } from '@/lib/brotato-image-manifest';
import { siteUrl } from '@/lib/repo-guide-pages';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import { BrotatoBuildsBrowser, type BrotatoBuildSummaryRow } from './brotato-builds-browser';
import {
  brotatoHubHref,
  brotatoPaths,
  brotatoWikiConfig,
} from './brotato-config';
import styles from './brotato-build.module.css';

export type BrotatoBuildCardItem = {
  tag: string;
  tier: 'core' | 'rec' | 'alt';
  icon?: string;
  name: string;
  desc: string;
  href: string;
};

export type BrotatoBuildStepItem = {
  title: string;
  desc: string;
};

export type BrotatoBuildPriorityItem = {
  stat: string;
  note?: string;
};

export type BrotatoBuildBlock =
  | {
      type: 'cards';
      heading?: string;
      items: BrotatoBuildCardItem[];
    }
  | {
      type: 'priority';
      heading?: string;
      items: BrotatoBuildPriorityItem[];
    }
  | {
      type: 'steps';
      heading?: string;
      items: BrotatoBuildStepItem[];
    }
  | {
      type: 'callout';
      heading?: string;
      style: 'danger' | 'good';
      label: string;
      text: string;
    }
  | {
      type: 'table';
      heading?: string;
      headers: string[];
      rows: string[][];
    };

export type BrotatoBuildMetaItem = {
  label: string;
  value: string;
};

export type BrotatoBuildPageData = {
  slug: string;
  href: string;
  characterName: string;
  characterIcon?: string;
  pack?: string;
  archetypeTag: string;
  title: string;
  description: string;
  publishedAt: string;
  tldrLabel?: string;
  tldr: string;
  meta: BrotatoBuildMetaItem[];
  blocks: BrotatoBuildBlock[];
  citations?: string[];
};

function renderBlock(block: BrotatoBuildBlock, index: number) {
  const heading = block.heading ? (
    <h2 className={styles.blockHeading}>{block.heading}</h2>
  ) : null;

  if (block.type === 'cards') {
    return (
      <section key={index} className={styles.blockSection}>
        {heading}
        <div className={styles.cardGrid}>
          {block.items.map((item) => {
            const tierClass =
              item.tier === 'core'
                ? styles.tierCore
                : item.tier === 'rec'
                  ? styles.tierRec
                  : styles.tierAlt;
            const iconAsset = getBrotatoWikiIcon(item.icon);
            return (
              <Link
                key={`${item.name}-${item.href}`}
                href={item.href}
                className={`${styles.itemCard} ${tierClass}`}
              >
                <span className={styles.badge}>{item.tag}</span>
                <div className={styles.iconBox}>
                  {iconAsset && (
                    <Image
                      src={iconAsset.src}
                      alt=""
                      width={48}
                      height={48}
                      unoptimized
                    />
                  )}
                </div>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>
    );
  }

  if (block.type === 'priority') {
    return (
      <section key={index} className={styles.blockSection}>
        {heading}
        <ol className={styles.priorityList}>
          {block.items.map((item, idx) => (
            <li key={item.stat} className={styles.priorityItem}>
              <div className={styles.priorityTop}>
                <span className={styles.priorityRank}>{idx + 1}</span>
                <strong>{item.stat}</strong>
              </div>
              {item.note && <p>{item.note}</p>}
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (block.type === 'steps') {
    return (
      <section key={index} className={styles.blockSection}>
        {heading}
        <div className={styles.steps}>
          {block.items.map((step, stepIndex) => (
            <div key={step.title} className={styles.stepRow}>
              <span className={styles.stepNum}>{stepIndex + 1}</span>
              <span className={styles.stepTitle}>{step.title}</span>
              <span className={styles.stepDesc}>{step.desc}</span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (block.type === 'callout') {
    return (
      <section key={index} className={styles.blockSection}>
        {heading}
        <div
          className={`${styles.callout} ${
            block.style === 'danger' ? styles.calloutDanger : styles.calloutGood
          }`}
        >
          <strong>{block.label}:</strong> {block.text}
        </div>
      </section>
    );
  }

  return (
    <section key={index} className={styles.blockSection}>
      {heading}
      <div className={styles.tableWrap}>
        <table>
          <thead>
            <tr>
              {block.headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function BrotatoBuildTemplate({
  data,
  otherBuilds,
}: {
  data: BrotatoBuildPageData;
  otherBuilds: { href: string; label: string }[];
}) {
  const heroIcon = getBrotatoWikiIcon(data.characterIcon);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: data.title,
        description: data.description,
        datePublished: data.publishedAt,
        inLanguage: 'en',
        mainEntityOfPage: siteUrl + data.href,
        author: { '@type': 'Organization', name: 'RUNBACK', url: siteUrl + '/about' },
        publisher: {
          '@type': 'Organization',
          '@id': siteUrl + '/#organization',
          name: 'RUNBACK',
          url: siteUrl,
        },
        ...(data.citations?.length ? { citation: data.citations } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Brotato',
            item: siteUrl + brotatoHubHref,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Builds',
            item: siteUrl + brotatoPaths.builds,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: data.characterName,
            item: siteUrl + data.href,
          },
        ],
      },
    ],
  };

  return (
    <GameWikiShell
      config={brotatoWikiConfig}
      activeHref={data.href}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Brotato', href: brotatoPaths.overview },
            { label: 'Builds', href: brotatoPaths.builds },
            { label: data.characterName },
          ]}
        />
      }
    >
      <article className={styles.build}>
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
                Brotato Build · {data.archetypeTag}
              </p>
              <Link className={styles.backLink} href={brotatoPaths.builds}>
                <ArrowLeft size={14} aria-hidden="true" /> All Builds
              </Link>
            </div>
            <div className={styles.titleRow}>
              {heroIcon && (
                <div className={styles.heroIconFrame}>
                  <Image
                    src={heroIcon.src}
                    alt=""
                    width={48}
                    height={48}
                    unoptimized
                  />
                </div>
              )}
              <div>
                <h1>{data.title}</h1>
                <p className={styles.published}>
                  By RUNBACK · Published{' '}
                  <time dateTime={data.publishedAt}>
                    {data.publishedAt.slice(0, 10)}
                  </time>
                </p>
              </div>
            </div>

            <div className={styles.tldr}>
              <strong>{data.tldrLabel ?? 'Core Idea'}:</strong> {data.tldr}
            </div>

            <div className={styles.metaGrid}>
              {data.meta.map((item) => (
                <div key={item.label} className={styles.metaItem}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </header>

          {data.blocks.map((block, index) => renderBlock(block, index))}

          <nav className={styles.relatedStrip} aria-label="More Brotato builds">
            <h2>Explore More Brotato Builds</h2>
            <div className={styles.relatedLinks}>
              <Link href={brotatoPaths.builds}>
                All 74 Builds <ArrowRight size={13} aria-hidden="true" />
              </Link>
              {otherBuilds.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label} <ArrowRight size={13} aria-hidden="true" />
                </Link>
              ))}
              <Link href={brotatoPaths.wiki}>
                Brotato Wiki <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </nav>

          <GameDisclosure
            gameHref={brotatoHubHref}
            position="hub"
            className="mt-5"
          />
        </div>
      </article>
    </GameWikiShell>
  );
}

function toBuildSummaryRow(b: BrotatoBuildPageData): BrotatoBuildSummaryRow {
  const iconAsset = getBrotatoWikiIcon(b.characterIcon);
  const firstCards = b.blocks.find((blk) => blk.type === 'cards');
  const priorityBlock = b.blocks.find((blk) => blk.type === 'priority');
  const weaponNames =
    firstCards && firstCards.type === 'cards'
      ? firstCards.items
          .slice(0, 3)
          .map((it) => it.name)
          .join(', ')
      : '—';
  const statFocus =
    priorityBlock && priorityBlock.type === 'priority'
      ? priorityBlock.items
          .slice(0, 2)
          .map((p) => p.stat)
          .join(' · ')
      : '—';
  return {
    slug: b.slug,
    href: b.href,
    characterName: b.characterName,
    iconSrc: iconAsset?.src,
    pack: b.pack ?? 'Base Game',
    archetypeTag: b.archetypeTag,
    tldr: b.tldr,
    coreWeapons: weaponNames,
    statFocus,
  };
}

export function BrotatoBuildsIndexPage({
  builds,
}: {
  builds: BrotatoBuildPageData[];
  summaryTable?: { headers: string[]; rows: string[][] };
}) {
  const summaryRows = builds.map(toBuildSummaryRow);
  return (
    <GameWikiShell
      config={brotatoWikiConfig}
      activeHref={brotatoPaths.builds}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Brotato', href: brotatoPaths.overview },
            { label: 'Builds' },
          ]}
        />
      }
    >
      <div className={styles.build}>
        <section className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>
                Brotato Builds · Patch 1.2.0.6
              </p>
              <Link className={styles.backLink} href={brotatoPaths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </Link>
            </div>
            <h1>Brotato Builds ({builds.length} Characters)</h1>
            <div className={styles.tldr}>
              <strong>How to use these builds:</strong> Complete Danger 5 &amp;
              Nightmare character routes for all {builds.length} playable
              potatoes in Patch 1.2.0.6—mapping core weapons, key items, stat
              priorities, wave progression, and recorded RUNBACK test runs into
              one structured reference.
            </div>
          </header>

          <BrotatoBuildsBrowser items={summaryRows} />

          <section className={styles.blockSection}>
            <div className={`${styles.callout} ${styles.calloutGood}`}>
              <strong>Adapt to Your Shop:</strong> Brotato runs reward pivoting
              into functional weapon classes over burning all materials on
              early rerolls. Pair these routes with the{' '}
              <Link
                href={`${brotatoPaths.wiki}/weapons`}
                className={styles.backLink}
              >
                Weapons
              </Link>{' '}
              and{' '}
              <Link
                href={`${brotatoPaths.wiki}/items`}
                className={styles.backLink}
              >
                Items
              </Link>{' '}
              databases to adjust on the fly.
            </div>
          </section>

          <GameDisclosure
            gameHref={brotatoHubHref}
            position="hub"
            className="mt-5"
          />
        </section>
      </div>
    </GameWikiShell>
  );
}
