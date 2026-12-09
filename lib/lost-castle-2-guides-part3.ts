import type { GameGuidePageData } from '@/components/game-wiki/game-guide-template';

const WIKI = '/games/lost-castle-2/wiki';
const GUIDES = '/games/lost-castle-2/guides';

export const lostCastle2GuidesPart3: GameGuidePageData[] = [
  // ==================== GUIDE 09 ====================
  {
    slug: 'wandering-knight-boss-guide',
    href: `${GUIDES}/wandering-knight-boss-guide`,
    category: 'Bosses',
    eyebrow: 'Lost Castle 2 Guide · 09 · Boss Spotlight',
    shortTitle: '09. Wandering Knight Boss',
    title:
      'Lost Castle 2 Wandering Knight Boss Guide: Phase 1 Charges, Phase 2 Sword & Drops',
    description:
      'Data-verified breakdown of Wandering Knight in Castle Bridge: Phase 1 (6,000 HP) vs Phase 2 (7,440 HP) stats, EX Nightmare scaling, Poise 90→80 windows, horseback charge dodging, and Soul Flower drops.',
    publishedAt: '2026-12-10T00:00:00.000Z',
    versionLabel: 'DefaultPackage 2026-11-05-1433 · Boss Data Verified',
    tldr: 'Wandering Knight is a two-phase Castle Bridge gatekeeper with 45 base ATK and a second health bar (6,000 → 7,440 HP, or 7,200 → 8,184 in EX). Sidestep vertically out of his horseback charge lane instead of dodging backward, hold your burst cooldowns until Phase 2 opens, and exploit his lower Phase 2 Poise (80) with heavy stagger skills.',
    meta: [
      { label: 'Region', value: 'Castle Bridge' },
      { label: 'Normal HP (P1 → P2)', value: '6,000 → 7,440' },
      { label: 'EX HP (P1 → P2)', value: '7,200 → 8,184' },
      { label: 'ATK · Poise', value: '45 ATK · 90 → 80 Poise' },
    ],
    chapters: [
      {
        id: 'wk-stats',
        badge: '01',
        navLabel: 'Verified Stats',
        title: 'Wandering Knight Combat Stats, Bounty & Drops',
        blocks: [
          {
            type: 'metrics',
            heading: 'Client-Verified Encounter Numbers',
            items: [
              { value: '6,000 → 7,440', label: 'Normal HP (P1 → P2)', note: 'Full second phase transition with fresh HP bar—never dump all consumables in Phase 1.', highlight: true },
              { value: '7,200 → 8,184', label: 'EX / Nightmare HP', note: 'Substantial sustained DPS check; bring Lv.3–5 weapons and active Rune procs.' },
              { value: '90 → 80', label: 'Poise (P1 → P2)', note: 'Phase 2 drops from 90 to 80 Poise, making heavy stagger skills (55–65 Poise) noticeably faster to break.' },
              { value: 'Soul Flower', label: 'Phase 2 Inline Drop', note: 'Guaranteed camp upgrade material alongside Armstrong’s Castle Armour Statue bounty and Death Duel on the Bridge achievement.', highlight: true },
            ],
          },
        ],
      },
      {
        id: 'wk-phases',
        badge: '02',
        navLabel: 'Phase Strategy',
        title: 'Phase 1 Horseback Charges vs. Phase 2 Sword Pressure',
        blocks: [
          {
            type: 'rules',
            heading: 'Positioning & Punish Windows',
            items: [
              {
                title: 'Phase 1 — Sidestep the Charge Lane Vertically',
                desc: 'Move up or down on the Z-axis out of the horseback charge lane rather than dodging straight backward along his hitbox. Punish the turn-around recovery at the edge of the arena.',
              },
              {
                title: 'Phase Transition — Step Back at 0 HP',
                desc: 'Do not greed melee combos as Phase 1 empties. Create space immediately to read the Phase 2 dismount and opening sword sweep.',
              },
              {
                title: 'Phase 2 — Punish Sword Recovery & Break 80 Poise',
                desc: 'Ranged classes (Bow, Staff, Gun) maintain uptime while kiting horizontally; melee classes (Single-Handed, Katana, Two-Handed) block or i-frame his combo ender, then drop high-Poise skills like Destructive Slash (65 Poise) or Freezing Slash (55 Poise).',
              },
            ],
          },
          {
            type: 'callout',
            style: 'warn',
            label: 'Nightmare Preparation',
            text: 'With 45 base ATK across both phases, entering Castle Bridge with Lame Curse (shorter dodge) or Fear Curse (extra boss damage) turns horseback charges lethal. Cleanse curses and carry Shield Charger or Lv.3+ armor before challenging him on Nightmare.',
          },
        ],
      },
    ],
    relatedLinks: [
      { label: '05. Full Boss Encyclopedia & 22 Bounties', href: `${GUIDES}/boss-encyclopedia-and-farming-routes` },
      { label: '07. Nightmare 1–5 Survival Guide', href: `${GUIDES}/nightmare-1-to-5-survival-guide` },
      { label: 'Browse All 63 Bosses', href: `${WIKI}/bosses` },
    ],
  },

  // ==================== GUIDE 10 ====================
  {
    slug: 'lord-alfred-chaos-god-boss-guide',
    href: `${GUIDES}/lord-alfred-chaos-god-boss-guide`,
    category: 'Bosses',
    eyebrow: 'Lost Castle 2 Guide · 10 · Endgame Finale',
    shortTitle: '10. Lord Alfred & Chaos God',
    title:
      'Lost Castle 2 Lord Alfred & The Deceitful Chaos God Finale Boss Guide',
    description:
      'How to unlock Wizard’s Tower (Main_09–12), prepare for Lord Alfred (4,500 HP) and The Deceitful Chaos God (12,000 HP, 100 Poise), and punish trident and beam recovery windows.',
    publishedAt: '2026-12-10T00:00:00.000Z',
    versionLabel: 'DefaultPackage 2026-11-05-1433 · Finale Boss Verified',
    tldr: 'Lord Alfred and The Deceitful Chaos God are the Wizard’s Tower endgame finale (unlocked after breaking the Nightmare Depth 3 seal in Main_09). With 12,000 base HP and 100 Poise on the final form, treat this as a disciplined endurance fight: never trade during trident combos, dodge perpendicular to beam sweeps, and bring Lv.5 gear plus Emergency Mechanism.',
    meta: [
      { label: 'Region', value: 'Wizard’s Tower (Main_10–12)' },
      { label: 'Base HP', value: '4,500 / 12,000 (Finale)' },
      { label: 'ATK · Poise', value: '33–35 ATK · 100 Poise' },
      { label: 'Bounty / Achv', value: 'Black Castle Lord Statue · Mastermind' },
    ],
    chapters: [
      {
        id: 'alfred-unlock',
        badge: '01',
        navLabel: 'Unlock & Stats',
        title: 'Unlocking the Wizard’s Tower Encounter',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Lord Alfred is not the standard Black Castle finale—he waits in the Wizard’s Tower after you advance Nia’s storyline through Main_09 (Break the Seal on Nightmare Depth 3). In Main_10 (Repel the Chaos God) you confront Lord Alfred’s corrupted form (4,500 base HP), and after the Ethereal Device modification completes in Main_12 (Seal the Chaos God) you face The Deceitful Chaos God true finale (12,000 base HP, 100 Poise).',
            ],
          },
          {
            type: 'checklist',
            heading: 'Mandatory Pre-Fight Checklist',
            items: [
              { label: 'Weapon & Armor', text: 'Lv.5 primary weapon and Lv.4–5 high-HP armor (170–231 base HP) to survive prolonged multi-phase pressure.' },
              { label: 'Camp Insurance', text: 'Emergency Mechanism unlocked at Marquion’s Alchemist’s Hut + 3 equipped Alchemy Amulets.' },
              { label: 'Curse Check', text: 'Cleanse Fear Curse, Fragility Curse, Spiked Curse, Lame Curse, and Corruption Curse before entering Wizard’s Tower.' },
              { label: 'Survival Treasures', text: 'Carry Shield Charger, Fishoid Guardian’s Totem, or Werther’s Flawless Crystal Ball (Blue builds) so minor chip never drains your Elixir Vial.' },
            ],
          },
        ],
      },
      {
        id: 'alfred-windows',
        badge: '02',
        navLabel: 'Punish Windows',
        title: 'Reading Trident Sequences & Beam Recovery',
        blocks: [
          {
            type: 'rules',
            heading: 'Safe Damage Windows Against 12,000 HP',
            items: [
              {
                title: 'Respect Full Trident Sequences',
                desc: 'Wait out the entire multi-hit trident chain before committing heavy skills; interrupting early into 100 Poise rarely staggers on the first hit and leaves you caught in follow-up thrusts.',
              },
              {
                title: 'Punish Beam Recovery from the Flank',
                desc: 'Evade perpendicular to the breath/energy beam telegraph, then unload your highest-multiplier weapon skill during the long post-beam recovery window.',
              },
              {
                title: 'Sustain Over Overkill',
                desc: 'At 12,000 base HP, passive Rune engines (2+ stacks of Red/Green/Blue) and Elemental DoTs (Poison Fog / Electric Flower) deliver consistent chip while you focus on clean dodging.',
              },
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      { label: '03. Main Story 12 Stages & Memory Shards', href: `${GUIDES}/main-story-and-100-percent-collection-guide` },
      { label: '07. Nightmare 1–5 Survival Guide', href: `${GUIDES}/nightmare-1-to-5-survival-guide` },
      { label: 'Browse All 63 Bosses', href: `${WIKI}/bosses` },
    ],
  },

  // ==================== GUIDE 11 ====================
  {
    slug: 'multiplayer-coop-progression-guide',
    href: `${GUIDES}/multiplayer-coop-progression-guide`,
    category: 'Co-op',
    eyebrow: 'Lost Castle 2 Guide · 11 · Co-op & Multiplayer',
    shortTitle: '11. Multiplayer & Co-op Guide',
    title:
      'Lost Castle 2 Multiplayer & Co-op Guide: Progression, Team Roles & Co-op Bounties',
    description:
      'How host vs. personal progression works in local and online co-op, splitting Rune/Treasure pools across teammates, and clearing the co-op-only Nightmare 4 trials Extreme Rescue and Battlefield Medic.',
    publishedAt: '2026-12-10T00:00:00.000Z',
    versionLabel: 'DefaultPackage 2026-11-05-1433 · Co-op Bounties Verified',
    tldr: 'Coordinate non-overlapping Rune colors and weapon roles before launching a co-op run so teammates never fight over the same Tier 4–5 treasures. Use online co-op sessions to knock out the co-op-exclusive Nightmare 4 bounties Extreme Rescue and Battlefield Medic alongside your difficulty climb.',
    meta: [
      { label: 'Co-op Modes', value: 'Local & Online Co-op' },
      { label: 'Co-op-Only Trials', value: 'Extreme Rescue · Battlefield Medic' },
      { label: 'Loot Strategy', value: 'Split Red / Green / Blue Lanes' },
      { label: 'Revive Safety', value: 'Emergency Mechanism + Shields' },
    ],
    chapters: [
      {
        id: 'coop-progression',
        badge: '01',
        navLabel: 'Progression',
        title: 'Host vs. Personal Unlocks & Camp Checks',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'In local co-op, runs generally operate on the host’s camp unlock state. In online multiplayer, each player should verify their own camp facility progress, Memory Shard decoding with Nia, and Codex unlocks back at Camp after every clear so nobody stalls on Main_04–Main_09 story flags.',
            ],
          },
          {
            type: 'callout',
            style: 'good',
            label: 'Post-Run Habit',
            text: 'After any online breakthrough clear, have every player check Nia (Memory Shards & Soulstones), Armstrong (Boss Statues), and Marquion (Alchemy Materials) before queuing the next Nightmare depth.',
          },
        ],
      },
      {
        id: 'coop-roles',
        badge: '02',
        navLabel: 'Team Roles',
        title: 'Splitting Rune Colors, Loot & Boss Aggro',
        blocks: [
          {
            type: 'rules',
            heading: 'Zero-Conflict Co-op Party Blueprint',
            items: [
              {
                title: 'Assign Distinct Rune Colors (Red / Green / Blue)',
                desc: 'Have your frontline tank (Single-Handed / Two-Handed) claim Green Rune & Retaliation treasures, your melee crit carry (Dual Blades / Katana) claim Red Rune & Electric treasures, and your caster/ranged DPS (Staff / Gun / Bow) claim Blue Rune & Mana treasures.',
              },
              {
                title: 'Frontline Stagger + Backline Burst',
                desc: 'One player bringing 55–65 Poise skills (Freezing Slash, Destructive Slash, War Soul Possession) creates safe revive and DPS windows for Staff, Bow, and Gun teammates.',
              },
              {
                title: 'Trade Cursed & Class-Specific Drops',
                desc: 'Pass flat DEF armors (Arcane Battle Robes) or Summon armor (Ominous Maid Outfit) directly to the teammate whose archetype scales with them.',
              },
            ],
          },
        ],
      },
      {
        id: 'coop-bounties',
        badge: '03',
        navLabel: 'Co-op Bounties',
        title: 'Co-op-Exclusive Achievements & Nightmare 4 Bounties',
        blocks: [
          {
            type: 'checklist',
            heading: 'Complete These Together Online',
            items: [
              { label: 'FirstOnlineGameEnterForest', text: 'Enter the Black Forest in an online multiplayer run.' },
              { label: 'Extreme Rescue (NM4_01)', text: 'Revive a downed teammate under enemy pressure on Nightmare 4—impossible solo.' },
              { label: 'Battlefield Medic (NM4_03)', text: 'Heal allies during combat on Nightmare 4—pair with Extreme Rescue in the same run.' },
              { label: 'Hero’s Guard (NM3_05) & Lancer’s Honor (NM3_03)', text: 'Easier and more reliable to trigger cleanly when protecting an actual co-op teammate.' },
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      { label: '06. All 85 Achievements & 49 Bounties', href: `${GUIDES}/achievements-and-bounties-combo-guide` },
      { label: '02. Build Tags & Rune Synergy', href: `${GUIDES}/build-tags-and-rune-synergy-guide` },
      { label: '07. Nightmare 1–5 Survival Guide', href: `${GUIDES}/nightmare-1-to-5-survival-guide` },
    ],
  },
];
