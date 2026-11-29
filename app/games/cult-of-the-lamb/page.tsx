import type { Metadata } from 'next';
import { CultOfTheLambHub } from '@/components/game-wiki/cult-of-the-lamb-hub';
import { siteUrl } from '@/lib/repo-guide-pages';

const TITLE = 'Cult of the Lamb Guides & Wiki';
const DESCRIPTION =
  'Cult of the Lamb guides plus a source-backed database: followers, rituals, base building, resources and Woolhaven, checked against game version 1.5.26.1059.';

export const metadata: Metadata = {
  title: `${TITLE} | RUNBACK`,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/games/cult-of-the-lamb` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: `${siteUrl}/games/cult-of-the-lamb`,
    siteName: 'RUNBACK',
  },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
};

export default function CultOfTheLambHubPage() {
  return <CultOfTheLambHub />;
}
