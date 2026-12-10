import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GameHub } from '@/components/game-hub';
import { articleLibraries, findLibrary } from '@/lib/game-articles';
import { gameLibraries } from '@/lib/game-catalog';
import { siteUrl } from '@/lib/repo-guide-pages';
import { WanderburgHub } from '@/components/game-wiki/wanderburg-hub';
import { HadesIIHub } from '@/components/game-wiki/hades-ii-hub';
import { BrotatoHub } from '@/components/game-wiki/brotato-hub';
import { LostCastle2Hub } from '@/components/game-wiki/lost-castle-2-hub';
import { YetAnotherZombieSurvivorsHub } from '@/components/game-wiki/yet-another-zombie-survivors-hub';
type Props = { params: Promise<{ game: string }> };
export function generateStaticParams() {
  return articleLibraries.map((g) => ({ game: g.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = findLibrary((await params).game);
  if (!g) return {};
  const description = g.slug === 'wanderburg'
    ? 'Practical Wanderburg guides, builds, boss tips and current reference data for Early Access 0.9.14.'
    : 'Practical ' + g.title + ' guides: quick answers, detailed routes and sources.';
  return {
    title: g.title + ' Guides | RUNBACK',
    description,
    alternates: { canonical: siteUrl + '/games/' + g.slug },
    openGraph: {
      title: g.title + ' Guides | RUNBACK',
      description,
      type: 'website',
      url: siteUrl + '/games/' + g.slug,
      siteName: 'RUNBACK',
    },
    twitter: {
      card: 'summary',
      title: g.title + ' Guides | RUNBACK',
      description,
    },
  };
}
export default async function GamePage({ params }: Props) {
  const g = findLibrary((await params).game);
  if (!g) notFound();
  if (g.slug === 'wanderburg') return <WanderburgHub />;
  if (g.slug === 'hades-ii') return <HadesIIHub library={g} />;
  if (g.slug === 'brotato') return <BrotatoHub library={g} />;
  if (g.slug === 'lost-castle-2') return <LostCastle2Hub library={g} />;
  if (g.slug === 'yet-another-zombie-survivors') return <YetAnotherZombieSurvivorsHub library={g} />;
  const sections = [...new Set(g.articles.map((a) => a.category))].map(
    (c, i) => ({
      id: 'category-' + i,
      title: c,
      guides: g.articles
        .filter((a) => a.category === c)
        .map((a) => ({
          href: '/games/' + g.slug + '/' + a.slug,
          title: a.title,
          description: a.answer,
        })),
    }),
  );
  return (
    <GameHub
      title={g.title}
      href={'/games/' + g.slug}
      description={
        gameLibraries.find((x) => x.slug === g.slug)?.description ?? ''
      }
      sections={sections}
    />
  );
}
