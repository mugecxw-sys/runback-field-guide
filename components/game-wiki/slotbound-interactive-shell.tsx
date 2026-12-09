import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GameDisclosure } from '@/components/game-disclosure';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import {
  slotbound,
  slotboundConfig,
  slotboundPaths,
} from './slotbound-config';
import styles from './slotbound-interactive-guide.module.css';

export interface InteractiveGuideShellProps {
  activeHref: string;
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  versionLabel: string;
  tldr: string;
  meta: { label: string; value: string }[];
  relatedLinks: { label: string; href: string }[];
  children: ReactNode;
}

export function SlotboundInteractiveShell({
  activeHref,
  breadcrumbLabel,
  eyebrow,
  title,
  versionLabel,
  tldr,
  meta,
  relatedLinks,
  children,
}: InteractiveGuideShellProps) {
  return (
    <GameWikiShell
      config={slotboundConfig}
      activeHref={activeHref}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: slotbound.title, href: slotboundPaths.overview },
            { label: 'Guides', href: slotboundPaths.guides },
            { label: breadcrumbLabel },
          ]}
        />
      }
    >
      <article className={styles.guide}>
        <div className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>{eyebrow}</p>
              <a className={styles.backLink} href={slotboundPaths.guides}>
                <ArrowLeft size={14} aria-hidden="true" /> All Guides
              </a>
            </div>
            <h1>{title}</h1>
            <p className={styles.published}>{versionLabel}</p>
            <div className={styles.tldr}>
              <strong>TL;DR:</strong> {tldr}
            </div>
            <div className={styles.metaGrid}>
              {meta.map((item) => (
                <div key={item.label} className={styles.metaItem}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </header>

          {children}

          <nav
            className={styles.relatedStrip}
            aria-label="Related Slotbound databases"
          >
            <h2>Explore Slotbound Wiki &amp; Guides</h2>
            <div className={styles.relatedLinks}>
              {relatedLinks.map((link) => (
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
