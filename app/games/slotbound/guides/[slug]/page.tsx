import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SlotboundGuideTemplate } from '@/components/game-wiki/slotbound-guide-template';
import { SlotboundQuestsGuide } from '@/components/game-wiki/slotbound-quests-guide';
import { SlotboundTierListGuide } from '@/components/game-wiki/slotbound-tierlist-guide';
import { SlotboundUnitsGuide } from '@/components/game-wiki/slotbound-units-guide';
import {
  getSlotboundGuide,
  getSlotboundGuideMeta,
  slotboundAllGuideEntries,
} from '@/lib/slotbound-guides-data';
import { siteUrl } from '@/lib/repo-guide-pages';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return slotboundAllGuideEntries.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getSlotboundGuideMeta(slug);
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

export default async function SlotboundGuidePage({ params }: Props) {
  const { slug } = await params;

  if (slug === 'units-and-awakenings') {
    return <SlotboundUnitsGuide />;
  }
  if (slug === 'tier-list') {
    return <SlotboundTierListGuide />;
  }
  if (slug === 'quests-and-achievements') {
    return <SlotboundQuestsGuide />;
  }

  const guide = getSlotboundGuide(slug);
  if (!guide) notFound();

  return <SlotboundGuideTemplate data={guide} />;
}
