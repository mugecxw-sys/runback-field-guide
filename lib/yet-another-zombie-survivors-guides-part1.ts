import type { GameGuidePageData } from '@/components/game-wiki/game-guide-template';

const BASE = '/games/yet-another-zombie-survivors';
const WIKI = `${BASE}/wiki`;
const ICON = (id: string) =>
  `/images/games/yet-another-zombie-survivors/icons/${id}.webp`;
const VER = 'PC v1.0.2 (Build 26074946) · IL2CPP Verified';
const PUB = '2026-12-10';

export const yazsGuidesPart1: GameGuidePageData[] = [
  {
    slug: 'beginner-and-survivor-roster-guide',
    href: `${BASE}/guides/beginner-and-survivor-roster-guide`,
    category: 'Start & Roster',
    eyebrow: 'YAZS Guide · 01 Start & Roster',
    title: 'Beginner Guide & All 9 Survivors Roster (v1.0.2)',
    shortTitle: '01 · Beginner & 9 Survivors',
    description:
      'Learn the v1.0.2 core run loop, upgrade priorities, and how all 9 playable survivors (including Ranger) fit into a three-person squad.',
    publishedAt: PUB,
    versionLabel: VER,
    tldr: 'Start with SWAT as leader alongside Tank and Engineer. Push one primary weapon to Tier 2 before spreading points thin, keep moving in wide clockwise loops so grenades and turrets chew through the trail behind you, and unlock the other six survivors—including Ranger—through Hub progress and milestone runs.',
    meta: [
      { label: 'Patch Baseline', value: 'PC v1.0.2' },
      { label: 'Playable Roster', value: '9 Survivors (3 Starter + 6 Unlock)' },
      { label: 'Run Length', value: 'Normal 20m · Hardcore 10m' },
      { label: 'Squad Cap', value: '1 Leader + 2 Teammates' },
    ],
    chapters: [
      {
        id: 'core-loop',
        badge: '01',
        navLabel: 'Core Loop',
        title: 'How a Run Actually Scales',
        lead: 'Every run is a three-person squad anchored by your Leader’s passive perk, weapon evolutions, and Skill Tree unlocks.',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Your squad starts with a single Leader and rescues up to two additional survivors from SOS flares on the map. Picking the right Leader matters more than raw weapon DPS at minute zero: their leader perk stays active all run, and their Skill Tree synergies dictate which teammates unlock combo bonuses.',
              'Normal mode runs 20 minutes across 19–20 waves (60s per wave, 120s for the final wave), while Hardcore compresses the exact same wave count into 10 minutes (30s per wave). Never stand still unless your build is built around Camping Set—horde density ramps fast and late-run elites hit for 400–500 damage.',
            ],
          },
          {
            type: 'rules',
            heading: 'In-Run Upgrade Priority Order',
            items: [
              {
                title: '1. Push one reliable carry weapon to Tier 2 first',
                desc: 'Spreading levels across three low-tier guns leaves you unable to clear mid-run elites (Witch at 2,500 HP, Butcher at 5,000 HP). Get your Leader’s weapon evolved first.',
              },
              {
                title: '2. Grab one crowd-control or zone ability early',
                desc: 'A single point in Grenade Trail (300×2 base), Electro-Turret (80 DMG / 1.5s), or Cryo-Turret stabilizes waves 0–4 while you hunt SOS flares and chests.',
              },
              {
                title: '3. Patch movement speed and armor before minute 10',
                desc: 'Regular zombies hit for 100–250 and Chargers sprint at 7.10 speed with 0× knockback. Movement speed buys space; Armor prevents two-shot deaths.',
              },
              {
                title: '4. Build around Damage Hashtags & Military Training',
                desc: 'Stacking matching elemental/physical tags unlocks Gem scaling and status combos. Lock high-rarity Military Training passives whenever Schrödinger’s Cat is in play.',
              },
            ],
          },
        ],
      },
      {
        id: 'roster',
        badge: '02',
        navLabel: 'All 9 Survivors',
        title: 'Complete 9-Survivor Roster & Roles',
        lead: 'SWAT, Tank, and Engineer start unlocked; Huntress, Ghost, Medic, Pyro, Mechanic, and Ranger round out the full v1.0.2 roster.',
        blocks: [
          {
            type: 'table',
            heading: 'Playable Survivors Overview (v1.0.2)',
            headers: ['Survivor', 'Availability', 'Core Role', 'Signature Strengths'],
            rows: [
              { cells: ['SWAT', 'Starter', 'Ranged DPS & Explosives', 'Steady rifle/grenade output, reload support, Grenade Trail & Bombing Strike'], highlight: true },
              { cells: ['Tank', 'Starter', 'Frontline & Retaliation', 'High HP/Armor ceiling, Shotgun/Minigun, Rage Burst & Sawblade Drone'] },
              { cells: ['Engineer', 'Starter', 'Turrets & Shock Utility', 'Electro-Turret (1.0s CD branch), Energy Shield projectile block, EMP Grenade'] },
              { cells: ['Huntress', 'Unlockable', 'Single-Target & Crit', 'Bow/Arrow Rain scaling, Trap control, +50% crit vs Marked targets with Ranger'] },
              { cells: ['Ghost', 'Unlockable', 'Melee, Bleed & Dodge', 'Kunai/Shuriken bursts, Holo-Decoy freeze/taunt, high evasion & bleed'] },
              { cells: ['Medic', 'Unlockable', 'Healing & Chemical DoT', 'Medical Drone: Defense (30s shield), Toxify scaling, Emergency Protocol sustain'] },
              { cells: ['Pyro', 'Unlockable', 'Fire & Multi-Status DoT', 'Molotov multi-hit zones, Fire Walk, Backdraft weapon scaling from Burn stacks'] },
              { cells: ['Mechanic', 'Unlockable', 'Drones, Cryo & Tech', 'Cryo-Turret freeze triangle, Transmitter overclock, Rank 5 Magnetic Salvage (+100% CDR)'] },
              { cells: ['Ranger', 'Unlockable', 'Companions & Control', 'Good Boy & Falcon (1.875× Marked + Whistle), Incense sustain/crit, Crossbow'], highlight: true },
            ],
          },
          {
            type: 'cards',
            heading: 'Recommended Starter Trio',
            items: [
              {
                tag: 'Starter · Leader',
                name: 'SWAT',
                icon: ICON('UI_Dialog_Portret_SWAT_Main_4974'),
                desc: 'Cleanest first-run leader. Evolves into Grenade Launcher or Assault Rifle while Grenade Trail clears pursuit lines.',
                href: `${WIKI}/weapons?group=SWAT`,
              },
              {
                tag: 'Starter · Utility',
                name: 'Engineer',
                icon: ICON('UI_Dialog_Portret_Engineer_Main_5930'),
                desc: 'Electro-Turret and Energy Shield cover both crowd clear and projectile defense from wave one.',
                href: `${WIKI}/abilities?group=Engineer`,
              },
              {
                tag: 'Starter · Frontline',
                name: 'Tank',
                icon: ICON('UI_Dialog_Portret_Tank_Main_4641'),
                desc: 'Adds armor, Rage Burst team buff, and forgiving durability while you learn boss tells.',
                href: `${WIKI}/skill-tree?group=Tank`,
              },
            ],
          },
          {
            type: 'callout',
            style: 'good',
            label: 'Don’t Skip Ranger',
            text: 'Older guides written before v1.0 only list 8 survivors. Ranger is the 9th playable survivor and anchors both the strongest Boss-killer comp (1.875× companion multiplier) and the safest Endless scaler (Good Boy: Retriever + Incense).',
          },
        ],
      },
    ],
    relatedLinks: [
      { label: 'Browse All 9 Survivors in Wiki', href: `${WIKI}/survivors` },
      { label: '02 · Damage Formulas & Ability Scaling', href: `${BASE}/guides/damage-formulas-and-ability-scaling` },
      { label: '03 · 8 Meta Squad Builds', href: `${BASE}/guides/meta-squad-builds` },
    ],
  },

  {
    slug: 'damage-formulas-and-ability-scaling',
    href: `${BASE}/guides/damage-formulas-and-ability-scaling`,
    category: 'Mechanics & Math',
    eyebrow: 'YAZS Guide · 02 Mechanics & Math',
    title: 'IL2CPP Damage Formulas, Multipliers & Ability Scaling',
    shortTitle: '02 · Damage Formulas & Scaling',
    description:
      'Verified v1.0.2 IL2CPP damage math across all 108 abilities and 175 damage branches: S1/S2/S0 scaling, Ranger 1.875× Marked multiplier, Burn vs Toxify ticks, and all 16 zero-direct-damage skills.',
    publishedAt: PUB,
    versionLabel: VER,
    tldr: 'Ability scaling revolves around three runtime inputs: S1 (damage), S2 (count), and S0 (cooldown). Ranger companions hit for 1.875× against Marked enemies under Animal Whistle: Rally, Burn snapshots your Fire tag count (N1) on stack entry whereas Toxify re-reads your Chemical tag count (N3) every tick, and 16 utility abilities deal literally 0 direct HP damage.',
    meta: [
      { label: 'Abilities Audited', value: '108 (36 Base + 72 Evos)' },
      { label: 'Damage Branches', value: '175 Verified Branches' },
      { label: 'Companion Peak', value: '1.875× (Marked × Rally)' },
      { label: 'Zero-DMG Utility', value: '16 Abilities (fixed_zero)' },
    ],
    chapters: [
      {
        id: 'core-vars',
        badge: '01',
        navLabel: 'Core Variables',
        title: 'S1 / S2 / S0 & Hidden Multipliers',
        lead: 'Every formula below comes directly from IL2CPP native traces on PC v1.0.2 (`ability_damage.json` & `damage_branches.json`).',
        blocks: [
          {
            type: 'formula',
            heading: 'Verified Runtime Equations',
            lines: [
              'S1 = BaseDamage + InRunDamageUpgrades + SkillTreeDamageOffset',
              'S2 = BaseCount + InRunCountUpgrades + SkillTreeCountOffset',
              'S0 = LiveCooldown (Pulsar & Attack Drone re-apply S0 × (1 - ownerStat[17]))',
              'Ranger Companion Multiplier = markedDamageMultiplier (1.5×) × M_whistle (1.25×) = 1.875×',
              'Burn Tick (every 0.5s)   = Burn_DamagePerTick + 3 × N1_at_stack_entry  [Snapshots Fire tags]',
              'Toxify Tick (every 1.0s) = Toxify_DamagePerTick + 3 × N3_at_tick      [Dynamic Chemical tags]',
            ],
          },
          {
            type: 'metrics',
            heading: 'Key Verified Breakpoints',
            items: [
              { value: '1.875×', label: 'Ranger Companion Peak', note: '1.5× Marked × 1.25× Animal Whistle: Rally', highlight: true },
              { value: '0.5s vs 1.0s', label: 'Burn vs Toxify Cadence', note: 'Burn snapshots N1; Toxify re-reads N3 live' },
              { value: '1.0s vs 2.0s', label: 'Electro-Turret Branches', note: 'Cooldown branch fires twice as fast as Flytrap' },
              { value: '16', label: 'fixed_zero Abilities', note: 'Pure buff/utility; 0 direct HP damage by design' },
            ],
          },
          {
            type: 'callout',
            style: 'good',
            label: 'Why Toxify Scales Differently Late-Game',
            text: 'Because Toxify re-reads your live Chemical hashtag count (N3) on every 1.0s tick, picking up Chemical tag items or Research Pod bonuses mid-fight immediately boosts poison stacks that are already ticking on a boss. Burn locks N1 when the stack is applied, so stack Fire tags before engaging.',
          },
        ],
      },
      {
        id: 'multi-branch',
        badge: '02',
        navLabel: 'Multi-Hit Splits',
        title: 'Multi-Segment Ability Splits Worth Knowing',
        lead: 'Several high-tier evolutions split S1 across distinct hitboxes rather than applying 100% on every touch.',
        blocks: [
          {
            type: 'table',
            heading: 'Verified Multi-Branch Damage Splits',
            headers: ['Ability / Evolution', 'Primary Split', 'Secondary / Zone Split', 'Practical Takeaway'],
            rows: [
              { cells: ['Molotov: Freeze / Napalm', 'Landing blast: 0.5 × S1 (175 / 150)', 'Fire pool: 1/3 × S1 (116.7 / 100); Deodorant zone: 1.0 × S1 (350 / 300)', 'Molotov: Freeze guarantees freeze + 3 overlapping damage sources'], highlight: true },
              { cells: ['Sawblade Drone: Enchanted', 'Main blades: 150 × 5', 'Elemental synergy proc: 0.5 × S1', 'Great status applicator for multi-tag builds'] },
              { cells: ['Improvised Bomb (Synergy)', 'Main blast: 1.0 × S1', 'Synergy wrench proc: 0.5 × S1', 'Adds free chip damage when Mechanic synergy is active'] },
              { cells: ['Kunai Dance: Cyanide vs Micro-Bomb', 'Cyanide: 50 × 26 = 1,300 model + live N3 Toxify', 'Micro-Bomb: 90 × 13 = 1,170 model', 'Cyanide wins both raw model damage and boss DoT scaling'], highlight: true },
              { cells: ['Electro-Turret: Cooldown vs Flytrap', 'Cooldown: 160 DMG / 1.0s interval', 'Flytrap: 140 DMG / 2.0s interval + taunt', 'Pick Cooldown for raw DPS; pick Flytrap only when you need taunt pull'] },
              { cells: ['Minefield: Shrapnel', '350 × 7 = 2,450 single-cycle model', 'Triggers behind kiting path', 'Top boss-kiting burst for starter SWAT/Tank squads'] },
            ],
          },
        ],
      },
      {
        id: 'zero-damage',
        badge: '03',
        navLabel: '16 Zero-DMG Skills',
        title: 'The 16 Zero-Direct-Damage (fixed_zero) Abilities',
        lead: 'If one of these shows 0 on the post-run damage breakdown, it is not bugged—its damage branch is hardcoded to zero because its entire value is buffs, shields, or multipliers.',
        blocks: [
          {
            type: 'table',
            heading: 'All 16 fixed_zero Abilities (v1.0.2)',
            headers: ['Ability Family', 'Branches Count', 'Owner', 'Actual Value'],
            rows: [
              { cells: ['Rage Burst (+ both evolutions)', '3', 'Tank', '14s squad-wide combat buff (Co-op branch shares full buff)'] },
              { cells: ['Stimpack (+ both evolutions)', '3', 'Medic', 'Tough Skin grants +100 Armor for 6s'] },
              { cells: ['No Pain, No Gain (+ both evolutions)', '3', 'Pyro', 'Pure stat conversion; avoid Commando branch if new (-75% regen)'] },
              { cells: ['Incense (+ both evolutions)', '3', 'Ranger', 'Steady HP regen + Crit/Luck ramp, or Fear CC on Doom branch'] },
              { cells: ['Animal Whistle (+ both evolutions)', '3', 'Ranger', 'Applies Marked + Rally 1.25× companion multiplier or Panic +100 Armor'] },
              { cells: ['Medical Drone: Defense', '1', 'Medic', 'Generates a free hit-immunity shield every 30s (One-Hit MVP)'], highlight: true },
            ],
          },
          {
            type: 'callout',
            style: 'warn',
            label: 'Verification Boundary',
            text: 'All 108 ability base inputs, multipliers, and branch weights above are client-verified. Final post-mitigation weapon DPS curves against moving multi-target packs still depend on runtime collision overlap and remain unasserted.',
          },
        ],
      },
    ],
    relatedLinks: [
      { label: 'Inspect All 108 Abilities & Formulas in Wiki', href: `${WIKI}/abilities` },
      { label: '03 · 8 Meta Squad Builds', href: `${BASE}/guides/meta-squad-builds` },
      { label: '05 · Items, Synergies & Unlock Roadmap', href: `${BASE}/guides/items-synergies-and-unlock-roadmap` },
    ],
  },

  {
    slug: 'meta-squad-builds',
    href: `${BASE}/guides/meta-squad-builds`,
    category: 'Builds & Comps',
    eyebrow: 'YAZS Guide · 03 Meta Squad Builds',
    title: '8 Data-Calibrated Meta Squad Builds (v1.0.2)',
    shortTitle: '03 · 8 Meta Squad Builds',
    description:
      'All 8 calibrated three-survivor squad archetypes for v1.0.2—from starter Iron Triangle to 5M HP Boss-Killers, Turret Loops, Boiling Pot DoTs, and One-Hit clears.',
    publishedAt: PUB,
    versionLabel: VER,
    tldr: 'Pick your squad for the mode you are running: SWAT+Tank+Engineer handles every early clear, Engineer+Mechanic+SWAT locks down 26/s Extermination waves, Huntress+Ranger+Ghost melts 5M HP Difficulty III bosses with the 1.875× companion multiplier, and Ranger+Pyro+Engineer scales infinitely in Endless.',
    meta: [
      { label: 'Meta Archetypes', value: '8 Calibrated Comps' },
      { label: 'Best Starter', value: 'SWAT + Tank + Engineer' },
      { label: 'Best Boss Killer', value: 'Huntress + Ranger + Ghost' },
      { label: 'Best Endless', value: 'Ranger + Pyro + Engineer' },
    ],
    chapters: [
      {
        id: 'overview-matrix',
        badge: '01',
        navLabel: 'Build Matrix',
        title: 'Quick Comparison: Which Comp for Which Mode?',
        blocks: [
          {
            type: 'table',
            heading: '8 Meta Squad Archetypes at a Glance',
            headers: ['Archetype', 'Squad (Leader First)', 'Best Mode / Goal', 'Core Engine'],
            rows: [
              { cells: ['1. Iron Triangle Explosives', 'SWAT + Tank + Engineer', 'Starter / Normal / Hardcore', 'Grenade Trail: Shrapnel + Minefield (2,450 model) + Electro-Turret'], highlight: true },
              { cells: ['2. Turret & Magnet Loop', 'Engineer + Mechanic + SWAT', 'Extermination (26/s) / Lab', 'Electro-Turret: Cooldown (1.0s) + Cryo Triangle + Magnetic Salvage'] },
              { cells: ['3. Boiling Pot Multi-Status', 'Pyro + Medic + Engineer', 'High-Density / Multi-Tag', 'Gaslighter (+20%/status) + Boiling Pot + Brave Toaster + 4–6 statuses'], highlight: true },
              { cells: ['4. Marked Boss-Killer', 'Huntress + Ranger + Ghost', 'Boss Rush / Diff III (5M HP)', 'Good Boy: Doberman + Falcon (1.875× Marked×Rally) + Full-HP Crit trio'] },
              { cells: ['5. High-Dodge Bleed Melee', 'Ghost + Mechanic + Medic', 'Super Elites / Melee Clears', 'Kunai: Cyanide (1,300+Toxify) + Smooth Moves/Hyperactivity 100% dodge'] },
              { cells: ['6. Immortal Retaliation Tank', 'Tank + Medic + Pyro', 'Face-Tank / Hazard Achievements', 'Devil’s Deal + Positive Attitude/Retaliation loop + Pills/MedKit +100% DMG'] },
              { cells: ['7. Endless Gem / Tag Scaler', 'Ranger + Pyro + Engineer', 'Endless / 2-Hour Survival', 'Good Boy: Retriever + Omnigeode Gem Trio OR Ultra Instinct 30+'] },
              { cells: ['8. Solo / One-Hit Cheese', 'Engineer + Ghost + Ranger', 'Mode 4 One-Hit / Solo Limits', 'Medical Drone: Defense (30s shield) + Energy Shield + Perma Frozen'] },
            ],
          },
        ],
      },
      {
        id: 'all-around-and-clear',
        badge: '02',
        navLabel: 'Clear & DoT',
        title: 'Builds 01–03: Starter, Turret Lock & Multi-Status',
        blocks: [
          {
            type: 'rules',
            heading: 'Execution Notes (Builds 01–03)',
            items: [
              {
                title: '01 · Iron Triangle Explosives (SWAT + Tank + Engineer)',
                desc: 'Zero unlock requirements. Pair Assault Rifle/Grenade Launcher + Rocket Launcher + Plasma/Tesla. Evolve Grenade Trail: Shrapnel (450 DMG), Minefield: Shrapnel (350×7 = 2,450 model), and Bombing Strike: Supercharged (225×9 = 2,025 model). Kite clockwise so pursuit packs detonate along your trail.',
              },
              {
                title: '02 · Automated Turret & Magnet Loop (Engineer + Mechanic + SWAT)',
                desc: 'Take Electro-Turret: Cooldown (160 DMG / 1.0s—double the fire rate of Flytrap), Cryo-Turret: Bermuda Triangle (130 DMG / 18s), and Auto-Turret: Taunt inside Mechanic’s Transmitter overclock zone. Add Electric Personality + Accumulator (10,000 screen-wide shock) + Mechanic Rank 5 Magnetic Salvage (+100% CDR). In Laboratory, kill Droners (1,000 HP) and Shield Generators (10,000 HP) first.',
              },
              {
                title: '03 · Multi-Status Boiling Pot (Pyro + Medic + Engineer)',
                desc: 'Stack 4–6 distinct statuses via Molotov: Freeze (guaranteed freeze + 3 damage branches), Fire Walk: Chemical, Experiment 21, and Electrocution: Passion/Toxic. Gaslighter adds +20% damage per active status (+80%–120% on bosses), while Brave Toaster spreads random extra statuses and Boiling Pot detonates every 2s for 500+ AoE.',
              },
            ],
          },
        ],
      },
      {
        id: 'boss-melee-tank',
        badge: '03',
        navLabel: 'Boss, Melee & Tank',
        title: 'Builds 04–06: Boss-Killer, Bleed Dodge & Retaliation',
        blocks: [
          {
            type: 'rules',
            heading: 'Execution Notes (Builds 04–06)',
            items: [
              {
                title: '04 · Marked Boss-Killer (Huntress + Ranger + Ghost)',
                desc: 'Built to shred 3M–5M HP Difficulty III Final Bosses and Boss Rush. Good Boy: Doberman (400 DMG / 6s) and Falcon: Assault (300×3) stack Marked (1.5×) with Animal Whistle: Rally (1.25×) for 1.875× companion damage, while Huntress×Ranger synergy adds +50% crit vs Marked. Pair with Scouter, Homing Pigeon, Giant Enemy Crab, Boxing Gloves, Solar Panel, and Power Generator.',
              },
              {
                title: '05 · High-Dodge Bleed Melee (Ghost + Mechanic + Medic)',
                desc: 'Ghost×Medic restores 1 HP per Ghost kill and Mechanic×Ghost adds +50% melee damage. Take Kunai Dance: Cyanide (1,300 model + live N3 Toxify) and Shuriken: Boomerang (350×6 double-pass). Smooth Moves + Hyperactivity makes all enemy projectiles miss 100%, while Cutting/Bleed percent damage melts instakill-immune bosses. Watch out for non-projectile floor hazards (acid, trains, decontamination).',
              },
              {
                title: '06 · Immortal Retaliation Tank (Tank + Medic + Pyro)',
                desc: 'Stack Glass of Milk + Frozen Heart (+1,500 HP / +150 Armor cap) + Bulletproof Vest. Devil’s Deal self-damages 5% every 5s to auto-trigger Retaliation (+50% weapon attack speed), Positive Attitude (with Retaliation, 0s CD random skill reset + full reload), and Annoying Trumpet. Pair Pills + MedKit to collect medpacks above 50% HP for permanent +100% damage (30s). Never take Glass Cannon.',
              },
            ],
          },
        ],
      },
      {
        id: 'endless-and-challenge',
        badge: '04',
        navLabel: 'Endless & Challenge',
        title: 'Builds 07–08: Endless Scaling & Limit Clears',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'For 2-hour Endless/Infinite runs (Build 07: Ranger + Pyro + Engineer), use the calm first 5 minutes (2.0–7.7 spawns/sec) to finish Research Pods and max Good Boy: Retriever (auto-collects cash, Military Training, and timed drops) plus Incense: Getting Warmed Up. Then commit to either Gem Trio + Omnigeode + One For All (balanced multi-tag scaling) or Ultra Instinct (30+ single tag)—never equip One For All and Ultra Instinct together unless you intentionally want the +5-all overwrite.',
              'For Mode 4 One-Hit and Solo challenges (Build 08), see Guide 06 for the full item-pool ban list and arena warning.',
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      { label: '06 · Solo, One-Hit & Challenge Runs', href: `${BASE}/guides/solo-one-hit-and-challenge-runs` },
      { label: '05 · Items, Synergies & Unlock Roadmap', href: `${BASE}/guides/items-synergies-and-unlock-roadmap` },
      { label: 'Filter Weapons by Survivor in Wiki', href: `${WIKI}/weapons` },
    ],
  },

  {
    slug: 'bosses-enemies-and-wave-pacing',
    href: `${BASE}/guides/bosses-enemies-and-wave-pacing`,
    category: 'Bestiary & Waves',
    eyebrow: 'YAZS Guide · 04 Bestiary & Waves',
    title: 'All 37 Enemies, Boss HP Ladders & 475-Wave Pacing',
    shortTitle: '04 · Bosses, Enemies & Waves',
    description:
      'Verified combat stats for all 17 Bosses/Events and 20 Regular Enemies, Difficulty I–III Boss HP ladders (750k to 5M), instakill rules, and peak spawn rates across all 7 modes.',
    publishedAt: PUB,
    versionLabel: VER,
    tldr: 'Final Boss HP jumps sharply from Difficulty I (750k–1.5M) to Difficulty III (3M–5M) while attack tempo speeds up to 1.2×. All 20 regular zombies can be instakilled (Perma Frozen works), whereas 16 of 17 bosses/events are instakill-immune (Witch is the sole exception).',
    meta: [
      { label: 'Enemies & Bosses', value: '37 Verified (17 Boss / 20 Reg)' },
      { label: 'Wave Tables', value: '475 Waves · 5 Maps · 7 Modes' },
      { label: 'Diff III Boss Peak', value: '5,000,000 HP · 1.2× Tempo' },
      { label: 'Instakill Rule', value: '20/20 Reg True · 16/17 Boss False' },
    ],
    chapters: [
      {
        id: 'final-bosses',
        badge: '01',
        navLabel: '5 Final Bosses',
        title: 'Arena Final Bosses: Difficulty I–III HP & Tempo',
        lead: 'Every arena finale scales both HP and attack speed across Difficulty I, II, and III.',
        blocks: [
          {
            type: 'table',
            heading: '5 Arena Final Bosses (v1.0.2 Client Stats)',
            headers: ['Boss', 'Arena', 'Diff I HP', 'Diff II HP', 'Diff III HP', 'Attack Tempo (I/II/III)'],
            rows: [
              { cells: ['Tower', 'Isolated City', '750,000', '1,500,000', '3,000,000', '1.0× / 1.1× / 1.2×'] },
              { cells: ['The Devourer', 'Cruel Wasteland', '1,000,000', '2,000,000', '5,000,000', '1.0× / 1.1× / 1.2×'], highlight: true },
              { cells: ['Hermit', 'Green Hell', '1,000,000', '2,000,000', '5,000,000', '1.0× / 1.1× / 1.2×'] },
              { cells: ['Chariot', 'Dead End Station', '1,500,000', '3,000,000', '5,000,000', '1.0× / 1.1× / 1.2×'] },
              { cells: ['The Alpha Infected', 'Bio-Lab', '1,500,000', '3,000,000', '5,000,000', '1.0× / 1.1× / 1.2×'], highlight: true },
            ],
          },
          {
            type: 'cards',
            heading: 'Highest-Threat Priority Targets',
            items: [
              {
                tag: 'Bio-Lab · Priority #1',
                name: 'Droner',
                icon: ICON('GameOver_EnemyIcon_VRer_4272'),
                desc: '1,000 HP (2,000 Elite). Debuffs cooldowns, move speed, and reload while hacking map objects. Kill on sight.',
                href: `${WIKI}/enemies?q=Droner`,
              },
              {
                tag: 'City · 7.10 Speed',
                name: 'Charger',
                icon: ICON('GameOver_EnemyIcon_Charger_5262'),
                desc: '4,000 base HP, 0× knockback, sprints at 7.10 speed. Freeze or side-step the charge line.',
                href: `${WIKI}/bosses?q=Charger`,
              },
              {
                tag: 'Desert · 0× Knockback',
                name: 'Scarab',
                icon: ICON('GameOver_EnemyIcon_Scarab_4851'),
                desc: '6.30–7.00 speed with 0× knockback. Spikes to 15/s in Desert One-Hit Wave 4.',
                href: `${WIKI}/enemies?q=Scarab`,
              },
              {
                tag: 'Sole Instakillable Boss',
                name: 'Witch',
                icon: ICON('GameOver_EnemyIcon_Witch_5073'),
                desc: '2,500 base HP. The ONLY boss-flagged enemy where can_be_instakilled is True.',
                href: `${WIKI}/bosses?q=Witch`,
              },
            ],
          },
        ],
      },
      {
        id: 'mode-waves',
        badge: '02',
        navLabel: '7 Modes & 475 Waves',
        title: 'All 7 Game Modes & Spawn Rate Peaks',
        blocks: [
          {
            type: 'table',
            heading: 'Mode Pacing & Danger Peaks (475-Wave Dataset)',
            headers: ['Mode', 'Waves', 'Duration', 'Spawn Peak & Tactical Note'],
            rows: [
              { cells: ['Normal (Mode 0)', '19–20', '20m (1,200s; last wave 120s)', 'Bio-Lab hits Danger 10 at 13.5/s (355 spawns in one wave); other 4 maps stay Danger 1–4'] },
              { cells: ['Hardcore (Mode 2)', '19–20', '10m (600s; 30s/wave)', 'Half the prep time; Forest/City/Lab peak at 11.5–13.4/s'] },
              { cells: ['Extermination (Mode 3)', '20', 'Clear-based (no timer)', 'Highest density in the game: Forest 24/s, Train Station 26/s, Wave 19 spawns 412–491 enemies (50 elites)'], highlight: true },
              { cells: ['Boss Rush (Mode 6)', '20', '10m (600s; 30s/wave)', 'Rapid Mini-Boss waves; Isolated City Wave 4 spikes to 17.72/s'] },
              { cells: ['One-Hit (Mode 4)', '6', '5m warm-up + Endless W6', 'Desert Wave 4 surges to 17.74/s (15/s Scarabs)—avoid Desert for 30m One-Hit clears!'], highlight: true },
              { cells: ['Endless / Infinite (1/5)', '5', '5m warm-up + Endless W5', 'First 300s stay at 2.0–7.7/s—golden window to finish Research Pods & max Retriever'] },
            ],
          },
          {
            type: 'callout',
            style: 'warn',
            label: 'Watch Out for Instakill Immunity & Knockback 0×',
            text: 'All 20 regular zombies have can_be_instakilled = True, making Perma Frozen lethal against normal hordes. Every boss except Witch is immune (False), and major bosses plus Scarabs have 0.0× knockback—bring Freeze, Stun, or raw single-target DPS instead of knockback.',
          },
        ],
      },
    ],
    relatedLinks: [
      { label: 'Full Bosses & Events Database (17)', href: `${WIKI}/bosses` },
      { label: 'Full Regular Enemies Database (20)', href: `${WIKI}/enemies` },
      { label: '06 · Solo, One-Hit & Challenge Runs', href: `${BASE}/guides/solo-one-hit-and-challenge-runs` },
    ],
  },
];
