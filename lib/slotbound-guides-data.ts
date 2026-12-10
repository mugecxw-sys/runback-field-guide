import type { SlotboundGuidePageData } from '@/components/game-wiki/slotbound-guide-template';
import { slotboundIcon, slotboundPaths } from '@/components/game-wiki/slotbound-config';

export const slotboundBeginnerGuide: SlotboundGuidePageData = {
  slug: 'beginner-guide',
  href: `${slotboundPaths.guides}/beginner-guide`,
  eyebrow: 'Slotbound Guide · Mechanics & Progression',
  shortTitle: 'Beginner & Tech Tree Guide',
  title:
    'Slotbound Beginner’s Guide: Core Mechanics, Real Odds & Meta Tech Tree Roadmap',
  description:
    'Complete Slotbound v1.0.4-hotfix2 guide covering 3×3 slot probabilities and hidden pity, Nudge & Blast timing, Absorb LV 29/199 diminishing thresholds, Judgement Wave economy, irreversible promotions, and the 115-node Tech Tree roadmap.',
  publishedAt: '2026-12-09T00:00:00.000Z',
  versionLabel: 'Steam Build 27012123 (v1.0.4-hotfix2) Verified',
  tldrLabel: 'What This Guide Covers',
  tldr: 'Built directly from verified client tables for Steam Build 27012123 (v1.0.4-hotfix2). Master the five pillars that carry new players cleanly through Campaign and into Endless Mode: 3×3 reel odds & hidden pity, Nudge/Blast timing, Absorb LV 29 & 199 breakpoints, Judgement Wave gold discipline & irreversible promotions, and the optimal 115-node Meta Upgrade Tech Tree order.',
  meta: [
    { label: 'Patch Baseline', value: 'v1.0.4-hotfix2 (27012123)' },
    { label: 'Natural Line Win', value: '22.74% (76.87% 1-Cell Fixable)' },
    { label: 'Absorb Breakpoints', value: 'LV 29 (0.5×) · LV 199 (0.1× ASPD)' },
    { label: 'Meta Tech Tree', value: '115 Nodes (~65 Stones T0 Core)' },
  ],
  chapters: [
    {
      id: 'slot-odds-pity',
      badge: '01',
      navLabel: 'Slot Odds & Pity',
      title: '3×3 Slot Lines, 1-Cell Fixable Boards & Hidden Pity',
      lead: 'The base board is a 3×3 grid (9 cells) checked across 8 paylines: 3 rows, 3 columns, and 2 diagonals. Each cell rolls independently from six base class symbols with unequal weights.',
      blocks: [
        {
          type: 'symbols',
          heading: 'Base Reel Symbol Weights (Per Cell)',
          items: [
            {
              code: 'W',
              name: 'Warrior',
              weight: '20%',
              icon: slotboundIcon('png-08a920dee084ff7883537ff0'),
              note: 'High frequency. Easy line completions for frontline tanks and Absorb fodder.',
              href: `${slotboundPaths.wiki}/units?q=Warrior`,
            },
            {
              code: 'A',
              name: 'Archer',
              weight: '20%',
              icon: slotboundIcon('png-f6bf5da646bc8f8c41e757bc'),
              note: 'High frequency. Reliable source of ranged backline DPS.',
              href: `${slotboundPaths.wiki}/units?q=Archer`,
            },
            {
              code: 'S',
              name: 'Spear',
              weight: '20%',
              icon: slotboundIcon('png-bd10fd86f7892c70877ad374'),
              note: 'High frequency. Easy to star up for frontline and off-tank roles.',
              href: `${slotboundPaths.wiki}/units?q=Spear`,
            },
            {
              code: 'M',
              name: 'Mage',
              weight: '15%',
              icon: slotboundIcon('png-a752e83c38d5ab859658958d'),
              note: 'Mid frequency. Core pool for healers and spell-based carries.',
              href: `${slotboundPaths.wiki}/units?q=Mage`,
            },
            {
              code: 'H',
              name: 'Cavalry',
              weight: '15%',
              icon: slotboundIcon('png-85a2527d4bc1086b241a3097'),
              note: 'Mid frequency. High mobility, diving pressure, and utility roles.',
              href: `${slotboundPaths.wiki}/units?q=Cavalry`,
            },
            {
              code: 'D',
              name: 'Duelist',
              weight: '10%',
              icon: slotboundIcon('png-068b485e4caf608d39699b4b'),
              note: 'Low frequency. Avoid forcing Duelist early without board-fixing Cores.',
              href: `${slotboundPaths.wiki}/units?q=Duelist`,
            },
          ],
        },
        {
          type: 'metrics',
          heading: 'Exact Natural Odds & The “1-Cell Fixable” Truth',
          items: [
            {
              value: '22.74%',
              label: 'Natural Win (1+ Line)',
              note: 'Roughly 1 natural hit every 4.4 raw spins with zero Cores or pity.',
              highlight: true,
            },
            {
              value: '76.87%',
              label: 'Miss, 1-Cell Fixable',
              note: 'Over three-quarters of raw misses are just 1 cell away from a line.',
              highlight: true,
            },
            {
              value: '0.39%',
              label: 'Unfixable Dead Board',
              note: 'Only ~1 in 253 raw spins cannot be saved by a single-cell fix.',
            },
            {
              value: '99.49%',
              label: 'Fixable Given a Miss',
              note: 'Nearly every losing board can be rescued by pity or reel manipulation.',
            },
          ],
        },
        {
          type: 'prose',
          paragraphs: [
            'Multi-line natural hits are extremely rare on a raw board: 1 line is 20.42%, 2 lines 2.04%, 3 lines 0.24%, 4 lines just 0.033%, and a full 9-cell match (8-line Jackpot) is 0.00016%. Always use board-manipulation or Jester Cores when hunting the Four Lines or Jackpot! achievements—never brute-force them with raw spins.',
          ],
        },
        {
          type: 'formula',
          heading: 'Single-Cell Pity Correction & Cross-Wave Forced Win',
          lines: [
            'P(total win) = 0.227405 + 0.768652 × q',
            'where q = highest applicable pity correction rate on an eligible losing paid spin',
          ],
        },
        {
          type: 'rules',
          items: [
            {
              title: 'Wave 2 Early Protection',
              desc: 'If early pity has not triggered yet on Wave 2 and you have ≤ 1 permanent unit, consecutive losing spins 3 / 4 / 5 receive 25% / 60% / 100% single-cell fix rates.',
            },
            {
              title: 'Wave 3 Early Protection',
              desc: 'If early pity has not triggered yet on Wave 3 and you have ≤ 2 permanent units, consecutive losing spins 4 / 5 / 6 receive 20% / 55% / 100% single-cell fix rates.',
            },
            {
              title: 'Universal Loss-Streak Pity (Wave 4+)',
              desc: 'On losing streaks of 4 / 5 / 6 / 7 / 8+ spins, the single-cell fix rate climbs through 15% / 30% / 50% / 75% / 100%, raising total win odds from 34.27% up to 99.61%.',
            },
            {
              title: 'Zero-Win Wave Safety Net (From 3rd Paid Spin)',
              desc: 'If you still have zero wins in the current wave by your 3rd paid spin, pity jumps to 70% on Waves 2–5 (76.55% total win rate!), 45% on Wave 6 (57.33%), 20% on Wave 7 (38.11%), and stabilizes at 45% from Endless Wave 8 onward.',
            },
            {
              title: 'Cross-Wave Forced Win (Wave 4+)',
              desc: 'After finishing 3 consecutive waves with valid spins and zero wins, the game queues a forced win. With N future paid spins left, each spin has a 1 / (N + 1) trigger chance, and the final opportunity directly writes 3 matching base symbols onto a row or diagonal.',
            },
          ],
        },
        {
          type: 'callout',
          style: 'warn',
          label: 'Key Takeaway & Edge Case',
          text: 'On Waves 2–5, if your first two paid spins whiff completely, your 3rd paid spin sits at a massive 76.55% total win rate—often the exact pull that salvages a shaky opener. Note that even at 100% single-cell pity, 0.39% of boards are unfixable in 1 cell and can still miss.',
        },
      ],
    },
    {
      id: 'nudge-blast',
      badge: '02',
      navLabel: 'Nudge & Blast',
      title: 'When to Use Nudge & Blast (and Mastery Tricks)',
      lead: 'Both slot-machine assists default to 1 charge per wave, reset at wave end, and never carry over. Nudge is unlocked by default (shifts 1 reel down 1 cell and draws 1 new top symbol); Blast requires clearing Stage 2 Difficulty 2 and spending 60 Origin Stones on Blast Slot Machine Unlock (detonates 2+ matching symbols on the board and cascades new symbols from above).',
      blocks: [
        {
          type: 'rules',
          heading: 'Four High-Value Timing Rules',
          items: [
            {
              title: 'Nudge for Guaranteed Visible Lines—Never Gamble the Top Slot',
              desc: 'Without Resonoscope (previews 1 random reel’s incoming symbol after a miss) or Cycle Bell (wraps the pushed-off symbol to the opposite end), hoping for a lucky blind top draw has terrible EV. Always scan for two matching symbols offset by 1 cell on an adjacent reel and nudge down to lock in 1+ guaranteed lines.',
            },
            {
              title: 'Abuse Mastery Upgrades for a Free -50 Gold Discount',
              desc: 'Once you unlock Nudge Mastery or Blast Mastery, any Nudge or Blast that does not create a new win reduces your next spin’s cost by 50 Gold. If you plan to buy another spin this wave and see no guaranteed line, spend your Nudge/Blast BEFORE spinning to pocket 50 Gold instead of wasting the charge at wave end.',
            },
            {
              title: 'Three Best Moments to Trigger Blast',
              desc: '(1) Clear 2–3 blocker symbols wedged between matching units so the top symbols drop into a line. (2) Hold Blast until you hit Core thresholds (see cards below). (3) Unless you have Updraft Feather or Oracle’s Mirror, mentally trace how remaining symbols drop so you don’t break an existing near-line.',
            },
            {
              title: 'Hands Off During Restriction Quests & Achievements',
              desc: 'If you accepted Fate Stone quests Hands Off (Grade C), Sealed Nudge (Grade B), or Isolated March (Grade A), or you are chasing the True Gambler achievement, do NOT touch Nudge or Blast—a single misclick immediately fails the streak.',
            },
          ],
        },
        {
          type: 'cards',
          heading: 'Key Nudge & Blast Synergy Cores',
          items: [
            {
              tag: 'Nudge Core',
              name: 'Resonoscope',
              icon: slotboundIcon('png-0276a56bea6459e0eee6da03'),
              desc: 'After a losing spin, reveals the incoming Nudge symbol on 1 random reel.',
              href: `${slotboundPaths.wiki}/cores?q=Resonoscope`,
            },
            {
              tag: 'Nudge Core',
              name: 'Cycle Bell',
              icon: slotboundIcon('png-f048c6e9243bf0f37985b670'),
              desc: 'Pushed-off symbols wrap to the other end of the reel—100% deterministic Nudges.',
              href: `${slotboundPaths.wiki}/cores?q=Cycle+Bell`,
            },
            {
              tag: 'Blast Core',
              name: 'Blast Cart',
              icon: slotboundIcon('png-441768e966108f071375dfdc'),
              desc: 'Blast 4+ matching symbols at once to earn 150 Gold.',
              href: `${slotboundPaths.wiki}/cores?q=Blast+Cart`,
            },
            {
              tag: 'Blast Core',
              name: 'Powder Keg',
              icon: slotboundIcon('png-eb4d764f722088439bdf3913'),
              desc: 'Blast 3+ matching symbols including the keg cell without spending a Blast charge.',
              href: `${slotboundPaths.wiki}/cores?q=Powder+Keg`,
            },
            {
              tag: 'Blast Core',
              name: 'Burstberry',
              icon: slotboundIcon('png-f1e2636fdebef902afca4cf4'),
              desc: 'With 5+ matching symbols, blast for free (no charge) and directly summon 2 of that unit.',
              href: `${slotboundPaths.wiki}/cores?q=Burstberry`,
            },
            {
              tag: 'Blast Core',
              name: 'Spore Shroom',
              icon: slotboundIcon('png-fa56c6db82f0e062f0559204'),
              desc: 'On the next spin this wave, every cell has a 40% chance to roll the blasted symbol.',
              href: `${slotboundPaths.wiki}/cores?q=Spore+Shroom`,
            },
            {
              tag: 'Blast Core',
              name: 'Oracle’s Mirror',
              icon: slotboundIcon('png-ebf1fbc9f01dcadac5a1b4fb'),
              desc: 'While preparing a Blast, previews the first incoming symbol on 2 random reels.',
              href: `${slotboundPaths.wiki}/cores?q=Oracle`,
            },
            {
              tag: 'Blast Core',
              name: 'Updraft Feather',
              icon: slotboundIcon('png-f8f01c4ed755ecbe135467a5'),
              desc: 'Fills empty Blast spaces from below instead of above, pushing surviving symbols upward.',
              href: `${slotboundPaths.wiki}/cores?q=Updraft+Feather`,
            },
          ],
        },
      ],
    },
    {
      id: 'absorb-thresholds',
      badge: '03',
      navLabel: 'Absorb LV 29 / 199',
      title: 'Absorb Level Diminishing Thresholds (LV 29 & LV 199)',
      lead: 'Feeding spare units to your carry raises Absorb LV, advances star promotions, and transfers Imprints—but stat scaling does NOT stay linear. Two hard diminishing-return cliffs sit at LV 29 and LV 199.',
      blocks: [
        {
          type: 'formula',
          heading: 'Exact Client Scaling Formulas',
          lines: [
            'L = max(0, floor(Absorb LV))',
            'Effective LV (ATK / HP) = min(L, 29) + 0.5 × max(0, L - 29)',
            'Effective LV (ASPD)     = min(L, 29) + 0.5 × max(0, min(L, 199) - 29) + 0.1 × max(0, L - 199)',
            'ATK Mult = 1 + 0.01 × Eff_LV   |   HP Mult = 1 + 0.015 × Eff_LV   |   ASPD Mult = 1 + 0.005 × Eff_ASPD',
          ],
        },
        {
          type: 'table',
          heading: 'Three-Tier Marginal Gains per Absorb Level',
          headers: ['Absorb LV Bracket', 'ATK / LV', 'HP / LV', 'ASPD / LV', 'Efficiency Phase'],
          rows: [
            {
              cells: ['LV 1 – 29', '+1.00%', '+1.50%', '+0.50%', '100% Full-Efficiency Golden Window'],
              highlight: true,
            },
            {
              cells: ['LV 30 – 199', '+0.50%', '+0.75%', '+0.25%', 'All stat gains cut in half (0.5× efficiency)'],
            },
            {
              cells: ['LV 200+', '+0.50%', '+0.75%', '+0.05%', 'ASPD falls off a cliff (0.1× efficiency)'],
            },
          ],
        },
        {
          type: 'table',
          heading: 'Key Absorb LV Multipliers & Milestones',
          headers: ['Absorb LV', 'ATK Mult', 'HP Mult', 'ASPD Mult', 'Milestone / Meaning'],
          rows: [
            { cells: ['LV 0', '1.000×', '1.0000×', '1.0000×', 'Fresh base unit'] },
            { cells: ['LV 5', '1.050×', '1.0750×', '1.0250×', 'Normal unit 2★ promotion threshold'] },
            { cells: ['LV 12', '1.120×', '1.1800×', '1.0600×', 'Normal unit 3★ max-star threshold'] },
            {
              cells: ['LV 29', '1.290×', '1.4350×', '1.1450×', 'Full-efficiency inflection point (stop funneling blindly)'],
              highlight: true,
            },
            { cells: ['LV 30', '1.295×', '1.4425×', '1.1475×', '1st Awakening milestone'] },
            { cells: ['LV 60', '1.445×', '1.6675×', '1.2225×', '2nd Awakening milestone'] },
            { cells: ['LV 100', '1.645×', '1.9675×', '1.3225×', '3rd Awakening milestone / Bloated Beast achievement'] },
            { cells: ['LV 160', '1.945×', '2.4175×', '1.4725×', '4th Awakening milestone'] },
            {
              cells: ['LV 199', '2.140×', '2.7100×', '1.5700×', '2nd ASPD diminishing cliff'],
              highlight: true,
            },
            { cells: ['LV 200', '2.145×', '2.7175×', '1.5705×', 'Only +0.0005 ASPD mult per level beyond 199'] },
            { cells: ['LV 250', '2.395×', '3.0925×', '1.5955×', '5th Awakening milestone'] },
          ],
        },
        {
          type: 'prose',
          paragraphs: [
            'Because effective Attack Speed is also capped by a secondary diminishing curve (Effective ASPD = A / (1 + 0.08A)), stacking Absorb LV past 199 for Attack Speed alone yields almost nothing.',
          ],
        },
        {
          type: 'rules',
          heading: 'Smart Feeding Strategy for Campaign',
          items: [
            {
              title: 'Focus 1–2 Carries to LV 29 First',
              desc: 'As you approach your deployment cap, feed low-tier spares into your primary tank and main carry for stars and Imprints instead of cluttering lanes with LV 0 bodies.',
            },
            {
              title: 'Split Fodder After LV 29 (or LV 30 Awakening)',
              desc: 'Once your main carry crosses LV 29 (or hits the LV 30 Awakening), marginal value drops by 50%. Redirect extra fodder to your secondary tank, healer, or off-carry so each core unit captures its full LV 1–29 golden curve.',
            },
          ],
        },
        {
          type: 'cards',
          heading: 'Top-Tier “Born Fodder” Traits (Always Feed, Never Main)',
          items: [
            {
              tag: 'Fodder Trait',
              name: 'Lunchbox',
              icon: slotboundIcon('png-610dc5e45d0d8947585af623'),
              desc: 'When absorbed: grants +1 to +5 bonus Absorb LV to the receiving unit.',
              href: `${slotboundPaths.wiki}/traits?q=Lunchbox`,
            },
            {
              tag: 'Fodder Trait',
              name: 'Golden Egg',
              icon: slotboundIcon('png-472bcdd7f39de21d01547c91'),
              desc: 'When absorbed: grants +1 to +5 Essence directly for shop upgrades.',
              href: `${slotboundPaths.wiki}/traits?q=Golden+Egg`,
            },
            {
              tag: 'Fodder Trait',
              name: 'Growth Acceleration',
              icon: slotboundIcon('png-1256993bf649e16b37ce9983'),
              desc: 'When absorbed: pays out +50 to +250 Gold instantly.',
              href: `${slotboundPaths.wiki}/traits?q=Growth+Acceleration`,
            },
          ],
        },
      ],
    },
    {
      id: 'judgement-promotion',
      badge: '04',
      navLabel: 'Judgement & Promotion',
      title: 'Judgement Wave Gold Discipline & Irreversible Promotions',
      lead: 'Campaign Waves 5, 15, and 25 are fixed-roster Judgement Waves (and from Endless Wave 31 onward, every wave ending in 5 reuses the Wave 25 template). Failing a Judgement Wave ends the entire run immediately instead of costing 1 base life.',
      blocks: [
        {
          type: 'rules',
          heading: 'Core Economy Ledger',
          items: [
            {
              title: 'Spin Budget per Wave',
              desc: 'Every wave gives 3 free spins followed by up to 3 paid spins costing 100 / 150 / 200 Gold (450 Gold total, or 400 Gold once Spare Change Spin discounts the 3rd paid spin by 50 Gold).',
            },
            {
              title: 'Clear Income & Tactical Interest Cap',
              desc: 'Base clear reward is 100 Gold (+20 max speed bonus, +10 max survival bonus). With Tactical Interest unlocked, you earn +10 Gold per 100 Gold held at battle start, capping at +50 Gold when holding 500 Gold.',
            },
          ],
        },
        {
          type: 'callout',
          style: 'good',
          label: 'Judgement Wave Gold Rule',
          text: 'Finish Waves 4, 14, and 24 with at least 250–500 Gold banked. You max out the 50 Gold interest cap AND enter the Judgement Wave with 2–3 emergency paid spins ready—and on Wave 5 you are still inside the Waves 2–5 safety net (76.55% total win rate on the 3rd paid spin if the first two whiff).',
        },
        {
          type: 'table',
          heading: 'Promotion Thresholds by Unit Rarity (Irreversible!)',
          headers: ['Unit Grade', '2★ Promotion LV', '3★ Max-Star LV', '2★ / 3★ Stat Mult', 'Imprint Slots'],
          rows: [
            { cells: ['Normal', 'LV 5', 'LV 12', '2.2× / 4.8×', '1 Slot'] },
            { cells: ['Advanced', 'LV 6', 'LV 14', '2.7× / 6.0×', '2 Slots'] },
            { cells: ['Rare / Special', 'LV 8', 'LV 18', '3.1× / 7.2×', '3 Slots'] },
            { cells: ['Legendary', 'LV 10', 'LV 20', '3.6× / 9.5×', '4 Slots'] },
            {
              cells: ['Prism', 'LV 16', 'LV 28', '4.2× / 12.8×', '5 Slots'],
              highlight: true,
            },
          ],
        },
        {
          type: 'rules',
          heading: 'Three Promotion Traps Every Beginner Must Avoid',
          items: [
            {
              title: 'Never Dump Early Fodder into 1★ Legendary or Prism Units',
              desc: 'Prism 3★ scaling (12.8× stats, 5 Imprint slots) has the highest late-game ceiling, but needing LV 16 just to hit 2★ will leave you without active skills on Wave 5 Judgement. Stabilize early with fast-spiking Normal (LV 5) and Advanced (LV 6) promotions, then invest in high-grade carries mid-to-late run.',
            },
            {
              title: 'Check Faction Tags Before Clicking Promote',
              desc: 'Promotions are 100% irreversible and often split into completely different Factions. Warrior branches into Soldier → Knight (Empire: battle-start shields) or Pirate → Pirate King (Outlaw: execute damage vs. ≤40% HP). Mage branches into Healer → High Priest (Holy: healing amp) or Shaman → Arch-Shaman (Tribe: ASPD buff).',
            },
            {
              title: 'Match Your 3★ Endgame Form to Your Roster Gap',
              desc: 'Before confirming, check whether your frontline needs tankiness/shields (Fighter → Holy Knight → Templar, or Druid → Ent → Ent Lord), AoE healing/support (Arcanist → Crystal Mage → Undine), or ranged burst & control (Scout → Elf Archer → High Elf, or Archer → Marksman / Ranger).',
            },
          ],
        },
      ],
    },
    {
      id: 'tech-tree-roadmap',
      badge: '05',
      navLabel: 'Tech Tree (115 Nodes)',
      title: 'Meta Upgrade Tech Tree (115 Nodes) Progression Roadmap',
      lead: 'Origin Stones are scarce early on. Never spread points evenly or blindly unlock every Core/Item node—every unlocked card dilutes your shop and Core draft pools. Follow this 3-tier roadmap instead.',
      blocks: [
        {
          type: 'table',
          heading: 'Phase 1 — T0 Mandatory Foundation (~65 Origin Stones Total)',
          headers: ['Order', 'Upgrade Name', 'Cost', 'Prerequisite', 'Why It’s Mandatory'],
          rows: [
            { cells: ['1', 'Sigil of Unsealing', '1', 'Root', 'Removes the upgrade seal and opens Collection, Factions, and Blast branches.'] },
            { cells: ['2', 'Extra Life I', '1', 'Root', '1 Origin Stone for +1 max base life—best value node in the entire tree.'] },
            { cells: ['3', 'Initial Supply', '2', 'Root', 'Raises starting Gold from 450 → 500.'] },
            { cells: ['4', 'Novice Shield', '4', 'Root', 'Prevents your first life loss during Waves 1–4, eliminating early wipes.'] },
            { cells: ['5', 'Advanced Unlock', '4', 'Root', 'Adds Advanced units (0% → 5%), giving fast LV 6 2★ power spikes.'] },
            { cells: ['6', 'Command Limit I', '6', 'Root', '+1 max deployed unit for immediate board strength and Faction slots.'] },
            { cells: ['7', 'Supply Warehouse', '7', 'Root', 'Raises starting Gold from 500 → 550 and unlocks Tactical Interest.'] },
            {
              cells: ['8', 'Tactical Interest', '8', 'Supply Warehouse', '#1 economy node in the game: +10 Gold per 100 held at battle start (up to +50).'],
              highlight: true,
            },
            { cells: ['9', 'Core Reroll', '10', 'Root', '1 free Core reroll per run and prerequisite for Gold Tooth.'] },
            {
              cells: ['10', 'Gold Tooth', '8', 'Core Reroll', 'S-tier economy Core: your first win each wave makes the next spin free.'],
              highlight: true,
            },
            {
              cells: ['11', 'Crest of Alliance', '15', 'Sigil of Unsealing', 'Unlocks Faction Synergies—Empire, Forest, and Holy bonuses transform runs immediately.'],
              highlight: true,
            },
          ],
        },
        {
          type: 'rules',
          heading: 'Phase 2 — T1 Mid-Game Power Spikes (Stages 1–3)',
          items: [
            {
              title: 'Spin & Core Engine',
              desc: 'Take Early Pick (30) → immediately grab Nudge Mastery (only 3 Stones for -50 Gold on whiffed Nudges!). Add Expedition Supply (12, starts every run with Merc Contract), Comeback Lever (20), Gate Recovery (48), and Core Reroll II (24, Stage 1 Diff 2) → Core Rate-Up (20) to force S-tier Cores like Gold Tooth or Jester lines.',
            },
            {
              title: 'Rarity & Unit Awakening Spikes',
              desc: 'Push Advanced Research I (12) → Advanced Research II (28), Growth Branch (45, choose 1 of 3 traits on 3★ promotion), Rare Unlock (70, Stage 2 Diff 2), and Command Limit II (70) → immediately grab Dormant Power (only 12 Stones to unlock Unit Awakening!).',
            },
            {
              title: 'Economy & Blast Machine Expansion',
              desc: 'Grab Victory Bonus (45, Stage 2 Diff 2) → Spare Change Spin (70, Stage 3 Diff 2) to trim paid spin costs, and Blast Slot Machine Unlock (60, Stage 2 Diff 2) → Blast Mastery (30) to open the second machine archetype.',
            },
          ],
        },
        {
          type: 'rules',
          heading: 'Phase 3 — T2 Endgame Ceiling & Gated Unlocks (Stages 4–6 & Endless)',
          items: [
            {
              title: 'High Grades & Fate Stones',
              desc: 'After Stage 4 Diff 1, push Rare Unlock → Legendary Unlock (120) → Fate Stone Unlock (90). After Stage 5 Diff 1, unlock Prism Unlock (200) and Stone Stand (60).',
            },
            {
              title: 'Advanced Factions',
              desc: 'Unlock in chain order as your Legendary/Prism roster matures: Arcane (40) → Abyss (70) → Undead (70) → Celestial (120).',
            },
            {
              title: 'Endless Cap & Speed',
              desc: 'Finish with Command Limit III (180) → Battle Haste (60, Stage 6 Diff 1, enables 3× Fast Forward in Endless Mode).',
            },
          ],
        },
        {
          type: 'callout',
          style: 'warn',
          label: 'Three Tech Tree Pitfalls',
          text: '(1) Do not unlock every filler Core/Item early—prioritize top-tier Cores like Gold Tooth, Black Note, Wildcard, and Golden Lever so you don’t dilute your pool. (2) Always snap up cheap powerhouse child nodes right behind expensive parents: Nudge Mastery (3) behind Early Pick (30), and Dormant Power (12) behind Command Limit II (70). (3) For shop upgrades, only buy Shop Reroll (6) early; delay Product Pin (30) and Item Slot Expansion I/II (45/160) until mid/late game.',
        },
      ],
    },
    {
      id: 'action-checklist',
      badge: '06',
      navLabel: 'Action Checklist',
      title: 'Quick-Action Beginner Checklist',
      lead: 'Keep these seven habits running every match until they become muscle memory.',
      blocks: [
        {
          type: 'checklist',
          items: [
            {
              label: 'Opening Spins',
              text: 'Warrior / Archer / Spear each roll at 20% and form lines reliably; never force 10%-weight Duelist early.',
            },
            {
              label: 'Play Around Pity',
              text: 'If your first 2 paid spins whiff on Waves 2–5, your 3rd paid spin jumps to a 76.55% total win rate.',
            },
            {
              label: 'Nudge Discipline',
              text: 'Only nudge visible 1-cell offsets for guaranteed lines. With Nudge/Blast Mastery unlocked, burn unused charges before a paid spin to pocket -50 Gold.',
            },
            {
              label: 'Absorb Planning',
              text: 'Funnel 1–2 carries to LV 29 first, then split fodder to your off-tank/healer. Always feed Lunchbox, Golden Egg, and Growth Acceleration units.',
            },
            {
              label: 'Judgement Wave Red Line',
              text: 'Bank 250–500 Gold before Waves 5, 15, and 25 to cap Tactical Interest (+50 Gold) and guarantee 2–3 emergency paid spins.',
            },
            {
              label: 'Promotion Check',
              text: 'Remember 2★ thresholds (Normal LV 5, Advanced LV 6, Rare LV 8, Legendary LV 10, Prism LV 16) and verify Faction + 3★ form before clicking.',
            },
            {
              label: 'First 65 Origin Stones',
              text: 'Sigil of Unsealing → Extra Life I → Initial Supply / Supply Warehouse → Tactical Interest → Command Limit I → Core Reroll → Gold Tooth → Crest of Alliance.',
            },
          ],
        },
      ],
    },
  ],
  relatedLinks: [
    { label: 'Upgrades Database (115)', href: `${slotboundPaths.wiki}/upgrades` },
    { label: 'Cores Database', href: `${slotboundPaths.wiki}/cores` },
    { label: 'Units Database', href: `${slotboundPaths.wiki}/units` },
    { label: 'Factions Database', href: `${slotboundPaths.wiki}/factions` },
    { label: 'Traits & Fodder', href: `${slotboundPaths.wiki}/traits` },
    { label: 'Fate Stone Quests', href: `${slotboundPaths.wiki}/quests` },
  ],
};

export const slotboundOddsAndPityGuide: SlotboundGuidePageData = {
  slug: 'odds-and-pity',
  href: `${slotboundPaths.guides}/odds-and-pity`,
  eyebrow: 'Slotbound Guide · Probabilities & Economy',
  shortTitle: 'Odds, Pity & Resource Plan',
  title:
    'Slotbound Odds, Hidden Pity & Resource Economy: Complete Math & Tech Tree Plan',
  description:
    'Exact Slotbound v1.0.4-hotfix2 probability tables across 10,077,696 3×3 boards, Single-Cell Correction and Cross-Wave Pity formulas, Rare/Legendary counters, Shop vs Core pool fallback rules, all 15 Fate Stones, and the 115-node Origin Stone roadmap.',
  publishedAt: '2026-12-09T00:00:00.000Z',
  versionLabel: 'Steam Build 27012123 (v1.0.4-hotfix2) Verified',
  tldrLabel: 'TL;DR',
  tldr: 'Across all 10,077,696 base 3×3 boards, only 22.7405% score a natural line while 76.8652% sit one cell away from winning—so paid-spin Single-Cell Correction pushes real Wave 2–5 third-spin win rate to 76.55%. Free spins bypass paid correction, Shop pools fall upward (C → U → R → L) while Core pools fall downward when empty, and Origin Stones should rush Tactical Interest + Gold Tooth before diluting Shop/Core pools.',
  meta: [
    { label: 'Total 3×3 Boards', value: '6⁹ = 10,077,696' },
    { label: 'Natural / 1-Cell / Brick', value: '22.74% / 76.87% / 0.39%' },
    { label: 'Rare & Legendary Pity', value: '20 (+2%→40%) · 80/70/60 (+0.5%)' },
    { label: 'Fate Stones / Tech Nodes', value: '15 Stones · 115 Upgrades' },
  ],
  chapters: [
    {
      id: 'reel-math',
      badge: '01',
      navLabel: '3×3 Reel Math',
      title: '3×3 Base Weights, 1-Cell Fixable Boards & 0–8 Line Odds',
      lead: 'Every spin fills 9 independent cells across 8 paylines (3 rows, 3 columns, 2 diagonals) from 6 base class symbols, yielding 6⁹ = 10,077,696 possible base boards.',
      blocks: [
        {
          type: 'symbols',
          heading: 'Base Cell Symbol Distribution (Before Class Overrides)',
          items: [
            {
              code: 'W',
              name: 'Warrior',
              weight: '20%',
              icon: slotboundIcon('png-08a920dee084ff7883537ff0'),
              note: '1/5 weight per cell. Highest stability for early lines and Absorb fodder.',
              href: `${slotboundPaths.wiki}/units?q=Warrior`,
            },
            {
              code: 'A',
              name: 'Archer',
              weight: '20%',
              icon: slotboundIcon('png-f6bf5da646bc8f8c41e757bc'),
              note: '1/5 weight per cell. Reliable physical or elemental backline carries.',
              href: `${slotboundPaths.wiki}/units?q=Archer`,
            },
            {
              code: 'S',
              name: 'Spear',
              weight: '20%',
              icon: slotboundIcon('png-bd10fd86f7892c70877ad374'),
              note: '1/5 weight per cell. Frontline bruising, crowd control, and armor strip.',
              href: `${slotboundPaths.wiki}/units?q=Spear`,
            },
            {
              code: 'M',
              name: 'Mage',
              weight: '15%',
              icon: slotboundIcon('png-a752e83c38d5ab859658958d'),
              note: '3/20 weight per cell. Healers, buffers, and AoE casters.',
              href: `${slotboundPaths.wiki}/units?q=Mage`,
            },
            {
              code: 'H',
              name: 'Cavalry',
              weight: '15%',
              icon: slotboundIcon('png-85a2527d4bc1086b241a3097'),
              note: '3/20 weight per cell. Fast backline divers and aura bruisers.',
              href: `${slotboundPaths.wiki}/units?q=Cavalry`,
            },
            {
              code: 'D',
              name: 'Duelist',
              weight: '10%',
              icon: slotboundIcon('png-068b485e4caf608d39699b4b'),
              note: '1/10 weight per cell. Hardest natural class to complete without board-fixing Cores.',
              href: `${slotboundPaths.wiki}/units?q=Duelist`,
            },
          ],
        },
        {
          type: 'metrics',
          heading: 'Exact Partition of All 10,077,696 Base Boards',
          items: [
            {
              value: '22.7405%',
              label: 'Natural Win (1–8 Lines)',
              note: 'Only ~1 in 4.4 raw spins scores a line without pity or Nudge/Blast.',
              highlight: true,
            },
            {
              value: '76.8652%',
              label: '1-Cell Fixable Miss',
              note: '0 natural lines, yet swapping 1 cell creates at least 1 line. Both Pity & Nudge live here.',
              highlight: true,
            },
            {
              value: '0.3943%',
              label: 'True Unfixable Brick',
              note: 'Only 1 in ~254 boards cannot be fixed by a single cell swap (only 2-cell fixes like Blast or Cross-Wave Pity save it).',
            },
          ],
        },
        {
          type: 'table',
          heading: 'Exact Line-Count Probability Distribution (Base 6⁹ Spin)',
          headers: ['Completed Lines', 'Exact Probability', 'Practical Meaning'],
          rows: [
            {
              cells: [
                '0 Lines (Total Miss)',
                '77.2595%',
                '76.8652% 1-cell fixable + 0.3943% unfixable brick',
              ],
            },
            {
              cells: ['1 Line', '19.6540%', '86.4% of all natural winning spins are single lines'],
              highlight: true,
            },
            {
              cells: ['2 Lines', '2.7073%', 'Common double-payline intersection'],
            },
            {
              cells: ['3 Lines', '0.3357%', 'Roughly 1 in 298 natural spins'],
            },
            {
              cells: ['4 Lines', '0.0369%', 'Roughly 1 in 2,710 natural spins'],
            },
            {
              cells: ['5 Lines', '0.0054%', 'High-density board cluster'],
            },
            {
              cells: ['6 Lines', '0.0005%', '7 of 9 or 8 of 9 matching cells'],
            },
            {
              cells: [
                '7 Lines',
                '0.0000% (0 / 1)',
                'Topologically impossible on a 3×3 grid—there is no 9-cell configuration with exactly 7 lines',
              ],
            },
            {
              cells: [
                '8 Lines (Full Jackpot)',
                '0.000161%',
                'All 9 cells match the same symbol; unlocks the “Jackpot!” achievement',
              ],
              highlight: true,
            },
          ],
        },
      ],
    },
    {
      id: 'pity-mechanics',
      badge: '02',
      navLabel: 'Hidden Pity Rules',
      title: 'Single-Cell Correction & Cross-Wave Pity Formulas',
      lead: 'Hidden board protection prevents run-ending RNG droughts—but Single-Cell Correction triggers ONLY after eligible paid spins.',
      blocks: [
        {
          type: 'table',
          heading: 'Four Single-Cell Correction Rules (Takes Highest Qualifying Rate q)',
          headers: ['Rule Tier', 'Eligibility Requirement', 'Correction Attempt Rate q (Includes Current Miss)'],
          rows: [
            {
              cells: [
                'Wave 2 Early Guard',
                'Wave 2, early correction unused this wave, total permanent units ≤ 1',
                '3rd consecutive miss: 25% · 4th: 60% · 5th+: 100%',
              ],
            },
            {
              cells: [
                'Wave 3 Early Guard',
                'Wave 3, early correction unused this wave, total permanent units ≤ 2',
                '4th consecutive miss: 20% · 5th: 55% · 6th+: 100%',
              ],
            },
            {
              cells: [
                'Universal Streak Guard',
                'Active from Wave 4 onward regardless of prior wave wins',
                '4 misses: 15% · 5: 30% · 6: 50% · 7: 75% · 8th+: 100%',
              ],
              highlight: true,
            },
            {
              cells: [
                'Current-Wave Zero-Win Backstop',
                '3rd+ paid spin of current wave while still winless this wave',
                'Waves 2–5: 70% · Wave 6: 45% · Wave 7: 20% · Endless W8+: 45%',
              ],
              highlight: true,
            },
          ],
        },
        {
          type: 'formula',
          heading: 'Effective Total Win Rate With Correction Attempt Rate q',
          lines: [
            'P_win = 0.22740518 + (0.76865185 × q)',
            'Wave 2–5, 3rd Paid Spin Winless (q = 70%): P_win = 76.55% (0.765461)',
            'Wave 6 or Endless W8+, 3rd Paid Spin Winless (q = 45%): P_win = 57.33% (0.573299)',
            'Wave 4+ Streak at 6 / 7 / 8 Misses: P_win = 61.17% / 80.39% / 99.61% (0.3943% brick floor remains)',
          ],
        },
        {
          type: 'callout',
          style: 'warn',
          label: 'Free Spins Bypass Paid Correction',
          text: 'Zero-cost spins (such as Gold Tooth or Nudge/Blast free spin chains when cost reaches 0) do not invoke paid Single-Cell Correction. Also protect your high-value Nudge targets: if an unprotected cell is rewritten, a pre-aligned 1-cell miss shifts.',
        },
        {
          type: 'rules',
          heading: 'Cross-Wave Pity (Guaranteed Multi-Wave Safety Net)',
          items: [
            {
              title: 'Trigger Condition (Wave 4+)',
              desc: 'Starting at Wave 4, completing 3 consecutive waves in which you performed valid paid spins without any win arms 1 Cross-Wave Pity flag. Any win immediately resets the multi-wave drought counter.',
            },
            {
              title: 'Dynamic Payout Schedule: 1 / (N + 1)',
              desc: 'Once armed, with N future paid spin opportunities remaining, each paid spin checks 1 / (N + 1): 25% with 3 left, 33.3% with 2 left, 50% with 1 left, and 100% on the final chance.',
            },
            {
              title: 'Difference vs. Single-Cell Correction',
              desc: 'Single-Cell Correction swaps 1 unprotected cell and still fails on 0.3943% dead boards. Cross-Wave Pity paints a full 3-of-a-kind horizontal or diagonal payline directly onto the board—guaranteeing a win.',
            },
          ],
        },
      ],
    },
    {
      id: 'rarity-pity-counters',
      badge: '03',
      navLabel: 'Rare & Legendary Pity',
      title: 'Unit Rarity Pity Counters & Weight Deduction Order',
      lead: 'Base random summons default to 100% Normal until meta-progression unlocks higher grades. Once unlocked, every summoned unit advances hidden Rare and Legendary pity counters.',
      blocks: [
        {
          type: 'metrics',
          heading: 'Rare & Legendary Escalation Rules',
          items: [
            {
              value: '20 → 39',
              label: 'Rare Pity Window',
              note: 'Starts on summon #20 without reset: +2 percentage points per unit (+2% at 20, +12% at 25, capped at +40% on pull #39).',
              highlight: true,
            },
            {
              value: '80 / 70 / 60',
              label: 'Legendary Pity Research Tiers',
              note: 'Research Lv.1/2/3 activates at 80/70/60 unreset pulls, adding +0.5 percentage points per unit summoned thereafter.',
              highlight: true,
            },
            {
              value: 'N → U Drain',
              label: 'Weight Subtraction Priority',
              note: 'Both pity bonuses subtract first from Normal weight, then proportionally from Advanced weight once Normal hits 0%.',
            },
          ],
        },
        {
          type: 'callout',
          style: 'good',
          label: 'Asymmetric Reset Rule',
          text: 'Summoning a Rare unit resets ONLY the Rare pity counter—your Legendary pity counter keeps climbing. Summoning a Legendary or Prism unit resets BOTH counters simultaneously.',
        },
      ],
    },
    {
      id: 'shop-and-cores',
      badge: '04',
      navLabel: 'Shop & Core Odds',
      title: 'Wave-Scaled Shop/Core Weights & Opposite Fallback Directions',
      lead: 'Both Shop Item offers and Core offers roll rarity independently per slot by wave tier—but when a rolled rarity pool has no legal candidates, Shop Items and Cores fall back in opposite directions.',
      blocks: [
        {
          type: 'table',
          heading: 'Shop Item Rarity Weights Across Waves (3 Slots Per Refresh)',
          headers: ['Wave Bracket', 'Common (C)', 'Uncommon (U)', 'Rare (R)', 'Legendary (L)', 'Buying Strategy'],
          rows: [
            {
              cells: ['Waves 1–4', '85%', '15%', '0%', '0%', 'R/L cannot roll; grab low-cost C/U tempo items or class manuals.'],
            },
            {
              cells: ['Waves 5–10', '70%', '25%', '5%', '0%', 'R items open at Wave 5; hunt Overflowing Chalice or Guard Sword.'],
            },
            {
              cells: ['Waves 11–14', '62%', '30%', '8%', '0%', 'Steady Uncommon and Rare pool growth without Legendary dilution.'],
            },
            {
              cells: ['Waves 15–20', '52%', '36%', '11%', '1%', 'Legendary Items enter at Wave 15; bank Essence for L power spikes.'],
              highlight: true,
            },
            {
              cells: ['Wave 21+ (incl. Endless 21–120)', '45%', '40%', '13%', '2%', 'Terminal steady-state rarity table across Campaign & Endless.'],
            },
          ],
        },
        {
          type: 'rules',
          heading: 'Critical Divergence: Shop Fallback vs. Core Fallback',
          items: [
            {
              title: 'Shop Items Fall Upward: C → U → R → L',
              desc: 'If the rolled Shop rarity bucket is empty (all unlocked items maxed/banned/already shown this roll), the client walks upward C → U → R → L to the first non-empty bucket.',
            },
            {
              title: 'Stage 1 Wave 1 Practical Math (Keep Your C/U Pool Lean!)',
              desc: 'With only default C/U items unlocked on Open Forest Wave 1, a single C item such as Sturdy Fist has 5.3125% chance in slot 1 (0.85 ÷ 16), and ~15.94% linearly across 3 slots (~16.10% exact without replacement as the 3-slot pool shrinks 16 → 15 → 14). Over-unlocking weak C/U items early lowers odds of seeing core manuals.',
            },
            {
              title: 'Cores Fall Downward When Empty!',
              desc: 'Unlike Shop Items, if a rolled Core rarity has no legal candidates (max 1 Legendary Core per offer), it falls DOWNWARD to a lower tier. Example: on Wave 1 (C 80% / U 18% / R 2% / L 0%), zero unlocked Rare Cores redirects the 2% into U, giving 80% C / 20% U.',
            },
            {
              title: 'Meta Core Guarantees (Radiant First Pick + Lingering Radiance)',
              desc: 'Unlocking Radiant First Pick (60) and Lingering Radiance (80) forces slot 1 of your first two Core choices to roll Uncommon or higher—pair with Core Rate-Up (20) to lock build-defining Cores every run.',
            },
          ],
        },
      ],
    },
    {
      id: 'fate-stones',
      badge: '05',
      navLabel: '15 Fate Stones',
      title: 'All 15 Fate Stones: Exact Odds, Prism Absorption & Roles',
      lead: 'Once a Fate Stone quest completes, every payline summoned while that stone is active rolls from that stone’s dedicated rarity distribution. While Prism units are still locked in your meta tree, Prism weight merges directly into Legendary weight (shown in parentheses).',
      blocks: [
        {
          type: 'cards',
          heading: 'Signature Economy, Multiplier & Endgame Fate Stones',
          items: [
            {
              tag: 'Grade C · Fodder King',
              name: 'Twin Stone',
              icon: slotboundIcon('png-8424534061944d218670454f'),
              desc: 'Summons 2 units per payline. Doubles early Absorb fodder and accelerates carriers toward LV 29.',
              href: `${slotboundPaths.wiki}/fate-stones?q=Twin`,
            },
            {
              tag: 'Grade A · 3× Expansion',
              name: 'Constellation Stone',
              icon: slotboundIcon('png-99e27348adb531b4d953e54d'),
              desc: 'Summons 3 units per payline (15% R, 2.6% L, 0.4% P). Massive Absorb EXP & Imprint snowball.',
              href: `${slotboundPaths.wiki}/fate-stones?q=Constellation`,
            },
            {
              tag: 'Grade S · Max Highroll',
              name: 'Zenith Stone',
              icon: slotboundIcon('png-b0281b38ea61896e181fa3ad'),
              desc: 'Highest combined Legendary + Prism rate in the game (20% total: 17% L + 3% P).',
              href: `${slotboundPaths.wiki}/fate-stones?q=Zenith`,
            },
            {
              tag: 'Grade S · Instant 3★',
              name: 'Galaxy Stone',
              icon: slotboundIcon('png-2d745f874c7ba9d4abffd9bd'),
              desc: 'Summons 1 unit pre-promoted to 3-Star (choose 1 of 2 branches), skipping massive Absorb gold/fodder.',
              href: `${slotboundPaths.wiki}/fate-stones?q=Galaxy`,
            },
          ],
        },
        {
          type: 'table',
          heading: 'Complete 15 Fate Stone Probability Reference (N / U / R / L (+If Prism Locked) / P)',
          headers: ['Tier & Stone', 'Normal', 'Advanced', 'Rare', 'Legendary (Prism Locked)', 'Prism', 'Special Rule & Tactical Role'],
          rows: [
            { cells: ['C · Origin Stone', '55%', '33%', '11%', '0.8% (1.0%)', '0.2%', 'Default balanced C stone for early U/R roster framing'] },
            { cells: ['C · Breeze Stone', '70%', '10%', '18%', '1.7% (2.0%)', '0.3%', 'Skips Advanced weight into higher Rare/Legendary target hunts'] },
            { cells: ['C · Twin Stone', '70%', '24%', '5.5%', '0.4% (0.5%)', '0.1%', 'Summon 2 units per payline — best early LV 29 Absorb accelerator'], highlight: true },
            { cells: ['C · Omen Stone', '55%', '33%', '11%', '0.8% (1.0%)', '0.2%', 'Choose 1 of 3 candidates — cuts off-build misses for faction comps'] },
            { cells: ['B · Milestone', '0%', '78%', '19%', '2.5% (3.0%)', '0.5%', 'Default B stone; removes Normal completely for U/R tempo (note: official name is Milestone)'] },
            { cells: ['B · Rift Stone', '90%', '0%', '0%', '9.0% (10.0%)', '1.0%', '90% Normal fodder + 10% combined L/P gamble for scaling carries'] },
            { cells: ['B · Special Stone', '35%', '30%', '17%', '2.5% (3.0%)', '0.5%', '+15% Special (Jester) pool weight — mandatory for Jester Charm/CD builds'] },
            { cells: ['B · Mastery Stone', '60%', '30%', '9%', '0.8% (1.0%)', '0.2%', 'Summons 1 unit already at 2-Star (choose 1 of 2 subclasses)'] },
            { cells: ['A · Blessing Stone', '0%', '65%', '28%', '6.0% (7.0%)', '1.0%', 'Default A stone; strong mid-late A/R/L consistency'] },
            { cells: ['A · Gambit Stone', '0%', '85%', '0%', '13.5% (15.0%)', '1.5%', 'Zero Rare/Normal; 15% combined L/P jackpot for Endless prep'] },
            { cells: ['A · Constellation Stone', '40%', '42%', '15%', '2.6% (3.0%)', '0.4%', 'Summon 3 units per payline — king of Absorb EXP & Imprint procs'], highlight: true },
            { cells: ['A · Sanctum Stone', '0%', '0%', '97%', '2.7% (3.0%)', '0.3%', '97% guaranteed Rare — fastest way to finish 3★ Rare carries'] },
            { cells: ['S · Zenith Stone', '0%', '20%', '60%', '17.0% (20.0%)', '3.0%', 'Peak combined Legendary + Prism rate (20%) for deep Endless'], highlight: true },
            { cells: ['S · Eclipse Stone', '0%', '50%', '45%', '0% (5.0%)', '5.0%', 'Highest raw Prism rate (5%) once Prism is unlocked (converts to 5% L beforehand)'] },
            { cells: ['S · Galaxy Stone', '0%', '60%', '36%', '3.5% (4.0%)', '0.5%', 'Summons 1 unit pre-promoted to 3-Star (choose 1 of 2 subclasses)'] },
          ],
        },
      ],
    },
    {
      id: 'meta-tech-tree',
      badge: '06',
      navLabel: '115-Node Tech Plan',
      title: '115-Node Origin Stone Roadmap (Avoid Diluting Pools Early)',
      lead: 'Spend Origin Stones in three disciplined waves: Economy & Slots first, Nudge/Blast & Core Guarantee second, and High Rarity / Fate Stones / Selective Unlocks last.',
      blocks: [
        {
          type: 'checklist',
          heading: 'Tier 0: Economy & Core Frame (66 Origin Stones Exact)',
          items: [
            {
              label: 'Sigil of Unsealing (1) → Extra Life I (1) → Initial Supply (2)',
              text: '4 Origin Stones unlocks the tree, adds +1 Life, and bumps starting Gold to 500.',
            },
            {
              label: 'Novice Shield (4) + Advanced Unlock (4) + Command Limit I (6)',
              text: 'Prevents Wave 1–4 chip leaks, unlocks 2★ LV 6 Advanced units, and adds +1 unit capacity.',
            },
            {
              label: 'Supply Warehouse (7) → Tactical Interest (8)',
              text: 'No.1 economy keystone in the tree: +10 Gold per 100 banked before battle, capped at +50 Gold (500 Gold held).',
            },
            {
              label: 'Core Reroll (10) → Gold Tooth (8) + Crest of Alliance (15)',
              text: 'Adds free Core reroll, unlocks Gold Tooth (first win each wave discounts next spin to free), and enables Faction Synergies.',
            },
          ],
        },
        {
          type: 'rules',
          heading: 'Tier 1: Board Control, Core Locks & 3★ Spikes (Stages 1–3)',
          items: [
            {
              title: 'Board Tools & Core Consistency',
              desc: 'Early Pick (30) → Nudge Mastery (3, missed nudge discounts next spin by 50 Gold) · Core Reroll II (24) → Core Rate-Up (20, locks Gold Tooth or main archetype Core) · Radiant First Pick (60) → Lingering Radiance (80) · Expedition Supply (12) → Contract Extension (18) · Blast Slot Machine Unlock (60) → Blast Mastery (30).',
            },
            {
              title: 'Combat & Wave Scaling',
              desc: 'Growth Branch (45, choose 1 of 3 Traits on 3★ promotion) · Command Limit II (70) → Dormant Power (12, unlocks unit Awakening system) · Victory Bonus (45) → Spare Change Spin (70) · Gate Recovery (48, +1 Life after Judgement/Boss clears).',
            },
          ],
        },
        {
          type: 'rules',
          heading: 'Tier 2: High Rarities, Fate Stones & Selective Pool Unlocks (Stages 4–6 & Endless)',
          items: [
            {
              title: 'Rarity & Fate Stone Spine',
              desc: 'Rare Unlock (70) → Legendary Unlock (120) → Fate Stone Unlock (90) → Prism Unlock (200). On the Fate Stone branches prioritize Twin Stone (45) → Breeze Stone (90) → Omen Stone (120); Special Stone (70) → Mastery Stone (130) → Rift Stone (170); and Constellation Stone (110) → Sanctum Stone (180) → Gambit Stone (230) + Stone Stand (60).',
            },
            {
              title: 'Selective Core & Shop Pool Unlocks (Never Dilute With Trash)',
              desc: 'Core unlocks: Black Note (12) → Wildcard (40) → Golden Lever (45) → Echo Shell (150); Chalice of Greed (8) → Joker’s Grin (12) → Witch’s Torch (14); Greedy Pearl (5) → Reverse Axis (10) → Cycle Bell (12) → Rebound Axis (16) → Jester’s Candle (36) → Golden Crest (110). Shop unlocks: Shop Reroll (6, required prerequisite) → Dust Cloak (5) → Cursed Mushroom (8) → Ricochet Stone (24) → Tunnel (50); Shield Manual (10) → Healing Spring (28) → Magic Circle (28) → Reaper’s Hourglass (55) → Overflowing Chalice (55) → Burning Heart (140) → Peddler’s Pack (160).',
            },
          ],
        },
      ],
    },
  ],
  relatedLinks: [
    { label: 'Beginner & Tech Tree Guide', href: `${slotboundPaths.guides}/beginner-guide` },
    { label: '155 Units & Awakenings', href: `${slotboundPaths.guides}/units-and-awakenings` },
    { label: 'Items, Cores & Imprints Tier List', href: `${slotboundPaths.guides}/tier-list` },
    { label: '68 Quests & 64 Achievements', href: `${slotboundPaths.guides}/quests-and-achievements` },
    { label: 'Upgrades Database (115)', href: `${slotboundPaths.wiki}/upgrades` },
    { label: 'Fate Stones Database (15)', href: `${slotboundPaths.wiki}/fate-stones` },
  ],
};

export interface SlotboundGuideIndexEntry {
  slug: string;
  href: string;
  eyebrow: string;
  shortTitle: string;
  title: string;
  description: string;
  publishedAt: string;
}

export const slotboundGuidePages: SlotboundGuidePageData[] = [
  slotboundBeginnerGuide,
  slotboundOddsAndPityGuide,
];

export const slotboundAllGuideEntries: SlotboundGuideIndexEntry[] = [
  {
    slug: slotboundBeginnerGuide.slug,
    href: slotboundBeginnerGuide.href,
    eyebrow: slotboundBeginnerGuide.eyebrow,
    shortTitle: slotboundBeginnerGuide.shortTitle,
    title: slotboundBeginnerGuide.title,
    description: slotboundBeginnerGuide.description,
    publishedAt: slotboundBeginnerGuide.publishedAt,
  },
  {
    slug: slotboundOddsAndPityGuide.slug,
    href: slotboundOddsAndPityGuide.href,
    eyebrow: slotboundOddsAndPityGuide.eyebrow,
    shortTitle: slotboundOddsAndPityGuide.shortTitle,
    title: slotboundOddsAndPityGuide.title,
    description: slotboundOddsAndPityGuide.description,
    publishedAt: slotboundOddsAndPityGuide.publishedAt,
  },
  {
    slug: 'units-and-awakenings',
    href: `${slotboundPaths.guides}/units-and-awakenings`,
    eyebrow: 'Slotbound Guide · Promotion Trees & Awakening Meta',
    shortTitle: '155 Units & Awakenings',
    title: 'All 155 Units Promotion Lineage, Skill Stats & 177 Awakening Guide',
    description:
      'Complete Slotbound v1.0.4-hotfix2 interactive promotion tree guide covering all 31 3-tier Branch A vs Branch B choices across 155 units, 2★/3★ thresholds, Absorb LV 30–250 Awakening slots, and 177 catalog=10 effect recommendations.',
    publishedAt: '2026-12-09T00:00:00.000Z',
  },
  {
    slug: 'tier-list',
    href: `${slotboundPaths.guides}/tier-list`,
    eyebrow: 'Slotbound Guide · T0–T3 Tier List & Equipment Index',
    shortTitle: 'Items, Cores & Imprints Tier List',
    title:
      'Slotbound Tier List (T0–T3): All 63 Items, 48 Cores, 33 Imprints & 32 Traits',
    description:
      'Full T0–T3 practical tier list and mechanism breakdown for all 63 Shop Items, 48 Machine Cores, 33 Lv.1–5 Imprints, and 32 Unit Traits verified against Steam Build 27012123.',
    publishedAt: '2026-12-09T00:00:00.000Z',
  },
  {
    slug: 'quests-and-achievements',
    href: `${slotboundPaths.guides}/quests-and-achievements`,
    eyebrow: 'Slotbound Guide · Completionist & Achievement Farming',
    shortTitle: '68 Quests & 64 Achievements',
    title: 'All 68 Fate Stone Quests & 64 Steam Achievements Farming Guide',
    description:
      'Interactive checklist and reroll guide covering all 68 Grade C/B/A/S Fate Stone Quests, all 64 Steam Achievements across 4 categories, and 5 Stage 1 Open Forest multi-achievement combo farming routes.',
    publishedAt: '2026-12-09T00:00:00.000Z',
  },
];

export function getSlotboundGuide(
  slug: string,
): SlotboundGuidePageData | undefined {
  return slotboundGuidePages.find((g) => g.slug === slug);
}

export function getSlotboundGuideMeta(
  slug: string,
): SlotboundGuideIndexEntry | undefined {
  return slotboundAllGuideEntries.find((g) => g.slug === slug);
}
