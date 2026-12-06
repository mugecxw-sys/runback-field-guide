import type { Metadata } from 'next';
import {
  hadesIIPaths,
  hadesIIWikiMeta,
} from '@/components/game-wiki/hades-ii-wiki-config';
import { HadesIIWikiDirectoryPage } from '@/components/game-wiki/hades-ii-wiki-pages';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Hades II Wiki | RUNBACK',
  description: `Browse ${hadesIIWikiMeta.totalCategories} Hades II Wiki categories (${hadesIIWikiMeta.totalEntries.toLocaleString('en-US')} entries from Pack ${hadesIIWikiMeta.version}) on RUNBACK.`,
  alternates: { canonical: siteUrl + hadesIIPaths.wiki },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <HadesIIWikiDirectoryPage />;
}
