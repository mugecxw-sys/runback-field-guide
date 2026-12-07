import type { Metadata } from 'next';
import { BrotatoBuildsIndexPage } from '@/components/game-wiki/brotato-build-template';
import { brotatoPaths } from '@/components/game-wiki/brotato-config';
import {
  brotatoBuilds,
  brotatoBuildsComparisonTable,
} from '@/lib/brotato-builds-data';
import { siteUrl } from '@/lib/repo-guide-pages';

const title = 'Brotato Builds: All 74 Character & Weapon Guides | RUNBACK';
const description =
  'Complete Danger 5 and Nightmare build guides for all 74 Brotato characters in Patch 1.2.0.6: core weapons, key items, stat priorities, wave steps, and tested runs.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: siteUrl + brotatoPaths.builds },
  openGraph: {
    title,
    description,
    type: 'website',
    url: siteUrl + brotatoPaths.builds,
    siteName: 'RUNBACK',
  },
  twitter: { card: 'summary', title, description },
};

export default function BrotatoBuildsPage() {
  return (
    <BrotatoBuildsIndexPage
      builds={brotatoBuilds}
      summaryTable={brotatoBuildsComparisonTable}
    />
  );
}
