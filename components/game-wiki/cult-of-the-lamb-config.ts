import type { GameWikiConfig } from './game-wiki';

/**
 * Cult of the Lamb wiki 配置。
 * DATABASE = 13 个数据库板块；SYSTEMS 留给以后的计算器/工具页。
 */
export const cultOfTheLambWikiConfig: GameWikiConfig = {
  gameName: 'Cult of the Lamb',
  hubHref: '/games/cult-of-the-lamb',
  version: 'Game version 1.5.26.1059',
  showAboutLink: false,
  relatedLabel: 'Related pages',
  navigationSections: [
    {
      label: 'START',
      links: [
        { href: '/games/cult-of-the-lamb', label: 'Overview' },
        { href: '/games/cult-of-the-lamb#all-guides', label: 'All guides' },
      ],
    },
    {
      label: 'DATABASE',
      links: [
        { href: '/games/cult-of-the-lamb/items', label: 'Items' },
        { href: '/games/cult-of-the-lamb/meals', label: 'Meals' },
        { href: '/games/cult-of-the-lamb/structures', label: 'Structures' },
        { href: '/games/cult-of-the-lamb/weapons', label: 'Weapons' },
        { href: '/games/cult-of-the-lamb/curses', label: 'Curses' },
        { href: '/games/cult-of-the-lamb/tarot', label: 'Tarot Cards' },
        { href: '/games/cult-of-the-lamb/relics', label: 'Relics' },
        { href: '/games/cult-of-the-lamb/fleece', label: 'Fleece' },
        { href: '/games/cult-of-the-lamb/clothing', label: 'Clothing' },
        { href: '/games/cult-of-the-lamb/flockade', label: 'Flockade Pieces' },
        { href: '/games/cult-of-the-lamb/others', label: 'Other content' },
      ],
    },
    {
      label: 'SYSTEMS',
      links: [
        { href: '/games/cult-of-the-lamb/systems', label: 'Timing & lifespans' },
        { href: '/games/cult-of-the-lamb/doctrines', label: 'Doctrines' },
        { href: '/games/cult-of-the-lamb/rituals', label: 'Rituals' },
        { href: '/games/cult-of-the-lamb/traits', label: 'Follower Traits' },
      ],
    },
  ],
};
