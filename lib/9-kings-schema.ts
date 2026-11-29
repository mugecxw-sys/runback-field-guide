import type { NineKingsBoard, NineKingsEntity } from './9-kings-databases';

export const NINE_KINGS_SITE_URL = 'https://roguelikegame.org';

export function toNineKingsAnchor(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function nineKingsJsonLdString(schema: unknown): string {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

export function buildNineKingsHubSchema(totalEntities: number) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: '9 Kings Wiki — Complete Card, King, Perk & Royal Decree Field Guide',
    description: `Structured reference covering ${totalEntities} verified 9 Kings entities: playable cards, Kings and bosses, perks, royal decrees, prophecies, merchant pools, difficulty ranks, and game systems.`,
    url: `${NINE_KINGS_SITE_URL}/games/9-kings`,
    isPartOf: {
      '@type': 'WebSite',
      name: 'RUNBACK',
      url: NINE_KINGS_SITE_URL,
    },
  };
}

export function buildNineKingsBoardSchema(board: NineKingsBoard) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `9 Kings ${board.label} Database — RUNBACK`,
    description: `${board.count} verified ${board.label.toLowerCase()} entries for 9 Kings.`,
    url: `${NINE_KINGS_SITE_URL}/games/9-kings/${board.kind}`,
    numberOfItems: board.count,
    isPartOf: {
      '@type': 'CollectionPage',
      name: '9 Kings Wiki',
      url: `${NINE_KINGS_SITE_URL}/games/9-kings`,
    },
  };
}

export function buildNineKingsEntitySchema(board: NineKingsBoard, entity: NineKingsEntity) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${entity.name} — 9 Kings ${board.label}`,
    description: entity.description,
    url: `${NINE_KINGS_SITE_URL}/games/9-kings/${board.kind}/${entity.slug}`,
    dateModified: entity.verifiedAt,
    mainEntity: {
      '@type': 'Thing',
      name: entity.name,
      description: entity.description,
      ...(entity.icon ? { image: `${NINE_KINGS_SITE_URL}${entity.icon}` } : {}),
    },
    isPartOf: {
      '@type': 'CollectionPage',
      name: `9 Kings ${board.label}`,
      url: `${NINE_KINGS_SITE_URL}/games/9-kings/${board.kind}`,
    },
  };
}
