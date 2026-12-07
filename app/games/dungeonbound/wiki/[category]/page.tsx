import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  dungeonboundVisibleWikiCategories,
  dungeonboundWikiCategories,
} from '@/components/game-wiki/dungeonbound-config';
import { DungeonboundWikiCategoryPage } from '@/components/game-wiki/dungeonbound-section';
import { evaluateKindIndexability } from '@/lib/seo-thresholds';

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return dungeonboundWikiCategories.map(({ kind }) => ({ category: kind }));
}

function getCategory(kind: string) {
  return dungeonboundWikiCategories.find((category) => category.kind === kind);
}

const visibleKinds = new Set(
  dungeonboundVisibleWikiCategories.map(({ kind }) => kind),
);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return {};

  const indexable =
    visibleKinds.has(category.kind) &&
    evaluateKindIndexability({ count: category.count, entities: [] }).indexable;

  return {
    title: `Dungeonbound ${category.label} | RUNBACK`,
    description: `Browse ${category.count.toLocaleString('en-US')} ${category.label.toLowerCase()} in the Dungeonbound 1.0.27 Wiki on RUNBACK.`,
    alternates: { canonical: category.href },
    robots: { index: indexable, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const category = getCategory((await params).category);
  if (!category) notFound();

  return <DungeonboundWikiCategoryPage category={category} />;
}
