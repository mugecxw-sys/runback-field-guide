import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GameDisclosure } from '@/components/game-disclosure';
import { hadesIIBuildsVersion } from '@/lib/hades-ii-builds-data';
import { getHadesIIWikiIcon } from '@/lib/hades-ii-image-manifest';
import { siteUrl } from '@/lib/repo-guide-pages';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import { HadesIIYouTubeEmbed } from './hades-ii-youtube-embed';
import {
  hadesIIHubHref,
  hadesIIPaths,
  hadesIIWikiConfig,
} from './hades-ii-wiki-config';
import styles from './hades-ii-build.module.css';

export type HadesIIBuildCardItem = {
  tag: string;
  tier: 'core' | 'rec' | 'alt';
  slot?: string;
  icon?: string;
  name: string;
  desc: string;
  href: string;
};

export type HadesIIBuildArcanaItem = {
  name: string;
  grasp: number;
  icon?: string;
  role: string;
  href: string;
};

export type HadesIIBuildKeepsakeItem = {
  region: string;
  name: string;
  owner: string;
  icon?: string;
  note: string;
  href: string;
};

export type HadesIIBuildStepItem = {
  title: string;
  desc: string;
};

export type HadesIIBuildBlock =
  | {
      type: 'cards';
      heading?: string;
      items: HadesIIBuildCardItem[];
    }
  | {
      type: 'arcana';
      heading?: string;
      totalGrasp: number;
      note?: string;
      items: HadesIIBuildArcanaItem[];
    }
  | {
      type: 'hex';
      heading?: string;
      name: string;
      icon?: string;
      href: string;
      summary: string;
      pathNodes: string[];
    }
  | {
      type: 'keepsakes';
      heading?: string;
      items: HadesIIBuildKeepsakeItem[];
    }
  | {
      type: 'steps';
      heading?: string;
      items: HadesIIBuildStepItem[];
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
    }
  | {
      type: 'youtube';
      heading?: string;
      videoId: string;
      title: string;
      caption?: string;
      duration?: string;
    };

export type HadesIIBuildMetaItem = {
  label: string;
  value: string;
};

export type HadesIIBuildPageData = {
  buildId: string;
  slug: string;
  href: string;
  weaponName: string;
  aspectName: string;
  aspectIcon?: string;
  weaponIcon?: string;
  archetypeTag: string;
  coreGods: string[];
  signatureDuo: string;
  title: string;
  description: string;
  keywords?: string[];
  verifiedStatus?: string;
  publishedAt: string;
  tldrLabel?: string;
  tldr: string;
  meta: HadesIIBuildMetaItem[];
  blocks: HadesIIBuildBlock[];
  citations?: string[];
};

function renderBlock(block: HadesIIBuildBlock, index: number) {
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
            const iconAsset = getHadesIIWikiIcon(item.icon);
            return (
              <a
                key={`${item.name}-${item.slot ?? item.tag}`}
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
                {item.slot && <span className={styles.cardSlot}>{item.slot}</span>}
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </a>
            );
          })}
        </div>
      </section>
    );
  }

  if (block.type === 'arcana') {
    return (
      <section key={index} className={styles.blockSection}>
        {block.heading && (
          <div className={styles.blockHeadingRow}>
            <h2 className={styles.blockHeading}>{block.heading}</h2>
            <span className={styles.graspPill}>
              {block.totalGrasp} / 30 Grasp · {block.items.length} Cards
            </span>
          </div>
        )}
        <div className={styles.arcanaGrid}>
          {block.items.map((card) => {
            const iconAsset = getHadesIIWikiIcon(card.icon);
            return (
              <a
                key={card.name}
                href={card.href}
                className={styles.arcanaCard}
              >
                <div className={styles.arcanaIconBox}>
                  {iconAsset && (
                    <Image
                      src={iconAsset.src}
                      alt=""
                      width={38}
                      height={58}
                      unoptimized
                    />
                  )}
                </div>
                <div>
                  <div className={styles.arcanaTop}>
                    <strong>{card.name}</strong>
                    <span className={styles.graspCost}>{card.grasp}G</span>
                  </div>
                  <p>{card.role}</p>
                </div>
              </a>
            );
          })}
        </div>
        {block.note && <p className={styles.arcanaNote}>{block.note}</p>}
      </section>
    );
  }

  if (block.type === 'hex') {
    const iconAsset = getHadesIIWikiIcon(block.icon);
    return (
      <section key={index} className={styles.blockSection}>
        {heading}
        <div className={styles.hexCard}>
          <a href={block.href} className={styles.hexIconBox} aria-label={block.name}>
            {iconAsset && (
              <Image
                src={iconAsset.src}
                alt=""
                width={52}
                height={52}
                unoptimized
              />
            )}
          </a>
          <div>
            <div className={styles.hexHeader}>
              <h3>{block.name}</h3>
              <span className={styles.hexTag}>Selene Hex · Path of Stars</span>
            </div>
            <p className={styles.hexSummary}>{block.summary}</p>
            {block.pathNodes.length > 0 && (
              <ul className={styles.hexNodes}>
                {block.pathNodes.map((node) => (
                  <li key={node}>{node}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (block.type === 'keepsakes') {
    return (
      <section key={index} className={styles.blockSection}>
        {heading}
        <div className={styles.keepsakeGrid}>
          {block.items.map((item) => {
            const iconAsset = getHadesIIWikiIcon(item.icon);
            return (
              <a
                key={`${item.region}-${item.name}`}
                href={item.href}
                className={styles.keepsakeCard}
              >
                <div className={styles.keepsakeHead}>
                  <div className={styles.keepsakeIconBox}>
                    {iconAsset && (
                      <Image
                        src={iconAsset.src}
                        alt=""
                        width={38}
                        height={38}
                        unoptimized
                      />
                    )}
                  </div>
                  <div>
                    <span className={styles.keepsakeRegion}>{item.region}</span>
                    <h3>{item.name}</h3>
                    <span className={styles.keepsakeOwner}>{item.owner}</span>
                  </div>
                </div>
                <p>{item.note}</p>
              </a>
            );
          })}
        </div>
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

  if (block.type === 'youtube') {
    return (
      <section key={index} className={styles.blockSection}>
        {heading}
        <HadesIIYouTubeEmbed
          videoId={block.videoId}
          title={block.title}
          caption={block.caption}
          duration={block.duration}
        />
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

export function HadesIIBuildTemplate({
  data,
  otherBuilds,
}: {
  data: HadesIIBuildPageData;
  otherBuilds: { href: string; label: string }[];
}) {
  const heroIcon =
    getHadesIIWikiIcon(data.aspectIcon) ?? getHadesIIWikiIcon(data.weaponIcon);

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
        ...(data.citations?.length ? { citation: data.citations } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Hades II',
            item: siteUrl + hadesIIHubHref,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Builds',
            item: siteUrl + hadesIIPaths.builds,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: `${data.weaponName} — ${data.aspectName}`,
            item: siteUrl + data.href,
          },
        ],
      },
    ],
  };

  return (
    <GameWikiShell
      config={hadesIIWikiConfig}
      activeHref={data.href}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Hades II', href: hadesIIPaths.overview },
            { label: 'Builds', href: hadesIIPaths.builds },
            { label: `${data.weaponName} (${data.aspectName})` },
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
                Hades II Build · {data.archetypeTag}
              </p>
              <a className={styles.backLink} href={hadesIIPaths.builds}>
                <ArrowLeft size={14} aria-hidden="true" /> All Builds
              </a>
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
                  </time>{' '}
                  · {hadesIIBuildsVersion} Verified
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

          <nav className={styles.relatedStrip} aria-label="More Hades II builds">
            <h2>Explore More Hades II Resources</h2>
            <div className={styles.relatedLinks}>
              <a href={hadesIIPaths.builds}>
                All Builds <ArrowRight size={13} aria-hidden="true" />
              </a>
              {otherBuilds.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label} <ArrowRight size={13} aria-hidden="true" />
                </a>
              ))}
              <a href={`${hadesIIPaths.wiki}/boons`}>
                Boons Wiki <ArrowRight size={13} aria-hidden="true" />
              </a>
              <a href={`${hadesIIPaths.wiki}/arcana`}>
                Arcana Wiki <ArrowRight size={13} aria-hidden="true" />
              </a>
              <a href={`${hadesIIPaths.wiki}/hammer-upgrades`}>
                Hammer Upgrades <ArrowRight size={13} aria-hidden="true" />
              </a>
            </div>
          </nav>

          <GameDisclosure
            gameHref={hadesIIHubHref}
            position="hub"
            className="mt-5"
          />
        </div>
      </article>
    </GameWikiShell>
  );
}
