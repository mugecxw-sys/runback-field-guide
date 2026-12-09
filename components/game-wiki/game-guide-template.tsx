import Image from 'next/image';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { siteUrl } from '@/lib/repo-guide-pages';
import {
  GameBreadcrumb,
  GameWikiShell,
  type GameWikiConfig,
} from './game-wiki';
import styles from './game-guide-template.module.css';

export type GameGuideBlock =
  | {
      type: 'prose';
      heading?: string;
      paragraphs: string[];
    }
  | {
      type: 'metrics';
      heading?: string;
      items: {
        value: string;
        label: string;
        note: string;
        highlight?: boolean;
      }[];
    }
  | {
      type: 'formula';
      heading?: string;
      lines: string[];
    }
  | {
      type: 'table';
      heading?: string;
      headers: string[];
      rows: { cells: string[]; highlight?: boolean }[];
    }
  | {
      type: 'cards';
      heading?: string;
      items: {
        tag: string;
        name: string;
        icon: string;
        desc: string;
        href: string;
      }[];
    }
  | {
      type: 'rules';
      heading?: string;
      items: {
        title: string;
        desc: string;
      }[];
    }
  | {
      type: 'callout';
      style: 'warn' | 'good';
      label: string;
      text: string;
    }
  | {
      type: 'checklist';
      heading?: string;
      items: {
        label: string;
        text: string;
      }[];
    };

export type GameGuideChapter = {
  id: string;
  badge: string;
  navLabel: string;
  title: string;
  lead?: string;
  blocks: GameGuideBlock[];
};

export type GameGuidePageData = {
  slug: string;
  href: string;
  category: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  description: string;
  publishedAt: string;
  versionLabel: string;
  tldrLabel?: string;
  tldr: string;
  meta: { label: string; value: string }[];
  chapters: GameGuideChapter[];
  relatedLinks: { label: string; href: string }[];
};

function renderBlock(block: GameGuideBlock, index: number) {
  const heading =
    'heading' in block && block.heading ? (
      <h3 className={styles.subHeading}>{block.heading}</h3>
    ) : null;

  if (block.type === 'prose') {
    return (
      <div key={index} className={styles.subBlock}>
        {heading}
        {block.paragraphs.map((p, i) => (
          <p key={i} className={styles.prose}>
            {p}
          </p>
        ))}
      </div>
    );
  }

  if (block.type === 'metrics') {
    return (
      <div key={index} className={styles.subBlock}>
        {heading}
        <div className={styles.metricsGrid}>
          {block.items.map((item, i) => (
            <div
              key={i}
              className={
                item.highlight
                  ? `${styles.metricCard} ${styles.metricHighlight}`
                  : styles.metricCard
              }
            >
              <span className={styles.metricValue}>{item.value}</span>
              <span className={styles.metricLabel}>{item.label}</span>
              <p className={styles.metricNote}>{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (block.type === 'formula') {
    return (
      <div key={index} className={styles.subBlock}>
        {heading}
        <div className={styles.formulaBox}>
          {block.lines.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      </div>
    );
  }

  if (block.type === 'table') {
    return (
      <div key={index} className={styles.subBlock}>
        {heading}
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr
                  key={ri}
                  className={row.highlight ? styles.rowHighlight : undefined}
                >
                  {row.cells.map((cell, ci) => (
                    <td key={ci}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (block.type === 'cards') {
    return (
      <div key={index} className={styles.subBlock}>
        {heading}
        <div className={styles.cardGrid}>
          {block.items.map((item, i) => (
            <a key={i} href={item.href} className={styles.itemCard}>
              <div className={styles.itemIconBox}>
                <Image
                  src={item.icon}
                  alt=""
                  width={38}
                  height={38}
                  unoptimized
                  className={styles.itemIcon}
                />
              </div>
              <div>
                <span className={styles.itemTag}>{item.tag}</span>
                <h4 className={styles.itemName}>{item.name}</h4>
                <p className={styles.itemDesc}>{item.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    );
  }

  if (block.type === 'rules') {
    return (
      <div key={index} className={styles.subBlock}>
        {heading}
        <div className={styles.ruleList}>
          {block.items.map((item, i) => (
            <div key={i} className={styles.ruleItem}>
              <span className={styles.ruleNum}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h4 className={styles.ruleTitle}>{item.title}</h4>
                <p className={styles.ruleDesc}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (block.type === 'callout') {
    return (
      <div
        key={index}
        className={
          block.style === 'warn'
            ? `${styles.callout} ${styles.calloutWarn}`
            : `${styles.callout} ${styles.calloutGood}`
        }
      >
        <span className={styles.calloutLabel}>{block.label}</span>
        <p className={styles.calloutText}>{block.text}</p>
      </div>
    );
  }

  if (block.type === 'checklist') {
    return (
      <div key={index} className={styles.subBlock}>
        {heading}
        <ul className={styles.checklist}>
          {block.items.map((item, i) => (
            <li key={i} className={styles.checkItem}>
              <CheckCircle2
                size={15}
                className={styles.checkIcon}
                aria-hidden="true"
              />
              <span>
                <strong>{item.label}:</strong> {item.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return null;
}

export function GameGuideTemplate({
  config,
  gameName,
  hubHref,
  guidesHref,
  data,
}: {
  config: GameWikiConfig;
  gameName: string;
  hubHref: string;
  guidesHref: string;
  data: GameGuidePageData;
}) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: data.title,
    description: data.description,
    datePublished: data.publishedAt,
    mainEntityOfPage: siteUrl + data.href,
  };

  return (
    <GameWikiShell
      config={config}
      activeHref={data.href}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: gameName, href: hubHref },
            { label: 'Guides', href: guidesHref },
            { label: data.shortTitle },
          ]}
        />
      }
    >
      <article className={styles.guide}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c'),
          }}
        />

        <header className={styles.hero}>
          <div className={styles.eyebrowRow}>
            <p className={styles.eyebrow}>{data.eyebrow}</p>
            <a className={styles.backLink} href={guidesHref}>
              <ArrowLeft size={14} aria-hidden="true" /> All Guides
            </a>
          </div>
          <h1>{data.title}</h1>
          <span className={styles.versionBadge}>{data.versionLabel}</span>

          <div className={styles.tldrBox}>
            <span className={styles.tldrLabel}>
              {data.tldrLabel ?? 'TL;DR — Key Takeaway'}
            </span>
            <p className={styles.tldrText}>{data.tldr}</p>
          </div>

          {data.meta.length > 0 && (
            <div className={styles.metaStrip}>
              {data.meta.map((m) => (
                <div key={m.label} className={styles.metaCell}>
                  <span className={styles.metaLabel}>{m.label}</span>
                  <span className={styles.metaValue}>{m.value}</span>
                </div>
              ))}
            </div>
          )}
        </header>

        {data.chapters.length > 1 && (
          <nav className={styles.chapterNav} aria-label="Guide chapters">
            {data.chapters.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className={styles.chapterNavLink}
              >
                <span className={styles.chapterNavNum}>{ch.badge}</span>
                <span>{ch.navLabel}</span>
              </a>
            ))}
          </nav>
        )}

        {data.chapters.map((ch) => (
          <section
            key={ch.id}
            id={ch.id}
            className={styles.chapter}
            aria-labelledby={`heading-${ch.id}`}
          >
            <header className={styles.chapterHeader}>
              <span className={styles.chapterBadge}>Chapter {ch.badge}</span>
              <h2 id={`heading-${ch.id}`}>{ch.title}</h2>
              {ch.lead && <p className={styles.chapterLead}>{ch.lead}</p>}
            </header>
            {ch.blocks.map((block, idx) => renderBlock(block, idx))}
          </section>
        ))}

        {data.relatedLinks.length > 0 && (
          <section className={styles.relatedPanel} aria-label="Related guides">
            <h2>Continue Reading</h2>
            <div className={styles.relatedGrid}>
              {data.relatedLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={styles.relatedLink}
                >
                  <span>{link.label}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        )}
      </article>
    </GameWikiShell>
  );
}
