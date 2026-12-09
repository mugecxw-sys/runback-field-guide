import type { Metadata } from 'next';
import { slotboundPaths } from '@/components/game-wiki/slotbound-config';
import { SlotboundStagesIndexPage } from '@/components/game-wiki/slotbound-stages-pages';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Slotbound Campaign Stages (v1.0.4): All 360 Waves & Boss Guides | RUNBACK',
  description:
    'Complete 6-stage Slotbound v1.0.4-hotfix2 wave tables (Easy 10, Normal 20, Hard 30), exact spawn odds, all 18 Boss counters, and Split Space lane-baiting.',
  alternates: { canonical: siteUrl + slotboundPaths.stages },
};

export default function SlotboundStagesPage() {
  return <SlotboundStagesIndexPage />;
}
