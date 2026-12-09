import type { GameGuidePageData } from '@/components/game-wiki/game-guide-template';

const WIKI = '/games/lost-castle-2/wiki';
const GUIDES = '/games/lost-castle-2/guides';

export const lostCastle2GuidesPart2: GameGuidePageData[] = [
  // ==================== GUIDE 05 ====================
  {
    slug: 'boss-encyclopedia-and-farming-routes',
    href: `${GUIDES}/boss-encyclopedia-and-farming-routes`,
    category: 'Bosses',
    eyebrow: 'Lost Castle 2 Guide · 05 · Bestiary & Drops',
    shortTitle: '05. Bosses & Drop Farming',
    title:
      'Lost Castle 2 Boss Encyclopedia, 22 Statue Bounties & Drop Farming Guide',
    description:
      'All 10 zones, 22 Armstrong Statue bounties with verified Normal/EX HP, ATK, and Poise stats, low-Poise stagger exploits, and how Boss inline drops differ from global monster drop tables.',
    publishedAt: '2026-12-10T00:00:00.000Z',
    versionLabel: 'DefaultPackage 2026-11-05-1433 · 63 Bosses & 721 Drop Rules',
    tldr: 'Regular monsters (145 types) have empty inline loot tables and roll exclusively from the global drop pool—so clear speed beats target-farming mobs. Bosses carry dedicated inline tables that drop Black Iron Ore early and Soul Flowers from Castle Bridge through Wizard’s Tower.',
    meta: [
      { label: 'Boss Entries', value: '63 Encounters (294 Drop Rules)' },
      { label: 'Statue Bounties', value: '22 Armstrong Targets' },
      { label: 'Low-Poise Exploits', value: '14–26 Poise (3 Bosses)' },
      { label: 'Highest Mid-Game ATK', value: 'Mutated Priest (50 ATK)' },
    ],
    chapters: [
      {
        id: 'drop-architecture',
        badge: '01',
        navLabel: 'Drop Rules',
        title: 'Global Monster Drops vs. Boss Inline Loot Tables',
        blocks: [
          {
            type: 'metrics',
            heading: 'Verified Drop Table Breakdown (721 Total Rules)',
            items: [
              {
                value: '404 Rules',
                label: 'Global Pool (Normal Monsters)',
                note: 'All 145 normal enemies draw coins, crystals, food, and consumables from global presets—never waste time farming a specific mob.',
              },
              {
                value: '257 Drops',
                label: 'Black Iron Ore (Boss Inline)',
                note: 'Guaranteed camp progression currency dropped by core bosses from Black Forest onward to unlock Hunter Gear.',
                highlight: true,
              },
              {
                value: '36 Drops',
                label: 'Soul Flower (Late Bosses)',
                note: 'Concentrated in Castle Bridge, Castle Dungeon, Black Castle, and Wizard’s Tower Phase 2/finale bosses.',
                highlight: true,
              },
            ],
          },
        ],
      },
      {
        id: 'boss-matrix',
        badge: '02',
        navLabel: '22 Boss Bounties',
        title: 'All 10 Regions & 22 Armstrong Statue Boss Table',
        lead: 'Base HP, EX/Mutated HP, ATK, and Poise values verified directly from client boss tables.',
        blocks: [
          {
            type: 'table',
            heading: 'Complete Boss Stats & Statue Bounty Reference',
            headers: [
              'Region',
              'Boss Name',
              'Statue Bounty / Achievement',
              'HP (EX / Variant)',
              'ATK · Poise',
              'Key Notes',
            ],
            rows: [
              { cells: ['Black Forest', 'Goblin Champion', 'Champion Statue · Brother, Hold On', '3,600 (EX 4,320)', '40 (42) · 70', 'Drops Black Iron Ore; heavy stagger interrupts charges.'] },
              { cells: ['Black Forest', 'Forest Guardian', 'Wood Spirit Statue · Wrath of the Black Forest', '3,400 (EX 4,080)', '38 · 90', 'Drops Black Iron Ore; watch ground root AoEs.'] },
              { cells: ['Black Forest', 'Mad Gardener', 'Evil Flower Statue · Courtyard Cleansing', '2,000→2,000 (EX 2,400)', '35 · 68→70', 'Two-phase fight; P2 drops Black Iron Ore.'] },
              { cells: ['Mudfish Swamp', 'Giant Huntspider Queen', 'Spider Nest Statue · Friendly Neighborhood Spider', '4,500 (EX 5,400)', '38 (40) · 90', 'Drops Black Iron Ore; clear spider eggs quickly.'] },
              { cells: ['Mudfish Swamp', 'Frenzy Fishoid Shaman', 'Totem Statue · Party’s Over', '4,500 (EX 5,400)', '38 (40) · 90', 'Drops Black Iron Ore; destroy buff totems first.'] },
              { cells: ['Ruined Cemetery', 'Mutated Priest', 'Priest Statue · Dreadful Mutation', '4,800 (EX 5,760)', '50 · 100', 'Highest mid-game base ATK (50)—lethal in Nightmare.'], highlight: true },
              { cells: ['Ruined Cemetery', 'Alchemist Eugene & Mad Dog Bobby', 'Alchemy Statue · Twin Fiends of the Ruined Village', '3,200 / 3,400', '30/32 · 68/80', 'Dual boss; focus down mobile Eugene first.'] },
              { cells: ['Ruined Cemetery', 'The Last Guardian', 'Evil Sword Statue · Duel', '4,600 (EX 5,520)', '40 · 20', 'Only 20 Poise—chain-staggerable with heavy skills.'], highlight: true },
              { cells: ['Saltpeter Desert', 'The Captain', 'Desert Battleship Statue · Boat on Dry Land', '4,600 (EX 6,120)', '40 · 90', 'Drops Black Iron Ore; dodge cannon barrages.'] },
              { cells: ['Saltpeter Desert', 'Treasure Anglerfish', 'Angler Statue · Diet Control', '5,000 (EX 6,850)', '38 (40) · 90', 'Huge EX HP jump (+37%); watch suction telegraph.'] },
              { cells: ['Crystal Mountain', 'Angry Thunder Spirit', 'Thunder Spirit Statue · Calming the Rage', '4,583 (EX 6,600)', '40 · 14', 'Ultra-fast (SPD 4.5) but only 14 Poise—punish landings.'], highlight: true },
              { cells: ['Crystal Mountain', 'Behemoth', 'Boulder Statue · Behold My Iron Muscles', '4,800 (EX 5,760)', '42 · 100', 'Long slam recovery; circle behind for free bursts.'] },
              { cells: ['Crystal Mountain', 'Crystal Devourer', 'Dragon Claw Statue · Dragon’s Lair', '5,800 (EX 6,960)', '40 · 100', 'Watch crystal breath cones and tail sweeps.'] },
              { cells: ['Frozen Cave', 'Phantom of the Lost Swordsman', 'Katana Statue · Bushido Duel', '3,100→3,400 (EX 3,700→4,000)', '30 · 20–26', 'Low Poise (20–26); interrupt Iaido draws with stagger skills.'], highlight: true },
              { cells: ['Frozen Cave', 'Frost Colossus', 'Spirit Tree Statue · Vigil Ends', '7,254 (EX 8,112)', '42 · 100', 'High HP bruiser; respect freeze & ice-spike zones.'] },
              { cells: ['Castle Bridge', 'Wandering Knight', 'Castle Armour Statue · Death Duel on the Bridge', '6,000→7,440 (EX 7,200→8,184)', '45 · 90→80', 'Two phases; P2 drops Soul Flower.'] },
              { cells: ['Castle Bridge', 'Nightmare Maid', 'Bear Lord Statue · Toy Uprising', '7,860 (EX 8,880)', '42 · 100', 'Paired with Bear Lord (3,840) & Leopard Knight (3,720); drops Soul Flower.'] },
              { cells: ['Castle Dungeon', 'Warden', 'Warden Statue · Saw Madness', '9,775 (EX 11,900)', '40 · 100', 'Massive HP pool; drops Black Iron Ore & Soul Flower.'] },
              { cells: ['Castle Dungeon', 'A Mysterious Shadow', 'Mage Lord Statue · Dungeon Phantom', '5,000→6,500 (EX 6,000→7,500)', '31 · 100', 'Two-phase caster; P2 drops Soul Flower.'] },
              { cells: ['Black Castle', 'Sebastian / Demon Lord of Destruction', 'Demon Horn Statue · Demon Shadow', '6,200→9,500 (EX 8,000→11,200)', '43→45 · 80→100', 'P2 drops Soul Flower; EX P2 also has an inline weapon drop rule.'] },
              { cells: ['Wizard’s Tower', 'Source of the Nightmare', 'Ethereal Nightmare Statue · Sweet Dreams', '4,550', '48 · 100', 'High base ATK (48); drops Black Iron Ore & Soul Flower.'] },
              { cells: ['Wizard’s Tower', 'Lord Alfred / The Deceitful Chaos God', 'Black Castle Lord Statue · Mastermind', '4,500 / 12,000', '33 / 35 · 100', 'True finale boss with 12,000 base HP.'], highlight: true },
            ],
          },
          {
            type: 'callout',
            style: 'warn',
            label: 'Two Classic Boss Traps',
            text: '1) Underestimating Mutated Priest’s 50 base ATK (higher than most endgame bosses) in Ruined Cemetery. 2) Overcommitting as Phase 1 hits 0 HP on Mad Gardener, Wandering Knight, A Mysterious Shadow, or Sebastian—step back immediately for the Phase 2 transition burst.',
          },
        ],
      },
    ],
    relatedLinks: [
      { label: '07. Nightmare 1–5 Survival Guide', href: `${GUIDES}/nightmare-1-to-5-survival-guide` },
      { label: '03. Main Story & 12 Memory Shards', href: `${GUIDES}/main-story-and-100-percent-collection-guide` },
      { label: 'Browse All 63 Bosses', href: `${WIKI}/bosses` },
      { label: 'Browse All 145 Monsters', href: `${WIKI}/monsters` },
    ],
  },

  // ==================== GUIDE 06 ====================
  {
    slug: 'achievements-and-bounties-combo-guide',
    href: `${GUIDES}/achievements-and-bounties-combo-guide`,
    category: 'Achievements',
    eyebrow: 'Lost Castle 2 Guide · 06 · 100% Completion',
    shortTitle: '06. 85 Achievements & 49 Bounties',
    title:
      'Lost Castle 2 All 85 Achievements & 49 Free Bounties Speed-Clear Combo Guide',
    description:
      'Stack multiple achievements and bounties in a single run: 9 Weapon Clears × 6 Partner Recruits, Nightmare 3–5 × Reif’s Class Trials, NPC requests, and the 4 hardest single-run challenges.',
    publishedAt: '2026-12-10T00:00:00.000Z',
    versionLabel: 'DefaultPackage 2026-11-05-1433 · 85 Achievements + 49 Bounties',
    tldr: 'Never grind achievements one by one. Pair your 9 weapon clear runs with the 6 uncompleted Partner recruits on Normal–NM2, then align your Nightmare 3–5 climb with Reif’s class trials—and always drop back to Normal difficulty for Plagued Body (5 curses).',
    meta: [
      { label: 'Achievements', value: '85 Total' },
      { label: 'Free Bounties', value: '49 Total' },
      { label: 'Weapon × Partner', value: '9 Weapons × 6 Partners' },
      { label: 'Co-op Required', value: 'Extreme Rescue & Battlefield Medic' },
    ],
    chapters: [
      {
        id: 'combo-weapons-partners',
        badge: '01',
        navLabel: 'Weapons × Partners',
        title: 'Combo 1: 9 Weapon Clear Achievements × 6 Partner Recruits',
        lead: 'Every time you clear with a new weapon class, recruit a partner you have not cleared with yet to score two achievements per run.',
        blocks: [
          {
            type: 'table',
            heading: '9 Weapon Clear Achievements',
            headers: ['Weapon Class', 'Official Achievement', 'Weapon Class', 'Official Achievement'],
            rows: [
              { cells: ['Single-Handed', 'Shield Hero', 'Gun', 'Musketeer'] },
              { cells: ['Two-Handed', 'Heavy Sword Warrior', 'Fist & Drill', 'Steam Demolitionist'] },
              { cells: ['Dual Blades', 'Agile Slayer', 'Staff', 'Archmage'] },
              { cells: ['Katana', 'Blademaster', 'Phantom Lantern', 'Shadow Master'] },
              { cells: ['Bow', 'Ranger Hunter', '—', '—'] },
            ],
          },
          {
            type: 'table',
            heading: '6 Partner Recruitment Achievements (Recruit & Win)',
            headers: ['Achievement', 'Partner NPC', 'Achievement', 'Partner NPC'],
            rows: [
              { cells: ['Cold Mage', 'Raven', 'Imperial Swordsman', 'Shadow'] },
              { cells: ['Fiery Passion', 'Blazeley', 'Northern Pale Rider', 'Navarre'] },
              { cells: ['Forest Ranger', 'Seren', 'Riverboat Swordsman', 'Kasumi'] },
            ],
          },
        ],
      },
      {
        id: 'combo-nightmare-trials',
        badge: '02',
        navLabel: 'NM3–5 Trials',
        title: 'Combo 2: Nightmare 3–5 Climb × Reif’s Class Trials (19 Bounties)',
        lead: 'Veteran Hunter Reif’s class trials are tied directly to Nightmare 3, 4, and 5—match your weapon choice to the active trial while pushing difficulty milestones.',
        blocks: [
          {
            type: 'rules',
            heading: 'Trial Tiers by Difficulty',
            items: [
              {
                title: 'Nightmare 3 (6 Trials)',
                desc: 'Warrior’s Trial (NM3_01), Ranger’s Trial (NM3_02), Lancer’s Honor (NM3_03), Musketeer’s Art (NM3_04), Hero’s Guard (NM3_05), and Archmage’s Dominion (NM3_06).',
              },
              {
                title: 'Nightmare 4 (8 Trials — Includes Co-op)',
                desc: 'Extreme Rescue (NM4_01 — co-op revive), Fortitude (NM4_02), Battlefield Medic (NM4_03 — co-op heal), Hero’s Legend (NM4_04_New), Warrior’s Valor (NM4_06_New), Unmoving Mountain (NM4_07), Slayer’s Cunning (NM4_08_New), Musketeer’s Potential (NM4_09_New), and Omniscient Magic (NM4_13).',
              },
              {
                title: 'Nightmare 5 (5 Trials)',
                desc: 'Ranger’s Intuition (NM5_03_New), Lancer’s Bravery (NM5_07_New), Shadow Master’s Will (NM5_10_New), Archmage’s Wisdom (NM5_11_New), and Blademaster’s Delight (NM5_12_New).',
              },
            ],
          },
        ],
      },
      {
        id: 'combo-special',
        badge: '03',
        navLabel: 'Special & NPC',
        title: 'Combo 3: NPC Requests, 4 Single-Run Challenges & Long-Term Goals',
        blocks: [
          {
            type: 'checklist',
            heading: 'NPC Requests & 4 High-Value Single-Run Achievements',
            items: [
              { label: 'Stylist Dazzle', text: 'The Tailor’s Path (unlock 60+ equipment Codex entries) & Art is EXPLOSION (drink a mystery potion to trigger the Afro look).' },
              { label: 'Blacksmith Nadia & Nasir', text: 'Collect Weapon Codex Entries, Weapon Research (NM5_13), and Ethereal’s Message (deliver Nasir’s crystal to Wizard’s Tower).' },
              { label: 'Dragon Bones Unite', text: 'Collect all 6 Fire Dragon Souls in one winning run.' },
              { label: 'Plagued Body (Do on Normal!)', text: 'Win a run while carrying 5 Curses—always drop to Normal difficulty with Green Runes so Fear/Fragility curses do not one-shot you.' },
              { label: 'Everything Available & I Am Legend', text: 'Win with 3 Alchemy Amulets equipped (upgrade Marquion’s hut to 3 slots first), and craft a Legendary Treasure in a winning run.' },
              { label: 'Long-Term Camp & Black Market', text: 'Max all 3 camp wings (Unity of Purpose, Exquisite Craftsmanship, Equal Exchange), unlock/resonate all 27 Soul Inscriptions, fuse top Soulstones, and buy 50 decorations + all replicas from Greedrick (Consumerism, High Cost-Effectiveness).' },
            ],
          },
          {
            type: 'callout',
            style: 'warn',
            label: 'Co-op Requirement Warning',
            text: 'Extreme Rescue (NM4_01) and Battlefield Medic (NM4_03) require reviving or healing allies and cannot be completed solo—knock them out alongside your first online co-op session.',
          },
        ],
      },
    ],
    relatedLinks: [
      { label: '03. Main Story & 12 Memory Shards', href: `${GUIDES}/main-story-and-100-percent-collection-guide` },
      { label: '08. Soulstones & Camp Progression', href: `${GUIDES}/soulstones-inscriptions-alchemy-camp-guide` },
      { label: 'Search All 146 Quests & Achievements', href: `${WIKI}/quests-and-achievements` },
    ],
  },

  // ==================== GUIDE 07 ====================
  {
    slug: 'nightmare-1-to-5-survival-guide',
    href: `${GUIDES}/nightmare-1-to-5-survival-guide`,
    category: 'Nightmare',
    eyebrow: 'Lost Castle 2 Guide · 07 · High Difficulty',
    shortTitle: '07. Nightmare 1–5 Survival',
    title:
      'Lost Castle 2 Nightmare 1–5 Survival, Camp Priority & 14-Curse Avoidance Guide',
    description:
      'Survive Nightmare 1–5 boss HP inflation (+15% to +44%) using the four survival pillars, optimal Camp Facility upgrade order, and a full danger ranking of all 14 Curses.',
    publishedAt: '2026-12-10T00:00:00.000Z',
    versionLabel: 'DefaultPackage 2026-11-05-1433 · 14 Curses & 29 Facilities',
    tldr: 'Nightmare bosses gain +15% to +44% HP and punish glass-cannon builds relentlessly. Front-load survival with Shield Charger, flat DEF, Mana-to-Shield conversion, and Emergency Mechanism at Camp, and immediately cleanse Fear, Fragility, Spiked, Lame, or Corruption curses before any boss door.',
    meta: [
      { label: 'EX Boss HP Scaling', value: '+17.9% to +44.0%' },
      { label: 'Survival Pillars', value: 'Shield · DEF · MP Shield · HP' },
      { label: 'Camp Facilities', value: '29 Upgrades Prioritized' },
      { label: 'Lethal Curses', value: '5 Must-Cleanse Curses' },
    ],
    chapters: [
      {
        id: 'boss-inflation',
        badge: '01',
        navLabel: 'HP Scaling',
        title: 'Verified Normal vs. EX Boss HP Inflation',
        blocks: [
          {
            type: 'metrics',
            heading: 'Sample Boss HP Jumps in High Difficulty',
            items: [
              { value: '+44.0%', label: 'Angry Thunder Spirit', note: '4,583 → 6,600 HP (paired with 4.5 Move SPD).', highlight: true },
              { value: '+37.0%', label: 'Treasure Anglerfish', note: '5,000 → 6,850 HP.', highlight: true },
              { value: '+21.7%', label: 'Warden', note: '9,775 → 11,900 HP.' },
              { value: '+17.9%', label: 'Demon Lord of Destruction (P2)', note: '9,500 → 11,200 HP.' },
            ],
          },
        ],
      },
      {
        id: 'survival-pillars',
        badge: '02',
        navLabel: '4 Survival Pillars',
        title: 'The Four Nightmare Survival Pillars (Ranked)',
        blocks: [
          {
            type: 'rules',
            heading: 'Build Defense Before Chasing Overkill DPS',
            items: [
              {
                title: '1. Full Hit Negation (Shield Layers)',
                desc: 'Preventing a hit beats mitigating it. Draft Shield Charger (T4, auto-stacks up to 3 shields every room), Fishoid Guardian’s Totem (T4), and Ice shield treasures.',
              },
              {
                title: '2. Scarce Flat DEF + Green Rune Stacks',
                desc: 'Hold onto flat DEF armor (Arcane Battle Robes DEF +2) and activate Green Rune 1-stack and 4-stack DEF bonuses to blunt multi-hit combos.',
              },
              {
                title: '3. Mana-as-Health Conversion (Blue Builds)',
                desc: 'Werther’s Flawless Crystal Ball (T4, spends MP to absorb 40% damage) and Riyado Energy Crystal (T4, +1 DEF per 120 Max MP).',
              },
              {
                title: '4. Lv.4–Lv.5 Armor Max HP Buffer',
                desc: 'Upgrade a high-base Heavy or Light Armor to Lv.4–5 (180–231 base HP) before late bosses so high-ATK swings like Mutated Priest (50 ATK) cannot one-shot you.',
              },
            ],
          },
        ],
      },
      {
        id: 'camp-priority',
        badge: '03',
        navLabel: 'Camp Upgrades',
        title: 'Camp Facility Upgrade Priority Before Nightmare 3–5',
        blocks: [
          {
            type: 'checklist',
            heading: 'T0 Survival & T1 Economy Infrastructure',
            items: [
              { label: 'T0 — Emergency Mechanism', text: 'Adds an automatic lifesaving revive trigger to your Elixir Vial—the #1 Nightmare insurance upgrade.' },
              { label: 'T0 — Expanded Elixir Vial & Restoration Potion', text: 'Raises healing capacity and low-HP recovery safety across long runs.' },
              { label: 'T0 — Expanded Amulet (2 & 3 Slots)', text: 'Unlocks up to 3 Alchemy Amulets active from Room 1.' },
              { label: 'T1 — Treasury Refresh & Ethereal Discount Permission', text: 'Dramatically improves consistency for landing Tier 4–5 build pieces.' },
              { label: 'T1 — Ethereal Compression Tech (Weight +1 / +2)', text: 'Two extra backpack slots mean two more survival or bridge treasures.' },
              { label: 'T1 — Armor Proficiency & Ethereal Runed Hammer', text: 'Adds extra Rune color stacks and combat bonuses to equipped armor.' },
            ],
          },
        ],
      },
      {
        id: 'curses',
        badge: '04',
        navLabel: '14 Curses',
        title: 'All 14 Curses — Nightmare Danger Rating',
        blocks: [
          {
            type: 'table',
            heading: 'Verified Curse Risk Matrix',
            headers: ['Risk Tier', 'Official Curse Name', 'Effect & Nightmare Impact'],
            rows: [
              { cells: ['LETHAL (Cleanse ASAP)', 'Fear Curse', 'Increases damage taken from the stage boss—fatal if kept into a boss room.'], highlight: true },
              { cells: ['LETHAL (Cleanse ASAP)', 'Fragility Curse', 'Reduces DEF—massively amplifies every multi-hit Nightmare attack.'], highlight: true },
              { cells: ['LETHAL (Cleanse ASAP)', 'Spiked Curse', 'Every dodge before room clear drains HP into wound damage—kills dodge-heavy melee builds.'], highlight: true },
              { cells: ['LETHAL (Cleanse ASAP)', 'Lame Curse', 'Shortens dodge distance—prevents escaping wide boss AoE circles.'], highlight: true },
              { cells: ['LETHAL (Cleanse ASAP)', 'Corruption Curse', 'Reduces Elixir Vial healing—cripples sustain.'], highlight: true },
              { cells: ['Manageable (Situational)', 'Aging Curse · Life Sacrifice · Ambush Curse · Weakness Curse', 'Lowers Max HP, sacrifices Max HP for loot, increases backstab damage, or lowers Crit %. Manageable if your build compensates.'] },
              { cells: ['Manageable (Situational)', 'Red / Green / Blue Rune Curses · Darkness Curse · Soul Crystal Curse', 'Lowers a Rune color, shrinks vision radius, or drops Soul Crystals when hit. Cleanse if it breaks your 2-stack Rune threshold.'] },
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      { label: '05. Boss Encyclopedia & Farming', href: `${GUIDES}/boss-encyclopedia-and-farming-routes` },
      { label: '08. Soulstones & Camp Progression', href: `${GUIDES}/soulstones-inscriptions-alchemy-camp-guide` },
      { label: 'Filter All Curses & Powers', href: `${WIKI}/powers?group=Curse` },
      { label: 'Browse Camp Facilities', href: `${WIKI}/camp-and-npcs?group=Camp%20Facility` },
    ],
  },

  // ==================== GUIDE 08 ====================
  {
    slug: 'soulstones-inscriptions-alchemy-camp-guide',
    href: `${GUIDES}/soulstones-inscriptions-alchemy-camp-guide`,
    category: 'Camp & Meta',
    eyebrow: 'Lost Castle 2 Guide · 08 · Meta Progression',
    shortTitle: '08. Soulstones, Inscriptions & Alchemy',
    title:
      'Lost Castle 2 Soulstones, 27 Soul Inscriptions, Alchemy & Camp NPC Guide',
    description:
      'Complete meta-progression guide covering all 27 Soul Inscriptions (199 linked buffs), Soulstone smelting/fusion, 62 Alchemy Materials including the 2 dual-socket drops, and all 8 Camp NPCs.',
    publishedAt: '2026-12-10T00:00:00.000Z',
    versionLabel: 'DefaultPackage 2026-11-05-1433 · 27 Inscriptions · 62 Alchemy',
    tldr: 'Unlock the Alchemist’s Hut, Blacksmith, and Ethereal Statue first, then expand Marquion’s Alchemy Amulet to 3 sockets and slot the game’s only two dual-socket materials (Corroded Armor Fragment and Demon Lord Carapace Fragment) while resonating all 3 Soul Inscriptions for your main weapon.',
    meta: [
      { label: 'Soul Inscriptions', value: '27 Relics · 199 Buffs' },
      { label: 'Alchemy Materials', value: '62 Total (2 Dual-Socket)' },
      { label: 'Amulet Slots', value: 'Up to 3 Active Pre-Run' },
      { label: 'Camp NPCs', value: '8 Core Functional NPCs' },
    ],
    chapters: [
      {
        id: 'inscriptions',
        badge: '01',
        navLabel: '27 Inscriptions',
        title: 'All 27 Soul Inscriptions & Resonance System',
        lead: 'Each of the 9 weapon classes owns 3 Soul Inscriptions (1 base + 2 specialized relics), unlocking 199 in-run inscription buffs and 4 milestones (Master of All Arts, Weapon Master, War Soul Recast, Peak Warrior).',
        blocks: [
          {
            type: 'table',
            heading: '27 Soul Inscriptions by Weapon Class',
            headers: ['Weapon Class', 'Base Relic', 'Specialized Relic A', 'Specialized Relic B', 'Core Playstyle Shift'],
            rows: [
              { cells: ['Single-Handed', 'Treasure Hunter’s Spirit', 'Avenger Warrior’s Relic', 'Fearless Warrior’s Relic', 'Shield-counter bursts & melee sustain'] },
              { cells: ['Two-Handed', 'Treasure Hunter’s Spirit', 'Furious Warrior’s Relic', 'Ironbone Brute’s Relic', 'Charged heavy swings & hyper-armor trades'] },
              { cells: ['Dual Blades', 'Treasure Hunter’s Spirit', 'Blade Warrior’s Relic', 'Blade Dancer’s Relic', 'Combo attack speed & dash-chase uptime'] },
              { cells: ['Katana', 'Treasure Hunter’s Spirit', 'Sword Master’s Relic', 'Vagabond’s Relic', 'Iaido draw slashes & precision counter multipliers'] },
              { cells: ['Bow', 'Treasure Hunter’s Spirit', 'Thundering Ranger’s Relic', 'Strong Arm Archer’s Relic', 'Explosive AoE procs / replaces burst shot with piercing or volley arrows'] },
              { cells: ['Gun', 'Treasure Hunter’s Spirit', 'Lucky Hunter’s Relic', 'Special Gunner’s Relic', 'Crit ammo procs & heat/special-shot cycles'] },
              { cells: ['Fist & Drill', 'Treasure Hunter’s Spirit', 'Volcano Warrior’s Relic', 'Cannon Fighter’s Relic', 'Overheat flame jets & heavy cannon blasts'] },
              { cells: ['Staff', 'Treasure Hunter’s Spirit', 'Arcane Master’s Relic', 'Ethereal Mage’s Relic', 'Elemental spell combos & mana cycling'] },
              { cells: ['Phantom Lantern', 'Treasure Hunter’s Spirit', 'Dark Flame Walker’s Relic', 'Shadow Stepper’s Relic', 'Phantom summon synergy & soul-fire bursts'] },
            ],
          },
          {
            type: 'callout',
            style: 'warn',
            label: 'Test New Inscriptions at Camp First',
            text: 'Specialized Inscriptions can alter core weapon inputs (for example, replacing Bow burst fire with charged piercing arrows). Always test newly resonated relics on the training dummy for 60 seconds before entering Nightmare.',
          },
        ],
      },
      {
        id: 'soulstones',
        badge: '02',
        navLabel: 'Soulstones',
        title: 'Soulstone Smelting & Fusion at Nia',
        blocks: [
          {
            type: 'rules',
            heading: 'Endgame Soulstone Progression',
            items: [
              { title: 'Smelting & Rerolling', desc: 'Recycle surplus Soulstones at Nia to roll stats that match your main Rune and Weapon archetype.' },
              { title: 'Fusion & Great Success (Soul Burst)', desc: 'Fuse lower-tier Soulstones into higher tiers; triggering Great Success leaps quality tiers.' },
              { title: 'BiS Targets (3 Achievements)', desc: 'Dual-affix Soulstone (Brilliant Soulstone), Level 5 max-tier Soulstone (Perfect Soulstone), and unique-effect Special Soulstone (Supreme Soulstone).' },
            ],
          },
        ],
      },
      {
        id: 'alchemy',
        badge: '03',
        navLabel: '62 Alchemy',
        title: 'Alchemy Amulets & Top Materials (Marquion)',
        blocks: [
          {
            type: 'rules',
            heading: 'Dual-Socket Boss Drops vs. 3-Tier Single-Socket Lines',
            items: [
              {
                title: 'The Only 2 Dual-Socket Materials (Top Priority)',
                desc: 'Corroded Armor Fragment (dropped by Demon Knight) and Demon Lord Carapace Fragment (dropped in Black Castle depths) deliver top-tier dual-socket pre-run power.',
              },
              {
                title: 'Best Single-Socket Lv.1 → Lv.3 Lines (60 Materials)',
                desc: 'Casters/Status: Vial of Strange Matter → Strange Alchemic Matter → Arcane Alchemic Matter. Heavy/Sustain: Small Sarcoma Chunk → Humanoid Sarcoma → Giant Humanoid Sarcoma, and Mutant Residual Blood → Mutant Blood. Firearms/Explosives: Small → Standard → Large Gunpowder Pouch. Rune builds: Tainted Rune Wedge (Source of the Nightmare).',
              },
            ],
          },
        ],
      },
      {
        id: 'camp-npcs',
        badge: '04',
        navLabel: '8 Camp NPCs',
        title: 'Camp Functional NPC Quick Reference',
        blocks: [
          {
            type: 'table',
            heading: 'All 8 Core Camp NPCs',
            headers: ['NPC', 'Role & Services'],
            rows: [
              { cells: ['Armstrong', 'Expedition Camp construction & 22 Boss Statue bounties.'] },
              { cells: ['Nia', 'Main story progression, Memory Shard decoding, Soulstone smelting & fusion.'] },
              { cells: ['Marquion', 'Alchemist’s Hut upgrades, Elixir Vial capacity/Emergency Mechanism, Alchemy Amulets.'] },
              { cells: ['Nadia & Selena', 'Blacksmith upgrades, starter weapon rack expansion, weapon enchantments & Runed Hammer.'] },
              { cells: ['Greedrick', 'Black market goblin merchant selling camp decorations & replicas.'] },
              { cells: ['Dazzle', 'Goblin stylist handling transmog and appearance bounties.'] },
              { cells: ['Nasir', 'Caged Ethereal offering the Wizard’s Tower message delivery quest.'] },
              { cells: ['Eliana', 'Wandering fortune teller offering pre-run divination buffs.'] },
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      { label: '07. Nightmare 1–5 Survival Guide', href: `${GUIDES}/nightmare-1-to-5-survival-guide` },
      { label: '04. All 9 Weapon Classes & Armors', href: `${GUIDES}/all-9-weapon-classes-and-armor-builds` },
      { label: 'Browse All 27 Soul Inscriptions', href: `${WIKI}/inscriptions` },
      { label: 'Browse All 62 Alchemy Materials', href: `${WIKI}/alchemy` },
    ],
  },
];
