import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { findLibrary, type GameArticle } from '@/lib/game-articles';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import {
  brotatoGuideAnchorId,
  brotatoHubHref,
  brotatoPaths,
  brotatoWikiConfig,
} from './brotato-config';
import styles from './brotato-section.module.css';

function GuideRow({ article }: { article: GameArticle }) {
  return (
    <a className={styles.sectionLink} href={`${brotatoHubHref}/${article.slug}`}>
      <span>
        <strong>{article.title}</strong>
        <span>{article.answer}</span>
      </span>
      <ArrowRight size={15} aria-hidden="true" />
    </a>
  );
}

export function BrotatoGuidesPage() {
  const articles = (findLibrary('brotato')?.articles ?? []).filter(
    (a) => a.category !== 'Wiki' && a.category !== 'Builds',
  );
  const groups = [...new Set(articles.map((a) => a.category))];

  return (
    <GameWikiShell
      config={brotatoWikiConfig}
      activeHref={brotatoPaths.guides}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: 'Brotato', href: brotatoPaths.overview },
            { label: 'Guides' },
          ]}
        />
      }
    >
      <div className={styles.section}>
        <section className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>Brotato Guides</p>
              <Link className={styles.backLink} href={brotatoPaths.overview}>
                <ArrowLeft size={14} aria-hidden="true" /> Overview
              </Link>
            </div>
            <h1>
              <BookOpen
                size={24}
                aria-hidden="true"
                style={{
                  display: 'inline',
                  verticalAlign: '-3px',
                  marginRight: 8,
                }}
              />
              Guides
            </h1>
            <p className={styles.lead}>
              Source-backed mechanics guides, Luck rules, enemy threat
              responses, and Endless mode preparation.
            </p>
          </header>

          <div className={styles.sectionGrid}>
            {groups.map((group) => (
              <section
                key={group}
                id={brotatoGuideAnchorId(group)}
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
