import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  brotatoWikiCategories,
  brotatoWikiMeta,
  getBrotatoWikiCategory,
} from '@/components/game-wiki/brotato-config';
import { BrotatoWikiCategoryPage } from '@/components/game-wiki/brotato-wiki-pages';
import { getBrotatoWikiEntries } from '@/lib/brotato-wiki-data';
import { siteUrl } from '@/lib/repo-guide-pages';
import { evaluateKindIndexability } from '@/lib/seo-thresholds';

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return brotatoWikiCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getBrotatoWikiCategory((await params).category);
  if (!category) return {};

  const indexable = evaluateKindIndexability({
    count: category.count,
    entities: [],
  }).indexable;

  return {
    title: `Brotato ${category.label} | RUNBACK`,
    description: `Browse ${category.count.toLocaleString('en-US')} ${category.label.toLowerCase()} in the Brotato Wiki (Patch ${brotatoWikiMeta.version}) on RUNBACK.`,
    alternates: { canonical: siteUrl + category.href },
    robots: { index: indexable, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const category = getBrotatoWikiCategory((await params).category);
  if (!category) notFound();

  const entries = getBrotatoWikiEntries(category.slug);
  return <BrotatoWikiCategoryPage category={category} entries={entries} />;
}
