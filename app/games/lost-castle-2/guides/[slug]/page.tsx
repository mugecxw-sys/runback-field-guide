import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GameGuideTemplate } from '@/components/game-wiki/game-guide-template';
import {
  lostCastle2Config,
  lostCastle2HubHref,
  lostCastle2Paths,
} from '@/components/game-wiki/lost-castle-2-config';
import {
  getLostCastle2Guide,
  lostCastle2DeepGuides,
} from '@/lib/lost-castle-2-guides-data';
import { siteUrl } from '@/lib/repo-guide-pages';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return lostCastle2DeepGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getLostCastle2Guide((await params).slug);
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

export default async function LostCastle2GuidePage({ params }: Props) {
  const guide = getLostCastle2Guide((await params).slug);
  if (!guide) notFound();

  return (
    <GameGuideTemplate
      config={lostCastle2Config}
      gameName="Lost Castle 2"
      hubHref={lostCastle2HubHref}
      guidesHref={lostCastle2Paths.guides}
      data={guide}
    />
  );
}
