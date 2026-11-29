import { siteUrl } from './repo-guide-pages';

/**
 * Cult of the Lamb 数据库页的结构化数据（JSON-LD）。
 * 与站点其他 wiki 页保持同一套骨架：WebPage + BreadcrumbList(+ ItemList)。
 */

const abs = (pathname: string) => `${siteUrl}${pathname}`;

const website = { '@type': 'WebSite', name: 'RUNBACK', url: siteUrl };

const breadcrumbs = (items: { name: string; path?: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    ...(item.path ? { item: abs(item.path) } : {}),
  })),
});

export function cultOfTheLambBoardSchema(opts: {
  kind: string;
  label: string;
  count: number;
  gameVersion: string;
  entities: { name: string; slug: string }[];
}) {
  const path = `/games/cult-of-the-lamb/${opts.kind}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: `${opts.label} — Cult of the Lamb`,
        description: `All ${opts.count} ${opts.label.toLowerCase()} in Cult of the Lamb with their in-game descriptions, from game version ${opts.gameVersion}.`,
        url: abs(path),
        inLanguage: 'en',
        isPartOf: website,
      },
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Cult of the Lamb', path: '/games/cult-of-the-lamb' },
        { name: opts.label },
      ]),
      {
        '@type': 'ItemList',
        numberOfItems: opts.count,
        itemListElement: opts.entities.slice(0, 25).map((entity, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: entity.name,
          url: abs(`${path}/${entity.slug}`),
        })),
      },
    ],
  };
}

export function cultOfTheLambEntitySchema(opts: {
  kind: string;
  boardLabel: string;
  slug: string;
  name: string;
  description: string;
  gameVersion: string;
  verifiedAt: string;
  image?: string;
}) {
  const path = `/games/cult-of-the-lamb/${opts.kind}/${opts.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: `${opts.name} — ${opts.boardLabel} — Cult of the Lamb`,
        description: opts.description,
        url: abs(path),
        inLanguage: 'en',
        isPartOf: website,
        dateModified: opts.verifiedAt,
        ...(opts.image ? { primaryImageOfPage: abs(opts.image) } : {}),
        about: {
          '@type': 'Thing',
          name: opts.name,
          description: opts.description,
          ...(opts.image ? { image: abs(opts.image) } : {}),
        },
      },
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Cult of the Lamb', path: '/games/cult-of-the-lamb' },
        { name: opts.boardLabel, path: `/games/cult-of-the-lamb/${opts.kind}` },
        { name: opts.name },
      ]),
    ],
  };
}

export function cultOfTheLambFamilySchema(opts: {
  kind: string;
  boardLabel: string;
  familyLabel: string;
  familySlug: string;
  tiers: { name: string; slug: string; tier?: number }[];
}) {
  const path = `/games/cult-of-the-lamb/${opts.kind}/${opts.familySlug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: `${opts.familyLabel} — ${opts.boardLabel} — Cult of the Lamb`,
        description: `All ${opts.tiers.length} ${opts.familyLabel} tiers in Cult of the Lamb, in upgrade order.`,
        url: abs(path),
        inLanguage: 'en',
        isPartOf: website,
      },
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Cult of the Lamb', path: '/games/cult-of-the-lamb' },
        { name: opts.boardLabel, path: `/games/cult-of-the-lamb/${opts.kind}` },
        { name: opts.familyLabel },
      ]),
      {
        '@type': 'ItemList',
        numberOfItems: opts.tiers.length,
        itemListElement: opts.tiers.map((tier, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: tier.tier ? `T${tier.tier} ${tier.name}` : tier.name,
          url: abs(`/games/cult-of-the-lamb/${opts.kind}/${tier.slug}`),
        })),
      },
    ],
  };
}

/** 页面里安全地渲染 JSON-LD */
export const jsonLdString = (schema: unknown) => JSON.stringify(schema).replace(/</g, '\\u003c');
