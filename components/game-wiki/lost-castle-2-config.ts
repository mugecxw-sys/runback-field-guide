import { findLibrary } from '@/lib/game-articles';
import { gameLibraries } from '@/lib/game-catalog';
import { lostCastle2DeepGuides } from '@/lib/lost-castle-2-guides-data';
import lc2Index from '@/public/data/lost-castle-2-index-2026.11.05.json';
import type { GameWikiConfig } from './game-wiki';

export type LostCastle2WikiCard = {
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

export type LostCastle2WikiCategory = {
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

export type LostCastle2WikiGroup = {
  id: string;
  label: string;
  categories: LostCastle2WikiCategory[];
};

export const lostCastle2 = gameLibraries.find(
  ({ slug }) => slug === 'lost-castle-2',
)!;

export const lostCastle2HubHref = '/games/lost-castle-2';

export const lostCastle2Paths = {
  overview: lostCastle2HubHref,
  guides: `${lostCastle2HubHref}/guides`,
  wiki: `${lostCastle2HubHref}/wiki`,
};

export const lostCastle2Icon = (iconId: string) =>
  `/images/games/lost-castle-2/icons/${iconId}.webp`;

export const lostCastle2WikiMeta = {
  version: lc2Index.version,
  rawDataVersion: lc2Index.rawDataVersion,
  extractedAt: lc2Index.extractedAt,
  totalCategories: lc2Index.totalCategories,
  totalEntries: lc2Index.totalEntries,
};

export const lostCastle2WikiCategories: LostCastle2WikiCategory[] =
  lc2Index.categories.map((cat) => ({
    ...cat,
    href: `${lostCastle2Paths.wiki}/${cat.slug}`,
  }));

export const lostCastle2WikiGroups: LostCastle2WikiGroup[] =
  lc2Index.groups.map((group) => ({
    ...group,
    categories: lostCastle2WikiCategories.filter(
      (cat) => cat.groupId === group.id,
    ),
  }));

export function getLostCastle2WikiCategory(
  slug: string,
): LostCastle2WikiCategory | undefined {
  return lostCastle2WikiCategories.find((cat) => cat.slug === slug);
}

const articleLibrary = findLibrary('lost-castle-2');
export const lostCastle2Guides = (articleLibrary?.articles ?? []).map(
  (article) => ({
    id: article.id,
    slug: article.slug,
    category: article.category,
    label: article.title,
    answer: article.answer,
    href: `${lostCastle2HubHref}/${article.slug}`,
  }),
);

export const lostCastle2WeaponClasses = [
  { name: 'Single-Handed', count: 46, skills: 84, perks: 14 },
  { name: 'Staff', count: 46, skills: 73, perks: 22 },
  { name: 'Two-Handed', count: 40, skills: 84, perks: 13 },
  { name: 'Dual Blades', count: 38, skills: 44, perks: 11 },
  { name: 'Gun', count: 37, skills: 39, perks: 18 },
  { name: 'Bow', count: 36, skills: 72, perks: 11 },
  { name: 'Fist & Drill', count: 36, skills: 48, perks: 11 },
  { name: 'Katana', count: 35, skills: 41, perks: 12 },
  { name: 'Phantom Lantern', count: 35, skills: 46, perks: 11 },
] as const;

export const lostCastle2Config: GameWikiConfig = {
  gameName: lostCastle2.title,
  hubHref: lostCastle2HubHref,
  version: `Data ${lostCastle2WikiMeta.version}`,
  showAboutLink: false,
  singleColumnMobileNav: true,
  collapsibleSubLinks: true,
  officialHref: 'https://store.steampowered.com/app/2445690/Lost_Castle_2/',
  navigationSections: [
    {
      label: '',
      links: [
        { label: 'Overview', href: lostCastle2Paths.overview },
        {
          label: 'Guides',
          href: lostCastle2Paths.guides,
          subLinks: lostCastle2DeepGuides.map(({ shortTitle, href }) => ({
            label: shortTitle,
            href,
          })),
        },
        {
          label: 'Wiki',
          href: lostCastle2Paths.wiki,
          subLinks: lostCastle2WikiCategories.map(({ label, href }) => ({
            label,
            href,
          })),
        },
      ],
    },
  ],
};
