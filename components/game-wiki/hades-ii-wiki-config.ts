import wikiIndex from '@/public/data/hades-ii-index-138174.json';
import { findLibrary } from '@/lib/game-articles';
import { hadesIIBuilds } from '@/lib/hades-ii-builds-data';
import type { GameWikiConfig } from './game-wiki';

export type HadesIIWikiCard = {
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

export type HadesIIWikiCategory = {
  slug: string;
  label: string;
  groupId: string;
  groupLabel: string;
  description: string;
  filterLabel?: string;
  sourceFilterLabel?: string;
  file: string;
  count: number;
  iconCoverage: {
    withIcon: number;
    total: number;
  };
  href: string;
};

export type HadesIIWikiGroup = {
  id: string;
  label: string;
  categories: HadesIIWikiCategory[];
};

export const hadesIIHubHref = '/games/hades-ii';

export const hadesIIPaths = {
  overview: hadesIIHubHref,
  guides: `${hadesIIHubHref}/guides`,
  wiki: `${hadesIIHubHref}/wiki`,
  builds: `${hadesIIHubHref}/builds`,
  tools: `${hadesIIHubHref}/tools`,
  sandboxTrainer: `${hadesIIHubHref}/tools/sandbox-trainer`,
};

export const hadesIIWikiMeta = {
  version: wikiIndex.version,
  extractedAt: wikiIndex.extractedAt,
  totalCategories: wikiIndex.totalCategories,
  totalEntries: wikiIndex.totalEntries,
};

export const hadesIIWikiCategories: HadesIIWikiCategory[] =
  wikiIndex.categories.map((category) => ({
    ...category,
    href: `${hadesIIPaths.wiki}/${category.slug}`,
  }));

export const hadesIIWikiGroups: HadesIIWikiGroup[] = wikiIndex.groups.map(
  (group) => ({
    ...group,
    categories: hadesIIWikiCategories.filter(
      (category) => category.groupId === group.id,
    ),
  }),
);

export function getHadesIIWikiCategory(
  slug: string,
): HadesIIWikiCategory | undefined {
  return hadesIIWikiCategories.find((category) => category.slug === slug);
}

const hadesArticles = findLibrary('hades-ii')?.articles ?? [];
const guideCategories = [...new Set(hadesArticles.map((a) => a.category))];

export function guideAnchorId(category: string): string {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

const guideSubLinks = guideCategories.map((category) => ({
  label: category,
  href: `${hadesIIPaths.guides}#${guideAnchorId(category)}`,
}));

const flagshipBuildSlugs = new Set([
  'witchs-staff-aspect-of-momus',
  'sister-blades-aspect-of-pan',
  'umbral-flames-aspect-of-moros',
  'moonstone-axe-aspect-of-charon',
  'argent-skull-aspect-of-medea',
  'black-coat-aspect-of-melinoe',
]);

const buildSubLinks = [
  { label: `All ${hadesIIBuilds.length} Aspect Builds`, href: hadesIIPaths.builds },
  ...hadesIIBuilds
    .filter((b) => flagshipBuildSlugs.has(b.slug))
    .map((b) => ({
      label: `${b.weaponName} (${b.aspectName.replace(/^Aspect of /, '')})`,
      href: b.href,
    })),
  ...hadesArticles
    .filter(({ category }) => category === 'Weapons' || category === 'Fear')
    .map((article) => ({
      label:
        article.id === 'P0-5'
          ? 'Weapon Builds'
          : article.id === 'P0-6'
            ? '32 Fear Preparation'
            : article.id === 'P0-7'
              ? 'Surface 32 Fear'
              : article.title,
      href: `${hadesIIHubHref}/${article.slug}`,
    })),
];

const toolsSubLinks = [
  {
    label: 'Sandbox Trainer (Plus 14)',
    href: hadesIIPaths.sandboxTrainer,
  },
  { label: 'Run Planning', href: `${hadesIIPaths.tools}#run-planning` },
  {
    label: 'Database Lookups',
    href: `${hadesIIPaths.tools}#database-lookups`,
  },
];

export const hadesIIWikiConfig: GameWikiConfig = {
  gameName: 'Hades II',
  hubHref: hadesIIHubHref,
  version: `Pack ${wikiIndex.version}`,
  showAboutLink: false,
  singleColumnMobileNav: true,
  collapsibleSubLinks: true,
  navigationSections: [
    {
      label: '',
      links: [
        { label: 'Overview', href: hadesIIPaths.overview },
        {
          label: 'Guides',
          href: hadesIIPaths.guides,
          subLinks: guideSubLinks,
        },
        {
          label: 'Wiki',
          href: hadesIIPaths.wiki,
          subLinks: hadesIIWikiCategories.map(({ label, href }) => ({
            label,
            href,
          })),
        },
        {
          label: 'Builds',
          href: hadesIIPaths.builds,
          subLinks: buildSubLinks,
        },
        {
          label: 'Tools',
          href: hadesIIPaths.tools,
          subLinks: toolsSubLinks,
        },
      ],
    },
  ],
};
