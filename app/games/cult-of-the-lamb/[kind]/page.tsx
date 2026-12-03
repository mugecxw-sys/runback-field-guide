import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/article-view';
import { AdSlot, GameWikiShell } from '@/components/game-wiki/game-wiki';
import { cultOfTheLambWikiConfig } from '@/components/game-wiki/cult-of-the-lamb-config';
import { CultOfTheLambDatabaseGrid, type DatabaseCard } from '@/components/game-wiki/cult-of-the-lamb-database-grid';
import { CultOfTheLambFamilyTabs, type FamilyTab } from '@/components/game-wiki/cult-of-the-lamb-family-tabs';
import { findLibrary } from '@/lib/game-articles';
import { cultOfTheLambEnrichment } from '@/lib/guide-enrichment';
import {
  cultOfTheLambBoards,
  cultOfTheLambIconSlugs,
  findCultOfTheLambBoard,
  getCultOfTheLambFamilies,
} from '@/lib/cult-of-the-lamb-databases';
import { toPlainText } from '@/lib/cult-of-the-lamb-text';
import { cultOfTheLambBoardSchema, jsonLdString } from '@/lib/cult-of-the-lamb-schema';
import { siteUrl } from '@/lib/repo-guide-pages';
import { evaluateKindIndexability } from '@/lib/seo-thresholds';

type Props = { params: Promise<{ kind: string }> };

const GAME_SLUG = 'cult-of-the-lamb';

/**
 * 同一个单段 URL 要服务两种页面：
 *   /games/cult-of-the-lamb/items        → 数据库板块
 *   /games/cult-of-the-lamb/<攻略 slug>  → 攻略文章
 * 没有第二条分支，本站已有的 10 篇攻略会被这个路由吞成 404。
 */
function findArticle(slug: string) {
  const library = findLibrary(GAME_SLUG);
  const article = library?.articles.find((entry) => entry.slug === slug);
  return library && article ? { library, article } : null;
}

function articleType(category: string, slug = '') {
  if (/faq/i.test(category) || /faq/i.test(slug)) return 'faq' as const;
  if (/boss/i.test(category)) return 'boss' as const;
  if (/build/i.test(category)) return 'build' as const;
  if (/location|collectible|route/i.test(category)) return 'location' as const;
  if (/mechanic|systems|controls/i.test(category)) return 'mechanic' as const;
  return 'beginner' as const;
}

export function generateStaticParams() {
  const articleSlugs = (findLibrary(GAME_SLUG)?.articles ?? []).map((article) => ({ kind: article.slug }));
  return [...cultOfTheLambBoards.map((board) => ({ kind: board.kind })), ...articleSlugs];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kind } = await params;

  const board = findCultOfTheLambBoard(kind);
  if (board) {
    const title = `${board.label} — Cult of the Lamb`;
    const description = `All ${board.count} ${board.label.toLowerCase()} in Cult of the Lamb with their in-game descriptions, from build ${board.gameVersion}.`;
    const url = `${siteUrl}/games/${GAME_SLUG}/${board.kind}`;
    const seo = evaluateKindIndexability({
      count: board.count,
      entities: board.entities.map(() => ({ body: undefined })),
    });
    return {
      title: `${title} | RUNBACK`,
      description,
      robots: seo.indexable ? { index: true, follow: true } : { index: false, follow: true },
      alternates: { canonical: url },
      openGraph: { title, description, type: 'website', url },
      twitter: { card: 'summary', title, description },
    };
  }

  const found = findArticle(kind);
  if (!found) return {};
  const { library, article } = found;
  const title = `${library.title}: ${article.title}`;
  const url = `${siteUrl}/games/${GAME_SLUG}/${article.slug}`;
  return {
    title: `${title} | RUNBACK`,
    description: article.answer,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: article.answer,
      type: 'article',
      url,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
    },
    twitter: { card: 'summary', title, description: article.answer },
  };
}

/** 索引卡片里的「造价/配方」列：只有 structures 和 meals 有 */
function cardCosts(boardKind: string, entity: (typeof cultOfTheLambBoards)[number]['entities'][number]) {
  const list = entity.costs ?? entity.ingredients;
  if (!list || list.length === 0) return undefined;
  return list;
}

export default async function CultOfTheLambSegmentPage({ params }: Props) {
  const { kind } = await params;

  const board = findCultOfTheLambBoard(kind);
  if (!board) {
    const found = findArticle(kind);
    if (!found) notFound();
    const { library, article } = found;

    const words = new Set(
      `${article.title} ${article.category}`
        .toLowerCase()
        .split(/\W+/)
        .filter((word) => word.length > 3),
    );
    const related = library.articles
      .filter((entry) => entry.slug !== article.slug)
      .map((entry) => ({
        entry,
        score:
          (entry.category === article.category ? 20 : 0) +
          entry.title
            .toLowerCase()
            .split(/\W+/)
            .filter((word) => words.has(word)).length,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(({ entry }) => ({
        href: `/games/${GAME_SLUG}/${entry.slug}`,
        title: entry.title,
      }));

    return (
      <ArticleView
        article={article}
        game={library.title}
        hub={`/games/${GAME_SLUG}`}
        href={`/games/${GAME_SLUG}/${article.slug}`}
        date={article.publishedAt}
        modified={article.updatedAt}
        related={related}
        extra={cultOfTheLambEnrichment[article.slug] ?? []}
        articleType={articleType(article.category, article.slug)}
      />
    );
  }

  const available = new Set(cultOfTheLambIconSlugs[board.kind] ?? []);
  const cards: DatabaseCard[] = board.entities.map((entity) => ({
    slug: entity.slug,
    name: entity.name,
    // 列表只能用纯文本：token 原样输出会直接印出 [[icon:...]]
    description: toPlainText(entity.description),
    category: entity.category,
    icon: available.has(entity.slug)
      ? entity.icon ?? `/images/games/cult-of-the-lamb/${board.kind}/${entity.slug}.webp`
      : undefined,
    costs: cardCosts(board.kind, entity),
    costsLabel: board.kind === 'structures' ? 'Build cost' : board.kind === 'meals' ? 'Recipe' : undefined,
    tier: typeof entity.stats?.tier === 'number' ? Number(entity.stats.tier) : undefined,
    quality: typeof entity.stats?.meal_quality === 'number' ? Number(entity.stats.meal_quality) : undefined,
  }));

  const families = getCultOfTheLambFamilies(board);

  // 顶部切换用的数据结构：每个类型 = 一组阶，每阶带图标和数值
  const statKeys =
    board.kind === 'weapons'
      ? ['average_damage', 'combo_count', 'combo_total']
      : board.kind === 'curses'
        ? ['damage', 'cooldown', 'cast_time']
        : [];
  const tabs: FamilyTab[] = families.map((family) => ({
    slug: family.slug,
    label: family.label,
    tiers: family.entities.map((entity) => ({
      slug: entity.slug,
      name: entity.name,
      description: toPlainText(entity.description),
      icon: available.has(entity.slug)
      ? entity.icon ?? `/images/games/cult-of-the-lamb/${board.kind}/${entity.slug}.webp`
      : undefined,
      tier: typeof entity.stats?.tier === 'number' ? Number(entity.stats.tier) : undefined,
      stats: statKeys
        .filter((key) => key in board.statLabels)
        .map((key) => ({ label: board.statLabels[key], value: String(entity.stats?.[key] ?? '—') })),
    })),
  }));

  const schema = cultOfTheLambBoardSchema({
    kind: board.kind,
    label: board.label,
    count: board.count,
    gameVersion: board.gameVersion,
    entities: board.entities.map((entity) => ({ name: entity.name, slug: entity.slug })),
  });

  return (
    <GameWikiShell config={cultOfTheLambWikiConfig} activeHref={`/games/${GAME_SLUG}/${board.kind}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(schema) }} />
      <article>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--gold)]">Database</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[var(--heading)] sm:text-4xl">{board.label}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--secondary)]">
          {board.count} entries from Cult of the Lamb, each with the in-game description. Descriptions and values are
          taken from game build {board.gameVersion}; {available.size} of {board.count} have an extracted icon.
        </p>

        {tabs.length > 0 ? (
          <CultOfTheLambFamilyTabs kind={board.kind} label={board.label} tabs={tabs} />
        ) : null}

        <h2 id="all-entries" className="mt-9 font-serif text-xl font-semibold text-[var(--heading)]">
          All {board.label.toLowerCase()}
        </h2>
        <CultOfTheLambDatabaseGrid kind={board.kind} label={board.label} cards={cards} />

        <div className="my-8 border-y border-[var(--gold-border)]/20 py-4" aria-hidden="true">
          <AdSlot variant="inline" />
        </div>

        <p className="text-xs text-[var(--secondary)]">
          Cards without an icon are entries where no 2D sprite exists in the build; nothing is substituted.
        </p>
      </article>
    </GameWikiShell>
  );
}
