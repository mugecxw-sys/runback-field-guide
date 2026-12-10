import type { Metadata } from 'next';
import {
  yazsPaths,
  yazsWikiMeta,
} from '@/components/game-wiki/yet-another-zombie-survivors-config';
import { YazsWikiDirectoryPage } from '@/components/game-wiki/yet-another-zombie-survivors-wiki-pages';
import { siteUrl } from '@/lib/repo-guide-pages';

export const metadata: Metadata = {
  title: 'Yet Another Zombie Survivors Wiki Database | RUNBACK',
  description: `Browse ${yazsWikiMeta.totalEntries.toLocaleString('en-US')} Yet Another Zombie Survivors survivors, weapons, abilities, items, badges, Skill Tree upgrades, bosses, quests, and achievements.`,
  alternates: { canonical: siteUrl + yazsPaths.wiki },
};

export default function Page() {
  return <YazsWikiDirectoryPage />;
}
