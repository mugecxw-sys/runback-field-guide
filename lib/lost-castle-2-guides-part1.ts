import type { GameGuidePageData } from '@/components/game-wiki/game-guide-template';

const WIKI = '/games/lost-castle-2/wiki';
const GUIDES = '/games/lost-castle-2/guides';

export const lostCastle2GuidesPart1: GameGuidePageData[] = [
  // ==================== GUIDE 01 ====================
  {
    slug: 'damage-mechanics-and-gear-guide',
    href: `${GUIDES}/damage-mechanics-and-gear-guide`,
    category: 'Mechanics',
    eyebrow: 'Lost Castle 2 Guide · 01 · Mechanics & Gear',
    shortTitle: '01. Damage Mechanics & Gear',
    title:
      'Lost Castle 2 Damage Mechanics, Poise & Gear Progression Guide',
    description:
      'Data-verified breakdown of the DamageInfo::CalculateDamage pipeline, independent Poise damage, why Armor upgrades add Max HP instead of DEF, and the 14 Sub-Stat priority tiers.',
    publishedAt: '2026-12-10T00:00:00.000Z',
    versionLabel: 'DefaultPackage 2026-11-05-1433 · Il2Cpp Verified',
    tldr: 'Weapon main stats scale Attack (InterAtk), while all 122 Armor pieces scale Max HP (InterMaxHp)—upgrading armor never adds Defense directly. Prioritize weapon upgrades first for +126% to +188% base hit scaling, chase Crit %, Crit DMG %, Skill ATK %, and Elemental ATK % sub-stats, and treat rare flat DEF sub-stats as gold in Nightmare.',
    meta: [
      { label: 'Data Baseline', value: '2026-11-05-1433 + Il2Cpp' },
      { label: 'Armor Main Stat', value: 'Max HP (All 122 Armors)' },
      { label: 'Sub-Stat Pool', value: '14 Verified Attributes' },
      { label: 'Applies To', value: 'Normal → Nightmare 5' },
    ],
    chapters: [
      {
        id: 'damage-pipeline',
        badge: '01',
        navLabel: 'Damage Pipeline',
        title: 'How Damage Is Assembled (Verified Code Pipeline)',
        lead: 'Every hit in Lost Castle 2 flows through a layered multiplier pipeline inside DamageInfo::CalculateDamage rather than simple flat addition.',
        blocks: [
          {
            type: 'formula',
            heading: 'Verified Damage Assembly Order',
            lines: [
              '1. Attacker Base Product = Weapon ATK (main_stat_value) × Hitbox Multiplier (atkbox.damage_rate)',
              '2. Full Chain = (Σ Base Bonuses → × dmgMul → × dmgScale) → × Crit Multiplier → × 0.01 → Flat Reduction → × (1 - Mitigation) + Defender Modifiers',
              '3. Crit Multiplier = 1.0 + Σ(Snapshot Crit DMG + Snapshot Multipliers + Elemental Terms) × Coeff',
            ],
          },
          {
            type: 'metrics',
            heading: 'Verified Single-Hit Base Scaling (Lv.0 → Lv.5)',
            items: [
              {
                value: '+126.3%',
                label: 'Crystal Scale Blade + Focus Slash (2.7×)',
                note: 'ATK 38.0 → 86.0 pushes raw base product from 102.6 to 232.2 before crit or elemental multipliers.',
                highlight: true,
              },
              {
                value: '+188.0%',
                label: 'Wooden Hunting Bow + 1.2× Bow Skill',
                note: 'ATK 25.0 → 72.0 pushes raw base product from 30.0 to 86.4 across 5 upgrade levels.',
                highlight: true,
              },
            ],
          },
          {
            type: 'callout',
            style: 'warn',
            label: 'Unclosed Boundary Notice',
            text: 'Defender-side final modifiers and full enemy resistance mitigation curves have not been closed term-by-term yet. Always treat the numbers above as attacker-side base products, not exact floating combat text.',
          },
        ],
      },
      {
        id: 'poise-channel',
        badge: '02',
        navLabel: 'Poise & Stagger',
        title: 'Independent Poise Damage Channel',
        lead: 'Attack-box Poise damage runs on its own balance-break channel and does not scale with Attack or Crit.',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Every combat hitbox carries an independent poise_damage value that directly chips away at a boss’s Poise bar (for example, 80 Poise on Mad Dog Bobby in Ruined Cemetery, or 100 Poise on Mutated Priest and endgame bosses).',
              'Because Poise damage ignores Attack and Crit scaling, heavy-stagger skills retain unique interrupt value across every difficulty—such as Destructive Slash (Katana, 65 Poise), Freezing Slash (Two-Handed, 55 Poise), and Spinning Hack (Two-Handed, 55 Poise).',
            ],
          },
        ],
      },
      {
        id: 'armor-myth',
        badge: '03',
        navLabel: 'Armor Myth',
        title: 'The Biggest Gear Trap: Armor Upgrades Add Max HP, Not DEF',
        lead: 'Client enum verification confirms Weapon MainStatType = 3 (ATK), while Armor MainStatType = 4 (Max HP) across all 122 armor pieces.',
        blocks: [
          {
            type: 'callout',
            style: 'good',
            label: 'Verified Fact',
            text: 'Upgrading any Armor at the blacksmith increases your Max HP pool—it never directly increases Defense (DEF). True damage reduction comes from rare flat DEF sub-stats, Green Rune stacks (1 & 4), and Shield treasures.',
          },
          {
            type: 'table',
            heading: 'All 122 Armors — Lv.0 to Lv.5 Max HP Scaling',
            headers: [
              'Armor Class',
              'Count',
              'Lv.0 HP (Median)',
              'Lv.5 HP (Median)',
              'Notable Pieces & Traits',
            ],
            rows: [
              {
                cells: [
                  'Heavy Armor',
                  '36',
                  '38–96 (61.0)',
                  '96–231 (189.0)',
                  'Rock Solid Armor (213 HP at Lv.5, Move SPD -10%); Demon Slayer’s Armor (Crit +10%)',
                ],
                highlight: true,
              },
              {
                cells: [
                  'Light Armor',
                  '44',
                  '0–76 (57.5)',
                  '0–203 (176.0)',
                  'Balanced HP and mobility; ideal for melee classes that weave dodges constantly',
                ],
              },
              {
                cells: [
                  'Cloth Armor',
                  '42',
                  '26–66 (55.0)',
                  '60–203 (165.5)',
                  'Runed Robes of Nairu (Skill ATK +20%); Werther’s Fraudulent Robes (60 HP at Lv.5, pure utility)',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'substats',
        badge: '04',
        navLabel: '14 Sub-Stats',
        title: 'All 14 Equipment Sub-Stats & Draft Priority',
        lead: 'The verified sub-stat pool contains exactly 14 attributes: Max HP %, Max MP, Move SPD %, Skill ATK %, Crit %, Crit DMG %, ATK SPD %, Summon ATK %, DEF, Heavy ATK %, and Fire / Ice / Poison / Electric ATK %.',
        blocks: [
          {
            type: 'rules',
            heading: 'Draft Priority Tiers',
            items: [
              {
                title: 'T0 — Independent Damage Multipliers',
                desc: 'Crit % (+10%–20% on weapons; Samurai’s Armor +5%, Demon Slayer’s Armor +10%), Crit DMG % (+20%–30%), Skill ATK % (Runed Robes of Nairu +20%, Black Mage’s Robes +15%), and your primary Elemental ATK % (+15%–20%, e.g., Crystal Scale Blade Electric ATK +20%).',
              },
              {
                title: 'T1 — Nightmare Survival & Skill Cycle',
                desc: 'Flat DEF is ultra-scarce (only 12 armors and 17 weapons roll it natively, such as Arcane Battle Robes and Evil Scarecrow at DEF +2) and massively outperforms raw HP against multi-hit Nightmare attacks. Max MP (+40–70 weapons, +20–50 cloth) drives both weapon skills and Blue Rune triggers.',
              },
              {
                title: 'T2 — Archetype-Specific & Comfort Stats',
                desc: 'ATK SPD % (+10%), Move SPD % (+5%–10%), Heavy ATK % (+30% for charged Two-Handed builds), Summon ATK % (Ominous Maid Outfit +10%, select weapons +50% at Lv.5), and Max HP % (+5%–10%).',
              },
            ],
          },
        ],
      },
      {
        id: 'routing-pitfalls',
        badge: '05',
        navLabel: 'Routing & Pitfalls',
        title: 'In-Run Upgrade Routing & Common Run-Ending Mistakes',
        blocks: [
          {
            type: 'checklist',
            heading: 'Optimal Blacksmith Upgrade Order',
            items: [
              {
                label: 'Early Stages (Black Forest / Mudfish Swamp)',
                text: 'Pour 100% of your upgrade materials into your primary weapon first. Wear whichever armor gives the best T0/T1 sub-stat (Skill ATK %, Crit %, DEF, or Max MP) without over-investing upgrades yet.',
              },
              {
                label: 'Mid-to-Late Bosses (Castle Bridge onward)',
                text: 'Push a high-base HP armor to Lv.3–Lv.5 to survive spike hits, while locking in flat DEF or Green Rune stacks.',
              },
            ],
          },
          {
            type: 'callout',
            style: 'warn',
            label: 'Common Pitfalls',
            text: '1) Facetanking in un-upgraded Heavy Armor assuming it grants Defense—without DEF sub-stats, Green Runes, or Shields you still melt. 2) Ignoring negative sub-stats such as Move SPD -10% on Rock Solid Armor or Max HP -20% / DEF -2 on high-ATK cursed weapons.',
          },
        ],
      },
    ],
    relatedLinks: [
      { label: '02. Build Tags & Rune Synergy', href: `${GUIDES}/build-tags-and-rune-synergy-guide` },
      { label: '04. All 9 Weapon Classes & Armors', href: `${GUIDES}/all-9-weapon-classes-and-armor-builds` },
      { label: 'Browse All 349 Weapons', href: `${WIKI}/weapons` },
      { label: 'Browse All 122 Armors', href: `${WIKI}/armors` },
    ],
  },

  // ==================== GUIDE 02 ====================
  {
    slug: 'build-tags-and-rune-synergy-guide',
    href: `${GUIDES}/build-tags-and-rune-synergy-guide`,
    category: 'Builds',
    eyebrow: 'Lost Castle 2 Guide · 02 · Build Architecture',
    shortTitle: '02. Build Tags & Rune Synergy',
    title:
      'Lost Castle 2 Build Tags, Rune Breakpoints & Loadout Synergy Guide',
    description:
      'Master all 23 verified treasure build tags across 378 passive treasures: Red, Green, and Blue Rune 2-stack breakpoints, the four elemental ecosystems, Summon/Throw/Retaliation loops, and dual-engine drafting.',
    publishedAt: '2026-12-10T00:00:00.000Z',
    versionLabel: 'DefaultPackage 2026-11-05-1433 · 23 Build Tags Verified',
    tldr: 'Successful Lost Castle 2 builds are driven by two rules: rush your primary Rune color to 2+ stacks in the first two stages to unlock its passive attack engine (Rune Break, Rune Quake, or Rune Bullet), then draft cross-tag bridge treasures in Tier 4–5 that connect your Rune engine to an Elemental or Survival package.',
    meta: [
      { label: 'Passive Treasures', value: '378 Indexed Items' },
      { label: 'Build Tags', value: '23 Verified Classifications' },
      { label: 'First Power Spike', value: '2+ Stacks of 1 Rune Color' },
      { label: 'Largest Tag Pool', value: 'Electric (51 + 20 Flower)' },
    ],
    chapters: [
      {
        id: 'rune-breakpoints',
        badge: '01',
        navLabel: 'Rune Breakpoints',
        title: 'Red, Green & Blue Rune Stack Breakpoints',
        lead: 'Each Rune color unlocks a qualitative combat mechanic at 2 stacks, then scales both its proc damage and core stats at 3 and 4 stacks.',
        blocks: [
          {
            type: 'table',
            heading: 'Three-Color Rune Progression & Bridge Treasures',
            headers: [
              'Rune Ecosystem',
              'Base → 1 Stack',
              '2-Stack Mechanic Unlock',
              '3 → 4 Stacks',
              'Core Tier 4–5 Bridge Treasures',
            ],
            rows: [
              {
                cells: [
                  'Red Rune / Rune Break (31 items)',
                  'Base: Crit % · 1: Crit DMG %',
                  'Direct attacks have a chance to trigger Rune Slash',
                  '3: Rune Slash DMG+ · 4: ATK+ & Crit DMG+',
                  'Akhil’s Red Axe (T5), Trial Hourglass (T5), Chaos Rune Orb (T5)',
                ],
                highlight: true,
              },
              {
                cells: [
                  'Green Rune / Rune Quake (36 items)',
                  'Base: Max HP · 1: DEF+',
                  'Periodically charges and releases Rune Quake',
                  '3: Rune Quake DMG+ · 4: ATK+ & DEF+',
                  'Rocky Sundial (T4), Icebound Wand (T5), Scepter of Nairu (T5)',
                ],
              },
              {
                cells: [
                  'Blue Rune / Rune Bullet (43 items)',
                  'Base: Max MP · 1: Skill Power+',
                  'Spending MP fires a volley of Rune Bullets',
                  '3: Rune Bullet DMG+ · 4: ATK+ & Skill Power+',
                  'Nairu’s Ring (T4), Scepter of Nairu (T5), Riyado Energy Crystal (T4)',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'elements',
        badge: '02',
        navLabel: 'Four Elements',
        title: 'The Four Elemental Ecosystems & Field Effects',
        blocks: [
          {
            type: 'rules',
            heading: 'Elemental Tag Pools (378 Treasures)',
            items: [
              {
                title: 'Electric & Electric Flower (51 + 20 items — Largest Pool)',
                desc: 'High-hit-rate weapons stack Shock, call down Thunderbolts (23 items), and spread Electric Flowers. Top picks: Lightning Wristband (T5), Thunder Brooch (T4), Crystal Dragon Claw (T5), Elemental Crown (T5).',
              },
              {
                title: 'Poison & Poison Fog (40 + 29 items)',
                desc: 'Sustained DoT corrosion and ground-fog area denial that clears dense rooms effortlessly. Top picks: Antique Beak Mask (T5), Venom Pendant (T4), Rocky Sundial (T4).',
              },
              {
                title: 'Fire & Flame Ring (45 + 9 items)',
                desc: 'Close-range Flame Ring burn paired with explosive bursts. Top picks: Dragon’s Flame Crest (T5), Fallen Dragon’s Heart (T4), Flint Dagger (T4), Large Black Powder Flask (T4).',
              },
              {
                title: 'Ice (24 items)',
                desc: 'Combines crowd-control slows with Shield generation—exceptional Nightmare safety. Top picks: Icebound Wand (T5), Glacial Corrupted Blade (T4), Elemental Crown (T5).',
              },
            ],
          },
        ],
      },
      {
        id: 'specialty-engines',
        badge: '03',
        navLabel: 'Specialty Engines',
        title: 'Summon, Throw, Retaliation & Core Output/Survival Engines',
        blocks: [
          {
            type: 'rules',
            heading: 'Secondary Archetypes & Trigger Engines',
            items: [
              {
                title: 'Summon (21 items)',
                desc: 'Scales on its own Summon ATK % multiplier while minions draw boss aggro. Core items: Ivilia’s Torrent Lantern (T5), Ivilia’s Golden Egg (T4), Stray Boar Contract (T4), paired with Ominous Maid Outfit (Summon ATK +10%).',
              },
              {
                title: 'Throw (17 items) & Retaliation / BeAttacked (9 items)',
                desc: 'Throw amplifies active Hunter Gear and projectiles (Stray Boar Contract, Venom Pendant, Apocalyptic Wedge). Retaliation turns blocks or hits taken into counter-bursts—always pair with Green Runes and Vengeful Thorn Seed (T5), Exotic Beast Skull (T4), or Broken Demon Blade (T4).',
              },
              {
                title: 'Direct Attack (26) vs. Weapon Skill / Mana (16 + 41)',
                desc: 'Fast basic-attack weapons (Dual Blades, Katana, Single-Handed) run Berserker Armor and Demon-Siphoning Blade Oil. Skill-centric weapons (Staff, Gun, Fist & Drill) run Scepter of Nairu, Greedy Spirit, Energy-Concentrating Crown, and Seal of Nairu.',
              },
              {
                title: 'Nightmare Survival Core: Shield (9) & Survive (28)',
                desc: 'Shield Charger (stacks up to 3 damage-negating shields upon entering each new room), Fishoid Guardian’s Totem, Cursed Mica Shield, and Werther’s Flawless Crystal Ball (absorbs 40% damage via MP).',
              },
            ],
          },
        ],
      },
      {
        id: 'draft-discipline',
        badge: '04',
        navLabel: 'Drafting & Pitfalls',
        title: 'Stage-by-Stage Drafting & Synergy Traps',
        blocks: [
          {
            type: 'checklist',
            heading: 'Two-Phase Treasure Draft Plan',
            items: [
              {
                label: 'Stages 1–2 (Lock the Engine)',
                text: 'Commit to one Rune color and push it to 2+ stacks immediately so your passive Rune Slash / Quake / Bullet engine comes online.',
              },
              {
                label: 'Stages 3+ (Bridge Treasures)',
                text: 'Target multi-tag Tier 4–5 hubs—Icebound Wand (Ice + Shield + Rune Quake), Rocky Sundial (Rune Bullet + Rune Quake + Poison Fog), and Scepter of Nairu (Weapon Skill + Rune Bullet + Rune Quake)—to activate multiple multipliers per inventory slot.',
              },
            ],
          },
          {
            type: 'callout',
            style: 'warn',
            label: 'Common Synergy Traps',
            text: '1) Splitting 1 Red / 1 Green / 1 Blue leaves all three colors stuck below the 2-stack unlock threshold. 2) Drafting Direct Attack procs (Rune Break / Electric Flower) on a pure-cast Staff build results in near-zero uptime.',
          },
        ],
      },
    ],
    relatedLinks: [
      { label: '01. Damage Mechanics & Gear', href: `${GUIDES}/damage-mechanics-and-gear-guide` },
      { label: '04. All 9 Weapon Classes & Armors', href: `${GUIDES}/all-9-weapon-classes-and-armor-builds` },
      { label: 'Filter All 378 Treasures', href: `${WIKI}/treasures` },
      { label: 'Browse All 683 Powers', href: `${WIKI}/powers` },
    ],
  },

  // ==================== GUIDE 03 ====================
  {
    slug: 'main-story-and-100-percent-collection-guide',
    href: `${GUIDES}/main-story-and-100-percent-collection-guide`,
    category: 'Progression',
    eyebrow: 'Lost Castle 2 Guide · 03 · Story & Collection',
    shortTitle: '03. Main Story & Collection',
    title:
      'Lost Castle 2 Main Story (12 Stages), All 12 Memory Shards & Collection Guide',
    description:
      'Complete walkthrough of Main_01 through Main_12, all 12 Memory Shards, unlocking the Wizard’s Tower and Unknown Realm, Dragon Bones Unite (6 Fire Dragon Souls), and Codex completion milestones.',
    publishedAt: '2026-12-10T00:00:00.000Z',
    versionLabel: 'DefaultPackage 2026-11-05-1433 · 12 Story Stages Verified',
    tldr: 'Return to Camp after every breakthrough clear to speak with Nia and decode Memory Shards—otherwise later seals never open. Breaking the Nightmare Depth 3 seal (Main_09) unlocks the Wizard’s Tower and the finale against The Deceitful Chaos God (Main_12).',
    meta: [
      { label: 'Main Story Quests', value: '12 Stages (Main_01–12)' },
      { label: 'Memory Shards', value: '12 Total (11 Main · 1 Side)' },
      { label: 'Seal Unlock Gate', value: 'Nightmare Depth 3 (Main_09)' },
      { label: 'Codex Targets', value: '200 Weapons · 285 Treasures' },
    ],
    chapters: [
      {
        id: 'main-12',
        badge: '01',
        navLabel: '12 Story Stages',
        title: 'Main Story 12-Stage Progression Roadmap',
        blocks: [
          {
            type: 'rules',
            heading: 'Main_01 through Main_12',
            items: [
              { title: 'Main_01 — Lost Castle', desc: 'Begin your investigation as a Treasure Hunter in the Black Forest.' },
              { title: 'Main_02 — Mysterious Maiden', desc: 'Meet the amnesiac girl Nia at Camp and speak with her in front of the Ethereal Statue.' },
              { title: 'Main_03 — Castle Depths', desc: 'Venture deeper into the Black Castle to trace the voice calling out to Nia.' },
              { title: 'Main_04 — Suspicious Seal', desc: 'Encounter the barrier blocking the depths and return to Camp to consult Nia.' },
              { title: 'Main_05 — Explore Ethereal Nightmare', desc: 'Use the giant Ethereal Device at Camp to enter the Ethereal Nightmare parallel plane.' },
              { title: 'Main_06 — Memory Shards', desc: 'Recover your first strange energy remnant (Memory Shard) inside the Ethereal Nightmare and bring it back to Camp.' },
              { title: 'Main_07 — Search for Memory Shards', desc: 'Continue gathering Memory Shards and decoding the events from 50 years ago with Nia.' },
              { title: 'Main_08 — Depths of the Frozen Cave', desc: 'Follow Nia’s resonance signal into the depths of the Frozen Cave.' },
              { title: 'Main_09 — Break the Seal', desc: 'Nia and Nina unite their power—rendezvous in the Castle Depths on Nightmare Depth 3 to shatter the seal.' },
              { title: 'Main_10 — Repel the Chaos God', desc: 'Enter the Wizard’s Tower and fight alongside Nia to repel and seal Lord Alfred’s Chaos God form.' },
              { title: 'Main_11 — Wait for Device Modification', desc: 'While the camp modifies the Ethereal Device to locate the true body, complete runs across surrounding zones.' },
              { title: 'Main_12 — Seal the Chaos God', desc: 'Enter the final showdown through the upgraded Ethereal Device and defeat The Deceitful Chaos God.' },
            ],
          },
        ],
      },
      {
        id: 'memory-shards',
        badge: '02',
        navLabel: '12 Memory Shards',
        title: 'All 12 Memory Shards by Storyline',
        blocks: [
          {
            type: 'table',
            heading: 'Complete Memory Shard Index (11 Main Story + 1 Side Lore)',
            headers: ['Storyline', 'Official Shard Names', 'Core Lore Revealed'],
            rows: [
              {
                cells: [
                  'Gardener',
                  'Fragrant Memory Shard',
                  'The young gardener weaves a medicinal flower wreath to ease the cursed girl’s pain.',
                ],
              },
              {
                cells: [
                  'Knight',
                  'Fortitude Memory Shard · Conviction Memory Shard',
                  'The knight swears to guard the sealed gate and promises the girl he will overcome every danger.',
                ],
              },
              {
                cells: [
                  'Maid',
                  'Warmth Memory Shard · Malice Memory Shard',
                  'Reveals the girl’s name is Nina; after the heroes sacrifice themselves, the Chaos God attempts to turn their remains into puppets.',
                ],
              },
              {
                cells: [
                  'Butler (Sebastian)',
                  'Obsession Memory Shard · Fearless Memory Shard · Despair Memory Shard',
                  'Sebastian tries to stop his master’s experiments, then leads the servants against demonic minions and seals the demon at the cost of his life.',
                ],
              },
              {
                cells: [
                  'Frozen Cave',
                  'Luminous Memory Shard · Dark Icy Memory Shard',
                  'Nina detonates the Chaos God’s power inside her to wound it; the awakened Mage Lord seals his weakened daughter inside the ice tree.',
                ],
              },
              {
                cells: [
                  'Mage Lord',
                  'Fallen Memory Shard · Umbral Light Memory Shard (Side Lore)',
                  'The Mage Lord succumbs to whispers, then resolves to bind the Chaos God inside the Ethereal Nightmare with his own soul.',
                ],
                highlight: true,
              },
            ],
          },
        ],
      },
      {
        id: 'collection',
        badge: '03',
        navLabel: 'Secrets & Codex',
        title: 'Hidden Areas, Dragon Bones Unite & Codex Milestones',
        blocks: [
          {
            type: 'checklist',
            heading: 'Key Collection & Secret Unlocks',
            items: [
              {
                label: 'Unknown Realm (Hidden Wizard’s Tower Area)',
                text: 'During Main_10–12 in the Wizard’s Tower, watch for hidden paths and interactive mechanisms to trigger the Unknown Realm achievement.',
              },
              {
                label: 'Dragon Bones Unite (6 Fire Dragon Souls)',
                text: 'Collect all 6 Fire Dragon Souls within a single winning run via event rooms and special drops.',
              },
              {
                label: 'Backpack Capacity & Reroll Coins',
                text: 'Always prioritize Expansion Pouch (+1 backpack weight for the run) and Ethereal reroll coins to hunt missing Codex items.',
              },
              {
                label: 'Codex Achievement Tiers',
                text: 'Weapon Codex milestones sit at 20 / 50 / 100 / 200 (out of 349 total); Treasure Codex milestones sit at 20 / 50 / 100 / 200 / 285 (out of 378 total).',
              },
            ],
          },
          {
            type: 'callout',
            style: 'warn',
            label: 'Don’t Stall Story Flags',
            text: 'Clearing a higher Nightmare level will not advance the next portal or seal if you forget to talk to Nia at Camp and decode newly collected Memory Shards between runs.',
          },
        ],
      },
    ],
    relatedLinks: [
      { label: '05. Boss Encyclopedia & Farming', href: `${GUIDES}/boss-encyclopedia-and-farming-routes` },
      { label: '06. 85 Achievements & 49 Bounties', href: `${GUIDES}/achievements-and-bounties-combo-guide` },
      { label: 'Browse Memory Shards & Valuables', href: `${WIKI}/valuables-and-shards` },
      { label: 'Browse All 146 Quests & Achievements', href: `${WIKI}/quests-and-achievements` },
    ],
  },

  // ==================== GUIDE 04 ====================
  {
    slug: 'all-9-weapon-classes-and-armor-builds',
    href: `${GUIDES}/all-9-weapon-classes-and-armor-builds`,
    category: 'Weapons',
    eyebrow: 'Lost Castle 2 Guide · 04 · Weapons & Armors',
    shortTitle: '04. All 9 Weapon Classes',
    title:
      'Lost Castle 2 All 9 Weapon Classes, Top Skills & Armor Pairing Guide',
    description:
      'Complete comparison of all 9 weapon classes (349 weapons, 401 skills, 123 weapon perks, 27 Soul Inscriptions) paired with Light, Heavy, and Cloth armor strategies.',
    publishedAt: '2026-12-10T00:00:00.000Z',
    versionLabel: 'DefaultPackage 2026-11-05-1433 · All 9 Classes Verified',
    tldr: 'Draft armor by sub-stats early (Skill ATK %, Crit %, DEF, Max MP) regardless of weight class, then lock into class-matched endgame armor at Lv.4–5 for Max HP. Beware top-ATK corrupted weapons carrying Max HP -15% to -20% or Max MP -20 penalties without defensive backup.',
    meta: [
      { label: 'Weapon Classes', value: '9 Classes (349 Weapons)' },
      { label: 'Skills & Perks', value: '401 Skills · 123 Perks' },
      { label: 'Soul Inscriptions', value: '27 (3 per Weapon Class)' },
      { label: 'Armors', value: '122 (Light / Heavy / Cloth)' },
    ],
    chapters: [
      {
        id: 'weapon-matrix',
        badge: '01',
        navLabel: '9-Class Matrix',
        title: 'All 9 Weapon Classes — Top Weapons, Skills & Inscriptions',
        blocks: [
          {
            type: 'table',
            heading: 'Verified 9 Weapon Class Reference',
            headers: [
              'Weapon Class',
              'Pool Size',
              'Top Base Weapons (Lv.0→5 ATK)',
              'Standout Skills (MP · Hit Mult · Poise)',
              '3 Soul Inscriptions & Core Build Loop',
            ],
            rows: [
              {
                cells: [
                  '1. Single-Handed',
                  '46 Weapons · 53 Skills · 14 Perks',
                  'Cursed Blade (43→98, HP -20%), Corrosive Slayer (43→98, HP -20%), Twisted Blade (40→92)',
                  'Avalanche Sword (50 MP, 0.33–6.4×), Power Field (80 MP, 6.0×), War Soul Possession (30 MP, 6.0×, 55 Poise)',
                  'Treasure Hunter’s Spirit · Avenger Warrior’s / Fearless Warrior’s Relic — Heavy/Light Armor + Green Rune shield-counter (BeAttacked + Shield).',
                ],
              },
              {
                cells: [
                  '2. Two-Handed',
                  '40 Weapons · 52 Skills · 13 Perks',
                  'Corrosive Guardian (43→98, HP -20%), Goblin’s Trophy (41→94, DEF -2), Hero’s Epic (40→92)',
                  'Freezing Slash (65 MP, 0.6–9.0×, 55 Poise), Spinning Hack (50 MP, 0.85–6.5×, 55 Poise), Execution (50 MP, 2.0–6.0×)',
                  'Treasure Hunter’s Spirit · Furious Warrior’s / Ironbone Brute’s Relic — High-HP Heavy Armor (Rock Solid Armor) + Heavy ATK +30% + Green Rune Quake.',
                ],
              },
              {
                cells: [
                  '3. Dual Blades',
                  '38 Weapons · 42 Skills · 11 Perks',
                  'Dual Corrosive Blades (41→95, HP -15%), Witchcraft Bone Stings (39→89, MP -20), Black & White (39→88), Dual Demon Blades (38→87, SPD +10%)',
                  'Aura Burst Slash (50 MP, 0.2–5.0×, 55 Poise), Thunder Blitz (50 MP, 0.6–4.8×), Shadow Assault (45 MP, 1.0–3.0×)',
                  'Treasure Hunter’s Spirit · Blade Warrior’s / Blade Dancer’s Relic — Crit Armor (Demon Slayer’s Armor) + Red Rune Break + Electric Flower.',
                ],
              },
              {
                cells: [
                  '4. Katana',
                  '35 Weapons · 37 Skills · 12 Perks',
                  'Long Branch (39→90, DEF -2), Pickled Salted Sword (39→90, Crit -15%), Witchcraft Fish Bone (39→89, MP -20), Marrow of Fallen Dragon (39→88)',
                  'Destructive Slash (80 MP, 0.5–6.8×, 65 Poise), Sand Dive (30 MP, 5.55×, 45 Poise), Soul Reaper (20 MP, 4.0×)',
                  'Treasure Hunter’s Spirit · Sword Master’s / Vagabond’s Relic — Samurai’s Armor (Crit +5%) + Iaido counter i-frames + Red Rune DirectDamage.',
                ],
              },
              {
                cells: [
                  '5. Bow',
                  '36 Weapons · 46 Skills · 11 Perks',
                  'Misled Lord Bow (39→88, MP +50), Holy Wood Bow (37→84), Polar Hunter (35→81), Wind Strong Bow (35→80, SPD +10%)',
                  'Evil Lightning Pierce (60 MP, 2.5×, 45 Poise), Multi-Arrows (45 MP, 1.53×), Spirit Arrows (65 MP, 1.3×)',
                  'Treasure Hunter’s Spirit · Thundering Ranger’s / Strong Arm Archer’s Relic — High-mobility Light Armor + Focus charge + Red/Blue hybrid or Electric/Poison.',
                ],
              },
              {
                cells: [
                  '6. Gun',
                  '37 Weapons · 38 Skills · 18 Perks',
                  'Spine of the Fallen Dragon (40→91), Evil Energy Cannon (39→88, MP +50), Magic Crystal Focus (37→85), Goblin Cannon (37→85, DEF -2)',
                  'Blast Wave (70 MP, 4.5×, 55 Poise), Soul Reaper (20 MP, 4.0×), Gunblade Assault (30 MP, 3.5×)',
                  'Treasure Hunter’s Spirit · Lucky Hunter’s / Special Gunner’s Relic — Cloth/Light Armor (Max MP + Crit %) + heat-gauge bursts + Fire explosions.',
                ],
              },
              {
                cells: [
                  '7. Fist & Drill',
                  '36 Weapons · 38 Skills · 11 Perks',
                  'Ruinous Blaze Forge (38→88, MP +50), Explosive Claw (37→86), Demon Destroyer (37→85), Noble Crystal Lance (36→83)',
                  'Shadow Assault (40 MP, 1.0–5.5×), Lightning Hammer (50 MP, 4.8×, 55 Poise), Ice Blade Thrust (50 MP, 0.57–4.4×)',
                  'Treasure Hunter’s Spirit · Volcano Warrior’s / Cannon Fighter’s Relic — Heavy/Light Armor + overheat rush drills + Flame Ring / Electric Flower.',
                ],
              },
              {
                cells: [
                  '8. Staff',
                  '46 Weapons · 50 Skills · 22 Perks',
                  'Twisted Staff (38→88), Cursed Staff (37→85, MP -20), Meteor Power (37→84), Mysterious Teleportation Staff (36→83)',
                  'Avalanche (60 MP, 1.45–5.3×), Protruding Icicle (50 MP, 4.3×, 45 Poise), Flame Vortex (50 MP, 1.45–4.2×)',
                  'Treasure Hunter’s Spirit · Arcane Master’s / Ethereal Mage’s Relic — Runed Robes of Nairu (Skill ATK +20%) + pure Blue Rune Bullet + WeaponSkill.',
                ],
              },
              {
                cells: [
                  '9. Phantom Lantern',
                  '35 Weapons · 45 Skills · 11 Perks',
                  'Power of the Bull (40→91, SPD +30%), Eye of the Fallen Dragon (38→86), Mjolnir (36→82), Torch of the Wilds (35→80, MP -30)',
                  'Soul Reaper (10 MP, 4.0×, 45 Poise) + soul-harvest & phantom summon skills',
                  'Treasure Hunter’s Spirit · Dark Flame Walker’s / Shadow Stepper’s Relic — Ominous Maid Outfit (Summon ATK +10%) + Summon + Poison Fog / Blue Rune.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'armor-endgame',
        badge: '02',
        navLabel: 'Endgame Armors',
        title: 'Best-in-Slot Endgame Armors by Archetype',
        blocks: [
          {
            type: 'rules',
            heading: 'Top Verified Endgame Picks (Lv.5 Max HP Included)',
            items: [
              {
                title: 'Best Cloth Armors',
                desc: 'Runed Robes of Nairu (Skill ATK +20%, 171 HP at Lv.5 — best for Staff/Skill builds), Arcane Battle Robes (DEF +2, 161 HP at Lv.5 — premier Nightmare caster safety), and Ominous Maid Outfit (Summon ATK +10%, 203 HP at Lv.5 — best for Summon/Lantern).',
              },
              {
                title: 'Best Heavy Armors',
                desc: 'Demon Slayer’s Armor (Crit +10%, 165 HP at Lv.5 — physical crit BiS), Ghost Warrior’s Armor (Skill ATK +10%, 162 HP at Lv.5), and Rock Solid Armor (213 HP at Lv.5 — highest raw HP pool, offset its Move SPD -10%).',
              },
            ],
          },
          {
            type: 'callout',
            style: 'warn',
            label: 'Watch Out for Cursed Penalties',
            text: 'Top-ATK weapons like Cursed Blade, Corrosive Guardian, and Dual Corrosive Blades come with Max HP -15% to -20%, while Cursed Staff and Torch of the Wilds carry Max MP -20/-30. Never equip them in Nightmare unless your armor and runes cover the penalty.',
          },
        ],
      },
    ],
    relatedLinks: [
      { label: '01. Damage Mechanics & Gear', href: `${GUIDES}/damage-mechanics-and-gear-guide` },
      { label: '08. Soulstones & Soul Inscriptions', href: `${GUIDES}/soulstones-inscriptions-alchemy-camp-guide` },
      { label: 'Filter All 349 Weapons', href: `${WIKI}/weapons` },
      { label: 'Filter All 123 Weapon Perks', href: `${WIKI}/perks` },
    ],
  },
];
