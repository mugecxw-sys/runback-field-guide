import Link from 'next/link';
import {
  dungeonboundConfig,
  dungeonboundPaths,
  dungeonboundVisibleWikiCategories,
  type DungeonboundSection,
  type DungeonboundWikiCategory,
} from './dungeonbound-config';
import { DungeonboundWikiBrowser } from './dungeonbound-wiki-browser';
import { GameBreadcrumb, GameWikiShell } from './game-wiki';
import styles from './dungeonbound-hub.module.css';

function Guides() {
  return (
    <div className={styles.entries}>
      <section id="inventory-guide">
        <h2>Item System Overview</h2>
        <p>
          Each item occupies a shape on the grid. Placement can change what it
          does, so read the item description when you move gear to fit a new
          piece. Permanent-growth items stop growing after 10 triggers in a
          single battle, and a bow or thrown piece infused with a potion shares
          whichever Ammo pool is larger (arrows or sips).
        </p>
      </section>
      <section id="forge-guide">
        <h2>Forge Guide</h2>
        <p>
          The forge combines two items into one that keeps powers from both.
          Before confirming, check whether the result fits the board position
          your build depends on. As of Patch 1.0.26, both the Mega Forge and
          Co-op Forge also accept potions to infuse the forged item, and
          Alchemists can fuse potions at the Co-op Forge just like at a normal
          forge.
        </p>
      </section>
      <section id="patch-1-0-27">
        <h2>Patch 1.0.26 – 1.0.27 Mechanics &amp; Balance Changes</h2>
        <ol className={styles.steps}>
          <li>
            <strong>Slot Machine (1.0.27):</strong> Spins cost roughly half as
            much and now accept any item, not only weapons.
          </li>
          <li>
            <strong>Statuses (1.0.26):</strong> Poison deals 0.1% of target Max
            HP per stack per 3s tick (up to 10% per tick, doubled from 0.05% /
            5% max). Bleed adds half as much of the last hit per stack.
          </li>
          <li>
            <strong>Items (1.0.26):</strong> Granite Hammer’s bonus Dmg now
            counts all of your Block (gear included) instead of base Block only;
            Hoarder’s Ring and Open Palm Wraps no longer count potions as
            trinkets; permanent-growth items cap at 10 triggers per battle.
          </li>
          <li>
            <strong>Rivals &amp; Hearts (1.0.26):</strong> Climb rivals are now
            matched to the strength of your board rather than floor alone.
            Losing again on the same floor costs only 1 heart until you advance
            to the next floor.
          </li>
          <li>
            <strong>Heroes &amp; Name Tags (1.0.26):</strong> The Kidd, Fallen
            Paladin, Pumpkin Head, Black Knight, Makken, Jerry, Ashigaru, and
            Snuffy gained +10% base HP and Attack; The King and Haru received
            -10% base HP and Attack. Fresh Recruit is unlocked from the start,
            and the rank title Torchbearer was renamed to Lamplighter.
          </li>
        </ol>
      </section>
    </div>
  );
}

function Wiki() {
  return (
    <div className={styles.entries}>
      {dungeonboundVisibleWikiCategories.map(({ kind, label, href, count }) => (
        <section key={kind} id={kind}>
          <h2>
            <Link className={styles.source} href={href}>
              {label}
            </Link>
          </h2>
          <p>{count.toLocaleString('en-US')} entries</p>
        </section>
      ))}
      <section id="forge">
        <h2>Forge</h2>
        <p>
          Fuse two items to carry powers from both into a single piece of gear.
        </p>
      </section>
      <section id="heroes">
        <h2>Heroes</h2>
        <p>
          Heroes have different starting equipment. Read your hero’s starting
          gear before deciding which items to build around.
        </p>
      </section>
    </div>
  );
}

export function DungeonboundWikiCategoryPage({
  category,
}: {
  category: DungeonboundWikiCategory;
}) {
  return (
    <GameWikiShell
      config={dungeonboundConfig}
      activeHref={category.href}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            {
              label: dungeonboundConfig.gameName,
              href: dungeonboundPaths.overview,
            },
            { label: 'Wiki', href: dungeonboundPaths.wiki },
            { label: category.label },
          ]}
        />
      }
    >
      <div className={styles.hub}>
        <div className={styles.panel}>
          <header className={styles.sectionHeading}>
            <h1>{category.label}</h1>
          </header>
          <DungeonboundWikiBrowser key={category.kind} category={category} />
        </div>
      </div>
    </GameWikiShell>
  );
}

function Builds() {
  return (
    <div className={styles.entries}>
      <section id="builds-getting-started">
        <h2>Getting Started</h2>
        <ol className={styles.steps}>
          <li>
            Start with your hero’s gear and pick one effect to build around.
          </li>
          <li>
            Place items that support that effect and check how position changes
            what they do.
          </li>
          <li>
            Consider a forge upgrade when the combined gear helps that plan and
            fits your grid.
          </li>
        </ol>
      </section>
    </div>
  );
}

function Tools() {
  return <p>RUNBACK’s Dungeonbound tools are still in preparation.</p>;
}

const sectionContent = {
  guides: Guides,
  wiki: Wiki,
  builds: Builds,
  tools: Tools,
};

export function DungeonboundSectionPage({
  section,
}: {
  section: DungeonboundSection;
}) {
  const Content = sectionContent[section.slug];

  return (
    <GameWikiShell
      config={dungeonboundConfig}
      activeHref={dungeonboundPaths[section.slug]}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            {
              label: dungeonboundConfig.gameName,
              href: dungeonboundPaths.overview,
            },
            { label: section.label },
          ]}
        />
      }
    >
      <div className={styles.hub}>
        <div className={styles.panel}>
          <header className={styles.sectionHeading}>
            <h1>{section.label}</h1>
            {section.slug !== 'tools' && <p>{section.description}</p>}
          </header>
          <Content />
        </div>
      </div>
    </GameWikiShell>
  );
}
