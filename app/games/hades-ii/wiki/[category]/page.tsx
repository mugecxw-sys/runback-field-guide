import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getHadesIIWikiCategory,
  hadesIIWikiCategories,
  hadesIIWikiMeta,
} from '@/components/game-wiki/hades-ii-wiki-config';
import { HadesIIWikiCategoryPage } from '@/components/game-wiki/hades-ii-wiki-pages';
import { getHadesIIWikiEntries } from '@/lib/hades-ii-wiki-data';
import { siteUrl } from '@/lib/repo-guide-pages';
import { evaluateKindIndexability } from '@/lib/seo-thresholds';

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return hadesIIWikiCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getHadesIIWikiCategory((await params).category);
  if (!category) return {};

  const indexable = evaluateKindIndexability({
    count: category.count,
    entities: [],
  }).indexable;

  return {
    title: `Hades II ${category.label} | RUNBACK`,
    description: `Browse ${category.count.toLocaleString('en-US')} ${category.label.toLowerCase()} in the Hades II Wiki (Pack ${hadesIIWikiMeta.version}) on RUNBACK.`,
    alternates: { canonical: siteUrl + category.href },
    robots: { index: indexable, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const category = getHadesIIWikiCategory((await params).category);
  if (!category) notFound();

  const entries = getHadesIIWikiEntries(category.slug);
  return <HadesIIWikiCategoryPage category={category} entries={entries} />;
}
