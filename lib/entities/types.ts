/**
 * Entity = 站内一切"可查的条目"的统一形状。
 *
 * 设计约束（见 docs/framework-v1.md §4）：
 * - 一个实体必须有稳定的 slug，因为它是 URL 的一部分。
 * - 只放"数据"和"作者写的一句话"，不放进页面组件里。
 * - 不同游戏/不同 kind 的差异，走 subtype / stats / categories 这些开放字段，
 *   而不是给每个游戏写一套类型。
 */

/** 首期四种数据库。新增 kind 时只扩这个联合，不改页面结构。 */
export type EntityKind = 'items' | 'weapons' | 'artifacts' | 'bosses';

/**
 * 稀有度。以游戏内实际出现的五级为准（1.1.3 实测：Common/Advanced/Rare/Legendary/Eternal）。
 * 注意：Bond 不是稀有度，是独立的布尔标记（isBond）。
 */
export type Rarity = 'Common' | 'Advanced' | 'Rare' | 'Legendary' | 'Eternal';

/** 数值列。price 允许为空（有物品没有金币价）。 */
export type EntityStats = {
  gold?: number | null;
  sapphire?: number | null;
  [key: string]: number | string | null | undefined;
};

/** "从哪来"。目前数据里还没有，留好位置，采集端补。 */
export type EntitySource = {
  label: string;
  chance?: string;
  act?: string;
};

export type Entity = {
  /** 全局唯一：`${game}:${kind}:${slug}` */
  id: string;
  game: string;
  kind: EntityKind;
  /** URL 段，只含 [a-z0-9-] */
  slug: string;
  name: string;
  /** 站内绝对路径，指向 public/ 下的文件 */
  icon?: string;
  rarity?: Rarity;
  /** 游戏内的分类：Artifact / Tablet / Consumable / Item（同一 kind 下的细分） */
  subtype?: string;
  categories?: string[];
  tags?: string[];
  isBond?: boolean;
  bondLabel?: string | null;
  /** 游戏原文效果行，逐行保留，不做改写 */
  effectLines?: string[];
  /** 游戏原文描述（可能缺失） */
  description?: string | null;
  stats: EntityStats;
  sources?: EntitySource[];
  /** 作者撰写的可读段落。决定这一页能不能被收录（缺失 → 告警） */
  body?: string;
  /** 相关实体 id，≥3 条时才在页脚展示 */
  related?: string[];
  /** 该条数据对应的游戏版本 */
  version: string;
  verifiedAt?: string;
  /** 解包来源定位，便于回查 */
  provenance?: { file: string; row?: string | number };
};
