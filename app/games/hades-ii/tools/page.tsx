import type { Metadata } from 'next';
import { hadesIIPaths } from '@/components/game-wiki/hades-ii-wiki-config';
import { HadesIIToolsPage } from '@/components/game-wiki/hades-ii-section-pages';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Hades II Tools & Run Planning | RUNBACK',
  description:
    'Run planning guides and database lookups for Hades II Vows, Chaos Trials, Arcana, and Keepsakes.',
  alternates: { canonical: siteUrl + hadesIIPaths.tools },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <HadesIIToolsPage />;
}
