const itemArt: Record<string, string> = {
  'oakheart-spear': 'oakheart-spear',
  'boar-spear': 'boar-spear',
  'gatewarden-pike': 'gatewarden-pike',
};

const locationArt: Record<string, string> = {
  act1: 'forest',
  act2: 'castle',
  act3: 'crypt',
  act4: 'fire',
  act5: 'void',
  'dungeon-1': 'dungeon',
  'dungeon-2': 'crypt',
  'dungeon-3': 'dungeon',
  'dungeon-4': 'fire',
  'dungeon-5': 'void',
  'dungeon-6': 'void',
};

const categoryArt: Record<string, string> = {
  acts: 'dungeon',
  characters: 'character',
  champions: 'champion',
  dungeons: 'dungeon',
  encounters: 'encounter',
  'item-packs': 'loot',
  'patch-notes': 'patch-notes',
  quests: 'quest',
  'roguelite-quests': 'roguelite-quest',
};

export function getDungeonboundWikiArt(
  kind: string,
  slug: string,
  category: string,
) {
  let image = categoryArt[kind];
  if (kind === 'items') image = itemArt[slug];
  if (kind === 'acts' || kind === 'dungeons')
    image = locationArt[slug] ?? image;
  if (kind === 'quests' || kind === 'roguelite-quests') {
    if (category === 'Combat' || category === 'Co-op') image = 'encounter';
    if (category === 'Items') image = 'loot';
    if (category === 'Heroes') image = 'character';
  }
  return image ? `/images/games/dungeonbound/wiki-art/${image}.webp` : '';
}
