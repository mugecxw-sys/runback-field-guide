import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/article-view';
import { BrotatoBuildTemplate } from '@/components/game-wiki/brotato-build-template';
import {
  brotatoBuilds,
  getBrotatoBuild,
  getOtherBrotatoBuilds,
} from '@/lib/brotato-builds-data';
import { typhonSections } from '@/lib/guide-enrichment';
import { articleLibraries, findLibrary } from '@/lib/game-articles';
import { siteUrl } from '@/lib/repo-guide-pages';

type Props = { params: Promise<{ game: string; slug: string }> };

const STATIC_BROTATO_SLUGS = new Set([
  'apprentice',
  'arms-dealer',
  'builds',
  'cyborg',
  'golem',
  'guides',
  'lich',
  'mage',
  'wiki',
]);

const gameArticleType = (category: string) => {
  if (/boss/i.test(category)) return 'boss' as const;
  if (/build/i.test(category)) return 'build' as const;
  if (/location|collectible|route/i.test(category)) return 'location' as const;
  if (/mechanic|systems|controls/i.test(category)) return 'mechanic' as const;
  return 'beginner' as const;
};

export function generateStaticParams() {
  const articleParams = articleLibraries.flatMap((g) =>
    g.articles
      .filter((a) => !(g.slug === 'brotato' && STATIC_BROTATO_SLUGS.has(a.slug)))
      .map((a) => ({ game: g.slug, slug: a.slug })),
  );
  const brotatoBuildParams = brotatoBuilds
    .filter((b) => !STATIC_BROTATO_SLUGS.has(b.slug))
    .map((b) => ({ game: 'brotato', slug: b.slug }));
  return [...articleParams, ...brotatoBuildParams];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  if (p.game === 'brotato') {
    const build = getBrotatoBuild(p.slug);
    if (build) {
      const fullTitle = `${build.title} | RUNBACK`;
      const url = siteUrl + build.href;
      return {
        title: fullTitle,
        description: build.description,
        alternates: { canonical: url },
        openGraph: {
          title: fullTitle,
          description: build.description,
          type: 'article',
          url,
          siteName: 'RUNBACK',
          publishedTime: build.publishedAt,
        },
        twitter: {
          card: 'summary',
          title: fullTitle,
          description: build.description,
        },
      };
    }
  }
  const g = findLibrary(p.game),
    a = g?.articles.find((a) => a.slug === p.slug);
  if (!g || !a) return {};
  const title = g.title + ': ' + a.title,
    url = siteUrl + '/games/' + g.slug + '/' + a.slug;
  return {
    title: title + ' | RUNBACK',
    description: a.answer,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: a.answer,
      type: 'article',
      url,
      publishedTime: a.publishedAt,
      modifiedTime: a.updatedAt,
    },
    twitter: { card: 'summary', title, description: a.answer },
  };
}

export default async function ArticlePage({ params }: Props) {
  const p = await params;
  if (p.game === 'brotato') {
    const build = getBrotatoBuild(p.slug);
    if (build) {
      return (
        <BrotatoBuildTemplate
          data={build}
          otherBuilds={getOtherBrotatoBuilds(build.slug)}
        />
      );
    }
  }
  const g = findLibrary(p.game),
    a = g?.articles.find((a) => a.slug === p.slug);
  if (!g || !a) notFound();
  const words = new Set(
    (a.title + ' ' + a.category)
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 3),
  );
  const related = g.articles
    .filter((r) => r.slug !== a.slug)
    .map((r) => ({
      r,
      score:
        (r.category === a.category ? 20 : 0) +
        r.title
          .toLowerCase()
          .split(/\W+/)
          .filter((w) => words.has(w)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ r }) => ({
      href: '/games/' + g.slug + '/' + r.slug,
      title: r.title,
    }));
  return (
    <ArticleView
      article={a}
      game={g.title}
      hub={'/games/' + g.slug}
      href={'/games/' + g.slug + '/' + a.slug}
      date={a.publishedAt}
      modified={a.updatedAt}
      related={related}
      extra={
        g.slug === 'hades-ii' &&
        a.slug === 'surface-bosses-polyphemus-eris-prometheus-and-typhon'
          ? typhonSections
          : []
      }
      articleType={gameArticleType(a.category)}
    />
  );
}
