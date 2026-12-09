import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getLostCastle2WikiCategory,
  lostCastle2WikiCategories,
  lostCastle2WikiMeta,
} from '@/components/game-wiki/lost-castle-2-config';
import { LostCastle2WikiCategoryPage } from '@/components/game-wiki/lost-castle-2-wiki-pages';
import { getLostCastle2WikiEntries } from '@/lib/lost-castle-2-wiki-data';
import { siteUrl } from '@/lib/repo-guide-pages';
import { evaluateKindIndexability } from '@/lib/seo-thresholds';

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return lostCastle2WikiCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getLostCastle2WikiCategory((await params).category);
  if (!category) return {};

  const indexable = evaluateKindIndexability({
    count: category.count,
    entities: [],
  }).indexable;

  return {
    title: `Lost Castle 2 ${category.label} | RUNBACK`,
    description: `Browse ${category.count.toLocaleString('en-US')} ${category.label.toLowerCase()} in the Lost Castle 2 Wiki (Data ${lostCastle2WikiMeta.version}) on RUNBACK.`,
    alternates: { canonical: siteUrl + category.href },
    robots: { index: indexable, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const category = getLostCastle2WikiCategory((await params).category);
  if (!category) notFound();

  const entries = getLostCastle2WikiEntries(category.slug);
  return <LostCastle2WikiCategoryPage category={category} entries={entries} />;
}
