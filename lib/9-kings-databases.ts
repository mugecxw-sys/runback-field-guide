import indexJson from '../public/data/9-kings-index-1.0.0.json';
import cardsJson from '../public/data/9-kings-cards-1.0.0.json';
import kingsJson from '../public/data/9-kings-kings-1.0.0.json';
import perksJson from '../public/data/9-kings-perks-1.0.0.json';
import decreesJson from '../public/data/9-kings-decrees-1.0.0.json';
import propheciesJson from '../public/data/9-kings-prophecies-1.0.0.json';
import merchantsJson from '../public/data/9-kings-merchants-1.0.0.json';
import difficultiesJson from '../public/data/9-kings-difficulties-1.0.0.json';
import achievementsJson from '../public/data/9-kings-achievements-1.0.0.json';
import systemsJson from '../public/data/9-kings-systems-1.0.0.json';

export type NineKingsDatabaseKind =
  | 'cards'
  | 'kings'
  | 'perks'
  | 'decrees'
  | 'prophecies'
  | 'merchants'
  | 'difficulties'
  | 'achievements'
  | 'systems';

export interface NineKingsLevelStat {
  level: number;
  hp?: number | null;
  damage?: number | null;
  attackDelay?: number | null;
  hitsPerSecond?: number | null;
  dps?: number | null;
  critChancePercent?: number;
  critMultiplier?: number | null;
  unitCount?: number;
  squadHp?: number;
  squadDps?: number;
}

export interface NineKingsCardRef {
  name: string;
  slug: string;
}

export interface NineKingsEmbeddedSummon {
  name: string;
  linkedCardSlug?: string;
  initialCount?: number;
  trigger?: string;
  icon?: string;
  description?: string;
  stats?: Record<string, number>;
  levelStats?: NineKingsLevelStat[];
}

export interface NineKingsEmbeddedTransform {
  name: string;
  category: string;
  description: string;
  stats: Record<string, number>;
}

export interface NineKingsEmbeddedBoss {
  name: string;
  description: string;
  rangeType: string;
  stats: Record<string, number>;
}

export interface NineKingsWaveEnemySummary {
  name: string;
  rangeType: string;
  stats: Record<string, number>;
}

export interface NineKingsCombatProfile {
  rangeType?: string;
  attackDelaySeconds?: number;
  targetMode?: string;
  lifeStealPercent?: number;
  freezeStacks?: number;
  staticStacks?: number;
  combustionStacks?: number;
  explosionStacks?: number;
  steelCoatStacks?: number;
  venomStacks?: number;
}

export interface NineKingsEntity {
  id: string;
  game: '9-kings';
  kind: NineKingsDatabaseKind;
  slug: string;
  name: string;
  description: string;
  body?: string;
  lore?: string;
  category?: string;
  family?: string;
  stats?: Record<string, number>;
  gameVersion: string;
  verifiedAt: string;
  icon?: string;
  // Cards fields
  cardType?: string;
  rarity?: string;
  kingOwners?: string[];
  limitlessLevels?: boolean;
  combatProfile?: NineKingsCombatProfile;
  levelStats?: NineKingsLevelStat[];
  summons?: NineKingsEmbeddedSummon;
  acquisition?: string[];
  // Kings fields
  previewCard?: string;
  selectionTitle?: string;
  championTitle?: string;
  rebellionTitle?: string;
  unlockCondition?: string;
  castle?: NineKingsCardRef | null;
  boss?: NineKingsEmbeddedBoss | null;
  startingCardSlots?: {
    slot1: NineKingsCardRef[];
    slot2: NineKingsCardRef[];
    slot3: NineKingsCardRef[];
  };
  deckPool?: NineKingsCardRef[];
  enemyWaveUnits?: NineKingsWaveEnemySummary[];
  themeColors?: {
    primary?: string;
    troop?: string;
    highlight?: string;
    accent?: string;
  };
  // Decrees fields
  repeatable?: boolean;
  transformsInto?: NineKingsEmbeddedTransform;
  // Prophecies fields
  plotTooltip?: string;
  // Merchants fields
  normalCards?: NineKingsCardRef[];
  specialCards?: NineKingsCardRef[];
  // Difficulties fields
  blessingsDisabled?: boolean;
  // Systems fields
  rarityWeights?: Array<{ rarity: string; weight: number }>;
  calendarEvents?: Array<{ event: string; years: number[]; note: string }>;
  eventYears?: {
    royalCouncil: number[];
    merchant: number[];
    landExpansion: number[];
    prophet: number;
    blessing: number;
    warDiplomat: number;
    peaceDiplomat: number;
    victory: number;
  };
  xpTable?: Array<{ level: number; xpToComplete: number; cumulativeXp: number }>;
}

export interface NineKingsBoard {
  game: '9-kings';
  kind: NineKingsDatabaseKind;
  label: string;
  version: string;
  gameVersion: string;
  verifiedAt: string;
  count: number;
  statLabels: Record<string, string>;
  entities: NineKingsEntity[];
}

export interface NineKingsBoardIndexEntry {
  kind: NineKingsDatabaseKind;
  label: string;
  count: number;
  href: string;
  file: string;
}

export const nineKingsIndex = indexJson as {
  game: '9-kings';
  version: string;
  gameVersion: string;
  verifiedAt: string;
  total: number;
  boards: NineKingsBoardIndexEntry[];
};

export const nineKingsCardsBoard = cardsJson as unknown as NineKingsBoard;
export const nineKingsKingsBoard = kingsJson as unknown as NineKingsBoard;
export const nineKingsPerksBoard = perksJson as unknown as NineKingsBoard;
export const nineKingsDecreesBoard = decreesJson as unknown as NineKingsBoard;
export const nineKingsPropheciesBoard = propheciesJson as unknown as NineKingsBoard;
export const nineKingsMerchantsBoard = merchantsJson as unknown as NineKingsBoard;
export const nineKingsDifficultiesBoard = difficultiesJson as unknown as NineKingsBoard;
export const nineKingsAchievementsBoard = achievementsJson as unknown as NineKingsBoard;
export const nineKingsSystemsBoard = systemsJson as unknown as NineKingsBoard;

export const nineKingsBoards: NineKingsBoard[] = [
  nineKingsCardsBoard,
  nineKingsKingsBoard,
  nineKingsPerksBoard,
  nineKingsDecreesBoard,
  nineKingsPropheciesBoard,
  nineKingsMerchantsBoard,
  nineKingsDifficultiesBoard,
  nineKingsAchievementsBoard,
  nineKingsSystemsBoard,
];

/** Boards handled by dynamic `[kind]` and `[kind]/[slug]` routes (`systems` has its own dedicated page). */
export const nineKingsListBoards: NineKingsBoard[] = nineKingsBoards.filter(
  (b) => b.kind !== 'systems',
);

const boardByKindMap = new Map<NineKingsDatabaseKind, NineKingsBoard>(
  nineKingsBoards.map((board) => [board.kind, board]),
);

const entityMapByKind = new Map<NineKingsDatabaseKind, Map<string, NineKingsEntity>>(
  nineKingsBoards.map((board) => [
    board.kind,
    new Map(board.entities.map((entity) => [entity.slug, entity])),
  ]),
);

export function findNineKingsBoard(kind: string): NineKingsBoard | undefined {
  return boardByKindMap.get(kind as NineKingsDatabaseKind);
}

export function findNineKingsEntity(
  kind: string,
  slug: string,
): NineKingsEntity | undefined {
  return entityMapByKind.get(kind as NineKingsDatabaseKind)?.get(slug);
}

export const nineKingsDatabaseDate = nineKingsIndex.verifiedAt;
