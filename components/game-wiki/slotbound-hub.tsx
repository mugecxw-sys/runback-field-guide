import Image from 'next/image';
import {
  BookOpen,
  ChevronRight,
  Crown,
  Dices,
  Infinity as InfinityIcon,
  Swords,
} from 'lucide-react';
import { siteUrl } from '@/lib/repo-guide-pages';
import { GameWikiShell } from './game-wiki';
import {
  slotbound,
  slotboundConfig,
  slotboundData,
  slotboundIcon,
  slotboundPaths,
  slotboundStages,
  slotboundWikiCategories,
} from './slotbound-config';
import styles from './slotbound-hub.module.css';

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    {
      '@type': 'ListItem',
      position: 2,
      name: slotbound.title,
      item: siteUrl + slotboundConfig.hubHref,
    },
  ],
};

/** Class symbols on the base reel (class_symbols table) and their per-cell weight. */
const symbols = {
  W: { name: 'Warrior', icon: 'png-08a920dee084ff7883537ff0', weight: 20 },
  A: { name: 'Archer', icon: 'png-f6bf5da646bc8f8c41e757bc', weight: 20 },
  S: { name: 'Spear', icon: 'png-bd10fd86f7892c70877ad374', weight: 20 },
  M: { name: 'Mage', icon: 'png-a752e83c38d5ab859658958d', weight: 15 },
  H: { name: 'Cavalry', icon: 'png-85a2527d4bc1086b241a3097', weight: 15 },
  D: { name: 'Duelist', icon: 'png-068b485e4caf608d39699b4b', weight: 10 },
} as const;

type SymbolId = keyof typeof symbols;

/** Illustrative board: the middle row is a winning line. */
const board: SymbolId[][] = [
  ['A', 'M', 'S'],
  ['W', 'W', 'W'],
  ['H', 'D', 'A'],
];

const count = (kind: string) =>
  slotboundWikiCategories.find((category) => category.kind === kind)?.count ?? 0;

const wikiHref = (kind: string) => `${slotboundPaths.wiki}/${kind}`;

const topics = [
  {
    kind: 'units',
    title: 'Units',
    icon: 'png-3a3ddd8431ab050d62a96940',
    description: 'Every summonable unit, its class, upgrade line, and skill.',
  },
  {
    kind: 'enemies',
    title: 'Enemies',
    icon: 'png-505515a8ee871fc07989a6e7',
    description: 'Spawn HP, attack, and attack period for every enemy and boss.',
  },
  {
    kind: 'skills',
    title: 'Skills',
    icon: 'png-7781880d8476872c3f527023',
    description: 'Multipliers, cooldowns, and target counts from the client.',
  },
  {
    kind: 'items',
    title: 'Items',
    icon: 'png-b9ee795b6526f7e8b4708423',
    description: 'Shop items by grade, with the waves where each grade appears.',
  },
];

type Boss = { name: string; icon: string; note?: string };

/** Final wave of each difficulty (campaign_wave_variants). */
const stageBosses: Record<number, [Boss, Boss, Boss]> = {
  1: [
    { name: 'Grimwolf Orc', icon: 'png-5da98c35c950a37b780ebfb2' },
    { name: 'Howl Orc', icon: 'png-a10d96dfd18971635d37a9aa' },
    { name: 'Orc Arch Shaman', icon: 'png-a1841ae4b7f26b45b0cdc4ee' },
  ],
  2: [
    { name: 'Beholder', icon: 'png-c826a612079e29ae7f76f58c' },
    { name: 'Venom Maw', icon: 'png-b80c51fa5d8963d00400fc42' },
    { name: 'Cave Basilisk', icon: 'png-d9e759280dba2f81e0d58d1c' },
  ],
  3: [
    { name: 'Dunefang', icon: 'png-046d0ea415435b7b57663852', note: '+ Dust Hyena' },
    { name: 'Bloodtail', icon: 'png-2209a850c84039cefcc8de83', note: '+ Dust Hyena' },
    { name: 'Wasteland Piper', icon: 'png-d8862d9bf27cab7a252e9261' },
  ],
  4: [
    { name: 'Dragonkin Shaman', icon: 'png-761c0af9a6cdea5be8c61c97' },
    { name: 'Spine Tyrant', icon: 'png-a019262b445b35bfd6960628' },
    { name: 'Razorscale Elder', icon: 'png-8847a1d13634a347ca3fbb9b' },
  ],
  5: [
    { name: 'Dark Lord', icon: 'png-9da3be0098dad1d60434f55c' },
    { name: 'Skeleton Dragon', icon: 'png-22b40c0e31e8fb2a850a21d8' },
    { name: 'Doom Dragon', icon: 'png-e818182e6f3245114ea5205b' },
  ],
  6: [
    { name: 'Twin Star Lords', icon: 'png-d19a0748309e8482aa1a828a', note: 'one per lane' },
    { name: 'Star Judge', icon: 'png-05ee5e997486078e92f54f7d', note: 'center lane' },
    { name: 'Cosmic Sovereign', icon: 'png-505515a8ee871fc07989a6e7', note: 'center lane' },
  ],
};

const featuredWikiLinks = [
  {
    href: wikiHref('fate-stones'),
    label: 'Fate Stones',
    icon: 'png-9008058f92c67ef8947aa859',
    description:
      'All 15 Fate Stones with compiled grade roll odds and linked quest counts.',
  },
  {
    href: wikiHref('cores'),
    label: 'Cores',
    icon: 'png-6a3066b672d880c7bd00904e',
    description:
      'All 48 run-modifying Cores by rarity tier and trigger cadence.',
  },
  {
    href: wikiHref('imprints'),
    label: 'Imprints & Awakening',
    icon: 'png-7ecfd129ae7e91671691c265',
    description:
      'Browse 33 unit Imprints and 177 active Patch 1.0.4 Awakening Effects.',
  },
];

const systems = [
  { kind: 'cores', title: 'Cores', icon: 'png-6a3066b672d880c7bd00904e' },
  { kind: 'fate-stones', title: 'Fate Stones', icon: 'png-9008058f92c67ef8947aa859' },
  { kind: 'imprints', title: 'Imprints' },
  { kind: 'traits', title: 'Traits' },
];

const factionIcons = [
  ['Abyss', 'png-e8a622738ebfe49af537bcc7'],
  ['Arcane', 'png-526d962865e4fa32c0484279'],
  ['Celestial', 'png-6bc38123cc7b7a04028d1e2b'],
  ['Empire', 'png-e8c6ea20bad970e20f1a20a0'],
  ['Engineer', 'png-0b5e925c523b13dea4f5b3e9'],
  ['Forest', 'png-b36ebfc17f367fcd3c8e411f'],
  ['Holy', 'png-091ebc84ad447c2ab369f717'],
  ['Outlaw', 'png-b0a4c776e0ad9399c292e2c9'],
  ['Tribe', 'png-5ea2de3a50bfe833fc68f7bc'],
  ['Undead', 'png-20287d1fd69b49964d88a886'],
] as const;

function Sprite({
  icon,
  size,
  alt = '',
  className,
}: {
  icon: string;
  size: number;
  alt?: string;
  className?: string;
}) {
  return (
    <Image
      src={slotboundIcon(icon)}
      alt={alt}
      width={size}
      height={size}
      unoptimized
      className={[styles.sprite, className].filter(Boolean).join(' ')}
    />
  );
}

function Reel() {
  return (
    <figure className={styles.reel} aria-label="Example 3 by 3 board with a winning middle row">
      <div className={styles.reelGrid}>
        {board.flatMap((row, r) =>
          row.map((id, c) => (
            <span
              key={`${r}-${c}`}
              className={r === 1 ? `${styles.cell} ${styles.cellWin}` : styles.cell}
            >
              <Sprite icon={symbols[id].icon} size={40} alt={symbols[id].name} />
            </span>
          )),
        )}
        <span className={styles.winLine} aria-hidden="true" />
      </div>
      <figcaption>
        <span>8 lines</span>
        <span>3 rows · 3 columns · 2 diagonals</span>
      </figcaption>
    </figure>
  );
}

export function SlotboundHub() {
  return (
    <GameWikiShell config={slotboundConfig} activeHref={slotboundConfig.hubHref}>
      <div className={styles.hub}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c'),
          }}
        />

        <header id="overview" className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              Wiki &amp; Guides · Patch {slotboundData.version} hotfix {slotboundData.hotfix}
            </p>
            <h1>Slotbound</h1>
            <p className={styles.lede}>
              A slot-machine roguelike autobattler. Spin a 3×3 board, turn
              winning lines into units, and hold the lanes through six stages and
              Endless.
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href={`${slotboundPaths.guides}/beginner-guide`}>
                Beginner Guide <ChevronRight aria-hidden="true" size={15} />
              </a>
              <a href={`${slotboundPaths.guides}/tier-list`}>
                Tier List <ChevronRight aria-hidden="true" size={15} />
              </a>
              <a href={slotboundPaths.builds}>
                Meta Builds <ChevronRight aria-hidden="true" size={15} />
              </a>
              <a href={slotboundPaths.guides}>
                All Guides <ChevronRight aria-hidden="true" size={15} />
              </a>
            </div>
            <dl className={styles.facts}>
              <div>
                <dt>Natural line win</dt>
                <dd>22.74%</dd>
              </div>
              <div>
                <dt>Campaign waves</dt>
                <dd>360</dd>
              </div>
              <div>
                <dt>Wiki entries</dt>
                <dd>{slotboundWikiCategories.reduce((sum, c) => sum + c.count, 0)}</dd>
              </div>
            </dl>
          </div>
          <Reel />
        </header>

        <nav className={styles.topics} aria-label="Slotbound databases">
          {topics.map(({ kind, title, icon, description }) => (
            <a key={kind} href={wikiHref(kind)} className={styles.topic}>
              <span className={styles.topicArt}>
                <Sprite icon={icon} size={48} />
              </span>
              <span className={styles.topicCopy}>
                <span className={styles.topicHead}>
                  <strong>{title}</strong>
                  <span className={styles.num}>{count(kind)}</span>
                </span>
                <span>{description}</span>
              </span>
              <ChevronRight aria-hidden="true" size={14} />
            </a>
          ))}
        </nav>

        <div className={styles.spread}>
          <section className={styles.panel} aria-labelledby="slotbound-run">
            <h2 id="slotbound-run">
              <Swords aria-hidden="true" />
              How a Run Works
            </h2>
            <ol className={styles.steps}>
              <li>
                <strong>Spin the board.</strong> Each cell rolls one of six class
                symbols. Lines pay across rows, columns, and both diagonals.
              </li>
              <li>
                <strong>Winning lines summon units.</strong> A Fate Stone rolls the
                grade of every winning line on its own.
              </li>
              <li>
                <strong>Shop between waves.</strong> Buy items by grade and pick
                Cores that change how the board pays.
              </li>
              <li>
                <strong>Hold the lanes.</strong> The last wave of each difficulty is
                a boss wave.
              </li>
            </ol>
            <ul className={styles.modes}>
              <li>
                <Crown aria-hidden="true" size={17} />
                <span>
                  <strong>Campaign</strong>
                  6 stages · Easy 10 / Normal 20 / Hard 30 waves
                </span>
              </li>
              <li>
                <InfinityIcon aria-hidden="true" size={17} />
                <span>
                  <strong>Endless</strong>
                  Built on Hard · Gatekeeper every 50 waves from wave 100
                </span>
              </li>
            </ul>
          </section>

          <section className={styles.panel} aria-labelledby="slotbound-start">
            <h2 id="slotbound-start">
              <BookOpen aria-hidden="true" />
              Wiki Highlights
            </h2>
            <ul className={styles.recommendations}>
              {featuredWikiLinks.map(({ href, label, icon, description }) => (
                <li key={href}>
                  <a href={href}>
                    <span className={styles.recArt}>
                      <Sprite icon={icon} size={32} />
                    </span>
                    <span>
                      <strong>{label}</strong>
                      <span>{description}</span>
                    </span>
                    <ChevronRight aria-hidden="true" size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className={styles.spreadWide}>
          <section className={styles.panel} aria-labelledby="slotbound-stages">
            <h2 id="slotbound-stages">
              <Crown aria-hidden="true" />
              Campaign Stages
            </h2>
            <div className={styles.tableWrap}>
              <table className={styles.stageTable}>
                <thead>
                  <tr>
                    <th scope="col">Stage</th>
                    <th scope="col">Easy · wave 10</th>
                    <th scope="col">Normal · wave 20</th>
                    <th scope="col">Hard · wave 30</th>
                  </tr>
                </thead>
                <tbody>
                  {slotboundStages.map((stage) => (
                    <tr key={stage.id}>
                      <th scope="row">
                        <a
                          href={`${slotboundPaths.stages}/${stage.slug}`}
                          className={styles.stageLabel}
                        >
                          <span className={styles.num}>{stage.id}</span>
                          {stage.name}
                        </a>
                      </th>
                      {stageBosses[stage.id].map((boss) => (
                        <td key={boss.name}>
                          <span className={styles.boss}>
                            <Sprite icon={boss.icon} size={28} />
                            <span>
                              {boss.name}
                              {boss.note ? <small>{boss.note}</small> : null}
                            </span>
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className={styles.panel} aria-labelledby="slotbound-reel">
            <h2 id="slotbound-reel">
              <Dices aria-hidden="true" />
              Base Reel Odds
            </h2>
            <ul className={styles.weights}>
              {(Object.keys(symbols) as SymbolId[]).map((id) => (
                <li key={id}>
                  <Sprite icon={symbols[id].icon} size={20} />
                  <span>{symbols[id].name}</span>
                  <span className={styles.bar} aria-hidden="true">
                    <span style={{ width: `${symbols[id].weight * 5}%` }} />
                  </span>
                  <span className={styles.num}>{symbols[id].weight}%</span>
                </li>
              ))}
            </ul>
            <p className={styles.note}>
              Per cell, before Jesters, Cores, locks, or correction. At least one
              natural line: <span className={styles.num}>22.74%</span>.
            </p>
          </section>
        </div>

        <section className={styles.systems} aria-labelledby="slotbound-systems">
          <h2 id="slotbound-systems">More Systems</h2>
          <ul>
            {systems.map(({ kind, title, icon }) => (
              <li key={kind}>
                <a href={wikiHref(kind)}>
                  {icon ? <Sprite icon={icon} size={20} /> : <span className={styles.dot} />}
                  {title}
                  <span className={styles.num}>{count(kind)}</span>
                </a>
              </li>
            ))}
            <li className={styles.factions}>
              <a href={wikiHref('factions')}>
                <span className={styles.factionStrip}>
                  {factionIcons.map(([name, icon]) => (
                    <Sprite key={name} icon={icon} size={18} alt={name} />
                  ))}
                </span>
                Factions
                <span className={styles.num}>{count('factions')}</span>
              </a>
            </li>
          </ul>
        </section>

        <footer className={styles.source}>
          <p>
            Data from the Slotbound client, Patch {slotboundData.version} hotfix{' '}
            {slotboundData.hotfix} (Steam build {slotboundData.steamBuild}). Wave
            tables, odds, and formulas were checked against the game&rsquo;s own
            functions.
          </p>
          <a href={slotbound.sourceHref}>
            Slotbound on Steam <ChevronRight aria-hidden="true" size={14} />
          </a>
        </footer>
      </div>
    </GameWikiShell>
  );
}
