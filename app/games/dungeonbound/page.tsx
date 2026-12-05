import type { Metadata } from 'next';
import {
  dungeonbound,
  dungeonboundConfig,
  dungeonboundVisibleWikiCategories,
} from '@/components/game-wiki/dungeonbound-config';
import { DungeonboundHub } from '@/components/game-wiki/dungeonbound-hub';
import { evaluateGameHubIndexability } from '@/lib/seo-thresholds';

const entityCount = dungeonboundVisibleWikiCategories.reduce(
  (sum, category) => sum + category.count,
  0,
);

const hubSeo = evaluateGameHubIndexability({
  status: dungeonbound.status,
  guideCount: dungeonbound.guideCount,
  entityCount,
});

export const metadata: Metadata = {
  title: 'Dungeonbound Wiki & Guides | RUNBACK',
  description: dungeonbound.description,
  alternates: { canonical: dungeonboundConfig.hubHref },
  robots: { index: hubSeo.indexable, follow: true },
};

export default function DungeonboundPage() {
  return <DungeonboundHub />;
}
