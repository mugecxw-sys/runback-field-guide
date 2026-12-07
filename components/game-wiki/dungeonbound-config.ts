import { gameLibraries } from '@/lib/game-catalog';
import wikiIndex from '@/public/data/dungeonbound-index-1.0.27.json';
import type { GameWikiConfig } from './game-wiki';

export const dungeonbound = gameLibraries.find(
  ({ slug }) => slug === 'dungeonbound',
)!;

const hubHref = `/games/${dungeonbound.slug}`;

export const dungeonboundPaths = {
  overview: hubHref,
  guides: `${hubHref}/guides`,
  wiki: `${hubHref}/wiki`,
  builds: `${hubHref}/builds`,
  tools: `${hubHref}/tools`,
};

const contentTables = wikiIndex.tables.filter(({ role }) => role === 'content');
const featuredKinds = ['items', 'enemies'];
export const dungeonboundWikiCategories = [
  ...featuredKinds.flatMap((kind) =>
    contentTables.filter((table) => table.kind === kind),
  ),
  ...contentTables.filter(({ kind }) => !featuredKinds.includes(kind)),
].map(({ kind, label, file, count }) => ({
  kind,
  label,
  file,
  count,
  href: `${dungeonboundPaths.wiki}/${kind}`,
}));

export type DungeonboundWikiCategory =
  (typeof dungeonboundWikiCategories)[number];

const draftWikiKinds = new Set(['encounters', 'item-packs', 'patch-notes']);
export const dungeonboundVisibleWikiCategories =
  dungeonboundWikiCategories.filter(
    ({ kind, count }) => count > 0 && !draftWikiKinds.has(kind),
  );

export const dungeonboundSections = [
  {
    slug: 'guides',
    label: 'Guides',
    description:
      'Learn how to arrange your inventory and fuse equipment at the forge.',
  },
  {
    slug: 'wiki',
    label: 'Wiki',
    description:
      'Choose a category to browse Dungeonbound items, enemies, characters, skills, and quests.',
  },
  {
    slug: 'builds',
    label: 'Builds',
    description:
      'Plan a build around your hero’s starting gear, item placement, and the forge.',
  },
  {
    slug: 'tools',
    label: 'Tools',
    description: 'Dungeonbound planning tools on RUNBACK.',
  },
] as const;

export type DungeonboundSection = (typeof dungeonboundSections)[number];

export const dungeonboundConfig: GameWikiConfig = {
  gameName: dungeonbound.title,
  hubHref,
  version: dungeonbound.version,
  showAboutLink: false,
  singleColumnMobileNav: true,
  collapsibleSubLinks: true,
  navigationSections: [
    {
      label: '',
      links: [
        { label: 'Overview', href: dungeonboundPaths.overview },
        {
          label: 'Guides',
          href: dungeonboundPaths.guides,
          subLinks: [
            {
              label: 'Item System Overview',
              href: `${dungeonboundPaths.guides}#inventory-guide`,
            },
            {
              label: 'Forge Guide',
              href: `${dungeonboundPaths.guides}#forge-guide`,
            },
            {
              label: 'Patch 1.0.27 Changes',
              href: `${dungeonboundPaths.guides}#patch-1-0-27`,
            },
          ],
        },
        {
          label: 'Wiki',
          href: dungeonboundPaths.wiki,
          subLinks: dungeonboundVisibleWikiCategories.map(
            ({ label, href }) => ({
              label,
              href,
            }),
          ),
        },
      ],
    },
  ],
};
