import type { Metadata } from 'next';
import { slotboundPaths } from '@/components/game-wiki/slotbound-config';
import { SlotboundGuidesIndexPage } from '@/components/game-wiki/slotbound-guide-template';
import { slotboundAllGuideEntries } from '@/lib/slotbound-guides-data';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Slotbound Guides (v1.0.4): Odds, 155 Units, Tier Lists & Achievements | RUNBACK',
  description:
    'Verified Slotbound v1.0.4-hotfix2 strategy guides covering 3×3 reel odds and hidden pity, all 155 unit promotions and 177 awakenings, full T0–T3 Tier Lists for 63 Items / 48 Cores / 33 Imprints / 32 Traits, and 68 Quests + 64 Steam Achievements.',
  alternates: { canonical: siteUrl + slotboundPaths.guides },
};

export default function SlotboundGuidesPage() {
  return <SlotboundGuidesIndexPage guides={slotboundAllGuideEntries} />;
}
