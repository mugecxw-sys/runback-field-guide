import { repoEnemies } from '@/lib/repo-enemies';
import { repoGuidePages } from '@/lib/repo-guide-pages';

export const designs = {
  v1: 'Extraction Terminal',
  v2: 'Salvage Depot',
  v3: 'Horror Case Files',
} as const;
export type Version = keyof typeof designs;
export const previewPath = (version: Version) =>
  '/design-preview/repo-' + version;
export const official = 'https://store.steampowered.com/app/3241660/REPO/';
export const bestiary = '/games/repo/enemies';
export const about =
  'R.E.P.O. is a co-op horror game by semiwork. Up to six robots can work together to carry fragile valuables out of abandoned buildings. What survives the trip pays for equipment and upgrades.';
function guide(id: string) {
  const page = repoGuidePages.find(
    (entry) => entry.id === id && !entry.noindex,
  );
  if (!page) throw new Error('Missing published R.E.P.O. guide: ' + id);
  return '/guides/' + page.slug;
}

export const subjects = [
  {
    title: 'Monsters',
    detail: repoEnemies.length + ' enemy dossiers',
    href: bestiary,
  },
  {
    title: 'Valuables',
    detail: 'C.A.R.T. & safe handling',
    href: guide('CART'),
  },
  { title: 'Equipment', detail: 'Staff effects & uses', href: guide('P1-11') },
  { title: 'Maps', detail: 'Headman Manor route', href: guide('P1-20') },
  { title: 'Upgrades', detail: 'Shop priorities', href: guide('P0-4') },
];
export const quickStart = [
  { title: 'Learn the first run', href: guide('P0-1') },
  { title: 'Meet your quota', href: guide('P0-2') },
  { title: 'Finish extraction', href: guide('P0-3') },
];
export const featured = [
  {
    title: 'From quota to extraction',
    detail: 'Follow the extraction sequence all the way back to the truck.',
    href: guide('P0-3'),
  },
  {
    title: 'Load and move the C.A.R.T.',
    detail: 'Valuables & handling',
    href: guide('CART'),
  },
  {
    title: 'Navigate Headman Manor',
    detail: 'Maps & routes',
    href: guide('P1-20'),
  },
  {
    title: 'Choose your next upgrade',
    detail: 'Service Station',
    href: guide('P0-4'),
  },
];
export const crew = { roles: guide('P1-17'), planner: guide('P2-26') };
const patchNotes = repoGuidePages.find(
  (entry) => entry.id === 'P2-24' && !entry.noindex,
);
export const existingHub = {
  crossplay: guide('P2-30'),
  patchNotes: patchNotes ? '/guides/' + patchNotes.slug : undefined,
};
export const headman = repoEnemies.find((enemy) => enemy.id === 'headman')!;
export const enemyCount = repoEnemies.length;
export const sections = [
  'Overview',
  'Guides',
  'Wiki',
  'Builds',
  'Tools',
] as const;
