import type { Metadata } from 'next';
import { slotboundPaths } from '@/components/game-wiki/slotbound-config';
import { slotboundWikiMeta } from '@/components/game-wiki/slotbound-wiki-config';
import { SlotboundWikiDirectoryPage } from '@/components/game-wiki/slotbound-wiki-pages';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Slotbound Wiki | RUNBACK',
  description: `Browse all ${slotboundWikiMeta.totalCategories} player-facing Slotbound Wiki categories from Patch ${slotboundWikiMeta.version} on RUNBACK.`,
  alternates: { canonical: siteUrl + slotboundPaths.wiki },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <SlotboundWikiDirectoryPage />;
}
