import Image from 'next/image';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { GameDisclosure } from '@/components/game-disclosure';
import { siteUrl } from '@/lib/repo-guide-pages';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import {
  slotbound,
  slotboundConfig,
  slotboundPaths,
} from './slotbound-config';
import styles from './slotbound-guide.module.css';

export type SlotboundGuideBlock =
  | {
      type: 'prose';
      heading?: string;
      paragraphs: string[];
    }
  | {
      type: 'symbols';
      heading?: string;
      items: {
        code: string;
        name: string;
        weight: string;
        icon: string;
        note: string;
        href: string;
      }[];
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

export type SlotboundGuideChapter = {
  id: string;
  badge: string;
  navLabel: string;
  title: string;
  lead?: string;
  blocks: SlotboundGuideBlock[];
};

export type SlotboundGuidePageData = {
  slug: string;
  href: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  description: string;
  publishedAt: string;
  versionLabel: string;
  tldrLabel?: string;
  tldr: string;
  meta: { label: string; value: string }[];
  chapters: SlotboundGuideChapter[];
  relatedLinks: { label: string; href: string }[];
};

function renderBlock(block: SlotboundGuideBlock, index: number) {
  const heading =
    'heading' in block && block.heading ? (
      <h3 className={styles.subHeading}>{block.heading}</h3>
    ) : null;

  if (block.type === 'prose') {
    return (
      <div key={index} className={styles.subBlock}>
        {heading}
        {block.paragraphs.map((p) => (
          <p key={p.slice(0, 48)} className={styles.prose}>
            {p}
          </p>
        ))}
      </div>
    );
  }

  if (block.type === 'symbols') {
    return (
      <div key={index} className={styles.subBlock}>
        {heading}
        <div className={styles.symbolGrid}>
          {block.items.map((item) => (
            <a key={item.code} href={item.href} className={styles.symbolCard}>
              <div className={styles.symbolIcon}>
                <Image
                  src={item.icon}
                  alt=""
                  width={36}
                  height={36}
                  unoptimized
                />
              </div>
              <span className={styles.symbolCode}>{item.code}</span>
              <strong>{item.name}</strong>
              <span className={styles.symbolWeight}>{item.weight}</span>
              <p>{item.note}</p>
            </a>
          ))}
        </div>
      </div>
    );
  }

  if (block.type === 'metrics') {
    return (
      <div key={index} className={styles.subBlock}>
        {heading}
        <div className={styles.metricGrid}>
          {block.items.map((item) => (
            <div
              key={item.label}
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
          {block.lines.map((line) => (
            <div key={line} className={styles.formulaLine}>
              {line}
            </div>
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
          <table>
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  className={row.highlight ? styles.rowHighlight : undefined}
                >
                  {row.cells.map((cell, cellIdx) => (
                    <td key={cellIdx}>{cell}</td>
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
          {block.items.map((item) => (
            <a key={item.name} href={item.href} className={styles.entityCard}>
              <div className={styles.entityIcon}>
                <Image
                  src={item.icon}
                  alt=""
                  width={36}
                  height={36}
                  unoptimized
                />
              </div>
              <div className="min-w-0">
                <span className={styles.entityTag}>{item.tag}</span>
                <h4>{item.name}</h4>
                <p>{item.desc}</p>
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
          {block.items.map((item, idx) => (
            <div key={item.title} className={styles.ruleRow}>
              <span className={styles.ruleNum}>{idx + 1}</span>
              <div className={styles.ruleBody}>
                <strong>{item.title}</strong>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (block.type === 'callout') {
    return (
      <div key={index} className={styles.subBlock}>
        <div
          className={`${styles.callout} ${
            block.style === 'warn' ? styles.calloutWarn : styles.calloutGood
          }`}
        >
          <strong>{block.label}:</strong> {block.text}
        </div>
      </div>
    );
  }

  return (
    <div key={index} className={styles.subBlock}>
      {heading}
      <ul className={styles.checklist}>
        {block.items.map((item) => (
          <li key={item.label} className={styles.checkItem}>
            <CheckCircle2
              size={16}
              aria-hidden="true"
              className={styles.checkIcon}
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

export function SlotboundGuideTemplate({
  data,
}: {
  data: SlotboundGuidePageData;
}) {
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
            name: 'Guides',
            item: siteUrl + slotboundPaths.guides,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: data.shortTitle,
            item: siteUrl + data.href,
          },
        ],
      },
    ],
  };

  return (
    <GameWikiShell
      config={slotboundConfig}
      activeHref={data.href}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: slotbound.title, href: slotboundPaths.overview },
            { label: 'Guides', href: slotboundPaths.guides },
            { label: data.shortTitle },
          ]}
        />
      }
    >
      <article className={styles.guide}>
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
              <a className={styles.backLink} href={slotboundPaths.guides}>
                <ArrowLeft size={14} aria-hidden="true" /> All Guides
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
              <strong>{data.tldrLabel ?? 'Guide Overview'}:</strong> {data.tldr}
            </div>

            <div className={styles.metaGrid}>
              {data.meta.map((item) => (
                <div key={item.label} className={styles.metaItem}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>

            <nav className={styles.tocStrip} aria-label="Guide sections">
              {data.chapters.map((ch) => (
                <a key={ch.id} href={`#${ch.id}`} className={styles.tocPill}>
                  <span className={styles.tocNum}>{ch.badge}</span>
                  {ch.navLabel}
                </a>
              ))}
            </nav>
          </header>

          {data.chapters.map((chapter) => (
            <section
              key={chapter.id}
              id={chapter.id}
              className={styles.chapter}
            >
              <div className={styles.chapterHeader}>
                <span className={styles.chapterBadge}>{chapter.badge}</span>
                <h2>{chapter.title}</h2>
              </div>
              {chapter.lead && (
                <p className={styles.chapterLead}>{chapter.lead}</p>
              )}
              {chapter.blocks.map((block, idx) => renderBlock(block, idx))}
            </section>
          ))}

          <nav
            className={styles.relatedStrip}
            aria-label="Related Slotbound databases"
          >
            <h2>Explore Slotbound Wiki &amp; References</h2>
            <div className={styles.relatedLinks}>
              {data.relatedLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label} <ArrowRight size={13} aria-hidden="true" />
                </a>
              ))}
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

export function SlotboundGuidesIndexPage({
  guides,
}: {
  guides: {
    slug: string;
    href: string;
    eyebrow: string;
    title: string;
    description: string;
  }[];
}) {
  return (
    <GameWikiShell
      config={slotboundConfig}
      activeHref={slotboundPaths.guides}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: slotbound.title, href: slotboundPaths.overview },
            { label: 'Guides' },
          ]}
        />
      }
    >
      <div className={styles.guide}>
        <section className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>
                Slotbound Guides · v1.0.4-hotfix2
              </p>
              <a className={styles.backLink} href={slotboundPaths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </a>
            </div>
            <h1>Slotbound Strategy &amp; Mechanics Guides</h1>
            <div className={styles.tldr}>
              <strong>Verified against Steam Build 27012123:</strong> Practical
              mechanics breakdowns, exact slot probability tables, absorption
              diminishing curves, and meta upgrade roadmaps built directly from
              client data.
            </div>
          </header>

          <div className={styles.guideIndexGrid}>
            {guides.map((guide) => (
              <a
                key={guide.slug}
                href={guide.href}
                className={styles.guideIndexCard}
              >
                <span className={styles.eyebrow}>{guide.eyebrow}</span>
                <h2>{guide.title}</h2>
                <p>{guide.description}</p>
                <span className={styles.guideIndexFoot}>
                  Read Full Guide <ArrowRight size={14} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>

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
