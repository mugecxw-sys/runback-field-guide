import type { Metadata } from 'next';
import { hadesIIPaths } from '@/components/game-wiki/hades-ii-wiki-config';
import { HadesIIToolsPage } from '@/components/game-wiki/hades-ii-section-pages';
import { siteUrl } from '@/lib/repo-guide-pages';

const canonical = siteUrl + hadesIIPaths.tools;
const description =
  'Hades II Tools hub on RUNBACK: download the single-player Sandbox Trainer (Plus 14, v2.1.0) for Windows PC plus run planning guides and Vows, Chaos Trials, Arcana, and Keepsake lookups.';

export const metadata: Metadata = {
  title: 'Hades II Tools, Sandbox Trainer (Plus 14) & Run Planning | RUNBACK',
  description,
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Hades II Tools, Sandbox Trainer (Plus 14) & Run Planning | RUNBACK',
    description,
    type: 'website',
    url: canonical,
    siteName: 'RUNBACK',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hades II Tools, Sandbox Trainer (Plus 14) & Run Planning | RUNBACK',
    description,
  },
};

export default function Page() {
  return <HadesIIToolsPage />;
}
