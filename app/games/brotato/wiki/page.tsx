import type { Metadata } from 'next';
import {
  brotatoPaths,
  brotatoWikiMeta,
} from '@/components/game-wiki/brotato-config';
import { BrotatoWikiDirectoryPage } from '@/components/game-wiki/brotato-wiki-pages';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Brotato Wiki | RUNBACK',
  description: `Browse ${brotatoWikiMeta.totalCategories} Brotato Wiki categories (${brotatoWikiMeta.totalEntries.toLocaleString('en-US')} entries from Patch ${brotatoWikiMeta.version}) on RUNBACK.`,
  alternates: { canonical: siteUrl + brotatoPaths.wiki },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <BrotatoWikiDirectoryPage />;
}
