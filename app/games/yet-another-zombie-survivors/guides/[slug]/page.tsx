import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GameGuideTemplate } from '@/components/game-wiki/game-guide-template';
import {
  yazsConfig,
  yazsHubHref,
  yazsPaths,
} from '@/components/game-wiki/yet-another-zombie-survivors-config';
import {
  getYazsGuide,
  yazsDeepGuides,
} from '@/lib/yet-another-zombie-survivors-guides-data';
import { siteUrl } from '@/lib/repo-guide-pages';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return yazsDeepGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getYazsGuide((await params).slug);
  if (!guide) return {};
  const fullTitle = `${guide.title} | RUNBACK`;
  const url = siteUrl + guide.href;
  return {
    title: fullTitle,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: guide.description,
      type: 'article',
      url,
      siteName: 'RUNBACK',
      publishedTime: guide.publishedAt,
    },
    twitter: {
      card: 'summary',
      title: fullTitle,
      description: guide.description,
    },
  };
}

export default async function YazsGuidePage({ params }: Props) {
  const guide = getYazsGuide((await params).slug);
  if (!guide) notFound();

  return (
    <GameGuideTemplate
      config={yazsConfig}
      gameName="Yet Another Zombie Survivors"
      hubHref={yazsHubHref}
      guidesHref={yazsPaths.guides}
      data={guide}
    />
  );
}
