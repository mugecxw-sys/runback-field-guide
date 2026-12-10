import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getYazsWikiCategory,
  yazsWikiCategories,
  yazsWikiMeta,
} from '@/components/game-wiki/yet-another-zombie-survivors-config';
import { YazsWikiCategoryPage } from '@/components/game-wiki/yet-another-zombie-survivors-wiki-pages';
import { getYazsWikiEntries } from '@/lib/yet-another-zombie-survivors-wiki-data';
import { siteUrl } from '@/lib/repo-guide-pages';
import { evaluateKindIndexability } from '@/lib/seo-thresholds';

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return yazsWikiCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getYazsWikiCategory((await params).category);
  if (!category) return {};

  const indexable = evaluateKindIndexability({
    count: category.count,
    entities: [],
  }).indexable;

  return {
    title: `Yet Another Zombie Survivors ${category.label} | RUNBACK`,
    description: `Browse ${category.count.toLocaleString('en-US')} ${category.label.toLowerCase()} in the Yet Another Zombie Survivors Wiki (Patch ${yazsWikiMeta.version}) on RUNBACK.`,
    alternates: { canonical: siteUrl + category.href },
    robots: { index: indexable, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const category = getYazsWikiCategory((await params).category);
  if (!category) notFound();

  const entries = getYazsWikiEntries(category.slug);
  return <YazsWikiCategoryPage category={category} entries={entries} />;
}
