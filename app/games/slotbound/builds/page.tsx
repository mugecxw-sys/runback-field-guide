import type { Metadata } from 'next';
import { slotboundPaths } from '@/components/game-wiki/slotbound-config';
import { SlotboundBuildsPageView } from '@/components/game-wiki/slotbound-builds-page';
import { slotboundBuildsData } from '@/lib/slotbound-builds-data';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Slotbound Best Builds (v1.0.4): Meta Comps, Factions & Imprints | RUNBACK',
  description: slotboundBuildsData.description,
  alternates: { canonical: siteUrl + slotboundPaths.builds },
  openGraph: {
    title: slotboundBuildsData.title,
    description: slotboundBuildsData.description,
    type: 'article',
    url: siteUrl + slotboundPaths.builds,
    siteName: 'RUNBACK',
    publishedTime: slotboundBuildsData.publishedAt,
  },
  twitter: {
    card: 'summary',
    title: slotboundBuildsData.title,
    description: slotboundBuildsData.description,
  },
};

export default function SlotboundBuildsPage() {
  return <SlotboundBuildsPageView />;
}
