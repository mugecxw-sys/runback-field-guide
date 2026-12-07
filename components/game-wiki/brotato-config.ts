import brotatoBuildsFile from '@/public/data/brotato-builds-1.2.0.6.json';
import wikiIndex from '@/public/data/brotato-index-1.2.0.6.json';
import { findLibrary } from '@/lib/game-articles';
import type { GameWikiConfig } from './game-wiki';

export type BrotatoWikiCard = {
  slug: string;
  name: string;
  icon?: string | null;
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

export type BrotatoWikiCategory = {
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

export type BrotatoWikiGroup = {
  id: string;
  label: string;
  categories: BrotatoWikiCategory[];
};

export const brotatoHubHref = '/games/brotato';

export const brotatoPaths = {
  overview: brotatoHubHref,
  guides: `${brotatoHubHref}/guides`,
  wiki: `${brotatoHubHref}/wiki`,
  builds: `${brotatoHubHref}/builds`,
  luck: `${brotatoHubHref}/luck`,
  enemies: `${brotatoHubHref}/enemies`,
  endless: `${brotatoHubHref}/endless`,
  apprentice: `${brotatoHubHref}/apprentice`,
  armsDealer: `${brotatoHubHref}/arms-dealer`,
  cyborg: `${brotatoHubHref}/cyborg`,
  golem: `${brotatoHubHref}/golem`,
  lich: `${brotatoHubHref}/lich`,
  mage: `${brotatoHubHref}/mage`,
};

export const brotatoWikiMeta = {
  version: wikiIndex.version,
  extractedAt: wikiIndex.extractedAt,
  totalCategories: wikiIndex.totalCategories,
  totalEntries: wikiIndex.totalEntries,
};

export const brotatoWikiCategories: BrotatoWikiCategory[] =
  wikiIndex.categories.map((category) => ({
    ...category,
    href: `${brotatoPaths.wiki}/${category.slug}`,
  }));

export const brotatoWikiGroups: BrotatoWikiGroup[] = wikiIndex.groups.map(
  (group) => ({
    ...group,
    categories: brotatoWikiCategories.filter(
      (category) => category.groupId === group.id,
    ),
  }),
);

export function getBrotatoWikiCategory(
  slug: string,
): BrotatoWikiCategory | undefined {
  return brotatoWikiCategories.find((category) => category.slug === slug);
}

const brotatoArticles = findLibrary('brotato')?.articles ?? [];
const guideCategories = [
  ...new Set(brotatoArticles.map((a) => a.category)),
].filter((category) => category !== 'Wiki' && category !== 'Builds');

export function brotatoGuideAnchorId(category: string): string {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

const guideSubLinks = guideCategories.map((category) => ({
  label: category,
  href: `${brotatoPaths.guides}#${brotatoGuideAnchorId(category)}`,
}));

const buildSubLinks = [...brotatoBuildsFile.builds]
  .sort((a, b) => a.characterName.localeCompare(b.characterName))
  .map((b) => ({
    label: b.characterName,
    href: b.href,
  }));

export const brotatoWikiConfig: GameWikiConfig = {
  gameName: 'Brotato',
  hubHref: brotatoHubHref,
  version: `Patch ${wikiIndex.version}`,
  showAboutLink: false,
  singleColumnMobileNav: true,
  collapsibleSubLinks: true,
  navigationSections: [
    {
      label: '',
      links: [
        { label: 'Overview', href: brotatoPaths.overview },
        {
          label: 'Guides',
          href: brotatoPaths.guides,
          subLinks: guideSubLinks,
        },
        {
          label: 'Wiki',
          href: brotatoPaths.wiki,
          subLinks: brotatoWikiCategories.map(({ label, href }) => ({
            label,
            href,
          })),
        },
        {
          label: 'Builds',
          href: brotatoPaths.builds,
          subLinks: buildSubLinks,
        },
      ],
    },
  ],
};
