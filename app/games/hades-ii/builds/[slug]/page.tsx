import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HadesIIBuildTemplate } from '@/components/game-wiki/hades-ii-build-template';
import {
  getHadesIIBuild,
  getOtherHadesIIBuilds,
  hadesIIBuilds,
} from '@/lib/hades-ii-builds-data';
import { siteUrl } from '@/lib/repo-guide-pages';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return hadesIIBuilds.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const build = getHadesIIBuild(slug);
  if (!build) return {};
  const fullTitle = `${build.title} | RUNBACK`;
  const url = siteUrl + build.href;
  return {
    title: fullTitle,
    description: build.description,
    keywords: build.keywords,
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

export default async function HadesIIBuildPage({ params }: Props) {
  const { slug } = await params;
  const build = getHadesIIBuild(slug);
  if (!build) notFound();

  return (
    <HadesIIBuildTemplate
      data={build}
      otherBuilds={getOtherHadesIIBuilds(build.slug)}
    />
  );
}
