import type { Metadata } from 'next';
import { GlobalSearch } from '@/components/global-search';
import { SiteFooterLinks } from '@/components/site-footer-links';
export const metadata: Metadata = {
  title: 'Search Game Guides | RUNBACK',
  description:
    'Search every RUNBACK game, boss, build, item, map, unlock and guide.',
  robots: { index: false, follow: true },
  alternates: { canonical: '/search' },
};
type Props = { searchParams: Promise<{ q?: string }> };
export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-5 py-10 text-[var(--text)]">
      <h1 className="text-4xl font-semibold">Find your next answer</h1>
      <GlobalSearch initialQuery={q} />
      <SiteFooterLinks />
    </main>
  );
}
