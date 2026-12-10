import { findLibrary } from '@/lib/game-articles';
import { gameLibraries } from '@/lib/game-catalog';
import { yazsDeepGuides } from '@/lib/yet-another-zombie-survivors-guides-data';
import yazsIndex from '@/public/data/yet-another-zombie-survivors-index-1.0.2.json';
import type { GameWikiConfig } from './game-wiki';

export type YazsWikiCard = {
  slug: string;
  name: string;
  icon?: string;
  emblem?: {
    top: string;
    bottom?: string;
  };
  badge?: string;
  subtitle?: string;
  summary: string;
  tags?: string[];
  filterGroup?: string;
  sources?: string[];
  actionHref?: string;
  actionLabel?: string;
};

export type YazsWikiCategory = {
  slug: string;
  label: string;
  groupId: string;
  groupLabel: string;
  description: string;
  file: string;
  count: number;
  totalCount: number;
  href: string;
  iconCoverage: {
    withIcon: number;
    total: number;
  };
  filterLabel?: string;
  sourceFilterLabel?: string;
};

export type YazsWikiGroup = {
  id: string;
  label: string;
  categories: YazsWikiCategory[];
};

export const yazsGame = gameLibraries.find(
  ({ slug }) => slug === 'yet-another-zombie-survivors',
)!;

export const yazsHubHref = '/games/yet-another-zombie-survivors';

export const yazsPaths = {
  overview: yazsHubHref,
  guides: `${yazsHubHref}/guides`,
  wiki: `${yazsHubHref}/wiki`,
};

export const yazsIcon = (iconId: string) =>
  `/images/games/yet-another-zombie-survivors/icons/${iconId}.webp`;

export const yazsWikiMeta = {
  version: yazsIndex.version,
  steamBuild: yazsIndex.steamBuild,
  extractedAt: yazsIndex.extractedAt,
  totalCategories: yazsIndex.totalCategories,
  totalEntries: yazsIndex.totalEntries,
};

export const yazsWikiCategories: YazsWikiCategory[] = yazsIndex.categories.map(
  (cat) => ({
    ...cat,
    href: `${yazsPaths.wiki}/${cat.slug}`,
  }),
);

export const yazsWikiGroups: YazsWikiGroup[] = yazsIndex.groups.map((group) => ({
  ...group,
  categories: yazsWikiCategories.filter((cat) => cat.groupId === group.id),
}));

export function getYazsWikiCategory(
  slug: string,
): YazsWikiCategory | undefined {
  return yazsWikiCategories.find((cat) => cat.slug === slug);
}

const articleLibrary = findLibrary('yet-another-zombie-survivors');
export const yazsGuides = (articleLibrary?.articles ?? []).map((article) => ({
  id: article.id,
  slug: article.slug,
  category: article.category,
  label: article.title,
  answer: article.answer,
  href: `${yazsHubHref}/${article.slug}`,
}));

export const yazsSurvivorsRoster = [
  { name: 'SWAT', role: 'Starter · Ranged DPS' },
  { name: 'Tank', role: 'Starter · Frontline' },
  { name: 'Engineer', role: 'Starter · Turrets & Shock' },
  { name: 'Huntress', role: 'Unlockable · Traps & Precision' },
  { name: 'Ghost', role: 'Unlockable · Crit & Melee' },
  { name: 'Medic', role: 'Unlockable · Healing & Poison' },
  { name: 'Pyro', role: 'Unlockable · Fire & DoT' },
  { name: 'Mechanic', role: 'Unlockable · Drones & Heavy Tech' },
  { name: 'Ranger', role: 'Unlockable · Companions & Control' },
] as const;

export const yazsConfig: GameWikiConfig = {
  gameName: yazsGame.title,
  hubHref: yazsHubHref,
  version: `Patch ${yazsWikiMeta.version}`,
  showAboutLink: false,
  singleColumnMobileNav: true,
  collapsibleSubLinks: true,
  officialHref:
    'https://store.steampowered.com/app/2163330/Yet_Another_Zombie_Survivors/',
  navigationSections: [
    {
      label: '',
      links: [
        { label: 'Overview', href: yazsPaths.overview },
        {
          label: 'Wiki',
          href: yazsPaths.wiki,
          subLinks: yazsWikiCategories.map(({ label, href }) => ({
            label,
            href,
          })),
        },
        {
          label: 'Guides',
          href: yazsPaths.guides,
          subLinks: yazsDeepGuides.map(({ shortTitle, href }) => ({
            label: shortTitle,
            href,
          })),
        },
      ],
    },
  ],
};
