import type { Metadata } from 'next';
import Image from 'next/image';
import { siteUrl } from '@/lib/repo-guide-pages';
import { GameWikiArticleLayout } from '@/components/game-wiki/game-wiki';
import { WikiDataBlock, WikiEntityCard, WikiEntitySection } from '@/components/game-wiki/database-ui';
import { wanderburgWikiConfig } from '@/components/game-wiki/wanderburg-config';

const href = '/games/wanderburg/wiki/vehicles';
const h1 = 'Wanderburg Vehicles Wiki (0.9.14)';
const title = 'Wanderburg Vehicles Wiki (0.9.14): All 3 Vehicles, Stats & Slots';
const description = 'Wanderburg Vehicles reference for Early Access 0.9.14, covering all 3 current Vehicles with their Module slots, mechanics, stats and in-game screenshots.';
const publishedAt = '2026-09-25T00:00:00.000Z';
const modifiedAt = publishedAt;

export const metadata: Metadata = {
  title: `${title} | RUNBACK`,
  description,
  alternates: { canonical: siteUrl + href },
  openGraph: { title, description, type: 'article', url: siteUrl + href, publishedTime: publishedAt, modifiedTime: modifiedAt },
  twitter: { card: 'summary', title, description },
};

type Slot = { position: 'Side' | 'Top' | 'Front' | 'Back'; count: number };
type Vehicle = {
  name: string;
  file: string;
  width: number;
  height: number;
  slots: Slot[];
  characteristic: string;
  description: string;
  use: string;
};

const vehicles: Vehicle[] = [
  {
    name: 'Spiderburg', file: 'spiderburg', width: 630, height: 1015,
    slots: [{ position: 'Top', count: 2 }, { position: 'Front', count: 1 }, { position: 'Back', count: 1 }],
    characteristic: 'Agile legged vehicle with terrain-related advantages',
    description: 'An agile vehicle on legs. Its legs stomp enemies, and it is immune to terrain effects like water.',
    use: 'Its two Top slots allow a layout with multiple Top Modules, alongside one Front and one Back Module.',
  },
  {
    name: 'Tankenburg', file: 'tankenburg', width: 643, height: 1015,
    slots: [{ position: 'Side', count: 1 }, { position: 'Top', count: 1 }, { position: 'Front', count: 2 }],
    characteristic: 'A lot of armor, but slow to turn and accelerate',
    description: 'Tankenburg has a lot of armor, but is slow to turn and accelerate.',
    use: 'Its two Front slots allow a layout with multiple Front Modules.',
  },
  {
    name: 'Wanderturm', file: 'wanderturm', width: 634, height: 1012,
    slots: [{ position: 'Side', count: 1 }, { position: 'Top', count: 1 }, { position: 'Front', count: 1 }, { position: 'Back', count: 1 }],
    characteristic: 'Reliable classic and a good all-rounder',
    description: 'Wanderturm is the reliable classic, a good all-rounder.',
    use: 'It has one slot in each position: Side, Top, Front and Back.',
  },
];

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const toc = ['Vehicle Database', 'Vehicle Details', ...vehicles.map((vehicle) => vehicle.name)];

if (vehicles.length !== 3 || new Set(vehicles.map((vehicle) => vehicle.name)).size !== 3) {
  throw new Error('Vehicle roster must contain exactly three unique entries');
}

function vehicleImage(vehicle: Vehicle) {
  return {
    src: `/images/games/wanderburg/vehicles/${vehicle.file}.webp`,
    alt: `Wanderburg Early Access 0.9.14 ${vehicle.name} vehicle`,
  };
}

function slotSummary(vehicle: Vehicle) {
  return vehicle.slots.map(({ position, count }) => `${count} ${position}`).join(' · ');
}

function VehicleDatabase() {
  return (
    <>
      <p className="mt-6 leading-7 text-[var(--body)]">This page covers the 3 Vehicles available in Wanderburg Early Access 0.9.14, including their Module slots, core mechanics and current in-game characteristics.</p>
      <section id="vehicle-database" aria-labelledby="vehicle-database-title" className="mt-8 scroll-mt-24 border border-[var(--gold-border)]/30 bg-[var(--surface)] p-4 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold-label)]">VEHICLE DATABASE</p>
        <h2 id="vehicle-database-title" className="mt-2 font-serif text-2xl font-semibold text-[var(--heading)] sm:text-3xl">Vehicle Database</h2>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="border border-[var(--gold-border)]/35 px-3 py-1.5 text-[var(--heading)]">{vehicles.length} Vehicles</span>
          <span className="border border-[var(--gold-border)]/35 px-3 py-1.5 text-[var(--heading)]">Early Access 0.9.14</span>
        </div>
        <figure className="mt-6 max-w-[954px] border border-[var(--neutral-edge)]/10 bg-[var(--surface)] p-3">
          <Image
            src="/images/games/wanderburg/vehicles/vehicles-list-0.9.14.webp"
            alt="Wanderburg 0.9.14 Vehicle selection showing Spiderburg, Tankenburg and Wanderturm"
            width={954}
            height={226}
            className="h-auto max-w-full"
          />
          <figcaption className="mt-3 text-xs leading-5 text-[var(--muted)]">All 3 Vehicles available in Wanderburg Early Access 0.9.14.</figcaption>
        </figure>
      </section>
      <div className="mt-5 grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {vehicles.map((vehicle) => <WikiEntityCard key={vehicle.name} href={`#${slugify(vehicle.name)}`} name={vehicle.name} category="Vehicle" summary={slotSummary(vehicle)} image={vehicleImage(vehicle)} />)}
      </div>
      <section id="vehicle-details" aria-labelledby="vehicle-details-title" className="mt-12">
        <h2 id="vehicle-details-title" className="scroll-mt-24 font-serif text-3xl font-semibold text-[var(--heading)]">Vehicle Details</h2>
        <div className="mt-5">
          {vehicles.map((vehicle) => <WikiEntitySection key={vehicle.name} id={slugify(vehicle.name)} name={vehicle.name} category="Vehicle" image={vehicleImage(vehicle)}>
            <WikiDataBlock title="Module Slots" rows={vehicle.slots.map(({ position, count }) => ({ label: position, value: count }))} />
            <WikiDataBlock title="Vehicle" rows={[{ label: 'Characteristic', value: vehicle.characteristic }]} />
            <p className="leading-7 text-[var(--body)]">{vehicle.description}</p>
            <p className="leading-7 text-[var(--body)]">{vehicle.use}</p>
            <a href="#vehicle-database" className="inline-block text-xs font-semibold text-[var(--orange-hover)] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange-text)]">Back to Vehicle Database ↑</a>
          </WikiEntitySection>)}
        </div>
      </section>
    </>
  );
}

export default function WanderburgVehicles() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article', headline: h1, description, datePublished: publishedAt, dateModified: modifiedAt,
        inLanguage: 'en', mainEntityOfPage: siteUrl + href,
        author: { '@type': 'Organization', name: 'RUNBACK', url: siteUrl + '/about' },
        publisher: { '@type': 'Organization', '@id': siteUrl + '/#organization', name: 'RUNBACK', url: siteUrl },
      },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Wanderburg', item: siteUrl + '/games/wanderburg' },
        { '@type': 'ListItem', position: 3, name: h1, item: siteUrl + href },
      ] },
    ],
  };

  return (
    <GameWikiArticleLayout
      config={{ ...wanderburgWikiConfig, officialHref: undefined }}
      activeHref={href}
      title={h1}
      description={description}
      label="Vehicle Database"
      labelTone="neutral"
      footerNote=""
      toc={toc}
      schema={schema}
    >
      <VehicleDatabase />
    </GameWikiArticleLayout>
  );
}
