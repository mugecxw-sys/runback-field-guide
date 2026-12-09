import type { Metadata } from 'next';
import {
  lostCastle2Paths,
  lostCastle2WikiMeta,
} from '@/components/game-wiki/lost-castle-2-config';
import { LostCastle2WikiDirectoryPage } from '@/components/game-wiki/lost-castle-2-wiki-pages';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Lost Castle 2 Wiki Database | RUNBACK',
  description: `Browse ${lostCastle2WikiMeta.totalEntries.toLocaleString('en-US')} Lost Castle 2 weapons, armors, skills, perks, treasures, potions, bosses, monsters, and quests.`,
  alternates: { canonical: siteUrl + lostCastle2Paths.wiki },
};

export default function Page() {
  return <LostCastle2WikiDirectoryPage />;
}
