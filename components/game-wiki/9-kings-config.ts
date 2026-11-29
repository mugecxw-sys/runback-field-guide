import { nineKingsCurrentGameVersion } from '@/lib/9-kings-current-version';
import type { GameWikiConfig } from './game-wiki';

export const nineKingsWikiConfig: GameWikiConfig = {
  gameName: '9 Kings',
  hubHref: '/games/9-kings',
  version: `Game version ${nineKingsCurrentGameVersion}`,
  officialHref: 'https://store.steampowered.com/app/2784470/9_Kings/',
  relatedLabel: 'More Field Guides',
  showAboutLink: false,
  navigationSections: [
    {
      label: 'OVERVIEW',
      links: [
        { href: '/games/9-kings', label: 'Overview' },
        { href: '/games/9-kings#databases', label: 'All Databases' },
        { href: '/games/9-kings#featured-cards', label: 'Iconic Cards' },
      ],
    },
    {
      label: 'DECK & ROYALTY',
      links: [
        { href: '/games/9-kings/cards', label: 'Cards (67)' },
        { href: '/games/9-kings/kings', label: 'Kings (7)' },
        { href: '/games/9-kings/perks', label: 'Perks (27)' },
        { href: '/games/9-kings/decrees', label: 'Royal Decrees (46)' },
      ],
    },
    {
      label: 'SHOPS & PROGRESSION',
      links: [
        { href: '/games/9-kings/merchants', label: 'Merchant Shops (3)' },
        { href: '/games/9-kings/difficulties', label: 'Difficulty Ranks (25)' },
        { href: '/games/9-kings/achievements', label: 'Achievements (13)' },
      ],
    },
    {
      label: 'SYSTEMS',
      links: [
        { href: '/games/9-kings/systems', label: 'Core Caps & Calendar' },
        { href: '/games/9-kings/prophecies', label: 'Prophecies & Blessings (5)' },
      ],
    },
  ],
};
