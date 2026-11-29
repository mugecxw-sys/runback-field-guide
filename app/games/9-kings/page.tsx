import type { Metadata } from 'next';
import { NineKingsHub } from '@/components/game-wiki/9-kings-hub';
import { nineKingsIndex } from '@/lib/9-kings-databases';
import { evaluateGameHubIndexability } from '@/lib/seo-thresholds';

const hubSeo = evaluateGameHubIndexability({
  status: 'LIVE',
  entityCount: nineKingsIndex.total,
  guideCount: 0,
});

export const metadata: Metadata = {
  title: '9 Kings Wiki — Cards, Kings, Perks, Decrees & Systems | RUNBACK',
  description:
    'Complete 9 Kings field guide with verified in-game numbers for all 67 cards, 7 playable Kings and bosses, 27 Perks, 46 Royal Decrees, Prophecies, Merchants, 25 Difficulty Ranks, and Core Game Systems.',
  robots: hubSeo.indexable ? { index: true, follow: true } : { index: false, follow: true },
  alternates: { canonical: '/games/9-kings' },
  openGraph: {
    title: '9 Kings Wiki — RUNBACK Field Guide',
    description:
      'All 67 cards with 63×49 art, 7 Kings and embedded boss stats, 27 perks, 46 royal decrees, prophecies, merchant pools, and 33-year campaign systems.',
    url: '/games/9-kings',
    images: [{ url: '/images/games/9-kings/hub/hero.webp', width: 1600, height: 620 }],
  },
};

export default function NineKingsWikiPage() {
  return <NineKingsHub />;
}
