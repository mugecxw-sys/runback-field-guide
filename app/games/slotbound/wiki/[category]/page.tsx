import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getSlotboundWikiCategory,
  slotboundWikiCategories,
  slotboundWikiMeta,
} from '@/components/game-wiki/slotbound-wiki-config';
import { SlotboundWikiCategoryPage } from '@/components/game-wiki/slotbound-wiki-pages';
import { siteUrl } from '@/lib/repo-guide-pages';
import { evaluateKindIndexability } from '@/lib/seo-thresholds';
import { getSlotboundWikiEntries } from '@/lib/slotbound-wiki-data';

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return slotboundWikiCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getSlotboundWikiCategory((await params).category);
  if (!category) return {};

  const indexable = evaluateKindIndexability({
    count: category.count,
    entities: [],
  }).indexable;

  return {
    title: `Slotbound ${category.label} | RUNBACK`,
    description: `Browse ${category.totalCount.toLocaleString('en-US')} ${category.label.toLowerCase()} in the Slotbound Wiki (Patch ${slotboundWikiMeta.version}) on RUNBACK.`,
    alternates: { canonical: siteUrl + category.href },
    robots: { index: indexable, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const category = getSlotboundWikiCategory((await params).category);
  if (!category) notFound();

  const entries = getSlotboundWikiEntries(category.slug);
  return <SlotboundWikiCategoryPage category={category} entries={entries} />;
}
