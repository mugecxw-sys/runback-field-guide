import type { Metadata } from 'next';
import { hadesIIPaths } from '@/components/game-wiki/hades-ii-wiki-config';
import { HadesIIBuildsPage } from '@/components/game-wiki/hades-ii-section-pages';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Hades II Builds | RUNBACK',
  description:
    'Weapon build plans, 32 Fear setups, and quick links to Hades II Weapons, Aspects, Boons, and Arcana.',
  alternates: { canonical: siteUrl + hadesIIPaths.builds },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <HadesIIBuildsPage />;
}
