import type { GameGuidePageData } from '@/components/game-wiki/game-guide-template';
import { lostCastle2GuidesPart1 } from './lost-castle-2-guides-part1';
import { lostCastle2GuidesPart2 } from './lost-castle-2-guides-part2';
import { lostCastle2GuidesPart3 } from './lost-castle-2-guides-part3';

export const lostCastle2DeepGuides: GameGuidePageData[] = [
  ...lostCastle2GuidesPart1,
  ...lostCastle2GuidesPart2,
  ...lostCastle2GuidesPart3,
];

export function getLostCastle2Guide(
  slug: string,
): GameGuidePageData | undefined {
  return lostCastle2DeepGuides.find((guide) => guide.slug === slug);
}

/**
 * Permanent 301 redirects from the 10 legacy thin quick-note URLs
 * (/games/lost-castle-2/<old-slug>) to the 11 data-verified deep guides.
 */
export const lostCastle2LegacyRedirects = [
  {
    source: '/games/lost-castle-2/beginner-guide-weapons-treasure-and-camp-upgrades',
    destination: '/games/lost-castle-2/guides/damage-mechanics-and-gear-guide',
    permanent: true,
  },
  {
    source: '/games/lost-castle-2/build-choices-shield-safety-ranged-damage-and-skill-support',
    destination: '/games/lost-castle-2/guides/build-tags-and-rune-synergy-guide',
    permanent: true,
  },
  {
    source: '/games/lost-castle-2/weapon-skills-range-recovery-and-mp-management',
    destination: '/games/lost-castle-2/guides/all-9-weapon-classes-and-armor-builds',
    permanent: true,
  },
  {
    source: '/games/lost-castle-2/rune-resonance-identify-the-active-effect-before-swapping-gear',
    destination: '/games/lost-castle-2/guides/build-tags-and-rune-synergy-guide',
    permanent: true,
  },
  {
    source: '/games/lost-castle-2/rune-colors-damage-skills-and-survival',
    destination: '/games/lost-castle-2/guides/build-tags-and-rune-synergy-guide',
    permanent: true,
  },
  {
    source: '/games/lost-castle-2/boss-preparation-opening-areas-to-the-black-castle',
    destination: '/games/lost-castle-2/guides/boss-encyclopedia-and-farming-routes',
    permanent: true,
  },
  {
    source: '/games/lost-castle-2/wandering-knight-horseback-charges-and-the-sword-phase',
    destination: '/games/lost-castle-2/guides/wandering-knight-boss-guide',
    permanent: true,
  },
  {
    source: '/games/lost-castle-2/lord-alfred-punish-trident-and-beam-recovery',
    destination: '/games/lost-castle-2/guides/lord-alfred-chaos-god-boss-guide',
    permanent: true,
  },
  {
    source: '/games/lost-castle-2/nightmare-5-preparation-a-complete-build-before-the-boss',
    destination: '/games/lost-castle-2/guides/nightmare-1-to-5-survival-guide',
    permanent: true,
  },
  {
    source: '/games/lost-castle-2/multiplayer-progression-host-personal-unlocks-and-rewards',
    destination: '/games/lost-castle-2/guides/multiplayer-coop-progression-guide',
    permanent: true,
  },
];
