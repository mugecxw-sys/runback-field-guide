export type Enrichment = {
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
  };
  heading: string;
  paragraphs: string[];
  columns?: string[];
  rows?: string[][];
  source?: { href: string; label: string };
};
export const repoEnrichment: Record<string, Enrichment[]> = {
  'repo-ps5-xbox-console-crossplay': [
    {
      heading: 'Current Platform Status',
      columns: ['Platform', 'Current Status'],
      rows: [
        ['Windows PC / Steam', 'Available'],
        ['PS5', 'Not currently released'],
        ['Xbox', 'Not currently released'],
        ['PC ↔ PS5 crossplay', 'Not currently available'],
        ['PC ↔ Xbox crossplay', 'Not currently available'],
        ['Future console version', 'Planned, no confirmed release date'],
      ],
      paragraphs: [],
    },
  ],
  'what-is-r-e-p-o-story-setting-and-what-we-know': [
    {
      heading: 'What Does R.E.P.O. Stand For?',
      paragraphs: [
        'You will often see R.E.P.O. expanded as: Retrieve, Extract and Profit Operation.',
        "That wording matches the game's basic loop: retrieve valuables, extract them safely, and turn the recovered value into progress.",
        'However, RUNBACK has not found a primary semiwork statement formally defining that phrase as the official expansion of the title.',
        'For that reason, it is better described as the commonly reported expansion of R.E.P.O. rather than something this guide can independently label as an officially confirmed acronym.',
        'The name also plays naturally on the word repo, short for repossession, which fits a game about entering abandoned locations and recovering valuable property.',
      ],
    },
  ],
  'first-run-guide': [
    {
      heading: 'Quick Facts',
      columns: ['Checkpoint', 'Ready to move on when'],
      rows: [
        [
          'Before looting',
          'Controls are comfortable and the truck route is clear.',
        ],
        [
          'Before extraction',
          'The load meets the displayed target and fits inside the boundary.',
        ],
        [
          'Before leaving',
          'Every required point is complete and the crew has regrouped.',
        ],
      ],
      paragraphs: [],
    },
    {
      heading: 'Before a long carry',
      paragraphs: [
        'Walk the doorway and return path without the object first. Park the C.A.R.T. where it leaves that route open. If the item cannot clear a turn without scraping a wall, choose a smaller nearby valuable or move it separately.',
      ],
    },
    {
      heading: 'On the next level',
      paragraphs: [
        'Check the new extraction points and truck route before loading the cart. The prior level’s path and loot placement do not establish a safe path through the next one.',
      ],
    },
  ],
  'meet-quota': [
    {
      heading: 'Quick Facts',
      columns: ['Number or cue', 'What it means for the route'],
      rows: [
        ['Displayed quota', 'The current objective to satisfy.'],
        [
          'Cart value',
          'A check on the valuables currently loaded, not proof that all objectives are finished.',
        ],
        [
          'Remaining extraction points',
          'More work may remain even after one delivery succeeds.',
        ],
      ],
      paragraphs: [],
    },
    {
      heading: 'Choose the next item by risk, not size',
      paragraphs: [
        'Compare the remaining gap with the time and handling needed for each known valuable. An easy nearby item may finish the objective with one short carry. A large object across an unscouted room may add enough risk to cancel the apparent benefit. Make the comparison before anyone commits the cart to the far route.',
        'Keep one person responsible for checking the objective after delivery. In co-op, a teammate may see the cart total and assume the group is done while another is still waiting for a point to resolve. Call both the delivery result and the next destination. Avoid vague instructions such as “we have enough” when another point is still required.',
      ],
    },
    {
      heading: 'If a delivery does not finish the objective',
      paragraphs: [
        'Check the current display and the item position first. Reposition anything outside the boundary and wait for the completion signal. Then check whether the map is asking for another extraction point rather than treating the run as broken. If the current client still refuses to advance, record the exact prompt and patch before following an old workaround.',
      ],
    },
  ],
  'extraction-guide': [
    {
      heading: 'Recognize the extraction platform',
      paragraphs: [
        'Check the loaded objects against the platform boundary, then move away before the machinery resolves. Use the current in-game signal rather than copying a countdown from an older guide.',
      ],
      source: {
        label: 'Dot Esports: extraction reference',
        href: 'https://dotesports.com/indies/news/how-to-extract-in-r-e-p-o',
      },
    },
    {
      heading: 'Quick Facts',
      columns: ['Stage', 'Check before proceeding'],
      rows: [
        ['Load', 'The complete valuable is inside the boundary.'],
        ['Resolution', 'Players are clear and the point has completed.'],
        ['Return', 'No required extraction point remains.'],
        ['Departure', 'The crew follows the truck’s leave prompt.'],
      ],
      paragraphs: [],
    },
    {
      heading: 'Carry, resolve, then regroup',
      paragraphs: [
        'Treat delivery and departure as separate tasks. Keep teammates away from the active platform and give the carrier room to adjust the load. Once the point resolves, pause long enough to read the objective before anyone starts a different route. A successful delivery can still leave more extraction work to do.',
        'The way home is not automatically safe because the objective is complete. Stop chasing extra loot, identify a leader who knows the truck direction, and keep the slowest teammate in the group’s plan. If a threat interrupts the return, set down a blocking object before choosing cover or a detour.',
      ],
    },
    {
      heading: 'Alternative: split an awkward load',
      paragraphs: [
        'If an object makes the cart impossible to steer, move that piece separately through the troublesome section while the rest stays parked safely. Reassemble only where there is room. This is a handling choice, not a promise that every object can be carried by one player. Do not turn a congested platform into a team-wide physics test.',
      ],
    },
  ],
  'upgrade-priority': [
    {
      heading: 'Quick Facts',
      columns: ['Repeated failure', 'First question to ask'],
      rows: [
        [
          'Heavy or slow carry',
          'Was the route safe, and was handling actually the bottleneck?',
        ],
        [
          'Running out of stamina',
          'Was the team spending stamina on unnecessary movement?',
        ],
        [
          'Frequent damage',
          'Would better positioning solve it before another purchase?',
        ],
        [
          'Cannot reach safely',
          'Would reach or a different approach reduce exposure?',
        ],
      ],
      paragraphs: [],
    },
    {
      heading: 'Match the offer to a failed task',
      paragraphs: [
        'If a carrier cannot manage the same heavy object through a doorway, compare Strength with changing the cart route. If the crew repeatedly runs out of Stamina on the return, buying Health does not fix that movement problem.',
        'Read the current shop offer and price. Give a team tool to the player who will use it on the next route before paying for it.',
      ],
    },
    {
      heading: 'When to save',
      paragraphs: [
        'If the Service Station does not offer a relevant purchase, keep the money. Shorten the carry, move the cart closer, or take smaller batches on the next attempt; compare that result before paying for an unrelated offer.',
      ],
    },
  ],
};
export const typhonSections: Enrichment[] = [
  {
    heading: 'Typhon: phase-by-phase priorities',
    paragraphs: [
      'This is a compact fight reference, not a full attack catalogue or a promise of a no-hit clear. Speed-changing Vows reduce reaction windows.',
    ],
    columns: ['Fight state', 'Response priority'],
    rows: [
      [
        'Opening phase',
        'Read the chin wind-up and dash away from the slam. Cross the tongue laser rather than following its sweep.',
      ],
      [
        'Egg intermission',
        'Switch damage to eggs before they hatch; keep watching the tail or hand follow-up.',
      ],
      [
        'Olympus aid',
        'Use the exposed tongue damage window, then prepare for the next transition.',
      ],
      [
        'Final phase',
        'Expect a return laser sweep. Keep a second dodge available and relocate when the eye swarm changes the safe area.',
      ],
    ],
    source: {
      label: 'Mobalytics: Typhon patterns and phases',
      href: 'https://mobalytics.gg/hades-2/guides/how-to-beat-typhon',
    },
  },
  {
    heading: 'Alternative: spend the next attempt learning one cue',
    paragraphs: [
      'If the final phase feels unreadable, stop measuring the attempt only by damage dealt. Pick the attack that last killed you, identify its startup, and keep an escape direction available. A short safe punish that leaves you ready for the next cue is more useful than a long combo that trades away the run.',
    ],
  },
];

export const cultOfTheLambEnrichment: Record<string, Enrichment[]> = {
  'complete-progression-guide-divine-inspiration-doctrines-resources-followers': [
    {
      heading: 'Quick Facts',
      columns: ['System / Rule', 'Key Breakpoint or Priority'],
      rows: [
        [
          'Divine Inspiration Tiers',
          'Unlock the next tier immediately when it opens; grab top-priority nodes first, then backfill earlier tiers.',
        ],
        [
          'Late-Game Coins',
          'Maxed Sermons convert into Devotion + bonus hearts; maxed Inspiration converts Devotion 1:1 into Coins.',
        ],
        [
          'Worship vs. Work',
          'Praying at the Shrine or Tabernacle is separate from labor; work-speed buffs do not speed up Devotion.',
        ],
        [
          'Crusade Resurrection',
          'Cap sacrifice at Level 3 (2.5 Red Hearts max); Loyalty Enforcer, Tax Enforcer, or Spouse add +3 extra hearts.',
        ],
        [
          'Pre-Max-Sermon Sacrifice',
          'Cap at Level 5 (+20% Sermon progress per level = 100%); Level 6+ wastes levels.',
        ],
        [
          'Follower Age & Prison',
          'Elderly starts at Age 40 (high odds after 45); Prison freezes aging, hunger, sickness, and Bishop abductions.',
        ],
      ],
      paragraphs: [],
    },
    {
      heading: 'Divine Inspiration Tier I — Basic Survival',
      paragraphs: [
        'Each Divine Inspiration tier requires a minimum number of unlocks in the previous tier. The moment the next tier opens, unlock it immediately—grab the highest-impact nodes on the new tier first, then circle back for lower-priority nodes on earlier tiers.',
      ],
      columns: ['Priority', 'Structure', 'Role & Why It Comes First'],
      rows: [
        ['1', 'Sleeping Bag', 'Covers basic overnight sleep so Faith does not tank early.'],
        ['2', 'Farm Plot', 'Establishes renewable food production.'],
        [
          '3',
          'Farm Bundle (Farmer Station + Seed Silo)',
          'Automates watering and planting. (Automated harvesting requires Tier IV Farmer Station II.)',
        ],
        [
          '4',
          'Body Pit',
          'Prevents rotting corpses from spreading sickness. Timing depends on whether your Doctrines generate many corpses.',
        ],
      ],
    },
    {
      heading: 'Divine Inspiration Tier II — Resource Production & Key Prerequisites',
      paragraphs: [
        'Resource generation comes first in Tier II. Missionary and Demonic Summoning Circle sit lower here because you lack high-level Followers early on. Prison and Tabernacle are critical prerequisites for Tier III.',
      ],
      columns: ['Priority', 'Structure', 'Role & Notes'],
      rows: [
        ['1', 'Lumberyard', 'Passive Lumber generation.'],
        ['2', 'Stone Mine', 'Passive Stone generation.'],
        ['3', 'Shelter', 'Far more durable than Sleeping Bag, cutting down daily repair tedium.'],
        [
          '4',
          'Offering Statue',
          'Followers leave offerings (Lumber, Stone, Wooden Planks, Stone Blocks, Meat, Coin, Gold Bars, low-tier fish). Scales into your primary material engine.',
        ],
        ['5', 'Tabernacle', 'Increases Devotion storage capacity and lets non-worshippers pray passively.'],
        ['6', 'Scarecrow', 'Stops birds from stealing seeds inside farm radius.'],
        ['7', 'Prison', 'Holds Dissenters and doubles as cryo-storage for valuable Followers.'],
        ['8', 'Missionary', 'Sends Followers out for resources (Bone, Lumber, Stone, recruits).'],
        ['9', 'Demonic Summoning Circle', 'Converts a Follower into a combat Demon for your next Crusade.'],
        ['10', 'Basic Decorations', 'Cosmetic; unlock last.'],
      ],
    },
    {
      heading: 'Divine Inspiration Tier III — Ritual Efficiency & Base Automation',
      paragraphs: [
        'Tier III cuts Ritual costs in half and unlocks the core sanitation automation trio.',
      ],
      columns: ['Priority', 'Upgrade / Structure', 'Role & Notes'],
      rows: [
        ['1', 'Ritual Cost Reduction', 'Cuts Ritual resource costs by 50%.'],
        ['2', 'Shrine & Tabernacle Flame', 'Accelerates Devotion generation across the base.'],
        [
          '3',
          'Confession Booth',
          'Usable once per day; paired with Inspire, guarantees a full Loyalty level-up on a chosen Follower.',
        ],
        [
          '4',
          'Janitor Station + Outhouse + Fertiliser Silo',
          'The automation trio. Unlocking all three lets Followers clean vomit/messes, use toilets, and store Fertilizer automatically.',
        ],
        ['5', 'Healing Bay', 'Cures sick Followers using Camellia.'],
        ['6', 'Harvest Totem', 'Speeds up crop growth within range.'],
        [
          '7',
          'Propaganda Speakers',
          'Boosts Follower work and worship speed by +50% within radius. (Requires Gold Bars per activation and runs on a timer.)',
        ],
        ['8', 'Missionary II & Demonic Summoning Circle II', 'Increases simultaneous capacity to 2 Followers each.'],
      ],
    },
    {
      heading: 'Divine Inspiration Tier IV — Refined Materials & Full Farm Automation',
      paragraphs: [
        'Tier IV halves Ritual cooldowns, eliminates Shelter collapse upkeep, and achieves 100% automated harvesting.',
      ],
      columns: ['Priority', 'Upgrade / Structure', 'Role & Notes'],
      rows: [
        [
          '1',
          'Ritual Cooldown Reduction',
          'Cuts Ritual cooldowns by 50%, letting you chain Sacrifice, Ascension, Fasting, and Brainwashing.',
        ],
        [
          '2',
          'Refinery II',
          'Speeds up consecrating Wooden Planks, Stone Blocks, Coin, and Gold Bars. Essential from Tier IV onward.',
        ],
        [
          '3',
          'Grand Shelter',
          'Never collapses (zero repair upkeep) and generates Devotion while Followers sleep.',
        ],
        [
          '4',
          'Farmer Station II',
          'Followers harvest crops automatically and store them in a chest—achieving 100% automated farming.',
        ],
        ['5', 'Shrine & Tabernacle Flame II', 'Further boosts Devotion speed.'],
        ['6', 'Tabernacle II', 'Increases passive Devotion storage cap.'],
        ['7', 'Trap Scarecrow', 'Catches seed-stealing birds and turns them into Meat, securing steady meat income.'],
        ['8', 'Compost Bin', 'Converts Grass into Fertilizer. Usually redundant once Outhouse is running.'],
        ['9', 'Bone Decorations', 'Cosmetic; unlock last.'],
      ],
    },
    {
      heading: 'Divine Inspiration Tier V — Late-Game Capacity & Durability',
      paragraphs: [
        'Tier V upgrades scale your established Tier II–IV infrastructure:',
        '1. Lumberyard II & Stone Mine II: Faster gathering and 3x total durability compared to Tier I.',
        '2. Missionary III & Demonic Summoning Circle III: Increases capacity to 3 Followers each—the ideal sink for high-level Followers.',
        '3. Shrine & Tabernacle Flame III & Tabernacle III: Maximum Devotion generation and storage.',
        '4. Improved Healing Bay: Faster recovery with lower resource cost.',
        '5. Outhouse II: Larger poop storage capacity.',
        '6. Devotion Harvest Totem: Speeds up crop growth while passively generating Devotion.',
      ],
    },
    {
      heading: 'Doctrine Picks: Afterlife',
      paragraphs: [
        'Afterlife doctrines turn unavoidable aging and Sacrifice/Resurrection into steady Faith and preserved Follower levels.',
      ],
      columns: ['Tier', 'Recommended Pick', 'Alternative', 'Why & Tactical Notes'],
      rows: [
        [
          'I',
          'Belief in Sacrifice Trait (Must-pick)',
          'Belief in Afterlife Trait',
          'Grants +20 Faith whenever a Follower is sacrificed. Fuels fast Sermon leveling early and Coin/Devotion conversion later; with Ritual cooldown/cost halved, elders become free Faith and resource batteries.',
        ],
        [
          'II',
          'Ritual of Resurrection (Must-pick)',
          'Funeral',
          'Hidden tooltip note: Resurrection costs -10 Faith. Worth every point—reviving a high-level Follower resets their age while keeping their level, saving huge training time.',
        ],
        [
          'III',
          'Respect Your Elders Trait (Must-pick)',
          'Good Die Young Trait',
          'Grants +5 Faith per elderly Follower. Aging is unavoidable; Good Die Young causes a -20 Faith crash if an elder dies of old age while you are mid-Crusade.',
        ],
        [
          'IV',
          'Either (Return to the Earth / Grieve the Fallen)',
          '—',
          'Both rely on leaving corpses behind, which rarely happens if you Sacrifice or Ascend elders. If using Graves, removing a Grave leaves the dug pit behind; tuck Graves into gaps between buildings to minimize Follower walking time.',
        ],
      ],
    },
    {
      heading: 'Doctrine Picks: Work & Worship',
      paragraphs: [
        'Because Worship is separate from Work and Offering Statues handle raw materials later, prioritize Devotion and daily Loyalty acceleration.',
      ],
      columns: ['Tier', 'Recommended Pick', 'Alternative', 'Why & Tactical Notes'],
      rows: [
        [
          'I',
          'Faithful Trait (Must-pick)',
          'Industrious Trait',
          '+15% Devotion generation directly accelerates Inspiration unlocks and late-game Coin conversion. Worship does not count as work, and Offering Statues already handle raw materials.',
        ],
        [
          'II',
          'Inspire (Must-pick)',
          'Intimidate',
          'Replaces Bless with a massive Loyalty boost. Confession Booth + Inspire guarantees +1 Follower level per day (select the Follower at the booth, then Inspire them the moment they step out). Intimidate creates unbearable daily micromanagement.',
        ],
        [
          'III',
          'Ritual of Enlightenment (Must-pick)',
          'The Glory of Construction',
          '+20% Devotion speed for 3 days. The Glory of Construction looks flashy, but non-worshipping Followers already swarm and build new structures quickly, and resource stockpiles are usually the real bottleneck.',
        ],
        [
          'IV',
          'Glory Through Toil Ritual (Must-pick)',
          'Holy Day Ritual',
          'Followers work 3 days and nights without sleep. Timing trick: cast it right as night falls—Followers keep working through the night when the buff expires, squeezing out maximum uptime.',
        ],
      ],
    },
    {
      heading: 'Doctrine Picks: Possessions',
      paragraphs: [
        'Possessions converts late-game Coin overflow into daily Loyalty and instant Faith recovery during extended Crusades.',
      ],
      columns: ['Tier', 'Recommended Pick', 'Alternative', 'Why & Tactical Notes'],
      rows: [
        [
          'I',
          'Bribe Follower (Must-pick)',
          'Extort Tithes',
          'Coins overflow later, turning Inspire + Bribe + Confession Booth into an instant Loyalty engine. Extort Tithes forces tedious daily clicking for pocket change.',
        ],
        [
          'II',
          'Either (Belief in Materialism / Belief in False Idols)',
          '—',
          'Both grant minor bonus Faith on upgrades/decorations and lead into Tier IV. (Placing floor tiles or paths does not count as decorations and grants no Faith.)',
        ],
        [
          'III',
          'Alms for the Poor (Hard+) / Ritual of Enrichment (Low)',
          '—',
          'On Hard/Extra Hard, Follower levels carry huge combat and Missionary value, making mass Loyalty gain via Alms for the Poor strong (pair with Devotion-to-Coin conversion). On lower difficulties, Ritual of Enrichment is fun for instant cash spikes.',
        ],
        [
          'IV',
          'Sacral Architecture Trait (Must-pick)',
          'Devotee Trait',
          '+5 Faith per newly built structure. Long Crusades often make you miss your single daily Sermon; dropping a few quick decorations or structures refills Cult Faith on demand.',
        ],
      ],
    },
    {
      heading: 'Doctrine Picks: Law & Order',
      paragraphs: [
        'Law & Order covers bulk Loyalty scaling, Prison synergy, and special status tags that boost Crusade revives.',
        'Hidden Resurrection Bonus: Followers carrying a special status tag—Loyalty Enforcer, Tax Enforcer, or Spouse (Wedding)—grant +3 extra Blue/Green-tier Crusade hearts when sacrificed to revive mid-Crusade, on top of their normal level hearts. Never hesitate to assign these roles.',
      ],
      columns: ['Tier', 'Recommended Pick', 'Alternative', 'Why & Tactical Notes'],
      rows: [
        [
          'I',
          'Ascend Follower Ritual (Must-pick)',
          'Murder Follower',
          'Grants Loyalty across all Followers (scales up to +50% Loyalty per cast) and removes unwanted Followers cleanly. Murder wastes that value.',
        ],
        [
          'II',
          'Wedding (Must-pick)',
          'Ritualistic Fight Pit',
          'Instant +30 Faith and creates a special spouse tag. (If you ever pick Fight Pit Ritual, you do not have to let them fight to the death—you can spare them mid-fight.)',
        ],
        [
          'III',
          'Belief in Absolution Trait (Standard) / Belief in Original Sin Trait (Prison-tech)',
          '—',
          'Absolution gives free +10 Faith every morning when no one is jailed. Choose Original Sin only if you plan to heavily use the Prison Cryo-Storage trick (jailing non-dissenting high-level Followers to freeze their age).',
        ],
        [
          'IV',
          'Loyalty Enforcer (Must-pick)',
          'Tax Enforcer',
          'Tax Enforcer collects negligible Coins and forces you to chase them down to claim it. Loyalty Enforcer patrols automatically, passively raising Loyalty, work efficiency, and Sacrifice/Ascension output.',
        ],
      ],
    },
    {
      heading: 'Doctrine Picks: Sustenance',
      paragraphs: [
        'Sustenance prevents starvation deaths and Faith crashes during multi-day Crusades.',
      ],
      columns: ['Tier', 'Recommended Pick', 'Alternative', 'Why & Tactical Notes'],
      rows: [
        [
          'I',
          'Ritual Fast (Must-pick on Hard+) / Either (Low)',
          'Feasting Ritual',
          'Ritual Fast locks Hunger for 3 days, letting you clear long Crusades on Hard+ without starvation deaths while saving ingredients.',
        ],
        [
          'II',
          'Grass Eater Trait (Must-pick)',
          'Cannibal Trait',
          'Removes the Faith penalty from Grassy Gruel. Grass is abundant and effortless, whereas Follower Meat supply is too sparse to sustain a Cult.',
        ],
        [
          'III',
          "Ritual of the Ocean's Bounty (Must-pick)",
          'Ritual of the Harvest',
          "Doubles catches and boosts rare fish odds for 2 days, clearing the Fisherman's quest fast so you can buy fish directly for 3-star meals. Ritual of the Harvest is exhausting manual labor before Farmer Station II is unlocked.",
        ],
        [
          'IV',
          'Substances Encouraged Trait (Recommended)',
          'Belief in Prohibitionism Trait',
          '+20 Faith on Brainwashing Ritual, which locks Cult Faith at full for ~2–3 days—pairing with Ritual Fast to make your base unbreakable during long Crusades, while supporting mushroom NPC quests. Prohibitionism gives a tiny +5% speed bump (roughly 1 extra worker output per 20 Followers) in exchange for a 50% sickness chance that drains Camellia reserves.',
        ],
      ],
    },
    {
      heading: 'Crown Abilities, Fleeces & Sermon Priority',
      paragraphs: [
        'Crown Abilities (unlocked with Heart of a Heretic): Resurrection (sacrifice a Follower to revive mid-run) > Omnipresence (escape/return to Cult) > Hunger (1 Blue Heart from eating a meal) > Dark Heart (1 Diseased Heart at Crusade start).',
        'Fleece Priority (4 Holy Talisman pieces per unlock): Fleece of the Diseased Heart (Purple) grants a Diseased Heart on every Tarot Card drawn (poisoned on hit / loses loot on death in early builds) for massive Crusade survivability and room-clear safety. Golden Fleece (Gold) adds +10% damage per kill with no cap—capable of two-shotting bosses—but resets on hit and doubles damage taken, giving it a high skill ceiling and high reward. Other early Fleeces are heavily bottlenecked by Tarot Card scarcity and sit lower in priority.',
        'Sermon Upgrade Priority: Starting Weapon/Curse Level > Weapons > Curses (Curses rely too heavily on Tarot RNG to justify risky Curse-only setups).',
      ],
    },
    {
      heading: 'Core & Refined Resource Economy',
      paragraphs: [
        'Early-Game Coin Arbitrage: After unlocking the Fisherman shop by completing his quest, buy rare fish for 10 Coins and sell them at your Cult offering/collection box for 20 Coins each. Resale prices dip if you dump too many at once, then recover back to 20 Coins after a short cooldown.',
      ],
      columns: ['Resource', 'Primary Uses', 'Best Sources & Efficiency Tips'],
      rows: [
        [
          'Lumber / Stone / Gold Nugget / Coin',
          'Base building; refined at Refinery into Wooden Planks, Stone Blocks, Coin, and Gold Bars for Tier IV–V structures. Gold Bars also fuel Propaganda Speakers.',
          'Early: Lumberyard & Stone Mine. Mid/Late: stack Offering Statues—their high drop rate for refined Planks, Stone Blocks, and Gold Bars largely replaces manual refining.',
        ],
        [
          'Bone',
          'Rituals (used on cooldown—highest bottleneck resource) and select meals.',
          'Smash enemy remains in Crusades early; late game, rely on Missionary expeditions to farm Bones without entering dungeons.',
        ],
        [
          'Grass',
          'Cooking Grassy Gruel (with Grass Eater Trait) or Compost Bin.',
          'Skip hoarding unless running Grass Eater or heavy Composting.',
        ],
        [
          'Meat / Morsel',
          'Cooking meat dishes.',
          'Morsel drops from destructible NPC props in Crusades; Meat comes steadily from Offering Statues and Trap Scarecrows.',
        ],
        [
          'Fish (Minnow, Salmon, Tuna, Crab, Lobster, Octopus, Squid, Swordfish, Blowfish)',
          'High-tier meals & early-game Coin farming.',
          'Catch via fishing or unlock the Fisherman shop (complete his quest) to buy rare fish for 10 Coins each (low-tier fish still come from Offering Statues).',
        ],
      ],
    },
    {
      heading: 'Region-Specific Resources & Crops',
      paragraphs: [
        'Farming Tip: All seeds except Menticide Mushroom are sold at the seed shop. Cauliflower and Pumpkin feature in the highest-value, lowest-downside recipes—plant them in bulk.',
      ],
      columns: ['Crusade Region', 'Unique Drops', 'Usage & Farming Notes'],
      rows: [
        ['1. Darkwood', 'Berry, Camellia', 'Camellia heals sick Followers at the Healing Bay.'],
        [
          '2. Anura',
          'Pumpkin, Menticide Mushroom',
          'Menticide Mushroom fuels Brainwashing Ritual and quests. Warning: Menticide Mushroom Spore cannot be bought at the seed shop—hoard every mushroom you find in Anura!',
        ],
        ['3. Anchordeep', 'Cauliflower, Crystal Shards', 'Crystal Shards upgrade Lumberyard and craft crystal decor.'],
        ['4. Silk Cradle', 'Beetroot, Spider Silk', 'Spider Silk upgrades Stone Mine and crafts silk decor.'],
      ],
    },
    {
      heading: 'Progression Currencies',
      paragraphs: [
        'Heart of a Heretic: Dropped by each of the four Bishops → unlocks Crown Abilities.',
        'Eye of the Witness: Dropped by Witnesses in cleared regions → turn in to Plimbo for rewards.',
        'Holy Talisman Pieces: Awarded per NPC quest step (4 pieces = 1 Holy Talisman) → unlocks Fleeces.',
        'Commandment Stone Fragment: Granted on Follower Loyalty level-ups → declares Doctrines; converts into Devotion/Inspiration once Doctrines are finished.',
      ],
    },
    {
      heading: 'Follower Necklaces (Enemy & Chest Drops Only)',
      paragraphs: [
        'Necklaces drop only from enemies and chests in Crusades and pair naturally with specialized base or expedition jobs.',
      ],
      columns: ['Necklace', 'Effect', 'Best Assignment'],
      rows: [
        ['Feather Necklace', 'Increases Follower movement speed', 'Builders, Janitors, Farmers'],
        ['Moon Necklace', 'Follower never sleeps', '24/7 Shrine worshippers or Farmer Station workers'],
        ['Skull Necklace', 'Doubles Follower lifespan', 'High-level Missionary / Demon candidates'],
        ['Flower Necklace', 'Increases Devotion generation speed', 'Dedicated Shrine / Tabernacle worshippers'],
        ['Natures Necklace', 'Follower harvests bonus resources', 'Lumberyard, Stone Mine, or Farm workers'],
      ],
    },
    {
      heading: 'Follower Lifecycle & Prison Cryo-Storage',
      paragraphs: [
        'Old Age Thresholds & Routing: Followers gain Loyalty levels over time, but can turn Elderly starting at Age 40, with a very high probability after Age 45. Once Elderly, their labor value drops sharply, leaving them suited only for Sacrifice, Ascension, or Resurrection loops.',
        'Age Cutoff Rule: Keep Followers under Age 45 if you intend to deploy them in the Missionary or Demonic Summoning Circle (unless you plan to resurrect them later). Sacrifice and Ascend Follower Ritual have no age penalty—use them to clear elders on cooldown.',
        'The Prison Cryo-Storage Technique: Followers locked inside a Prison are frozen in state—no aging, no hunger decay, no sickness, and immunity to Bishop crusade debuffs. Lock high-level Followers you want to save for Missionary III, Demonic Summoning Circle III, or emergencies inside Prisons as living backups.',
        'Prevent Story Abductions: During main-quest progression, Bishops ambush you mid-Crusade and force you to kill brainwashed Followers from your Cult. Jail your favorite high-level Followers before starting story Crusades so they cannot be pulled into those encounters.',
      ],
    },
    {
      heading: 'Exact Follower Level Breakpoints (Lv. 3 & Lv. 5)',
      paragraphs: [
        'In-game tiering: Lv. 1–2 (Low) · Lv. 3–4 (Mid) · Lv. 5+ (High). Use these breakpoints to avoid wasting Follower levels.',
      ],
      columns: ['Purpose', 'Optimal Level', 'Mechanical Reason'],
      rows: [
        [
          'Crusade Resurrection Sacrifice',
          'Lv. 3 (Cap)',
          'Grants 1 Red Heart at Lv. 1, 1 at Lv. 2, and 0.5 at Lv. 3 for the maximum 2.5 Red Hearts. Levels above 3 add zero extra Red Hearts. (Special tags/Spouse still add +3 extra hearts.)',
        ],
        [
          'Sacrifice / Ascension (Before Maxing Sermons)',
          'Lv. 5 (Cap)',
          'Grants +20% Sermon progress per level, capping at 100% at Lv. 5. Sacrificing Lv. 6+ Followers wastes levels.',
        ],
        [
          'Sacrifice (After Maxing Sermons)',
          'Lv. 1–2 Elders',
          'Post-Sermon rewards for high-level sacrifices are tiny. Never sacrifice high-level Followers late game—sacrifice low-level elders and pick Devotion (1:1 Coins).',
        ],
        [
          'Missionary',
          'Max Possible',
          'Primary late-game Bone source. Higher levels boost survival/success odds (always check the screen—occasionally a lower-level Follower rolls a higher base success rate).',
        ],
        [
          'Demonic Summoning Circle',
          'Max Possible',
          'Demon stats scale 1:1 with Follower level.',
        ],
      ],
    },
    {
      heading: 'Demon Summoning & The Hidden Heart Room Reward',
      paragraphs: [
        'Zero-Loss Combat Buff: Summoned Demons do not die as long as you survive the Crusade. When you return victorious, they revert to normal Followers with a temporary fatigue debuff—making the Demonic Summoning Circle a risk-free power spike.',
        'Hidden Permanent Half-Heart Quest: Summon the Heart-type Demon (which spawns extra heart drops) and bring it on a Crusade. When you encounter the Heart Room NPC inside the dungeon, hand over the Demon to receive a permanent Half Red Heart upgrade.',
      ],
    },
  ],
  'how-to-farm-faith-fast-rituals-doctrines-cult-setup': [
    {
      heading: 'Quick Facts',
      columns: ['Pillar', 'Recommended Setup'],
      rows: [
        [
          'Core Ritual Loop',
          'Bonfire Ritual (+30 Faith) + Funeral (+20 Faith) + Ascend Follower Ritual (+15 Faith & global Loyalty).',
        ],
        [
          'Optional Sacrifice Loop',
          'Sacrifice of the Flesh paired with Belief in Sacrifice Trait (turns -10 Faith into +20 Faith).',
        ],
        [
          'Daily Passive Faith',
          'Belief in Absolution Trait (+10 Faith every morning when nobody is in Prison).',
        ],
        [
          'On-Demand Top-Off',
          'Sacral Architecture Trait (+5 Faith per finished building, e.g. cheap Farm Plots, Body Pits, or Graves).',
        ],
        [
          'Ideal Cult Population',
          '10–15 Followers (balances steady Devotion and sacrifice supply against food pressure).',
        ],
      ],
      paragraphs: [],
    },
    {
      heading: 'Best Rituals for Farming Faith',
      paragraphs: [
        'Stagger these four rituals by cooldown so you always have a Faith recovery button available without draining your Bone reserves.',
      ],
      columns: ['Ritual', 'Unlock', 'Cost', 'Effect & Cooldown', 'Why Use It'],
      rows: [
        [
          'Bonfire Ritual',
          'Starter Ritual (default)',
          '25 Bone, 10 Lumber',
          '+30 Faith (7-day base cooldown, halved with Ritual Cooldown Reduction; Woolhaven Bonfire Ritual II also locks Warmth at full for 1 day)',
          'Cheap, accessible from the start, and one of your strongest early-game Faith recovery tools.',
        ],
        [
          'Funeral',
          'Afterlife Tier II (mutually exclusive with Ritual of Resurrection)',
          '75 Bone, 5 Camellia',
          '+20 Faith (1-day cooldown; perform on a Follower buried in a Body Pit or Crypt for more than 1 day; grave also generates Devotion)',
          'Turns Follower deaths into a repeatable Faith gain instead of a lingering morale penalty.',
        ],
        [
          'Ascend Follower Ritual',
          'Law & Order Tier I (mutually exclusive with Murder Follower)',
          '1 Follower, 75 Bone',
          '+15 Faith + global Loyalty (5-day base cooldown; leaves no corpse)',
          'Ideal for retiring low-value or aging Followers while boosting your entire cult Loyalty at the same time.',
        ],
        [
          'Sacrifice of the Flesh',
          'Darkwood story progression',
          '1 Follower, 75 Bone',
          '-10 Faith base, or +20 Faith with Belief in Sacrifice Trait (7-day base cooldown; advances Crown upgrades)',
          'Great for culling unwanted or low-Loyalty Followers once Belief in Sacrifice is active.',
        ],
      ],
    },
    {
      heading: 'Best Doctrine & Trait Synergies',
      paragraphs: [
        'Stacking Faith-oriented Doctrines turns routine Cult maintenance—empty Prisons, construction, aging, and sacrifices—into automatic Faith income.',
      ],
      columns: ['Doctrine & Tier', 'Trait / Unlock', 'Effect & Tactical Role'],
      rows: [
        [
          'Afterlife (Tier I)',
          'Belief in Sacrifice Trait',
          'Grants +20 Faith whenever a Cult member is sacrificed, flipping Sacrifice of the Flesh into a net Faith gain and adding extra value to Ascend Follower Ritual.',
        ],
        [
          'Law & Order (Tier IV)',
          'Belief in Absolution Trait',
          'Grants +10 Faith at the start of every day as long as nobody is in Prison. Keep your Prison empty at dawn for steady passive Faith.',
        ],
        [
          'Possessions (Tier II)',
          'Sacral Architecture Trait',
          'Grants +5 Faith whenever a new building finishes construction. Cheap structures such as Farm Plots, Body Pits, or Graves let you top off Faith quickly.',
        ],
        [
          'Afterlife (Tier III)',
          'Respect Your Elders Trait',
          'Grants +5 Faith for every elderly Follower in your Cult, turning aging members into a small Faith buffer instead of a liability.',
        ],
      ],
    },
    {
      heading: 'Follower Management Tips',
      paragraphs: [
        'Maintain High Loyalty & Base Conditions: Keep Hunger full, clean up waste promptly, cure sick Followers, and give daily Blessings or Inspires. Higher Loyalty accelerates Devotion generation and improves Sacrifice and Missionary returns, while clean, well-fed Followers prevent sudden Faith drops.',
        'Keep Population Around 10–15 Followers: Too many Followers strain food production and cause cascading Hunger and Faith penalties; too few slows down Devotion and makes sacrificing Followers harder to sustain.',
        'Clear Out Problematic Followers: If a Follower becomes a Dissenter or sits at very low Loyalty, remove them with Ascend Follower Ritual or Sacrifice of the Flesh (with Belief in Sacrifice) rather than leaving them in Prison overnight if you rely on Belief in Absolution.',
      ],
    },
    {
      heading: 'Key Things to Watch Out For',
      paragraphs: [
        'Stagger Your Ritual Cooldowns: Rotate Bonfire Ritual (7-day base cooldown), Ascend Follower Ritual (5-day base cooldown), Sacrifice of the Flesh (7-day base cooldown), and Funeral (1-day cooldown) so you never get caught without a Faith button during an emergency.',
        'Stockpile Bone & Lumber: Bone fuels every core ritual in this loop. Prioritize Bone rooms during Crusades (and Missionary Bone runs later on) so your rotation never stalls.',
        'Do Not Let Faith Stay Low: When Cult Faith drops too low, Followers turn into Dissenters who drain even more Faith and eventually leave the cult while stealing a chunk of your Coins. Use a ritual or Sermon immediately when Faith dips into the danger zone.',
      ],
    },
  ],
  'early-game-stalls-devotion-bosses-resources-faq': [
    {
      heading: 'Quick Facts',
      columns: ['Early-Game Stall', 'Verified Fix'],
      rows: [
        [
          'Opening Base Order',
          'Build Sleeping Bags and Cooking Fire before rapid recruiting; build Temple after your first Crusade for daily Sermons (+10 Faith).',
        ],
        [
          'Devotion Acceleration',
          'Unlock Shrine upgrades, Tabernacle, and Offering Statue early; pair Faithful Followers / Faithful Trait (+15% Devotion) with Ritual of Enlightenment (+20% Devotion for 3 days).',
        ],
        [
          'Boss Survivability',
          'Stack Vampiric weapons, healing Tarot Cards (Soul Snatcher, Fortune\'s Blessing), or The Deal; unlock Resurrection Crown Ability at the Temple Altar with Heart of a Heretic.',
        ],
        [
          'Lumber & Stone Shortages',
          'Pick Crusade material nodes, build Lumberyard, Stone Mine, and multiple Offering Statues, and run Missionary expeditions.',
        ],
        [
          'Natural Burial Clarification',
          'Afterlife Doctrine Return to the Earth (Natural Burial) converts corpses into Fertiliser for Farm Plots—not Lumber or Stone.',
        ],
      ],
      paragraphs: [],
    },
    {
      heading: 'The Core Loop: Why Players Stall Mid-Game',
      paragraphs: [
        'Cult of the Lamb binds roguelike dungeon crawling and cult management into one shared economy. Crusades supply the Resources, Followers, Bones, Commandment Stones, and Bishop progression required to expand your base and declare new Doctrines.',
        'In return, Cult Management generates Devotion at your Shrine to unlock Divine Inspiration buildings, plus daily Sermons and Demonic Summoning buffs that directly increase your combat power. Staying at base forever starves you of Bones, seeds, and recruits; chaining Crusades without tending your base collapses Faith, creates Dissenters, and leaves you under-upgraded for Bishop fights.',
      ],
    },
    {
      heading: 'Devotion, Faith & Doctrine Priorities',
      paragraphs: [
        'Survival comes before rapid expansion: place Sleeping Bags for every Follower and build a Cooking Fire first so nobody starves or collapses from exhaustion. Deliver one Sermon per day (+10 Faith and Crown upgrade progress), Bless or Inspire Followers to build Loyalty, and balance Shrine worshippers against resource station workers based on your immediate bottleneck.',
        'If Faith drops low and a Follower turns into a Dissenter, lock them in Prison to re-educate them—or remove low-value Followers cleanly with Ascend Follower Ritual or Sacrifice of the Flesh (ideally paired with Belief in Sacrifice Trait).',
      ],
      columns: ['Doctrine / Unlock', 'Tree & Tier', 'Verified Effect & Best Use'],
      rows: [
        [
          'Extort Tithes',
          'Possessions Tier I',
          'Collect Coins from a Follower once per day for steady early-game spending.',
        ],
        [
          'Devotee Trait',
          'Possessions Tier II',
          'Grants bonus Faith when delivering a Sermon—pair with daily Sermons to stabilize Cult morale.',
        ],
        [
          'Ritual of Enlightenment',
          'Work & Worship Tier II',
          'Increases Devotion generation speed at your Shrine by +20% for 3 days.',
        ],
        [
          'Faithful Trait',
          'Work & Worship Tier III',
          'All Cult members generate Devotion +15% faster.',
        ],
        [
          'Belief in Sacrifice Trait',
          'Afterlife Tier I',
          'Grants +20 Faith whenever a Follower is sacrificed, turning Sacrifice of the Flesh into a positive Faith loop.',
        ],
      ],
    },
    {
      heading: 'Boss & Crusade Synergies: Weapons, Curses & Tarot Cards',
      paragraphs: [
        'Because Weapons, Curses, Relics, and Tarot Cards are randomized on each Crusade, adapting to strong synergies beats forcing one rigid loadout. Against heavy-hitting Bishops like Heket (Anura) and Shamura (Silk Cradle), dodge through attacks instead of finishing full melee combos—take 1–2 safe hits per opening, weave in Curses while repositioning, and save your Relic active for high-pressure phases or add clears.',
      ],
      columns: ['Playstyle / Goal', 'Key Weapons, Curses or Cards', 'Exact Effect / Synergy'],
      rows: [
        [
          'Melee Sustain',
          'Vampiric Sword / Vampiric Axe + Soul Snatcher + Fortune\'s Blessing',
          'Vampiric weapons heal directly; Soul Snatcher gives a 10% chance to heal on kill, and Fortune\'s Blessing doubles healing received.',
        ],
        [
          'Melee DPS',
          'Master of the Art + Divine Strength',
          '1.2x overall weapon damage paired with 1.25x attack rate.',
        ],
        [
          'Ranged / Curse Loop',
          'Ambrosia + Fervour\'s Harvest + Fervour\'s Host + Blunderbuss',
          '1.25x Curse damage, 2x enemy Fervour drops, full Fervour refill on entering every combat room, plus Sins of the Flesh Blunderbuss burst.',
        ],
        [
          'Revive Insurance',
          'The Deal + Resurrection Crown Ability',
          'The Deal resurrects you once with 1 Red Heart; the Resurrection Crown Ability (unlocked at the Temple Altar using Heart of a Heretic) sacrifices a Follower to revive mid-Crusade.',
        ],
      ],
    },
    {
      heading: 'Fixing Lumber & Stone Shortages (Automation & Natural Burial)',
      paragraphs: [
        'Manual chopping and mining cannot keep up once mid-game buildings unlock. Pick Lumber or Stone rooms on Crusade branches whenever a base upgrade is blocked, unlock Lumberyard and Stone Mine via Divine Inspiration for daily Follower gathering, and place multiple Offering Statues for passive deliveries of Lumber, Stone, Wooden Planks, Stone Blocks, and food.',
        'Once your Missionary is built, send high-level Followers out specifically for Lumber, Stone, or Bones. Also note that the Afterlife Tier IV Doctrine Return to the Earth (Natural Burial) converts corpses into Fertiliser for your Farm Plots—not Lumber or Stone.',
      ],
    },
  ],
};
