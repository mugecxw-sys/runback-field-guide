import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { GameWikiArticleLayout } from '@/components/game-wiki/game-wiki';
import { SephiriaWeaponTree } from '@/components/game-wiki/sephiria-weapon-tree';
import { SephiriaDatabaseIndex } from '@/components/game-wiki/sephiria-database-index';
import { SephiriaItemsDatabase } from '@/components/game-wiki/sephiria-items-database';
import { sephiriaWikiConfig } from '@/components/game-wiki/sephiria-config';
import {
  sephiriaArtifacts,
  sephiriaBosses,
  sephiriaCostumes,
  sephiriaGrimoires,
  sephiriaHardModeElements,
  sephiriaTablets,
  sephiriaWeaponUpgrades,
  sephiriaWeapons,
  sephiriaWikiPages,
} from '@/lib/sephiria-wiki-data';
import { chapterOneGuide } from '@/lib/sephiria-chapter-one-guide';
import { chapterTwoGuide } from '@/lib/sephiria-chapter-two-guide';
import { chapterThreeGuide } from '@/lib/sephiria-chapter-three-guide';
import { chapterFourGuide } from '@/lib/sephiria-chapter-four-guide';
import { siteUrl } from '@/lib/repo-guide-pages';

type Props = { params: Promise<{ section: string }> };
const byPath = new Map(sephiriaWikiPages.map((item) => [item.href.split('/').pop()!, item]));
const categories = new Map([
  ['weapons', sephiriaWeapons], ['weapon-upgrades', sephiriaWeaponUpgrades],
  ['artifacts', sephiriaArtifacts], ['tablets', sephiriaTablets],
  ['costumes', sephiriaCostumes], ['bosses', sephiriaBosses],
  ['hard-mode', sephiriaHardModeElements], ['grimoires', sephiriaGrimoires],
]);

export function generateStaticParams() {
  return sephiriaWikiPages.filter((page) => page.group === 'category' || page.group === 'system')
    .map((page) => ({ section: page.href.split('/').pop()! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = byPath.get((await params).section);
  if (!page || (page.group !== 'category' && page.group !== 'system')) return {};
  const title = page.href.endsWith('/weapon-upgrades')
    ? 'Sephiria Weapon Upgrade Tree & Upgrade Paths | RUNBACK'
    : page.href.endsWith('/items')
      ? 'Sephiria Items Database | RUNBACK'
      : `Sephiria ${page.title} | RUNBACK`;
  const description = page.href.endsWith('/weapon-upgrades') ? weaponTreeDescription : page.summary;
  const canonical = `${siteUrl}${page.href}`;
  return { title, description, alternates: { canonical }, openGraph: { title, description, type: 'article', url: canonical, siteName: 'RUNBACK' } };
}

const weaponTreeDescription = 'Explore 157 upgrades across all six weapons, from first to second upgrades, with effects and mechanics for each branch.';

const h2Id = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function Subheading({ children }: { children: string }) {
  return <h2 id={h2Id(children)} className="mt-7 border-t border-[var(--gold-border)]/25 pt-6 font-serif text-2xl font-semibold text-[var(--heading)]">{children}</h2>;
}

function Paragraph({ children }: { children: ReactNode }) {
  return <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--secondary)]">{children}</p>;
}

function SystemPage({ section }: { section: string }) {
  if (section === 'grimoires') return <>
    <Subheading>Grimoire System</Subheading>
    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--text)]"><li>Staff and Grimoires are separate systems.</li><li>Grimoires use active actions.</li><li>MP is involved.</li><li>Relevant stats include Grimoire Damage, Grimoire Haste and MP Cost.</li></ul>
    <Subheading>Related Records</Subheading>
    <Paragraph>Known records connected to Grimoires include Tome of Mimicry, Rylie’s Pocket Watch, Academy Fountain Pen, Standards of Magic and Empty Hilt.</Paragraph>
    <ul className="mt-3 flex flex-wrap gap-2">{[
      ['Tome of Mimicry', '/games/sephiria/wiki/grimoires#tome-of-mimicry'],
      ['Rylie’s Pocket Watch', '/games/sephiria/wiki/artifacts#rylies-pocket-watch'],
      ['Academy Fountain Pen', '/games/sephiria/wiki/artifacts#academy-fountain-pen'],
      ['Standards of Magic', '/games/sephiria/wiki/artifacts#standards-of-magic'],
      ['Empty Hilt', '/games/sephiria/wiki/artifacts#empty-hilt'],
    ].map(([name, href]) => <li key={name} className="border border-[var(--gold-border)]/25 bg-[var(--surface)] px-3 py-2 text-sm text-[var(--heading)]"><a href={href} className="hover:text-[var(--orange-hover)]">{name}</a></li>)}</ul>
  </>;
  if (section === 'hard-mode') return <>
    <Subheading>Hard Mode Overview</Subheading>
    <dl className="mt-3 grid gap-3 sm:grid-cols-2"><div className="border border-[var(--gold-border)]/25 bg-[var(--surface)] p-4"><dt className="text-xs uppercase tracking-wide text-[var(--gold)]">Hard Mode Elements</dt><dd className="mt-2 text-xl font-semibold text-[var(--heading)]">18</dd></div><div className="border border-[var(--gold-border)]/25 bg-[var(--surface)] p-4"><dt className="text-xs uppercase tracking-wide text-[var(--gold)]">Maximum Hard Mode Level</dt><dd className="mt-2 text-xl font-semibold text-[var(--heading)]">60</dd></div></dl>
    <Subheading>Named Elements</Subheading>
    <Paragraph>Hard Mode has 18 elements in total and a maximum level of 60. The reference below currently covers 6 named elements.</Paragraph>
    <SephiriaDatabaseIndex title="Hard Mode Elements" entries={sephiriaHardModeElements} countLabel="entries" showPatchHistory={false} />
  </>;
  if (section === 'mystic-pot') return <>
    <Subheading>Conversion Rules</Subheading>
    <Paragraph>The Mystic Pot lets you trade unwanted Artifacts during a run instead of leaving dead weight in your inventory or Side Bag. It supports two exchange modes depending on how many Artifacts you feed into it:</Paragraph>
    <div className="mt-4 grid gap-3 sm:grid-cols-2"><div className="border border-[var(--gold-border)]/25 bg-[var(--surface)] p-5"><p className="font-semibold text-[var(--heading)]">1 Artifact</p><p className="mt-2 text-sm leading-6 text-[var(--secondary)]">→ Different Artifact of the same rarity</p></div><div className="border border-[var(--gold-border)]/25 bg-[var(--surface)] p-5"><p className="font-semibold text-[var(--heading)]">2 Artifacts</p><p className="mt-2 text-sm leading-6 text-[var(--secondary)]">→ 1 Artifact of higher rarity</p></div></div>
    <Subheading>How to Use It Effectively</Subheading>
    <Paragraph>Single-Artifact swaps are useful when you already hold the rarity tier you want—such as Common, Advanced, Rare, or Legendary—but the rolled Artifact does not match your weapon branch or combo tags. Two-Artifact trades consolidate spare drops into a higher-rarity piece while freeing a bag slot for Tablets or core Artifacts.</Paragraph>
    <Subheading>After Use</Subheading>
    <Paragraph>The Mystic Pot appears visibly broken once all of its uses in that encounter are consumed, signaling that no further Artifact conversions can be performed there. Browse the <a href="/games/sephiria/wiki/artifacts" className="text-[var(--orange-hover)] underline underline-offset-4">Artifacts index</a> and <a href="/games/sephiria/wiki/items" className="text-[var(--orange-hover)] underline underline-offset-4">Items database</a> to compare rarity pools before trading.</Paragraph>
  </>;
  if (section === 'side-bag') return <>
    <Subheading>Storage</Subheading>
    <Paragraph>The Side Bag provides reserve storage outside your active six-column main inventory grid. Items placed inside the Side Bag are completely inactive: they do not grant stats, trigger Artifact effects, contribute to combo thresholds, or receive Tablet adjacency bonuses until you move them back into an active bag slot.</Paragraph>
    <Subheading>When to Park Items in the Side Bag</Subheading>
    <Paragraph>Because Sephiria builds revolve around grid geometry and Tablet patterns, holding situational or future-combo Artifacts in the Side Bag keeps your active layout clean. You can stash extra Artifacts for a later <a href="/games/sephiria/wiki/mystic-pot" className="text-[var(--orange-hover)] underline underline-offset-4">Mystic Pot</a> trade or hold combo pieces until supporting Tablets arrive. Use the <a href="/games/sephiria/tools/bag-planner" className="text-[var(--orange-hover)] underline underline-offset-4">Bag &amp; Tablet Planner</a> to map active slots before rearranging your bag.</Paragraph>
    <Subheading>Unlock</Subheading>
    <Paragraph>The Side Bag is unlocked permanently through the <a href="/games/sephiria/wiki/destiny-inscription" className="text-[var(--orange-hover)] underline underline-offset-4">Destiny Inscription</a> progression system.</Paragraph>
  </>;
  if (section === 'destiny-inscription') return <>
    <Subheading>Overview</Subheading>
    <Paragraph>Destiny Inscription is Sephiria&apos;s permanent meta-progression unlock system between runs. Rather than starting with every weapon and inventory feature open immediately, key equipment branches and bag utilities are gated behind Destiny Inscription milestones and quests.</Paragraph>
    <Subheading>Confirmed Unlocks</Subheading>
    <Paragraph>Verified progression records in the current build connect Destiny Inscription directly to the following unlocks:</Paragraph>
    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--text)]">
      {sephiriaWeapons.filter((weapon) => weapon.unlockCurrent).map((weapon) => (
        <li key={weapon.id}><strong>{weapon.name}:</strong> {weapon.unlockCurrent} ({weapon.weaponRole})</li>
      ))}
      <li><strong>Side Bag:</strong> Unlocked through Destiny Inscription to store inactive reserve items outside the main bag grid.</li>
    </ul>
    <Subheading>Connection</Subheading>
    <Paragraph>See the <a href="/games/sephiria/wiki/weapons" className="text-[var(--orange-hover)] underline underline-offset-4">Weapons reference</a> for each unlocked weapon&apos;s Special Attack mechanics and upgrade branches, and the <a href="/games/sephiria/wiki/side-bag" className="text-[var(--orange-hover)] underline underline-offset-4">Side Bag page</a> for inactive storage rules.</Paragraph>
  </>;
  if (section === 'training-grounds') return <>
    <Subheading>Access</Subheading>
    <Paragraph>Enter the Training Grounds through its hub entrance between runs to test unlocked items, weapons, and equipment setups in a controlled environment without risking an active chapter attempt.</Paragraph>
    <Subheading>Testing Items</Subheading>
    <Paragraph>Inside the Training Grounds, open your inventory to pull out and equip items that have already been unlocked on your save file. Items you have not unlocked yet will not be available to spawn, so progression unlocks directly expand what you can lab.</Paragraph>
    <Subheading>Planning Setups</Subheading>
    <Paragraph>Pairing the Training Grounds with the <a href="/games/sephiria/tools/bag-planner" className="text-[var(--orange-hover)] underline underline-offset-4">Bag &amp; Tablet Planner</a> and <a href="/games/sephiria/builds/fundamentals" className="text-[var(--orange-hover)] underline underline-offset-4">Build Fundamentals</a> makes it much easier to verify how Tablet directional bonuses, Artifact restrictions, and weapon Special Attacks behave in practice.</Paragraph>
  </>;
  if (section === 'chapters') {
    const chapterGuides = [chapterOneGuide, chapterTwoGuide, chapterThreeGuide, chapterFourGuide];
    return <>
      <Subheading>Chapter Count</Subheading>
      <Paragraph>Sephiria&apos;s campaign spans 6 story chapters in total. Each chapter advances run objectives, boss encounters, and progression systems across multi-floor stages.</Paragraph>
      <Subheading>Chapter Walkthroughs</Subheading>
      <Paragraph>RUNBACK maintains step-by-step walkthroughs for the first four campaign chapters, including recorded clears, boss patterns, and quest objectives:</Paragraph>
      <ul className="mt-3 space-y-2 pl-5 list-disc text-sm leading-6 text-[var(--text)]">
        {chapterGuides.map((guide) => (
          <li key={guide.href}><a href={guide.href} className="font-semibold text-[var(--orange-hover)] underline underline-offset-4">{guide.title}</a> — {guide.description}</li>
        ))}
      </ul>
      <Subheading>Bosses by Chapter</Subheading>
      <Paragraph>Named bosses documented across chapters in the <a href="/games/sephiria/wiki/bosses" className="text-[var(--orange-hover)] underline underline-offset-4">Bosses reference</a> include:</Paragraph>
      <ul className="mt-3 space-y-2 pl-5 list-disc text-sm leading-6 text-[var(--text)]">
        {[1, 2, 3, 4, 5, 6].map((chapterNum) => {
          const matching = sephiriaBosses.filter((boss) => boss.bossChapters?.includes(chapterNum));
          return matching.length > 0 ? (
            <li key={chapterNum}><strong>Chapter {chapterNum}:</strong> {matching.map((boss) => boss.name).join(', ')}</li>
          ) : null;
        })}
      </ul>
      <Subheading>Chapter 6</Subheading>
      <Paragraph>Chapter 6 is the final story chapter. It includes 2 bosses, 1 miniboss, 3 BGM tracks, 3 achievements, and the story ending.</Paragraph>
    </>;
  }
  return null;
}

function CategoryPage({ section }: { section: string }) {
  if (section === 'weapon-upgrades') return <SephiriaWeaponTree />;
  if (section === 'items') return <SephiriaItemsDatabase />;
  const entries = categories.get(section);
  if (!entries) return <SystemPage section={section} />;
  const pageTitle: Record<string, string> = {
    weapons: 'Weapon Index', 'weapon-upgrades': 'Weapon Upgrade Tree', items: 'Browse Items', artifacts: 'Artifact Index',
    tablets: 'Tablet Index', costumes: 'Costume Index', bosses: 'Boss & Miniboss Index',
    'hard-mode': 'Named Elements', grimoires: 'Grimoire Reference',
  };
  return <>
    {section === 'hard-mode' && <><Subheading>Hard Mode Overview</Subheading><Paragraph>Hard Mode has 18 elements in total and a maximum level of 60. The reference below currently covers 6 named elements.</Paragraph></>}
    {section === 'grimoires' && <Paragraph>A reference to Grimoire actions, relevant stats and selected related records.</Paragraph>}
    <SephiriaDatabaseIndex title={pageTitle[section]} entries={entries.map((entry) => ({ ...entry, patchHistory: [] }))} relationEntries={section === 'weapons' ? sephiriaWeaponUpgrades.map((entry) => ({ ...entry, patchHistory: [] })) : section === 'weapon-upgrades' ? sephiriaWeapons : []} filterTypes={section === 'bosses'} showPatchHistory={false} countLabel={section === 'grimoires' ? 'entry' : section !== 'weapons' ? 'entries' : undefined} />
    {section === 'grimoires' && <>
      <Subheading>Grimoire System</Subheading><Paragraph>Staff and Grimoires are separate systems. Grimoires use active actions, MP is involved, and relevant stats include Grimoire Damage, Grimoire Haste and MP Cost.</Paragraph>
      <Subheading>Related Records</Subheading><Paragraph>Known related records: Tome of Mimicry, Rylie’s Pocket Watch, Academy Fountain Pen, Standards of Magic and Empty Hilt.</Paragraph>
      <ul className="mt-3 flex flex-wrap gap-2">{[
        ['Tome of Mimicry', '/games/sephiria/wiki/grimoires#tome-of-mimicry'],
        ['Rylie’s Pocket Watch', '/games/sephiria/wiki/artifacts#rylies-pocket-watch'],
        ['Academy Fountain Pen', '/games/sephiria/wiki/artifacts#academy-fountain-pen'],
        ['Standards of Magic', '/games/sephiria/wiki/artifacts#standards-of-magic'],
        ['Empty Hilt', '/games/sephiria/wiki/artifacts#empty-hilt'],
      ].map(([name, href]) => <li key={name} className="border border-[var(--gold-border)]/25 bg-[var(--surface)] px-3 py-2 text-sm text-[var(--heading)]"><a href={href} className="hover:text-[var(--orange-hover)]">{name}</a></li>)}</ul>
    </>}
  </>;
}

function tocFor(section: string) {
  const databaseTitles: Record<string, string> = {
    weapons: 'Weapon Index', 'weapon-upgrades': 'Weapon Upgrade Tree', artifacts: 'Artifact Index',
    tablets: 'Tablet Index', costumes: 'Costume Index', bosses: 'Boss & Miniboss Index',
  };
  if (databaseTitles[section]) return [databaseTitles[section]];
  if (section === 'hard-mode') return ['Hard Mode Overview', 'Named Elements'];
  if (section === 'grimoires') return ['Grimoire Reference', 'Grimoire System', 'Related Records'];
  if (section === 'mystic-pot') return ['Conversion Rules', 'How to Use It Effectively', 'After Use'];
  if (section === 'side-bag') return ['Storage', 'When to Park Items in the Side Bag', 'Unlock'];
  if (section === 'destiny-inscription') return ['Overview', 'Confirmed Unlocks', 'Connection'];
  if (section === 'training-grounds') return ['Access', 'Testing Items', 'Planning Setups'];
  if (section === 'chapters') return ['Chapter Count', 'Chapter Walkthroughs', 'Bosses by Chapter', 'Chapter 6'];
  return [];
}

export default async function SephiriaWikiSectionPage({ params }: Props) {
  const section = (await params).section;
  const page = byPath.get(section);
  if (!page || (page.group !== 'category' && page.group !== 'system')) notFound();
  const title = section === 'weapon-upgrades'
    ? 'Sephiria Weapon Upgrade Tree'
    : section === 'items'
      ? 'Sephiria Items Database'
      : `Sephiria ${page.title}`;
  const description = section === 'weapon-upgrades' ? weaponTreeDescription : page.summary;
  const url = `${siteUrl}${page.href}`;
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', headline: title, description, datePublished: page.publishedAt, author: { '@type': 'Organization', name: 'RUNBACK' }, publisher: { '@type': 'Organization', name: 'RUNBACK' }, mainEntityOfPage: url, url },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Sephiria', item: `${siteUrl}/games/sephiria` },
      { '@type': 'ListItem', position: 3, name: 'Wiki', item: `${siteUrl}/games/sephiria/wiki` },
      { '@type': 'ListItem', position: 4, name: page.title, item: url },
    ] },
  ] };
  const isSystem = page.group === 'system';
  return <GameWikiArticleLayout config={sephiriaWikiConfig} activeHref={page.href} title={title} description={description} toc={tocFor(section)} schema={schema} label="Wiki" labelTone="neutral" footerNote="">
    <div className="game-wiki-markdown mt-6 min-w-0 overflow-wrap-anywhere">
      {isSystem ? <SystemPage section={section} /> : <CategoryPage section={section} />}
    </div>
  </GameWikiArticleLayout>;
}
