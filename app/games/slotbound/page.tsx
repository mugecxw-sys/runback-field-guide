import type { Metadata } from 'next';
import { slotbound, slotboundConfig } from '@/components/game-wiki/slotbound-config';
import { SlotboundHub } from '@/components/game-wiki/slotbound-hub';
import { slotboundWikiMeta } from '@/components/game-wiki/slotbound-wiki-config';
import { evaluateGameHubIndexability } from '@/lib/seo-thresholds';

const hubSeo = evaluateGameHubIndexability({
  status: slotbound.status,
  guideCount: slotbound.guideCount,
  entityCount: slotboundWikiMeta.totalEntries,
});

export const metadata: Metadata = {
  title: 'Slotbound Wiki & Guides | RUNBACK',
  description: slotbound.description,
  alternates: { canonical: slotboundConfig.hubHref },
  robots: { index: hubSeo.indexable, follow: true },
};

export default function SlotboundPage() {
  return <SlotboundHub />;
}
