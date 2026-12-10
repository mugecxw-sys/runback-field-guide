import { warhammerReleasePaths } from '@/lib/game-hub-v1/warhammer-release';
import { voidBreakerReleasePaths } from '@/lib/game-hub-v1/void-breaker-release';
import type { MetadataRoute } from 'next';
import {
  articleLibraries,
  articleSortDate,
  latestArticleDate,
} from '@/lib/game-articles';
import {
  guidePublishedAt,
  repoGuidePages,
  siteUrl,
  guideSortDate,
} from '@/lib/repo-guide-pages';
import { wanderburgWikiPages } from '@/lib/wanderburg-wiki-pages';
import { sephiriaWikiPages } from '@/lib/sephiria-wiki-data';
import { listedWeaponBuildGroups } from '@/lib/sephiria-build-navigation';
import { chapterOneGuide } from '@/lib/sephiria-chapter-one-guide';
import { chapterTwoGuide } from '@/lib/sephiria-chapter-two-guide';
import { chapterThreeGuide } from '@/lib/sephiria-chapter-three-guide';
import { chapterFourGuide } from '@/lib/sephiria-chapter-four-guide';
import { cultOfTheLambBoards } from '@/lib/cult-of-the-lamb-databases';
import { toPlainText } from '@/lib/cult-of-the-lamb-text';
import {
  nineKingsBoards,
  nineKingsDatabaseDate,
  nineKingsIndex,
} from '@/lib/9-kings-databases';
import {
  dungeonbound,
  dungeonboundPaths,
  dungeonboundVisibleWikiCategories,
} from '@/components/game-wiki/dungeonbound-config';
import {
  hadesIIPaths,
  hadesIIWikiCategories,
} from '@/components/game-wiki/hades-ii-wiki-config';
import { hadesIIBuilds } from '@/lib/hades-ii-builds-data';
import {
  brotatoPaths,
  brotatoWikiCategories,
} from '@/components/game-wiki/brotato-config';
import { brotatoBuilds } from '@/lib/brotato-builds-data';
import { slotbound, slotboundPaths } from '@/components/game-wiki/slotbound-config';
import {
  slotboundWikiCategories,
  slotboundWikiMeta,
} from '@/components/game-wiki/slotbound-wiki-config';
import { slotboundAllGuideEntries } from '@/lib/slotbound-guides-data';
import { slotboundStageGuides } from '@/lib/slotbound-stages-data';
import {
  lostCastle2Paths,
  lostCastle2WikiCategories,
  lostCastle2WikiMeta,
} from '@/components/game-wiki/lost-castle-2-config';
import { lostCastle2DeepGuides } from '@/lib/lost-castle-2-guides-data';
import {
  yazsPaths,
  yazsWikiCategories,
  yazsWikiMeta,
} from '@/components/game-wiki/yet-another-zombie-survivors-config';
import { yazsDeepGuides } from '@/lib/yet-another-zombie-survivors-guides-data';
import {
  evaluateEntityIndexability,
  evaluateGameHubIndexability,
  evaluateKindIndexability,
} from '@/lib/seo-thresholds';

const latestDate = (dates: string[], fallback: string) =>
  dates.reduce((latest, date) => (date > latest ? date : latest), fallback);
const repoLastModified = latestDate(
  repoGuidePages.map(guideSortDate),
  guidePublishedAt,
);
const siteLastModified = latestDate(
  [
    ...repoGuidePages.map(guideSortDate),
    ...articleLibraries.flatMap((game) => game.articles.map(articleSortDate)),
    ...sephiriaWikiPages.map((page) => page.publishedAt),
  ],
  guidePublishedAt,
);

const sephiriaBuildIndexDate = '2026-11-02T00:00:00.000Z';

// Every weapon group page plus every published build guide. New builds added to
// weaponBuildGroups are picked up automatically — keep `publishedAt` on the
// build definition current so lastmod stays meaningful.
const sephiriaBuildPages = listedWeaponBuildGroups.flatMap((group) => [
  ...(group.href
    ? [{ href: group.href, lastModified: sephiriaBuildIndexDate }]
    : []),
  ...group.builds.map((build) => ({
    href: build.href,
    lastModified: build.updatedAt ?? build.publishedAt ?? sephiriaBuildIndexDate,
  })),
]);

const sephiriaBuildFundamentalsPage = { href: '/games/sephiria/builds/fundamentals', lastModified: '2026-11-13T00:00:00.000Z' };

// Cult of the Lamb 数据库：按统一收录门槛（count >= 100 或正文 >= 80 词）收录聚合板块页；
// 短描述单条实体详情页已设 noindex，不进 sitemap，避免触发低价值内容判定。
const cultOfTheLambDatabaseLastModified = '2026-11-22T00:00:00.000Z';
const cultOfTheLambDatabasePages = [
  ...cultOfTheLambBoards
    .filter(
      (board) =>
        evaluateKindIndexability({
          count: board.count,
          entities: board.entities.map(() => ({ body: undefined })),
        }).indexable,
    )
    .map((board) => ({
      url: `${siteUrl}/games/cult-of-the-lamb/${board.kind}`,
      lastModified: cultOfTheLambDatabaseLastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ...cultOfTheLambBoards.flatMap((board) =>
    board.entities
      .filter((entity) => {
        const prose = [
          toPlainText(entity.description),
          entity.lore ? toPlainText(entity.lore) : '',
        ]
          .filter(Boolean)
          .join(' ');
        return evaluateEntityIndexability({ body: prose, kindCount: board.count }).indexable;
      })
      .map((entity) => ({
        url: `${siteUrl}/games/cult-of-the-lamb/${board.kind}/${entity.slug}`,
        lastModified: cultOfTheLambDatabaseLastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
  ),
];

const nineKingsLastModified = `${nineKingsDatabaseDate}T00:00:00.000Z`;
const nineKingsHubSeo = evaluateGameHubIndexability({
  status: 'LIVE',
  entityCount: nineKingsIndex.total,
  guideCount: 0,
});
const nineKingsSitemapPages = [
  ...(nineKingsHubSeo.indexable
    ? [
        {
          url: `${siteUrl}/games/9-kings`,
          lastModified: nineKingsLastModified,
          changeFrequency: 'monthly' as const,
          priority: 0.9,
        },
      ]
    : []),
  ...nineKingsBoards
    .filter((board) => evaluateKindIndexability(board).indexable)
    .map((board) => ({
      url: `${siteUrl}/games/9-kings/${board.kind}`,
      lastModified: nineKingsLastModified,
      changeFrequency: 'monthly' as const,
      priority: board.kind === 'systems' ? 0.75 : 0.8,
    })),
  ...nineKingsBoards
    .filter((board) => board.kind !== 'systems')
    .flatMap((board) =>
      board.entities
        .filter(
          (entity) =>
            evaluateEntityIndexability({ body: entity.body, kindCount: board.count }).indexable,
        )
        .map((entity) => ({
          url: `${siteUrl}/games/9-kings/${board.kind}/${entity.slug}`,
          lastModified: nineKingsLastModified,
          changeFrequency: 'monthly' as const,
          priority: 0.7,
        })),
    ),
];

const dungeonboundLastModified = '2026-12-05T00:00:00.000Z';
const dungeonboundEntityCount = dungeonboundVisibleWikiCategories.reduce(
  (sum, category) => sum + category.count,
  0,
);
const dungeonboundHubSeo = evaluateGameHubIndexability({
  status: dungeonbound.status,
  entityCount: dungeonboundEntityCount,
  guideCount: dungeonbound.guideCount,
});
const dungeonboundSitemapPages = dungeonboundHubSeo.indexable
  ? [
      {
        url: `${siteUrl}${dungeonboundPaths.overview}`,
        lastModified: dungeonboundLastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.9,
      },
      {
        url: `${siteUrl}${dungeonboundPaths.wiki}`,
        lastModified: dungeonboundLastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.85,
      },
      ...dungeonboundVisibleWikiCategories
        .filter(
          (category) =>
            evaluateKindIndexability({ count: category.count, entities: [] }).indexable,
        )
        .map((category) => ({
          url: `${siteUrl}${category.href}`,
          lastModified: dungeonboundLastModified,
          changeFrequency: 'monthly' as const,
          priority: 0.8,
        })),
    ]
  : [];

const hadesIIWikiLastModified = '2026-12-06T00:00:00.000Z';
const hadesIIBuildsLastModified = '2026-12-08T00:00:00.000Z';
const hadesIIWikiSitemapPages = [
  {
    url: `${siteUrl}${hadesIIPaths.guides}`,
    lastModified: hadesIIWikiLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  },
  {
    url: `${siteUrl}${hadesIIPaths.builds}`,
    lastModified: hadesIIBuildsLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  },
  ...hadesIIBuilds.map((b) => ({
    url: `${siteUrl}${b.href}`,
    lastModified: b.publishedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  })),
  {
    url: `${siteUrl}${hadesIIPaths.wiki}`,
    lastModified: hadesIIWikiLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  },
  {
    url: `${siteUrl}${hadesIIPaths.tools}`,
    lastModified: hadesIIWikiLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  },
  {
    url: `${siteUrl}${hadesIIPaths.sandboxTrainer}`,
    lastModified: hadesIIWikiLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  },
  ...hadesIIWikiCategories
    .filter(
      (category) =>
        evaluateKindIndexability({ count: category.count, entities: [] }).indexable,
    )
    .map((category) => ({
      url: `${siteUrl}${category.href}`,
      lastModified: hadesIIWikiLastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
];

const brotatoWikiLastModified = '2026-12-07T00:00:00.000Z';
const brotatoBuildSlugSet = new Set(brotatoBuilds.map((b) => b.slug));
const brotatoWikiSitemapPages = [
  {
    url: `${siteUrl}${brotatoPaths.guides}`,
    lastModified: brotatoWikiLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  },
  {
    url: `${siteUrl}${brotatoPaths.builds}`,
    lastModified: brotatoWikiLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  },
  ...brotatoBuilds.map((b) => ({
    url: `${siteUrl}${b.href}`,
    lastModified: b.publishedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  })),
  {
    url: `${siteUrl}${brotatoPaths.wiki}`,
    lastModified: brotatoWikiLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  },
  ...brotatoWikiCategories
    .filter(
      (category) =>
        evaluateKindIndexability({ count: category.count, entities: [] }).indexable,
    )
    .map((category) => ({
      url: `${siteUrl}${category.href}`,
      lastModified: brotatoWikiLastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
];

const slotboundLastModified = '2026-12-09T00:00:00.000Z';
const slotboundHubSeo = evaluateGameHubIndexability({
  status: slotbound.status,
  entityCount: slotboundWikiMeta.totalEntries,
  guideCount: slotbound.guideCount,
});
const slotboundSitemapPages = slotboundHubSeo.indexable
  ? [
      {
        url: `${siteUrl}${slotboundPaths.overview}`,
        lastModified: slotboundLastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.9,
      },
      {
        url: `${siteUrl}${slotboundPaths.guides}`,
        lastModified: slotboundLastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.85,
      },
      ...slotboundAllGuideEntries.map((g) => ({
        url: `${siteUrl}${g.href}`,
        lastModified: g.publishedAt,
        changeFrequency: 'monthly' as const,
        priority: 0.85,
      })),
      {
        url: `${siteUrl}${slotboundPaths.builds}`,
        lastModified: slotboundLastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.9,
      },
      {
        url: `${siteUrl}${slotboundPaths.stages}`,
        lastModified: slotboundLastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.85,
      },
      ...slotboundStageGuides.map((s) => ({
        url: `${siteUrl}${slotboundPaths.stages}/${s.slug}`,
        lastModified: slotboundLastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      })),
      {
        url: `${siteUrl}${slotboundPaths.wiki}`,
        lastModified: slotboundLastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.85,
      },
      ...slotboundWikiCategories
        .filter(
          (category) =>
            evaluateKindIndexability({ count: category.count, entities: [] }).indexable,
        )
        .map((category) => ({
          url: `${siteUrl}${category.href}`,
          lastModified: slotboundLastModified,
          changeFrequency: 'monthly' as const,
          priority: 0.8,
        })),
    ]
  : [];

const lostCastle2LastModified = `${lostCastle2WikiMeta.extractedAt}T00:00:00.000Z`;
const lostCastle2WikiSitemapPages = [
  {
    url: `${siteUrl}${lostCastle2Paths.guides}`,
    lastModified: lostCastle2LastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  },
  ...lostCastle2DeepGuides.map((guide) => ({
    url: `${siteUrl}${guide.href}`,
    lastModified: guide.publishedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  })),
  {
    url: `${siteUrl}${lostCastle2Paths.wiki}`,
    lastModified: lostCastle2LastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  },
  ...lostCastle2WikiCategories
    .filter(
      (category) =>
        evaluateKindIndexability({
          count: category.count,
          entities: [],
        }).indexable,
    )
    .map((category) => ({
      url: `${siteUrl}${category.href}`,
      lastModified: lostCastle2LastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
];

const yazsLastModified = `${yazsWikiMeta.extractedAt}T00:00:00.000Z`;
const yazsWikiSitemapPages = [
  {
    url: `${siteUrl}${yazsPaths.wiki}`,
    lastModified: yazsLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  },
  {
    url: `${siteUrl}${yazsPaths.guides}`,
    lastModified: yazsLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  },
  ...yazsDeepGuides.map((guide) => ({
    url: `${siteUrl}${guide.href}`,
    lastModified: `${guide.publishedAt}T00:00:00.000Z`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  })),
  ...yazsWikiCategories
    .filter(
      (category) =>
        evaluateKindIndexability({
          count: category.count,
          entities: [],
        }).indexable,
    )
    .map((category) => ({
      url: `${siteUrl}${category.href}`,
      lastModified: yazsLastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...voidBreakerReleasePaths.map((pathname) => ({
      url: siteUrl + pathname,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: siteUrl + chapterOneGuide.href, changeFrequency: 'monthly', priority: 0.8 },
    { url: siteUrl + chapterTwoGuide.href, changeFrequency: 'monthly', priority: 0.8 },
    { url: siteUrl + chapterThreeGuide.href, changeFrequency: 'monthly', priority: 0.8 },
    { url: siteUrl + chapterFourGuide.href, changeFrequency: 'monthly', priority: 0.8 },
    {
      url: `${siteUrl}/games/repo/enemies`,
      lastModified: '2026-09-09T00:00:00.000Z',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...articleLibraries.flatMap((game) => [
      {
        url: `${siteUrl}/games/${game.slug}`,
        lastModified: latestArticleDate(game.articles),
        changeFrequency: 'monthly' as const,
        priority: 0.9,
      },
      ...game.articles
        .filter(
          (article) =>
            game.slug !== 'lost-castle-2' &&
            game.slug !== 'yet-another-zombie-survivors' &&
            !(
              game.slug === 'brotato' &&
              (article.slug === 'wiki' ||
                article.slug === 'builds' ||
                brotatoBuildSlugSet.has(article.slug))
            ),
        )
        .map((article) => ({
          url: `${siteUrl}/games/${game.slug}/${article.slug}`,
          lastModified: articleSortDate(article),
          changeFrequency: 'monthly' as const,
          priority: 0.8,
        })),
    ]),
    ...wanderburgWikiPages.map((page) => ({
      url: `${siteUrl}${page.href}`,
      lastModified: page.updatedAt ?? page.publishedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...sephiriaWikiPages.map((page) => ({
      url: `${siteUrl}${page.href}`,
      lastModified: page.publishedAt,
      changeFrequency: 'monthly' as const,
      priority: page.group === 'game' || page.group === 'wiki' ? 0.9 : 0.8,
    })),
    ...sephiriaBuildPages.map((page) => ({
      url: `${siteUrl}${page.href}`,
      lastModified: page.lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...cultOfTheLambDatabasePages,
    ...nineKingsSitemapPages,
    ...dungeonboundSitemapPages,
    ...hadesIIWikiSitemapPages,
    ...brotatoWikiSitemapPages,
    ...slotboundSitemapPages,
    ...lostCastle2WikiSitemapPages,
    ...yazsWikiSitemapPages,
    {
      url: `${siteUrl}/games/cult-of-the-lamb/systems`,
      lastModified: '2026-11-28T00:00:00.000Z',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${siteUrl}${sephiriaBuildFundamentalsPage.href}`,
      lastModified: sephiriaBuildFundamentalsPage.lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: siteUrl,
      lastModified: siteLastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/games/repo`,
      lastModified: repoLastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: guidePublishedAt,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${siteUrl}/editorial`,
      lastModified: guidePublishedAt,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: guidePublishedAt,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: '2026-11-29T00:00:00.000Z',
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${siteUrl}/terms`,
      lastModified: '2026-11-29T00:00:00.000Z',
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    ...repoGuidePages.filter((guide) => !guide.noindex).map((guide) => ({
      url: `${siteUrl}/guides/${guide.slug}`,
      lastModified: guideSortDate(guide),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...warhammerReleasePaths.map((pathname) => ({
      url: siteUrl + pathname,
      lastModified: '2026-11-21T00:00:00.000Z',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
