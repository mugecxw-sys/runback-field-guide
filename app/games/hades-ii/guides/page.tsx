import type { Metadata } from 'next';
import { hadesIIPaths } from '@/components/game-wiki/hades-ii-wiki-config';
import { HadesIIGuidesPage } from '@/components/game-wiki/hades-ii-section-pages';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Hades II Guides | RUNBACK',
  description:
    'Beginner routes, boon selection rules, Surface unlock steps, weapon builds, and 32 Fear guides for Hades II.',
  alternates: { canonical: siteUrl + hadesIIPaths.guides },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <HadesIIGuidesPage />;
}
