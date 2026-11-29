import itemsBoardData from '@/public/data/cult-of-the-lamb-items-1.0.0.json';
import mealsBoardData from '@/public/data/cult-of-the-lamb-meals-1.0.0.json';
import structuresBoardData from '@/public/data/cult-of-the-lamb-structures-1.0.0.json';
import weaponsBoardData from '@/public/data/cult-of-the-lamb-weapons-1.0.0.json';
import cursesBoardData from '@/public/data/cult-of-the-lamb-curses-1.0.0.json';
import tarotBoardData from '@/public/data/cult-of-the-lamb-tarot-1.0.0.json';
import relicsBoardData from '@/public/data/cult-of-the-lamb-relics-1.0.0.json';
import fleeceBoardData from '@/public/data/cult-of-the-lamb-fleece-1.0.0.json';
import clothingBoardData from '@/public/data/cult-of-the-lamb-clothing-1.0.0.json';
import flockadeBoardData from '@/public/data/cult-of-the-lamb-flockade-1.0.0.json';
import doctrinesBoardData from '@/public/data/cult-of-the-lamb-doctrines-1.0.0.json';
import ritualsBoardData from '@/public/data/cult-of-the-lamb-rituals-1.0.0.json';
import traitsBoardData from '@/public/data/cult-of-the-lamb-traits-1.0.0.json';
import othersBoardData from '@/public/data/cult-of-the-lamb-others-1.0.0.json';
import indexData from '@/public/data/cult-of-the-lamb-index-1.0.0.json';

export type CultOfTheLambCost = {
  name: string;
  slug: string;
  quantity: number | null;
};

export type CultOfTheLambEntity = {
  id: string;
  game: string;
  kind: string;
  slug: string;
  name: string;
  description: string;
  lore?: string;
  icon?: string;
  category?: string;
  /** 武器类型 / 法术系（同一基础类型的各阶归为一组） */
  family?: { slug: string; label: string };
  stats?: Record<string, number | string>;
  costs?: CultOfTheLambCost[];
  ingredients?: CultOfTheLambCost[];
  related?: string[];
  gameVersion: string;
  verifiedAt: string;
};

export type CultOfTheLambFamily = {
  slug: string;
  label: string;
  entities: CultOfTheLambEntity[];
};

export type CultOfTheLambBoard = {
  game: string;
  kind: string;
  label: string;
  version: string;
  gameVersion: string;
  verifiedAt: string;
  count: number;
  statLabels: Record<string, string>;
  entities: CultOfTheLambEntity[];
};

// 板块顺序即导航顺序：先常用（物品/料理/建筑），再装备，最后系统类。
const boards = [
  itemsBoardData,
  mealsBoardData,
  structuresBoardData,
  weaponsBoardData,
  cursesBoardData,
  tarotBoardData,
  relicsBoardData,
  fleeceBoardData,
  clothingBoardData,
  flockadeBoardData,
  doctrinesBoardData,
  ritualsBoardData,
  traitsBoardData,
  othersBoardData,
] as unknown as CultOfTheLambBoard[];

export const cultOfTheLambBoards = boards;

export const cultOfTheLambBoardKinds = boards.map((board) => board.kind);

export function findCultOfTheLambBoard(kind: string): CultOfTheLambBoard | undefined {
  return boards.find((board) => board.kind === kind);
}

export function findCultOfTheLambEntity(kind: string, slug: string): CultOfTheLambEntity | undefined {
  return findCultOfTheLambBoard(kind)?.entities.find((entity) => entity.slug === slug);
}

/**
 * 按 family 分组（武器类型 / 法术系）。实体本身已按「类型 → 阶级」排好序，
 * 这里保持出现顺序，不做二次排序。
 */
export function getCultOfTheLambFamilies(board: CultOfTheLambBoard): CultOfTheLambFamily[] {
  const map = new Map<string, CultOfTheLambFamily>();
  for (const entity of board.entities) {
    if (!entity.family) continue;
    const existing = map.get(entity.family.slug);
    if (existing) {
      existing.entities.push(entity);
    } else {
      map.set(entity.family.slug, { slug: entity.family.slug, label: entity.family.label, entities: [entity] });
    }
  }
  return [...map.values()];
}

export function findCultOfTheLambFamily(board: CultOfTheLambBoard, slug: string): CultOfTheLambFamily | undefined {
  return getCultOfTheLambFamilies(board).find((family) => family.slug === slug);
}

/** 已生成的图标（由 scripts/cotl/build-image-manifest.mjs 产出），用于避免引用不存在的图片 */
export { cultOfTheLambIconSlugs } from './cult-of-the-lamb-image-manifest';

/** 板块索引里所有已上线板块的条目，供 Hub / 导航使用 */
export const cultOfTheLambBoardIndex = (indexData as unknown as {
  total: number;
  boards: { kind: string; label: string; count: number; href: string }[];
}).boards.filter((board) => cultOfTheLambBoardKinds.includes(board.kind));
