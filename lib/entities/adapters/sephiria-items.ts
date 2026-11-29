import type { Entity, EntityKind, Rarity } from '../types';

/**
 * Sephiria 物品库原始数据的形状（public/data/sephiria-items-<version>.json）。
 * 这里只描述我们用到的字段；原始文件里还有 displayEffectLines 等展示字段。
 */
type RawItem = {
  id: number;
  slug: string;
  displayName: string;
  itemKind: string;
  rarity: string;
  isBondItem: boolean;
  bondLabel: string | null;
  categories: string[];
  displayDescription: string | null;
  displayEffectLines: string[];
  price: number | null;
  sapphirePrice: number | null;
  image?: { src: string; width: number; height: number };
};

export type RawSephiriaItems = {
  version: string;
  baselineVersion?: string;
  additionsVersion?: string;
  counts?: Record<string, number>;
  categories?: string[];
  items: RawItem[];
};

export const KNOWN_RARITIES: Rarity[] = ['Common', 'Advanced', 'Rare', 'Legendary', 'Eternal'];

/**
 * 把原始物品转成统一的 Entity。
 * 原则：不猜、不补、不改写原文；缺失就是缺失，交给校验器报告。
 */
export function adaptSephiriaItems(raw: RawSephiriaItems, file: string): Entity[] {
  const version = raw.additionsVersion ?? raw.version;

  return raw.items.map((item) => {
    const entity: Entity = {
      id: `sephiria:items:${item.slug}`,
      game: 'sephiria',
      kind: 'items' as EntityKind,
      slug: item.slug,
      name: item.displayName,
      icon: item.image?.src,
      rarity: item.rarity as Rarity,
      subtype: item.itemKind,
      categories: item.categories ?? [],
      isBond: item.isBondItem === true,
      bondLabel: item.bondLabel ?? null,
      effectLines: item.displayEffectLines ?? [],
      description: item.displayDescription ?? null,
      stats: { gold: item.price, sapphire: item.sapphirePrice },
      version,
      provenance: { file, row: item.id },
    };

    if (item.isBondItem === true) {
      entity.tags = ['bond'];
    }

    return entity;
  });
}
