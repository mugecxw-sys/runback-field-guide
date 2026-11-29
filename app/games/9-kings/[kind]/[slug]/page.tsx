import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { nineKingsWikiConfig } from '@/components/game-wiki/9-kings-config';
import { NineKingsEntityArticle } from '@/components/game-wiki/9-kings-database';
import { GameWikiArticleLayout } from '@/components/game-wiki/game-wiki';
import {
  findNineKingsBoard,
  findNineKingsEntity,
  nineKingsListBoards,
  type NineKingsEntity,
} from '@/lib/9-kings-databases';
import { buildNineKingsEntitySchema } from '@/lib/9-kings-schema';
import { evaluateEntityIndexability } from '@/lib/seo-thresholds';

function buildEntityToc(entity: NineKingsEntity): string[] {
  const toc: string[] = [];
  if (entity.stats && Object.keys(entity.stats).length > 0) toc.push('In-Game Statistics');
  if (entity.combatProfile) toc.push('Combat Mechanics');
  if (entity.levelStats && entity.levelStats.length > 0) toc.push('Level 1–3 Scaling');
  if (entity.summons) toc.push(entity.summons.name);
  if (entity.transformsInto) toc.push(`${entity.transformsInto.name} Stats`);
  if (entity.kind === 'kings') {
    if (entity.castle) toc.push('Starting Castle & Opening Slots');
    if (entity.deckPool && entity.deckPool.length > 0) toc.push(`Kingdom Deck Pool (${entity.deckPool.length} Cards)`);
    if (entity.boss) toc.push(entity.boss.name);
    if (entity.enemyWaveUnits && entity.enemyWaveUnits.length > 0) {
      toc.push(`Opposing Wave Variants (${entity.enemyWaveUnits.length})`);
    }
  }
  if (entity.kind === 'merchants') {
    if (entity.normalCards && entity.normalCards.length > 0) toc.push('Standard Card Pool');
    if (entity.specialCards && entity.specialCards.length > 0) toc.push('Special Rare Offerings');
  }
  if (entity.acquisition && entity.acquisition.length > 0) toc.push('Where to Acquire');
  return toc.length > 0 ? toc : ['Overview'];
}

export function generateStaticParams() {
  return nineKingsListBoards.flatMap((board) =>
    board.entities.map((entity) => ({
      kind: board.kind,
      slug: entity.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kind: string; slug: string }>;
}): Promise<Metadata> {
  const { kind, slug } = await params;
  if (kind === 'systems') return {};
  const board = findNineKingsBoard(kind);
  const entity = findNineKingsEntity(kind, slug);
  if (!board || !entity) return {};
  const seo = evaluateEntityIndexability({ body: entity.body, kindCount: board.count });
  return {
    title: `${entity.name} — 9 Kings ${board.label} | RUNBACK`,
    description: entity.description,
    robots: seo.indexable ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: `/games/9-kings/${board.kind}/${entity.slug}` },
  };
}

export default async function NineKingsEntityPage({
  params,
}: {
  params: Promise<{ kind: string; slug: string }>;
}) {
  const { kind, slug } = await params;
  if (kind === 'systems') notFound();
  const board = findNineKingsBoard(kind);
  const entity = findNineKingsEntity(kind, slug);
  if (!board || !entity) notFound();

  const schema = buildNineKingsEntitySchema(board, entity);
  const toc = buildEntityToc(entity);

  return (
    <GameWikiArticleLayout
      config={nineKingsWikiConfig}
      activeHref={`/games/9-kings/${board.kind}`}
      title={entity.name}
      description={entity.description}
      reviewedAt={entity.verifiedAt}
      toc={toc}
      schema={schema}
      label={entity.cardType ?? entity.category ?? board.label}
      coverage={entity.family}
      footerNote="RUNBACK · 9 Kings Field Guide"
      breadcrumbItems={[
        { label: 'Home', href: '/' },
        { label: 'Games', href: '/#game-library' },
        { label: '9 Kings', href: '/games/9-kings' },
        { label: board.label, href: `/games/9-kings/${board.kind}` },
        { label: entity.name },
      ]}
    >
      <NineKingsEntityArticle board={board} entity={entity} />
    </GameWikiArticleLayout>
  );
}
