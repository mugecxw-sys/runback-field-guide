import { gameLibraries } from '@/lib/game-catalog';
import slotboundIndex from '@/public/data/slotbound-index-1.0.4.json';
import type { GameWikiConfig } from './game-wiki';

export const slotbound = gameLibraries.find(({ slug }) => slug === 'slotbound')!;

/** Client data the draft is built from (see WIKI_HANDOFF.md in the extraction package). */
export const slotboundData = {
  version: '1.0.4',
  hotfix: 2,
  steamBuild: '27012123',
  exportedAt: '2026-12-07',
};

const hubHref = `/games/${slotbound.slug}`;

export const slotboundPaths = {
  overview: hubHref,
  guides: `${hubHref}/guides`,
  builds: `${hubHref}/builds`,
  wiki: `${hubHref}/wiki`,
  stages: `${hubHref}/stages`,
};

export const slotboundIcon = (iconId: string) =>
  `/images/games/slotbound/icons/${iconId}.webp`;

export const slotboundStages = [
  { id: 1, slug: 'open-forest', name: 'Open Forest' },
  { id: 2, slug: 'deep-cave', name: 'Deep Cave' },
  { id: 3, slug: 'wasteland', name: 'Wasteland' },
  { id: 4, slug: 'lost-ruins', name: 'Lost Ruins' },
  { id: 5, slug: 'crimson-hell', name: 'Crimson Hell' },
  { id: 6, slug: 'split-space', name: 'Split Space' },
] as const;

/** All 15 player-facing Wiki categories from slotbound-index-1.0.4.json (1,008 entries). */
export const slotboundWikiCategories = slotboundIndex.categories.map(
  ({ slug, label, count }) => ({
    kind: slug,
    label,
    count,
    href: `${slotboundPaths.wiki}/${slug}`,
  }),
);

export const slotboundGuides = [
  { slug: 'beginner-guide', label: 'Beginner & Tech Tree Guide' },
  { slug: 'odds-and-pity', label: 'Odds, Pity & Resource Plan' },
  { slug: 'units-and-awakenings', label: '155 Units & Awakenings' },
  { slug: 'tier-list', label: 'Items, Cores & Imprints Tier List' },
  { slug: 'quests-and-achievements', label: '68 Quests & 64 Achievements' },
].map((guide) => ({ ...guide, href: `${slotboundPaths.guides}/${guide.slug}` }));

const guideSubLinks = slotboundGuides.map(({ label, href }) => ({
  label,
  href,
}));

const buildSubLinks = [
  { label: 'Holy + Forest Sustain', href: `${slotboundPaths.builds}#holy-forest-sustain` },
  { label: 'Undead Summon Swarm', href: `${slotboundPaths.builds}#undead-summon-swarm` },
  { label: 'Symbol-Lock Hypercarry', href: `${slotboundPaths.builds}#symbol-lock-hypercarry` },
  { label: 'Variant Comps', href: `${slotboundPaths.builds}#variant-comps` },
  { label: '10 Factions Tier List', href: `${slotboundPaths.builds}#faction-tier-list` },
  { label: '33 Imprints Priority', href: `${slotboundPaths.builds}#imprint-priority` },
];

const stageSubLinks = slotboundStages.map(({ id, slug, name }) => ({
  label: `${id}. ${name}`,
  href: `${slotboundPaths.stages}/${slug}`,
}));

export const slotboundConfig: GameWikiConfig = {
  gameName: slotbound.title,
  hubHref,
  version: slotbound.version,
  showAboutLink: false,
  singleColumnMobileNav: true,
  collapsibleSubLinks: true,
  officialHref: slotbound.sourceHref,
  navigationSections: [
    {
      label: '',
      links: [
        { label: 'Overview', href: slotboundPaths.overview },
        {
          label: 'Guides',
          href: slotboundPaths.guides,
          subLinks: guideSubLinks,
        },
        {
          label: 'Builds',
          href: slotboundPaths.builds,
          subLinks: buildSubLinks,
        },
        {
          label: 'Stages',
          href: slotboundPaths.stages,
          subLinks: stageSubLinks,
        },
        {
          label: 'Wiki',
          href: slotboundPaths.wiki,
          subLinks: slotboundWikiCategories.map(({ label, href }) => ({
            label,
            href,
          })),
        },
      ],
    },
  ],
};
