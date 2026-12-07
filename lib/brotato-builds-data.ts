import type { BrotatoBuildPageData } from '@/components/game-wiki/brotato-build-template';
import brotatoBuildsFile from '@/public/data/brotato-builds-1.2.0.6.json';

export const brotatoBuilds: BrotatoBuildPageData[] =
  brotatoBuildsFile.builds as BrotatoBuildPageData[];

const brotatoBuildsBySlug = new Map(brotatoBuilds.map((b) => [b.slug, b]));

export function getBrotatoBuild(
  slug: string,
): BrotatoBuildPageData | undefined {
  return brotatoBuildsBySlug.get(slug);
}

function getWeaponClassesText(b: BrotatoBuildPageData): string {
  return (
    b.meta.find((m) => m.label === 'Weapon Classes')?.value ?? ''
  ).toLowerCase();
}

export function getOtherBrotatoBuilds(currentSlug: string) {
  const current = brotatoBuildsBySlug.get(currentSlug);
  const currentClasses = current
    ? new Set(
        getWeaponClassesText(current)
          .split(/[^a-z]+/)
          .filter((w) => w.length > 2),
      )
    : new Set<string>();

  return brotatoBuilds
    .filter((b) => b.slug !== currentSlug)
    .map((b) => {
      const classes = getWeaponClassesText(b)
        .split(/[^a-z]+/)
        .filter((w) => w.length > 2);
      const overlap = classes.filter((w) => currentClasses.has(w)).length;
      const samePack =
        current?.pack && b.pack && current.pack === b.pack ? 1 : 0;
      const score = overlap * 10 + samePack;
      return { b, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.b.characterName.localeCompare(b.b.characterName),
    )
    .slice(0, 8)
    .map(({ b }) => ({
      href: b.href,
      label: `${b.characterName} Build`,
    }));
}

export const brotatoBuildsComparisonTable = {
  headers: [
    'Character',
    'Pack',
    'Archetype',
    'Core Weapons',
    'Primary Stat Focus',
  ],
  rows: brotatoBuilds.map((b) => {
    const firstCards = b.blocks.find((blk) => blk.type === 'cards');
    const priorityBlock = b.blocks.find((blk) => blk.type === 'priority');
    const weapons =
      firstCards && firstCards.type === 'cards'
        ? firstCards.items
            .slice(0, 3)
            .map((it) => it.name)
            .join(', ')
        : '—';
    const focus =
      priorityBlock && priorityBlock.type === 'priority'
        ? priorityBlock.items
            .slice(0, 2)
            .map((p) => p.stat)
            .join(' · ')
        : '—';
    return [
      b.characterName,
      b.pack ?? 'Base Game',
      b.archetypeTag,
      weapons,
      focus,
    ];
  }),
};
