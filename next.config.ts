import type { NextConfig } from 'next';
import { sephiriaLegacyRedirects } from './lib/sephiria-wiki-data';
import { cultOfTheLambRedirects } from './lib/cult-of-the-lamb-redirects';
import { lostCastle2LegacyRedirects } from './lib/lost-castle-2-guides-data';
import { yazsLegacyRedirects } from './lib/yet-another-zombie-survivors-guides-data';
import sampleData from './data/warhammer-survivors/wiki-stage13-samples.json';

const warhammerCompactSampleRedirects = sampleData.groups.flatMap((group) =>
  (group.entries as Array<{ slug: string; href?: string }>)
    .filter((entry) => !entry.href)
    .map((entry) => ({
      source: `/games/warhammer-survivors/wiki-samples/${entry.slug}`,
      destination: `/games/warhammer-survivors/wiki-samples#sample-entry-${entry.slug}`,
      permanent: false,
    })),
);

const nextConfig: NextConfig = {
  trailingSlash: false,
  async redirects() {
    return [
      { source: '/guides/upgrades-explained', destination: '/guides/upgrade-priority', permanent: true },
      { source: '/guides/first-shop-priority', destination: '/guides/upgrade-priority', permanent: true },
      { source: '/guides/when-to-save-or-spend-in-r-e-p-o', destination: '/guides/upgrade-priority', permanent: true },
      { source: '/guides/common-beginner-mistakes-in-r-e-p-o', destination: '/guides/first-run-guide', permanent: true },
      { source: '/guides/levels-and-objectives-what-changes-between-runs', destination: '/guides/first-run-guide', permanent: true },
      { source: '/guides/monster-counter-cheat-sheet', destination: '/games/repo/enemies', permanent: true },
      { source: '/guides/valuable-routes-and-safe-carry-plans', destination: '/guides/cart-guide', permanent: true },
      { source: '/guides/carrying-and-physics-tips', destination: '/guides/cart-guide', permanent: true },
      { source: '/guides/current-version-changes-what-players-should-retest', destination: '/guides/r-e-p-o-patch-notes-explained-for-players', permanent: true },
      ...sephiriaLegacyRedirects.map(({ oldUrl, destination }) => ({
        source: oldUrl,
        destination,
        permanent: true,
      })),
      ...cultOfTheLambRedirects,
      ...lostCastle2LegacyRedirects,
      ...yazsLegacyRedirects,
      ...warhammerCompactSampleRedirects,
      { source: '/videos/:path*', destination: 'https://media.roguelikegame.org/videos/:path*', permanent: false },
      { source: '/images/:path*', destination: 'https://media.roguelikegame.org/images/:path*', permanent: false },
      { source: '/downloads/:path*', destination: 'https://media.roguelikegame.org/downloads/:path*', permanent: false },
    ];
  },
};

export default nextConfig;
