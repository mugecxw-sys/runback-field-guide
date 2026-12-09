import type { Metadata } from 'next';
import { lostCastle2Paths } from '@/components/game-wiki/lost-castle-2-config';
import { LostCastle2GuidesPage } from '@/components/game-wiki/lost-castle-2-wiki-pages';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Lost Castle 2 Guides | RUNBACK',
  description:
    'Beginner progression, rune resonance, weapon skills, boss preparation, Nightmare 5, and co-op guides for Lost Castle 2.',
  alternates: { canonical: siteUrl + lostCastle2Paths.guides },
};

export default function Page() {
  return <LostCastle2GuidesPage />;
}
