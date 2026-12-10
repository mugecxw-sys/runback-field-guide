import type { Metadata } from 'next';
import { yazsPaths } from '@/components/game-wiki/yet-another-zombie-survivors-config';
import { YazsGuidesPage } from '@/components/game-wiki/yet-another-zombie-survivors-wiki-pages';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Yet Another Zombie Survivors Guides | RUNBACK',
  description:
    'Practical Yet Another Zombie Survivors squad compositions, survivor unlock routes, upgrade priorities, and boss survival guides.',
  alternates: { canonical: siteUrl + yazsPaths.guides },
};

export default function Page() {
  return <YazsGuidesPage />;
}
