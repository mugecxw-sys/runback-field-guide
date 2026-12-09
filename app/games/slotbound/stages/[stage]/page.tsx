import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { slotboundPaths } from '@/components/game-wiki/slotbound-config';
import { SlotboundStageDetailPage } from '@/components/game-wiki/slotbound-stages-pages';
import {
  getSlotboundStageGuide,
  slotboundStageGuides,
} from '@/lib/slotbound-stages-data';
import { siteUrl } from '@/lib/repo-guide-pages';

type Props = { params: Promise<{ stage: string }> };

export function generateStaticParams() {
  return slotboundStageGuides.map((s) => ({ stage: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stage: slug } = await params;
  const stage = getSlotboundStageGuide(slug);
  if (!stage) return {};
  const title = `Slotbound Stage ${stage.id}: ${stage.name} Guide (All Waves & Bosses) | RUNBACK`;
  const url = `${siteUrl}${slotboundPaths.stages}/${stage.slug}`;
  return {
    title,
    description: `Stage ${stage.id} (${stage.name}) complete wave spawns for Easy/Normal/Hard in Slotbound v1.0.4-hotfix2: ${stage.threatSummary}`,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: stage.threatSummary,
      type: 'article',
      url,
      siteName: 'RUNBACK',
    },
    twitter: { card: 'summary', title, description: stage.threatSummary },
  };
}

export default async function SlotboundStagePage({ params }: Props) {
  const { stage: slug } = await params;
  const stage = getSlotboundStageGuide(slug);
  if (!stage) notFound();

  return <SlotboundStageDetailPage stage={stage} />;
}
