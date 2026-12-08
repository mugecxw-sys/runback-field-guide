import type { Metadata } from 'next';
import { hadesIIPaths } from '@/components/game-wiki/hades-ii-wiki-config';
import { HadesIIBuildsPage } from '@/components/game-wiki/hades-ii-section-pages';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Hades II Best Builds (V1.143476): All 24 Aspects & 6 Nocturnal Arms | RUNBACK',
  description:
    'Complete meta loadouts for all 24 Aspects across all 6 Nocturnal Arms in Hades II V1.143476 — exact Boon priorities, Daedalus Hammers, 30-Grasp Arcana, Selene Hex, and Keepsake paths.',
  alternates: { canonical: siteUrl + hadesIIPaths.builds },
};

export default function Page() {
  return <HadesIIBuildsPage />;
}
