import { articleLibraries, articlePublishedAt, articleSortDate } from './game-articles';
import { gameLibraries } from './game-catalog';
import { repoGuidePages, guidePublishedAt, guideSortDate } from './repo-guide-pages';
import { repoEnemies } from './repo-enemies';
import { wanderburgWikiPages } from './wanderburg-wiki-pages';
import { sephiriaAllRecords, sephiriaWikiPages } from './sephiria-wiki-data';
import sephiriaItemsSearchIndex from './sephiria-items-search-index.json';
import { cultOfTheLambBoards } from './cult-of-the-lamb-databases';
import { toPlainText } from './cult-of-the-lamb-text';
import { nineKingsBoards, nineKingsDatabaseDate } from './9-kings-databases';

const NINE_KINGS_SYSTEM_ANCHORS: Record<string, string> = {
  'combat-and-stat-caps': 'combat-stat-caps',
  'status-and-plot-caps': 'status-plot-limits',
  'kingdom-economy-and-speeds': 'economy-rarity-weights-speeds',
  'campaign-calendar-timeline': 'campaign-calendar-year-schedule',
  'endless-chaos-scaling': 'endless-chaos-scaling',
  'king-xp-progression': 'king-xp-progression',
};

const cultOfTheLambDatabaseDate = '2026-11-22T00:00:00.000Z';
export const searchIndex = [
  ...gameLibraries.map((g) => ({
    title: g.title,
    game: g.title,
    kind: 'Game',
    href: '/games/' + g.slug,
    summary: g.description,
    text: g.categories.join(' '),
    date: articlePublishedAt,
  })),
  ...repoGuidePages.filter((g) => !g.noindex).map((g) => ({
    title: g.title,
    game: 'R.E.P.O.',
    kind: g.tag,
    href: '/guides/' + g.slug,
    summary: g.description,
    text: [g.lead, ...g.steps].join(' '),
    date: guideSortDate(g),
  })),
  ...articleLibraries.flatMap((g) =>
    g.articles.map((a) => ({
      title: a.title,
      game: g.title,
      kind: g.slug === 'wanderburg' && a.slug === 'reference' ? 'Guide' : a.category,
      href: '/games/' + g.slug + '/' + a.slug,
      summary: a.answer,
      text: a.steps.join(' '),
      date: articleSortDate(a),
    })),
  ),
  ...wanderburgWikiPages.map((page) => ({
    title: page.title,
    game: 'Wanderburg',
    kind: page.kind,
    href: page.href,
    summary: page.summary,
    text: page.text,
    date: page.publishedAt,
  })),
  ...sephiriaWikiPages.filter((page) => page.group !== 'game').map((page) => ({
    title: page.title,
    game: 'Sephiria',
    kind: page.group === 'game' ? 'Game' : page.group === 'wiki' ? 'Wiki' : page.group === 'category' ? 'Category' : page.group === 'tool' ? 'Tool' : 'System',
    href: page.href,
    summary: page.summary,
    text: page.title,
    date: page.publishedAt,
  })),
  ...sephiriaItemsSearchIndex.map((entry) => ({
    title: entry.name,
    game: 'Sephiria',
    kind: entry.kind,
    href: `/games/sephiria/wiki/items?item=${encodeURIComponent(entry.slug)}`,
    summary: [entry.kind, ...entry.categories].join(' · '),
    text: [entry.description, entry.effect, ...entry.categories].filter(Boolean).join(' '),
    date: '2026-10-24T00:00:00.000Z',
  })),
  ...sephiriaAllRecords.filter((entry) => entry.category !== 'Artifact' && entry.category !== 'Tablet').map((entry) => {
    const categoryPath: Record<string, string> = {
      Weapon: 'weapons', 'Weapon Upgrade': 'weapon-upgrades', Artifact: 'artifacts',
      Tablet: 'tablets', Costume: 'costumes', 'Hard Mode Element': 'hard-mode',
      Boss: 'bosses', Miniboss: 'bosses', Grimoire: 'grimoires',
    };
    return {
      title: entry.name,
      game: 'Sephiria',
      kind: entry.category,
      href: `/games/sephiria/wiki/${categoryPath[entry.category]}#${entry.slug}`,
      summary: entry.category,
      text: [...entry.aliases, ...entry.tags, ...(entry.category === 'Weapon' || entry.category === 'Weapon Upgrade' ? [entry.weapon, entry.weaponRole, entry.effectCurrent, entry.mechanicCurrent, entry.unlockCurrent].filter(Boolean) : [])].join(' '),
      date: '2026-09-26T00:00:00.000Z',
    };
  }),
  ...repoEnemies.map((e) => ({
    title: e.name,
    game: 'R.E.P.O.',
    kind: 'Enemy',
    href: '/games/repo/enemies#' + e.id,
    summary: e.counter,
    text: [e.alias, e.behavior, e.trigger].join(' '),
    date: guidePublishedAt,
  })),
  // Cult of the Lamb 数据库：板块页 + 全部实体（1118 条），站内搜索按名字/效果命中
  ...cultOfTheLambBoards.flatMap((board) => [
    {
      title: `${board.label} — Cult of the Lamb`,
      game: 'Cult of the Lamb',
      kind: 'Database',
      href: `/games/cult-of-the-lamb/${board.kind}`,
      summary: `${board.count} entries with in-game descriptions`,
      text: `${board.label} database cult of the lamb`,
      date: cultOfTheLambDatabaseDate,
    },
    ...board.entities.map((entity) => ({
      title: entity.name,
      game: 'Cult of the Lamb',
      kind: board.label,
      href: `/games/cult-of-the-lamb/${board.kind}/${entity.slug}`,
      summary: toPlainText(entity.description),
      text: [board.label, entity.category, entity.family?.label].filter(Boolean).join(' '),
      date: entity.verifiedAt ?? cultOfTheLambDatabaseDate,
    })),
  ]),
  // 9 Kings wiki database: 9 boards + 199 verified entities (Strategy A)
  ...nineKingsBoards.flatMap((board) => [
    {
      title: `${board.label} — 9 Kings`,
      game: '9 Kings',
      kind: 'Database',
      href: `/games/9-kings/${board.kind}`,
      summary: `${board.count} verified in-game entries for 9 Kings`,
      text: `${board.label} database 9 kings`,
      date: nineKingsDatabaseDate,
    },
    ...board.entities.map((entity) => ({
      title: entity.name,
      game: '9 Kings',
      kind: board.label,
      href:
        board.kind === 'systems'
          ? `/games/9-kings/systems#${NINE_KINGS_SYSTEM_ANCHORS[entity.slug] ?? entity.slug}`
          : `/games/9-kings/${board.kind}/${entity.slug}`,
      summary: entity.description,
      text: [board.label, entity.category, entity.family, ...(entity.kingOwners ?? [])]
        .filter(Boolean)
        .join(' '),
      date: entity.verifiedAt ?? nineKingsDatabaseDate,
    })),
  ]),
];
export function searchGuides(query: string, game = 'All games') {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .replace(/r\.e\.p\.o\./g, 'repo')
      .replace(/c\.a\.r\.t\./g, 'cart')
      .replace(/hades ii/g, 'hades 2');
  const terms = normalize(query)
    .replace(/[^a-z0-9.]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return searchIndex
    .filter((x) => game === 'All games' || x.game === game)
    .map((x) => ({
      x,
      score: terms.reduce(
        (n, t) => n + (normalize(x.title).includes(t) ? 5 : 1),
        0,
      ),
    }))
    .filter(({ x }) =>
      terms.every((t) =>
        normalize(
          x.title +
            ' ' +
            x.game +
            ' ' +
            x.kind +
            ' ' +
            x.summary +
            ' ' +
            x.text,
        ).includes(t),
      ),
    )
    .sort((a, b) => b.score - a.score)
    .map(({ x }) => x);
}
