import type { Metadata } from 'next';
import { BrotatoGuidesPage } from '@/components/game-wiki/brotato-section-pages';
import { brotatoPaths } from '@/components/game-wiki/brotato-config';
import { siteUrl } from '@/lib/repo-guide-pages';

const title = 'Brotato Guides: Builds, Luck, Enemies, and Endless Mode | RUNBACK';
const description =
  'Browse all published Brotato guides by category: tested character builds, Luck mechanics, enemy threats, Wiki route map, and Endless mode.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}${brotatoPaths.guides}` },
  openGraph: {
    title,
    description,
    type: 'website',
    url: `${siteUrl}${brotatoPaths.guides}`,
    siteName: 'RUNBACK',
  },
  twitter: { card: 'summary', title, description },
};

export default function BrotatoGuidesRoute() {
  return <BrotatoGuidesPage />;
}
