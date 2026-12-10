import type { GameGuidePageData } from '@/components/game-wiki/game-guide-template';
import { yazsGuidesPart1 } from './yet-another-zombie-survivors-guides-part1';
import { yazsGuidesPart2 } from './yet-another-zombie-survivors-guides-part2';

export const yazsDeepGuides: GameGuidePageData[] = [
  ...yazsGuidesPart1,
  ...yazsGuidesPart2,
];

export function getYazsGuide(slug: string): GameGuidePageData | undefined {
  return yazsDeepGuides.find((g) => g.slug === slug);
}

/**
 * Permanent 301 redirects from the 10 legacy short guides to the 7 v1.0.2
 * IL2CPP-verified deep guides.
 */
export const yazsLegacyRedirects: {
  source: string;
  destination: string;
  permanent: true;
}[] = [
  {
    source: '/games/yet-another-zombie-survivors/beginner-guide-leader-rescues-and-moving-through-the-horde',
    destination: '/games/yet-another-zombie-survivors/guides/beginner-and-survivor-roster-guide',
    permanent: true,
  },
  {
    source: '/games/yet-another-zombie-survivors/upgrade-priorities-damage-first-then-the-missing-survival-tool',
    destination: '/games/yet-another-zombie-survivors/guides/beginner-and-survivor-roster-guide',
    permanent: true,
  },
  {
    source: '/games/yet-another-zombie-survivors/survivor-roles-the-starting-trio-and-unlockable-teammates',
    destination: '/games/yet-another-zombie-survivors/guides/beginner-and-survivor-roster-guide',
    permanent: true,
  },
  {
    source: '/games/yet-another-zombie-survivors/unlock-every-survivor-roster-conditions-and-saved-counters',
    destination: '/games/yet-another-zombie-survivors/guides/beginner-and-survivor-roster-guide',
    permanent: true,
  },
  {
    source: '/games/yet-another-zombie-survivors/squad-choices-swat-engineer-and-a-flexible-third-slot',
    destination: '/games/yet-another-zombie-survivors/guides/meta-squad-builds',
    permanent: true,
  },
  {
    source: '/games/yet-another-zombie-survivors/swat-build-reliable-ranged-damage-and-reload-support',
    destination: '/games/yet-another-zombie-survivors/guides/meta-squad-builds',
    permanent: true,
  },
  {
    source: '/games/yet-another-zombie-survivors/engineer-build-abilities-coverage-and-shield-support',
    destination: '/games/yet-another-zombie-survivors/guides/meta-squad-builds',
    permanent: true,
  },
  {
    source: '/games/yet-another-zombie-survivors/tank-and-ghost-durability-with-close-range-damage',
    destination: '/games/yet-another-zombie-survivors/guides/meta-squad-builds',
    permanent: true,
  },
  {
    source: '/games/yet-another-zombie-survivors/achievements-and-missions-combine-goals-that-fit-the-same-run',
    destination: '/games/yet-another-zombie-survivors/guides/quests-skill-tree-and-progression',
    permanent: true,
  },
  {
    source: '/games/yet-another-zombie-survivors/boss-survival-keep-a-damage-lane-and-an-escape-path',
    destination: '/games/yet-another-zombie-survivors/guides/bosses-enemies-and-wave-pacing',
    permanent: true,
  },
];
