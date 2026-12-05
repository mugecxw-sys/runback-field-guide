import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  dungeonboundPaths,
  dungeonboundSections,
} from '@/components/game-wiki/dungeonbound-config';
import { DungeonboundSectionPage } from '@/components/game-wiki/dungeonbound-section';

type Props = { params: Promise<{ section: string }> };

export function generateStaticParams() {
  return dungeonboundSections.map(({ slug }) => ({ section: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  const current = dungeonboundSections.find(({ slug }) => slug === section);
  if (!current) return {};

  return {
    title: `Dungeonbound ${current.label} | RUNBACK`,
    description: current.description,
    alternates: { canonical: dungeonboundPaths[current.slug] },
    robots:
      current.slug === 'wiki'
        ? { index: true, follow: true }
        : { index: false, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const { section } = await params;
  const current = dungeonboundSections.find(({ slug }) => slug === section);
  if (!current) notFound();

  return <DungeonboundSectionPage section={current} />;
}
