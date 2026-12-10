import { slotboundIcon, slotboundPaths } from '@/components/game-wiki/slotbound-config';

export type SlotboundArchetypeBuild = {
  id: string;
  navLabel: string;
  tierTag: string;
  title: string;
  subtitle: string;
  factions: { name: string; icon: string; href: string }[];
  coreLoop: string;
  roster: {
    role: string;
    grade: string;
    line: string;
    icon: string;
    note: string;
    href: string;
  }[];
  gear: {
    tag: string;
    name: string;
    icon: string;
    desc: string;
    href: string;
  }[];
  priorities: { label: string; text: string }[];
  tempo: string;
  counterplay: string;
};

export const slotboundBuildsData = {
  eyebrow: 'Slotbound Builds · Team Comps & Synergies',
  title: 'Slotbound Best Builds: Meta Archetypes, Faction Synergies & Imprint Tiers',
  description:
    'Complete Slotbound v1.0.4-hotfix2 team composition guide covering Holy + Forest Sustain, Undead Summon Swarm, Symbol-Lock Hypercarry, 2 advanced variants, all 10 Faction Synergies, and 33 Imprints priority.',
  publishedAt: '2026-12-09T00:00:00.000Z',
  versionLabel: 'Steam Build 27012123 (v1.0.4-hotfix2) Verified',
  tldr: 'Compiled directly from verified v1.0.4-hotfix2 client tables. Master the three dominant archetypes—Holy + Forest Sustain, Undead Summon Swarm, and Symbol-Lock Hypercarry—plus Arcane Spell-Copy and Outlaw + Engineer Execute pivots, all 10 Faction Synergy thresholds, and grab priorities across all 33 Imprints.',
  pillars: [
    {
      tag: 'Pillar 01',
      title: 'Reel Symbol Concentration',
      desc: 'Warrior (W), Archer (A), and Spear (S) each roll at 20% per cell, Mage (M) and Cavalry (H) at 15%, and Duelist (D) at 10%. Reliable comps either lean into high-weight W/A/S/M pools or lock symbols with Old Crown, Bloodline Seal, and Jester Cores.',
    },
    {
      tag: 'Pillar 02',
      title: 'Promotion Tempo Curve',
      desc: 'Normal (LV 5 / LV 12) and Advanced (LV 6 / LV 14) units spike fast to carry Waves 1–15. Hold off funneling early fodder into Legendary (LV 10 / LV 20) and Prism (LV 16 / LV 28) carries until your economy stabilizes.',
    },
    {
      tag: 'Pillar 03',
      title: 'Faction & Imprint Scaling',
      desc: 'Factions unlock global mechanical shifts, while unit grade caps Imprint slots (Normal 1 → Prism 5), determining how high your endgame hypercarry can scale.',
    },
  ],
  archetypes: [
    {
      id: 'holy-forest-sustain',
      navLabel: 'Holy + Forest Sustain',
      tierTag: 'T0 · Safest Campaign Clear',
      title: 'Holy + Forest Overheal Sustain',
      subtitle: 'Unbreakable frontline cycling with overflow shields and debuff cleanse',
      factions: [
        {
          name: 'Holy (2 / 3)',
          icon: slotboundIcon('png-091ebc84ad447c2ab369f717'),
          href: `${slotboundPaths.wiki}/factions?q=Holy`,
        },
        {
          name: 'Forest (2 / 4 / 6)',
          icon: slotboundIcon('png-b36ebfc17f367fcd3c8e411f'),
          href: `${slotboundPaths.wiki}/factions?q=Forest`,
        },
      ],
      coreLoop:
        'Stack Holy (+20% / +35% all healing received) with Forest (heals 10% / 18% / 30% max HP the first time each Forest unit drops to ≤50% HP), then convert excess healing into shields via Overflowing Chalice to outlast enemy burst windows.',
      roster: [
        {
          role: 'Main Tank',
          grade: 'Rare · Warrior · Holy',
          line: 'Fighter → Holy Knight → Templar',
          icon: slotboundIcon('png-803083882e1ca63b9d499bfa'),
          note: 'Grants a shared 40% max HP shield to self and the 2 lowest-HP allies; Awakens to protect up to 4 allies with +25% shield power.',
          href: `${slotboundPaths.wiki}/units?q=Templar`,
        },
        {
          role: 'Off-Tank',
          grade: 'Advanced · Duelist · Forest',
          line: 'Druid → Ent → Ent Lord',
          icon: slotboundIcon('png-b36ebfc17f367fcd3c8e411f'),
          note: 'Recovers 4% max HP per enemy hit and Awakens to share 25% of healing with adjacent allies. Bridge early with Elf Infantry → High Elf Infantry (taunt + 1.5s full block).',
          href: `${slotboundPaths.wiki}/units?q=Ent+Lord`,
        },
        {
          role: 'Core Healer',
          grade: 'Normal · Mage · Holy',
          line: 'Mage → Healer → High Priest',
          icon: slotboundIcon('png-6cfad7506778c158169c1587'),
          note: 'Budget MVP that promotes at LV 5; creates a 3s healing sanctuary every 4s, repeatedly healing the 3 lowest-HP allies for 7% HP.',
          href: `${slotboundPaths.wiki}/units?q=High+Priest`,
        },
        {
          role: 'Cleanse Support',
          grade: 'Rare · Mage · Forest',
          line: 'Arcanist → Crystal Mage → Undine',
          icon: slotboundIcon('png-453cbb35bb11fb1a583ad14f'),
          note: 'Knocks back enemies while healing allies along its wave for 6% max HP and cleansing poison, bleed, and burn debuffs.',
          href: `${slotboundPaths.wiki}/units?q=Undine`,
        },
        {
          role: 'Ranged DPS',
          grade: 'Advanced · Archer · Forest',
          line: 'Scout → Elf Archer → High Elf',
          icon: slotboundIcon('png-7be4a0e05ce4982bba342251'),
          note: 'Rapid triple-arrow volleys with 25% slow to complete Forest synergy. Late-game Prism upgrades: Cupid → Seraph (Celestial revive) or White Knight → Grail Knight (Holy guard blade).',
          href: `${slotboundPaths.wiki}/units?q=High+Elf`,
        },
      ],
      gear: [
        {
          tag: 'Core · Uncommon',
          name: 'Gold Tooth',
          icon: slotboundIcon('png-c5c8aeda03216587f62454af'),
          desc: 'First win each wave makes the next spin free—your #1 early snowball Core.',
          href: `${slotboundPaths.wiki}/cores?q=Gold+Tooth`,
        },
        {
          tag: 'Core · Common',
          name: 'Nutrient Leaf / Rewind Clock',
          icon: slotboundIcon('png-d263c6a97a23a898698e606e'),
          desc: 'Nutrient Leaf halves your next spin after absorbing; Rewind Clock cuts spin cost by 25 Gold after a miss.',
          href: `${slotboundPaths.wiki}/cores?q=Nutrient+Leaf`,
        },
        {
          tag: 'Item · Rare',
          name: 'Overflowing Chalice',
          icon: slotboundIcon('png-741d748149190a6fcdd101e4'),
          desc: 'Converts 75% / 100% of overhealing into a 5s shield (up to 15% max HP; pauses building for 2s after taking damage).',
          href: `${slotboundPaths.wiki}/items?q=Overflowing+Chalice`,
        },
        {
          tag: 'Item · Legendary',
          name: 'Guardian Golem',
          icon: slotboundIcon('png-6ccaaf12167ef3f8d53fe7e4'),
          desc: 'Adds a stone golem to absorb frontline pressure; whenever allies are healed, it recovers 30% / 50% of the HP restored.',
          href: `${slotboundPaths.wiki}/items?q=Guardian+Golem`,
        },
        {
          tag: 'Item · Support',
          name: 'Healing Spring + Frontline Armor + Antidote Fruit',
          icon: slotboundIcon('png-cf413453f887e16c007cc4b2'),
          desc: 'Camp-wide regen, frontline damage mitigation, First Aid emergency heal, and automatic poison/debuff cleansing.',
          href: `${slotboundPaths.wiki}/items?q=Healing+Spring`,
        },
      ],
      priorities: [
        {
          label: 'Frontline Tank Imprints',
          text: 'Fortify (-15% to -34% DMG taken) > Block (15%–30% block) > Revival (revive once + ATK) > Lifesteal.',
        },
        {
          label: 'Healer & Backline Imprints',
          text: 'High Priest wants Amplify (Skill) (+30%–50% healing zone size); ranged carries prioritize Volley, Relentless, and Chill.',
        },
        {
          label: 'Best Traits',
          text: 'Tanks: Survival Instinct, Combat Shift, Heavyweight (2 slots for +50% HP, +35% ATK). Healers: Skill Acceleration (-8%–16% CD), Concentration (0 unit slot cost).',
        },
      ],
      tempo:
        'Bridge Waves 1–4 with Normal Warriors/Mages and rush Healer 2★ (LV 5) plus Ent 2★ (LV 6). Bank 300+ Gold before Wave 5 Judgement. By Waves 10–15 assemble 2 Holy + 4 Forest (6 slots with Command Limit I), then upgrade to 3 Holy + 4 Forest once Command Limit II (7 slots) or Concentration is online.',
      counterplay:
        'Vulnerable to anti-heal / heavy poison (Stage 2 venom enemies) and backline assassins (Wasteland & Crimson Hell divers). Equip Escape Cloak on your squishiest backliner, position Holy Knight to cover the rear flank, and always run Undine or Antidote Fruit against sustained DoTs.',
    },
    {
      id: 'undead-summon-swarm',
      navLabel: 'Undead Summon Swarm',
      tierTag: 'T0 · Endless Mode Ceiling',
      title: 'Undead Summon Swarm',
      subtitle: 'Rapidly stack 10 Undead ATK buffs via disposable summons to overwhelm late waves',
      factions: [
        {
          name: 'Undead (2 / 3 / 4)',
          icon: slotboundIcon('png-20287d1fd69b49964d88a886'),
          href: `${slotboundPaths.wiki}/factions?q=Undead`,
        },
        {
          name: 'Tribe / Arcane Bridge',
          icon: slotboundIcon('png-5ea2de3a50bfe833fc68f7bc'),
          href: `${slotboundPaths.wiki}/factions?q=Tribe`,
        },
      ],
      coreLoop:
        'Undead units permanently gain +3% / +4% / +5% ATK (up to 10 stacks = +50% ATK) every time any ally or enemy falls. Flood the field with disposable summons to cap 10 stacks within seconds, then let high-grade Undead carries sweep the board.',
      roster: [
        {
          role: 'Summon Engine',
          grade: 'Prism · Mage · Undead',
          line: 'Forbidden Mage → Lich → Lich Lord',
          icon: slotboundIcon('png-a8ea8bf5aff7981d1481045e'),
          note: 'Summons 3 undead minions and replenishes up to 2 fallen ones on recast; Awakening pushes cooldown down to 5.5s.',
          href: `${slotboundPaths.wiki}/units?q=Lich+Lord`,
        },
        {
          role: 'Early Summon Bridge',
          grade: 'Advanced · Mage · Tribe',
          line: 'Mage → Wild Mage → Primitive Mage',
          icon: slotboundIcon('png-550fc0578dcaacec540d24f3'),
          note: 'Top-tier early summoner that spawns a taunting bear to hold the frontline while you wait for Legendary/Prism unlocks. Pair with Arcanist → Flamecaller → Salamander (Arcane) mid-game.',
          href: `${slotboundPaths.wiki}/units?q=Primitive+Mage`,
        },
        {
          role: 'Piercing Carry',
          grade: 'Legendary · Spear · Undead',
          line: 'Bone Spearman → Wraithspear → Revenant',
          icon: slotboundIcon('png-afe10a686a760cf6bfe389de'),
          note: 'Sends a piercing spirit out and back through up to 4 enemies (100% + 80% DMG), scaling explosively at 10 Undead stacks.',
          href: `${slotboundPaths.wiki}/units?q=Revenant`,
        },
        {
          role: 'Sustain Carry',
          grade: 'Legendary · Mage · Undead',
          line: 'Bone Mage → Dark Mage → Warlock',
          icon: slotboundIcon('png-62ff6aac6339269b8694a430'),
          note: 'Deals spell damage and stores half of life drained into an orb that heals allies below 70% HP.',
          href: `${slotboundPaths.wiki}/units?q=Warlock`,
        },
        {
          role: 'Control & Dive',
          grade: 'Legendary / Prism · Undead',
          line: 'Shade → Titan & Slayer → Dullahan → Phantom',
          icon: slotboundIcon('png-9501b6c92ef49933660e871c'),
          note: 'Titan shrinks up to 2 enemies (-35% direct damage) to protect your frontline; Phantom teleports every 7 basic attacks to cleave up to 3 enemy backliners.',
          href: `${slotboundPaths.wiki}/units?q=Titan`,
        },
      ],
      gear: [
        {
          tag: 'Core · Uncommon',
          name: 'Bloodline Seal',
          icon: slotboundIcon('png-8c463f241cf3f0f468ceb7df'),
          desc: 'After your first absorption each wave, the next spin guarantees 3 symbols of that class—ideal for farming Mages & Spears.',
          href: `${slotboundPaths.wiki}/cores?q=Bloodline+Seal`,
        },
        {
          tag: 'Item · Uncommon',
          name: 'Magic Circle',
          icon: slotboundIcon('png-54317ffa3dcfcfa5bc26c5c9'),
          desc: 'Mages on the circle get -20% / -30% / -40% skill cooldown (note: they also take +10% damage—keep tanks in front).',
          href: `${slotboundPaths.wiki}/items?q=Magic+Circle`,
        },
        {
          tag: 'Item · Uncommon',
          name: 'Demon Pact',
          icon: slotboundIcon('png-8d1516256ffd34f92bc03b94'),
          desc: 'Top 2 active-skill allies by ATK start with skills ready (pays 15% → 5% current HP on first cast) for instant wave-start summons.',
          href: `${slotboundPaths.wiki}/items?q=Demon+Pact`,
        },
        {
          tag: 'Item · Utility',
          name: 'Peddler’s Pack · Reaper’s Hourglass · Decoy Dummy',
          icon: slotboundIcon('png-83150bb1357500256c22bc3a'),
          desc: 'Extra free battle items, 30% skill CD refunds on skill kills, and a frontline decoy to buy summon ramp time.',
          href: `${slotboundPaths.wiki}/items?q=Peddler`,
        },
      ],
      priorities: [
        {
          label: 'Summoner & Core Carry Imprints',
          text: 'Shadow Clone (8s clone at 55%–75% HP / 70%–90% ATK; adds extra death triggers) · Colossus (200%–400% HP stun tank) · Majesty (all enemies -12%–42% ATK, -15%–45% max HP) · Overlord (turns up to 4 slain foes into followers).',
        },
        {
          label: 'Best Traits',
          text: 'Skill Acceleration, Bloodbath (+4%–8% ATK per fallen ally—synergizes directly with dying summons), Battle Fervor, and Concentration.',
        },
      ],
      tempo:
        'Do NOT force Legendary/Prism summoners on Waves 1–10! Stabilize early with Normal Warriors/Archers plus Wild Mage, unlock Legendary/Prism grades and the Undead faction, then pivot hard during Waves 15–25 and push core carries to LV 20–29.',
      counterplay:
        'Weak against heavy AoE that wipes summons and splashes your backline (Arch-Shamans, Doom Dragon), plus on-death enemy triggers in Stage 5 Crimson Hell (demons that buff or spawn imps when allies die). Trim fragile summons on Stage 5 and lean on Titan shrink + single-target burst.',
    },
    {
      id: 'symbol-lock-hypercarry',
      navLabel: 'Symbol-Lock Hypercarry',
      tierTag: 'T0 · Highest Ceiling & Multi-Line',
      title: 'Symbol-Lock Hypercarry Engine',
      subtitle: 'Force 2–4 winning lines per wave to funnel LV 100+ Absorb & 5-Imprint monsters',
      factions: [
        {
          name: 'Outlaw / Abyss / Empire',
          icon: slotboundIcon('png-b0a4c776e0ad9399c292e2c9'),
          href: `${slotboundPaths.wiki}/factions?q=Outlaw`,
        },
        {
          name: 'Engineer / Celestial',
          icon: slotboundIcon('png-0b5e925c523b13dea4f5b3e9'),
          href: `${slotboundPaths.wiki}/factions?q=Engineer`,
        },
      ],
      coreLoop:
        'Lock onto 1 high-weight class symbol (Warrior W or Spear S at 20% base weight), stack symbol-bias, Jester, and reroll Cores to hit 2–4 lines every wave, and pour every extra unit into 1–2 endgame hypercarries for LV 100+ scaling and 4–5 maxed Imprints.',
      roster: [
        {
          role: 'Warrior Carry (20% W)',
          grade: 'Normal Bridge / Legendary Carry',
          line: 'Pirate → Pirate King (1 slot) · Skull Fighter → Dark Swordsman → Magnus (4 slots)',
          icon: slotboundIcon('png-293e8492427a2af1192fd051'),
          note: 'Pirate King (Outlaw) is a fast early/budget bridge with 3-target pierce; transition to Legendary Magnus (Abyss, 4 Imprint slots) for on-kill AoE shockwaves + self-shields.',
          href: `${slotboundPaths.wiki}/units?q=Magnus`,
        },
        {
          role: 'Spear Carry (20% S)',
          grade: 'Prism · Spear (5 Imprint Slots)',
          line: 'Lancer → Spear Adept → Lance Master (Empire) · Sky Spearman → Valkyrie (Celestial)',
          icon: slotboundIcon('png-a4df7832b5cbf43ce265eaa4'),
          note: 'Lance Master pierces 3 foes (Awakens into 220% single-target burst); Valkyrie fires bonus rift spears whenever teammates cast skills.',
          href: `${slotboundPaths.wiki}/units?q=Lance+Master`,
        },
        {
          role: 'Archer Carry (20% A)',
          grade: 'Prism · Archer · Engineer (5 Slots)',
          line: 'Sharpshooter → Silver Sniper → Eclipse',
          icon: slotboundIcon('png-951a5aef7f053628723d46ca'),
          note: '300% chain-kill sniper execution that pairs with Engineer synergy (+1 level to all battle items and manuals).',
          href: `${slotboundPaths.wiki}/units?q=Eclipse`,
        },
        {
          role: 'Utility Supports',
          grade: 'Normal / Special',
          line: 'High Priest (Healer) + Jester → Trickster → Illusionist / Ringmaster',
          icon: slotboundIcon('png-0c0bd82e9afe442b24b7362f'),
          note: 'Keep your hypercarry alive while Illusionist/Ringmaster supply charm control or cooldown reduction.',
          href: `${slotboundPaths.wiki}/units?q=Ringmaster`,
        },
      ],
      gear: [
        {
          tag: 'Symbol Lock · Must-Have',
          name: 'Old Crown · Bloodline Seal · Ban Stamp',
          icon: slotboundIcon('png-7b0f7a349f46c8269b030e09'),
          desc: 'Old Crown adds +5% to your chosen symbol; Bloodline Seal forces 3 matching symbols after absorbing; Ban Stamp removes 10%-weight Duelist.',
          href: `${slotboundPaths.wiki}/cores?q=Old+Crown`,
        },
        {
          tag: 'Jester Engine',
          name: 'Black Note · Torn Note · Wildcard · Joker’s Grin',
          icon: slotboundIcon('png-49515343ea26fa091a189eb0'),
          desc: 'Guaranteed Jesters on Wave 1st/6th spins, extra unit summons on Jester wins, and double-rolled unit rarity for Legendary/Prism fodder.',
          href: `${slotboundPaths.wiki}/cores?q=Black+Note`,
        },
        {
          tag: 'Board Reshaper',
          name: 'Double Ledger · Witch’s Torch · Golden Lever',
          icon: slotboundIcon('png-3e1634f0097781229f34b078'),
          desc: 'Cascading second wins, non-winning cell rerolls, Echo Lantern / Resonant Anvil / Four-Leaf Clover extra summons, and +1 rarity tier on Golden Spins.',
          href: `${slotboundPaths.wiki}/cores?q=Double+Ledger`,
        },
        {
          tag: 'Hypercarry Items',
          name: 'Solitary Oath · Guardian Blades · Hunting Mask',
          icon: slotboundIcon('png-87ab421250cd7fc707733585'),
          desc: 'Solitary Oath gives 20%–40% max HP shields when deploying ≤3 units; Guardian Blades orbit your highest-LV unit; Hunting Mask gives +25%/40% boss damage.',
          href: `${slotboundPaths.wiki}/items?q=Solitary+Oath`,
        },
      ],
      priorities: [
        {
          label: 'Hypercarry Imprint Stack',
          text: 'Lifesteal (4%–12% sustain backbone) + Relentless (stacking ASPD) + Chain / Transfer (AoE wave clear) + Execute / Overdrive.',
        },
        {
          label: 'Best Scaling Traits',
          text: 'Calculated Luck (+1% ATK per 2 Nudge/Blast wins—infinite scaling), Combat Experience (+1% basic ATK per 10 kills), Lone Wolf (+8%–16% ATK & -3%–7% DMG taken with no same-class ally), and Concentration.',
        },
      ],
      tempo:
        'Use Core Rate-Up in the Meta Tech Tree to target Gold Tooth or Old Crown from Wave 1. Lock in 1 main carry in Waves 1–5 and feed every spare unit to hit LV 29; from Wave 10 onward, chain Bloodline Seal + Nudge/Blast for 2–3 winning lines every wave.',
      counterplay:
        'Single-carry comps get punished by targeted CC or mechanic counters: Stage 3 Wasteland Piper charms your strongest unit (buy Broken Piper Mask to negate the first charm/fear/petrify); Stage 5 Skeleton Dragon converts your top-ATK unit’s basic attacks into enemy healing (lean on skills/Imprints or deploy a bait high-ATK unit); Stage 6 splits into 2 lanes—never leave one lane undefended.',
    },
  ] as SlotboundArchetypeBuild[],
  variants: [
    {
      tag: 'Variant 01 · AoE Spell Nuke',
      title: 'Arcane Spell-Copy Burst',
      skeleton:
        '4 Arcane (+40% skill DMG) + 2/3 Engineer · Diviner → Oracle + Flame Fighter → Flare + Frostblade → Frost Empress + Flamecaller → Salamander',
      desc: 'Oracle copies up to 2 allied attack spells at 80% power. Stack Magic Circle (-40% Mage CD), Demon Pact, Branching Bloom (+1 target on multi-target skills), and Amplify / Ruin / Earthquake Imprints. Melts dense waves and Endless hordes; protect squishy casters with Frost Empress freezes and Guardian Blades.',
    },
    {
      tag: 'Variant 02 · Single-Target Boss Killer',
      title: 'Outlaw + Engineer Execute',
      skeleton:
        '4/6 Outlaw (+35% / +60% DMG vs. ≤40% HP) + 2/3 Engineer (+1 level to all items & manuals) · Pirate King + Cannoneer + Deadeye + Demolitionist + Eclipse',
      desc: '3-unit Engineer pushes every combat item and training manual +1 level past cap, pairing with Outlaw’s massive execute multiplier to shred high-HP bosses and Endless Giant/Regen affixes. Add Outlaw (Spear) or a splash tank upfront so ranged carries aren’t overrun.',
    },
  ],
  factionsTable: [
    {
      name: 'Empire',
      icon: slotboundIcon('png-e8c6ea20bad970e20f1a20a0'),
      count: 16,
      thresholds: '2 / 4 / 6',
      effect: 'Empire units start battle with a shield equal to 10% / 20% / 35% of max HP.',
      tier: 'T0',
      role: 'Best early bridge; covers every base class',
    },
    {
      name: 'Forest',
      icon: slotboundIcon('png-b36ebfc17f367fcd3c8e411f'),
      count: 16,
      thresholds: '2 / 4 / 6',
      effect: 'First time each Forest unit drops to ≤50% HP, restores 10% / 18% / 30% max HP.',
      tier: 'T0',
      role: 'Core sustain frontline; packed with strong Advanced units',
    },
    {
      name: 'Holy',
      icon: slotboundIcon('png-091ebc84ad447c2ab369f717'),
      count: 8,
      thresholds: '2 / 3',
      effect: 'All allies receive +20% / +35% more healing.',
      tier: 'T0',
      role: 'Heal & shield engine; caps out with just 2–3 units',
    },
    {
      name: 'Undead',
      icon: slotboundIcon('png-20287d1fd69b49964d88a886'),
      count: 14,
      thresholds: '2 / 3 / 4',
      effect: 'Undead units gain +3% / +4% / +5% ATK whenever any ally or enemy falls (max 10 stacks = +50%).',
      tier: 'T0',
      role: 'Premier late-game & Endless summon hypercarry',
    },
    {
      name: 'Engineer',
      icon: slotboundIcon('png-0b5e925c523b13dea4f5b3e9'),
      count: 6,
      thresholds: '2 / 3',
      effect: 'Battle items (and at 3 units, all manuals too) function +1 level higher—even past max level.',
      tier: 'T1',
      role: 'High-impact splash amplifier for item & manual builds',
    },
    {
      name: 'Arcane',
      icon: slotboundIcon('png-526d962865e4fa32c0484279'),
      count: 10,
      thresholds: '2 / 3 / 4',
      effect: 'Arcane units deal +12% / +22% / +40% bonus skill damage.',
      tier: 'T1',
      role: 'Spell burst core built around Oracle & Flare',
    },
    {
      name: 'Outlaw',
      icon: slotboundIcon('png-b0a4c776e0ad9399c292e2c9'),
      count: 14,
      thresholds: '2 / 4 / 6',
      effect: 'Deal +15% / +35% / +60% bonus damage when attacking enemies at ≤40% HP.',
      tier: 'T1',
      role: 'Boss & tank executioner',
    },
    {
      name: 'Celestial',
      icon: slotboundIcon('png-6bc38123cc7b7a04028d1e2b'),
      count: 8,
      thresholds: '2 / 3',
      effect: 'When only 1 ally remains standing, revives all fallen allies at 20% / 40% HP (once per battle).',
      tier: 'T1',
      role: 'Endgame insurance & clutch comeback engine',
    },
    {
      name: 'Abyss',
      icon: slotboundIcon('png-e8a622738ebfe49af537bcc7'),
      count: 14,
      thresholds: '2 / 3 / 4',
      effect: 'Enemies that attack an Abyss unit take +20% / +30% / +40% more damage from Abyss units for 5s.',
      tier: 'T2',
      role: 'Counter-punch bruiser line; needs Abyss frontliners taking hits',
    },
    {
      name: 'Tribe',
      icon: slotboundIcon('png-5ea2de3a50bfe833fc68f7bc'),
      count: 14,
      thresholds: '2 / 4 / 6',
      effect: 'Tribe units gain +8% / +16% / +30% ASPD (halved once the first Tribe unit falls).',
      tier: 'T2',
      role: 'Fast early tempo bridge; punished by early deaths',
    },
  ],
  imprintTiers: [
    {
      title: 'Frontline Tank — T0 Priority',
      text: 'Fortify (-15%–34% DMG taken), Block (15%–30% block chance), Colossus (200%–400% HP stun golem), Revival (revive once + ATK), and Majesty (global enemy -ATK / -max HP aura).',
    },
    {
      title: 'Hypercarry & DPS — T0 Priority',
      text: 'Lifesteal (4%–12% sustain backbone), Shadow Clone (8s high-inheritance clone), Volley (bonus strike every 3rd attack), Relentless (stacking ASPD), and Chain / Transfer (multi-target splash).',
    },
    {
      title: 'Utility & Crowd Control — T1 Priority',
      text: 'Timeless (8%–18% chance to stop time 3–6s—Endless MVP), Chill (-25%–45% enemy ASPD & Move Speed), Bash / Earthquake (AoE stuns), Overlord (convert slain foes into followers), and Execute (instakill ≤10%–18% HP).',
    },
    {
      title: 'Niche / Sacrifice Only — Use With Caution',
      text: 'Self-Destruct (60%–100% max HP explosion + stun on death) and Undying Soul (fight on as a soul after death) belong strictly on disposable frontliners or sacrifice units—never waste a main carry’s Imprint slot on them.',
    },
  ],
};
