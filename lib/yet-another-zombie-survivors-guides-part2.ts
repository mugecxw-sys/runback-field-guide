import type { GameGuidePageData } from '@/components/game-wiki/game-guide-template';

const BASE = '/games/yet-another-zombie-survivors';
const WIKI = `${BASE}/wiki`;
const ICON = (id: string) =>
  `/images/games/yet-another-zombie-survivors/icons/${id}.webp`;
const VER = 'PC v1.0.2 (Build 26074946) · IL2CPP Verified';
const PUB = '2026-12-10';

export const yazsGuidesPart2: GameGuidePageData[] = [
  {
    slug: 'items-synergies-and-unlock-roadmap',
    href: `${BASE}/guides/items-synergies-and-unlock-roadmap`,
    category: 'Items & Unlocks',
    eyebrow: 'YAZS Guide · 05 Items & Unlocks',
    title: '7 Damage Hashtags, Item Combos & 33 T0 Unlock Roadmap',
    shortTitle: '05 · Items & 33 T0 Unlocks',
    description:
      'Complete breakdown of the 7 combat hashtags, status conversion pairs, Gem Trio vs Ultra Instinct scaling, and the 33 T0 game-changing items with exact achievement unlock conditions.',
    publishedAt: PUB,
    versionLabel: VER,
    tldr: 'Unlocking the right 15–20 T0 items transforms every run more than any single weapon buff. Prioritize Pills, Positive Attitude, Power of Friendship, Scouter, Homing Pigeon, Giant Enemy Crab, Omnigeode, Gaslighter, Boiling Pot, and the Reroll/Chest economy trio (Rock And Roll, Ban Hammer, Silver Padlock + Golden Key).',
    meta: [
      { label: 'Total Items', value: '134 Verified Items' },
      { label: 'T0 Priority Unlocks', value: '33 Game-Changers' },
      { label: 'Damage Hashtags', value: '7 Types + 3 Dual-Convert Pairs' },
      { label: 'Achievement Links', value: '117/117 Mapped' },
    ],
    chapters: [
      {
        id: 'hashtag-combos',
        badge: '01',
        navLabel: 'Hashtags & Pairs',
        title: 'Status Conversion Pairs & Gem Scaling Rules',
        lead: 'Two-item pairs turn single-element squads into multi-status Gaslighter engines—or double your entire Gem board.',
        blocks: [
          {
            type: 'table',
            heading: 'Verified High-Impact Item Pairs (v1.0.2)',
            headers: ['Item Pair', 'Combined Effect', 'Best Archetype'],
            rows: [
              { cells: ['Warm Ice Cream + Fire Extinguisher', 'Both Fire and Ice hits apply BOTH Burn and Freeze (+4 tags each)', 'Pyro / Mechanic Multi-Status'], highlight: true },
              { cells: ['Biofuel Energy + Battery Leakage', 'Both Chemical and Electric hits apply BOTH Toxify and Electrocute', 'Medic / Engineer Multi-Status'] },
              { cells: ['Nail Bat + Expired Sushi', 'Both Kinetic and Cutting hits apply BOTH Bleed and Injured', 'Ghost / Huntress Crit-Bleed'] },
              { cells: ['Omnigeode + Ruby / Sapphire / Emerald Gems', 'Adds +1/+3 to all tags and DOUBLES all three Gem bonuses', 'Endless Multi-Tag Scaler'], highlight: true },
              { cells: ['Pills + MedKit', 'Collect medpacks above 50% HP for +100% damage for 30s', 'Tank / Bruiser / General'] },
              { cells: ['Positive Attitude + Retaliation', 'Removes the 5s cooldown on random skill reset + full reload on hit', 'Retaliation Tank (with Devil’s Deal)'] },
              { cells: ['Silver Padlock + Golden Key', '100% chance for item chests to offer an extra item selection set', 'All Modes / Endless Economy'], highlight: true },
              { cells: ['Smooth Moves + Hyperactivity', 'Enemy projectiles miss 100% of the time (bonuses halved)', 'One-Hit / Dodge Melee'] },
            ],
          },
          {
            type: 'callout',
            style: 'warn',
            label: 'Two Tag Traps to Avoid',
            text: '1) Equipping One For All alongside Ultra Instinct overrides Ultra Instinct and forces a flat +5 to all tags instead of funneling everything into your 30+ tag. 2) Zugzwang Hypergaster XD subtracts 2 points from any tag currently above 6—check your tag panel before clicking it.',
          },
        ],
      },
      {
        id: 't0-unlocks',
        badge: '02',
        navLabel: '33 T0 Unlocks',
        title: 'Priority T0 Items & Exact Achievement Unlocks',
        lead: 'Target these achievements first so your item pool spikes before pushing Difficulty III, Boss Rush, or Endless.',
        blocks: [
          {
            type: 'cards',
            heading: 'Must-Have T0 Relics',
            items: [
              {
                tag: 'Boss Burst',
                name: 'Giant Enemy Crab',
                icon: ICON('icon_crab_LP_5127'),
                desc: 'Unlock: Tons Of Damage (5,000+ single hit). Full-HP crits deal +50% final damage.',
                href: `${WIKI}/items?q=Giant%20Enemy%20Crab`,
              },
              {
                tag: 'Status Core',
                name: 'Gaslighter',
                icon: ICON('icon_lighter-metal_LP_6060'),
                desc: 'Unlock: What A Week, Huh? (5+ statuses on one enemy). +20% damage per status on target.',
                href: `${WIKI}/items?q=Gaslighter`,
              },
              {
                tag: 'Endless Core',
                name: 'Omnigeode',
                icon: ICON('icon_omnigeode_5907'),
                desc: 'Unlock: Ding! Ding! Ding! (Squad Lv.100). Doubles Ruby, Sapphire, and Emerald Gem bonuses.',
                href: `${WIKI}/items?q=Omnigeode`,
              },
              {
                tag: 'Badge Scaling',
                name: 'Mushroom Mushroom',
                icon: ICON('icon_mushroom-boletus_LP_4466'),
                desc: 'Unlock: True Animal Lover (Ranger Rank 5). +1 level to all badges, plus +1 per empty badge slot.',
                href: `${WIKI}/items?q=Mushroom`,
              },
            ],
          },
          {
            type: 'table',
            heading: 'Key T0 Unlock Checklist (Exact Client Conditions)',
            headers: ['Item', 'Achievement', 'Unlock Condition', 'Why It Matters'],
            rows: [
              { cells: ['Rock And Roll', 'Free Items!', 'Equip an item', 'First Reroll on every upgrade screen is free (+10 Luck)'] },
              { cells: ['Ban Hammer', 'Gear of War', 'Equip 6 items in one run', 'First Banish on every upgrade screen is free (+10 Luck)'] },
              { cells: ['Power of Friendship', 'Steel Dawn', 'Survive to dawn with Tank as leader', '15% per squad member to halve incoming damage (+20 Luck)'] },
              { cells: ['Electric Personality', 'Me And The Boys', 'Lead a full 3-survivor squad', 'Magnets also pull Training points, Medpacks & timed drops'] },
              { cells: ['Positive Attitude', 'Don’t Hurt Me', 'Clear a run on Difficulty II', 'On hit: reset random skill CD + reload all weapons'] },
              { cells: ['Pills', 'Bring ’Em On!', 'Clear a run on Difficulty III', 'Full-HP (or >50% w/ MedKit) medpacks grant +100% DMG for 30s'], highlight: true },
              { cells: ['Scouter', 'It’s Over 9000!', 'Deal >9,000 damage in one hit', 'Weapon hits vs full-HP enemies guaranteed crit (0.2s CD)'] },
              { cells: ['Homing Pigeon', '50,000 People', 'Survive 10m in Isolated City Endless', 'Ability hits vs full-HP enemies guaranteed crit (0.2s CD)'] },
              { cells: ['Solar Panel', 'The Desert of The Dead', 'Survive 10m in Desert Endless', 'Weapon crits have 50% chance to shave 0.1s off all skill CDs'] },
              { cells: ['Power Generator', 'Unreal Engine', 'Unlock Engineer Rank 5', 'Ability crits have 33% chance to instantly reload all weapons'] },
              { cells: ['Acoustic Guitar', 'Main Character Energy', 'Unlock SWAT Rank 5', '10% chance for any ability to trigger twice'] },
              { cells: ['Brave Toaster', 'Sub-Zero Wins', 'Unlock Mechanic Rank 5', '25% chance to tack on a random extra status on any status proc'] },
              { cells: ['Boiling Pot', 'Inferno Incarnate', 'Unlock Pyro Rank 5', '3rd distinct status triggers a 500+ AoE blast every 2s'] },
              { cells: ['Schrödinger’s Cat', 'Decide Their Fate', 'Clear an Extermination wave in ≤20s', 'Upgrades locked Military Training rarity by +1 tier each time'], highlight: true },
              { cells: ['Vampire Survivor', 'How Are You Not Dead?', 'Survive 1m at ≤10% HP', 'Leader attacks lifesteal up to 400 HP (doubled when Solo)'] },
              { cells: ['Plot Armor', 'You And What Army?', 'Clear Hardcore Solo (Leader only)', 'Survive lethal hit at 1 HP (60s cooldown)'] },
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      { label: 'Browse All 134 Items in Wiki', href: `${WIKI}/items` },
      { label: 'Browse All 258 Achievements in Wiki', href: `${WIKI}/achievements` },
      { label: '07 · Quests, Skill Tree & Progression Loop', href: `${BASE}/guides/quests-skill-tree-and-progression` },
    ],
  },

  {
    slug: 'solo-one-hit-and-challenge-runs',
    href: `${BASE}/guides/solo-one-hit-and-challenge-runs`,
    category: 'Endgame Challenges',
    eyebrow: 'YAZS Guide · 06 Challenge Runs',
    title: 'Solo, One-Hit Mode & Restricted Achievement Guide',
    shortTitle: '06 · Solo & One-Hit Runs',
    description:
      'Data-backed strategy for Mode 4 One-Hit (30-minute clear), Solo Hardcore (Plot Armor), and No-Skill / No-Weapon restriction achievements.',
    publishedAt: PUB,
    versionLabel: VER,
    tldr: 'In Mode 4 (One-Hit), raw HP and healing are dead stats—ban them via Item Pool Customization before starting. Run Engineer + Ghost + Ranger for Medical Drone: Defense (30s shield), Energy Shield: Protection, Smooth Moves + Hyperactivity (100% projectile miss), and Perma Frozen instakill on all 20 regular zombies. Play Isolated City or Green Hell—never Cruel Wasteland.',
    meta: [
      { label: 'One-Hit Core', value: 'Shield + 100% Projectile Miss' },
      { label: 'Best One-Hit Maps', value: 'Isolated City / Green Hell' },
      { label: 'Map to Avoid', value: 'Cruel Wasteland (15/s Scarabs)' },
      { label: 'Best Solo Leaders', value: 'Ghost / Tank / Ranger' },
    ],
    chapters: [
      {
        id: 'one-hit-kit',
        badge: '01',
        navLabel: 'One-Hit Mode',
        title: 'Mode 4 (One-Hit) Survival Kit',
        lead: 'Any hit kills you unless blocked by a shield, dodged, or prevented by hard crowd control.',
        blocks: [
          {
            type: 'checklist',
            heading: 'Pre-Run & In-Run One-Hit Checklist',
            items: [
              { label: 'Ban dead HP/regen items first', text: 'Use Team Tree Rank 4 Item Pool Customization to strip out 20% of max-HP, regen, and on-hit items before launching Mode 4.' },
              { label: 'Lock down projectiles', text: 'Engineer’s Energy Shield: Protection blocks enemy shots, and Smooth Moves + Hyperactivity makes all enemy projectiles miss 100%.' },
              { label: 'Stack safety nets', text: 'Medical Drone: Defense (fixed_zero) refreshes a free hit-immunity shield every 30s; Plot Armor saves one lethal hit every 60s; The Word freezes regular enemies for 3s every 20s.' },
              { label: 'Abuse Perma Frozen', text: 'All 20 regular enemy types have can_be_instakilled = True. Cryo-Turret + Holo-Decoy: Sub-Zero turn normal waves into instant shatters.' },
            ],
          },
          {
            type: 'callout',
            style: 'warn',
            label: 'Never Farm 30-Minute One-Hit in Cruel Wasteland',
            text: 'Scene wave data confirms Cruel Wasteland One-Hit Wave 4 spikes to 17.74 spawns/sec—driven by 15/s Scarabs (6.30–7.00 move speed, 0.0× knockback). Run Isolated City or Green Hell instead.',
          },
        ],
      },
      {
        id: 'solo-and-limits',
        badge: '02',
        navLabel: 'Solo & Limits',
        title: 'Solo Runs & Restriction Achievements',
        blocks: [
          {
            type: 'cards',
            heading: 'Solo & Limit-Run MVPs',
            items: [
              {
                tag: 'Solo Lifesteal ×2',
                name: 'Vampire Survivor',
                icon: ICON('icon_book_LP_4732'),
                desc: 'Leader healing doubles when running solo (up to 800 HP/proc on a 2s cooldown).',
                href: `${WIKI}/items?q=Vampire%20Survivor`,
              },
              {
                tag: 'Lethal Save',
                name: 'Plot Armor',
                icon: ICON('icon_chest-knight_LP_5360'),
                desc: 'Unlocked by clearing Hardcore Solo. Prevents death at 1 HP every 60 seconds.',
                href: `${WIKI}/items?q=Plot%20Armor`,
              },
              {
                tag: '100% Projectile Miss',
                name: 'Smooth Moves',
                icon: ICON('icon_smooth_moves_5534'),
                desc: 'Pair with Hyperactivity to completely neutralize Spitters, Droners, and Psions.',
                href: `${WIKI}/items?q=Smooth%20Moves`,
              },
            ],
          },
          {
            type: 'rules',
            heading: 'Best Picks for Specific Restriction Unlocks',
            items: [
              {
                title: 'Solo Hardcore (Plot Armor) & Solo 30m Endless (Gold Medal)',
                desc: 'Lead with Ghost (high dodge + Holo-Decoy taunt), Tank (armor + Rage Burst: Heroism), or Ranger (Good Boy: Retriever + Animal Whistle). Grab Duct Tape (+20% XP / +20 Move Speed solo), Empty Chest (+10% DMG per empty slot), and Wooden Stick (+10% XP per empty slot).',
              },
              {
                title: 'No-Skill (Wrench) & No-Weapon-Upgrade (Metal Gear) 10m Runs',
                desc: 'Look for Skip Rope and Reserve Bench to turn skipped/empty categories into raw stats, and run on Normal Difficulty I in Isolated City.',
              },
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      { label: '04 · Bosses, Enemies & 475-Wave Pacing', href: `${BASE}/guides/bosses-enemies-and-wave-pacing` },
      { label: '03 · 8 Meta Squad Builds', href: `${BASE}/guides/meta-squad-builds` },
      { label: 'Browse Arenas & Difficulties in Wiki', href: `${WIKI}/arenas` },
    ],
  },

  {
    slug: 'quests-skill-tree-and-progression',
    href: `${BASE}/guides/quests-skill-tree-and-progression`,
    category: 'Progression',
    eyebrow: 'YAZS Guide · 07 Progression',
    title: 'Hub Quests, Skill Tree Ranks & Fast Meta Progression',
    shortTitle: '07 · Quests & Skill Tree',
    description:
      'How to route the 79 Hub Quests, prioritize Team Tree Rank 4 unlocks, and stack chest/Military Training economy items for faster account progression.',
    publishedAt: PUB,
    versionLabel: VER,
    tldr: 'Rush Team Tree Rank 4 first to unlock Research Pods and Item Pool Customization, then level your favorite carry survivor to Rank 5 for their keystone and T0 achievement item. Stack compatible Hub Quests into the same run so every 10-minute Hardcore clear advances 2–3 objectives at once.',
    meta: [
      { label: 'Hub Quests', value: '79 Verified Quests' },
      { label: 'Skill Tree Nodes', value: '245 Permanent Upgrades' },
      { label: 'Key Milestone', value: 'Team Tree Rank 4' },
      { label: 'Free Respec', value: '100% Free Anytime' },
    ],
    chapters: [
      {
        id: 'skill-tree-order',
        badge: '01',
        navLabel: 'Skill Tree Order',
        title: 'Skill Tree Priority Route (245 Nodes)',
        lead: 'Skill Tree respecs are 100% free (and your first reset unlocks Farming Tools)—move points freely when switching Leaders.',
        blocks: [
          {
            type: 'rules',
            heading: 'Meta-Progression Milestones',
            items: [
              {
                title: '1. Unlock Military Training, Badge Slots & Item Slots in Team Tree',
                desc: 'Extra Badge and Item slots multiply every future run. Team Tree Rank 4 unlocks Research Pods (critical for tag/gem builds) and Item Pool Customization (critical for One-Hit and focused builds).',
              },
              {
                title: '2. Unlock Evolution nodes on your 3-person core squad',
                desc: 'Each survivor has 4 Ability Evolution unlock nodes (5 points each at Rank 2+). Unlocking Evolutions is a much larger power spike than putting a 5th point into a flat stat boost.',
              },
              {
                title: '3. Push Rank 5 on high-value T0 item carriers first',
                desc: 'Reaching Rank 5 unlocks both a survivor’s capstone keystone (e.g., Mechanic Magnetic Salvage, Pyro Backdraft, Tank Best Defense) and their T0 item: SWAT (Acoustic Guitar), Engineer (Power Generator), Pyro (Boiling Pot), Mechanic (Brave Toaster), Ranger (Mushroom Mushroom).',
              },
            ],
          },
        ],
      },
      {
        id: 'economy-and-quests',
        badge: '02',
        navLabel: 'Quests & Economy',
        title: 'Stacking Hub Quests & Run Economy Combos',
        blocks: [
          {
            type: 'cards',
            heading: 'Run Economy Snowball Items',
            items: [
              {
                tag: 'Rarity Climber',
                name: "Schrödinger's Cat",
                icon: ICON('icon_schrodingers-cat_4345'),
                desc: 'Every Military Training pickup promotes your locked passive by +1 rarity tier up to Legendary.',
                href: `${WIKI}/items?q=Schr`,
              },
              {
                tag: 'Chest Doubler',
                name: 'Silver Padlock',
                icon: ICON('icon_silver_padlock_5183'),
                desc: '50% chance for a bonus item set when an item is locked; 100% when paired with Golden Key.',
                href: `${WIKI}/items?q=Silver%20Padlock`,
              },
              {
                tag: 'Chest Doubler',
                name: 'Golden Key',
                icon: ICON('icon_key-gold_LP_5823'),
                desc: '25% base chance for an extra item chest roll—100% guaranteed alongside Silver Padlock.',
                href: `${WIKI}/items?q=Golden%20Key`,
              },
            ],
          },
          {
            type: 'prose',
            paragraphs: [
              'All 79 Hub Quests award Friendship Points, Progress Points, and in several cases direct Achievement unlocks. Check your active Hub Quests before picking a Leader and Arena: pairing a survivor-leader quest with a map-specific or mode-specific achievement (for example, Tank Leader + Isolated City + Difficulty II for Positive Attitude + Power of Friendship) cuts meta-grind time in half.',
              'If you are hunting repeatable quests, completing 10 repeatable quests unlocks Jade Amulet (+1% damage per point of Luck), which pairs naturally with Ranger’s Incense and the Reroll/Banish Luck items.',
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      { label: 'Browse All 79 Hub Quests in Wiki', href: `${WIKI}/quests` },
      { label: 'Browse All 245 Skill Tree Nodes in Wiki', href: `${WIKI}/skill-tree` },
      { label: '05 · Items, Synergies & Unlock Roadmap', href: `${BASE}/guides/items-synergies-and-unlock-roadmap` },
    ],
  },
];
