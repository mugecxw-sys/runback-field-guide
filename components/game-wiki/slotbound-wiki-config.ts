import slotboundIndex from '@/public/data/slotbound-index-1.0.4.json';
import { slotboundConfig, slotboundPaths } from './slotbound-config';
import type { GameWikiConfig } from './game-wiki';

export type SlotboundWikiCard = {
  slug: string;
  name: string;
  icon?: string;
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

export type SlotboundWikiCategory = {
  slug: string;
  label: string;
  groupId: string;
  groupLabel: string;
  description: string;
  file: string;
  count: number;
  totalCount: number;
  href: string;
  iconCoverage: {
    withIcon: number;
    total: number;
  };
  filterLabel?: string;
  sourceFilterLabel?: string;
};

export type SlotboundWikiGroup = {
  id: string;
  label: string;
  categories: SlotboundWikiCategory[];
};

export const slotboundWikiMeta = {
  version: slotboundIndex.version,
  hotfix: slotboundIndex.hotfix,
  steamBuild: slotboundIndex.steamBuild,
  extractedAt: slotboundIndex.extractedAt,
  totalCategories: slotboundIndex.totalCategories,
  totalEntries: slotboundIndex.totalEntries,
};

export const slotboundWikiCategories: SlotboundWikiCategory[] =
  slotboundIndex.categories.map((cat) => ({
    ...cat,
    href: `${slotboundPaths.wiki}/${cat.slug}`,
  }));

export const slotboundWikiGroups: SlotboundWikiGroup[] =
  slotboundIndex.groups.map((group) => ({
    ...group,
    categories: slotboundWikiCategories.filter(
      (cat) => cat.groupId === group.id,
    ),
  }));

export function getSlotboundWikiCategory(
  slug: string,
): SlotboundWikiCategory | undefined {
  return slotboundWikiCategories.find((cat) => cat.slug === slug);
}

/** Wiki shell navigation shared directly with Hub (15 categories). */
export const slotboundWikiShellConfig: GameWikiConfig = slotboundConfig;
