import type { Metadata } from 'next';
import { BrotatoBuildTemplate } from '@/components/game-wiki/brotato-build-template';
import {
  getBrotatoBuild,
  getOtherBrotatoBuilds,
} from '@/lib/brotato-builds-data';
import { siteUrl } from '@/lib/repo-guide-pages';

const data = getBrotatoBuild('apprentice')!;

export const metadata: Metadata = {
  title: `${data.title} | RUNBACK`,
  description: data.description,
  alternates: { canonical: siteUrl + data.href },
  openGraph: {
    title: data.title,
    description: data.description,
    type: 'article',
    url: siteUrl + data.href,
    publishedTime: data.publishedAt,
  },
  twitter: { card: 'summary', title: data.title, description: data.description },
};

export default function ApprenticeBuildPage() {
  return (
    <BrotatoBuildTemplate
      data={data}
      otherBuilds={getOtherBrotatoBuilds(data.slug)}
    />
  );
}
