// Generated & verified from public/data/slotbound-{items,cores,imprints,traits,upgrades}-1.0.4.json (Steam Build 27012123)
export type TierRank = 'T0' | 'T1' | 'T2' | 'T3';

export interface TierItemEntry {
  name: string;
  rarity: string;
  tier: TierRank;
  group: string;
  unlock: string;
  icon: string;
  stats: string;
  note: string;
  href: string;
}

export interface TierCoreEntry {
  name: string;
  rarity: string;
  tier: TierRank;
  group: string;
  trigger: string;
  unlock: string;
  icon: string;
  stats: string;
  note: string;
  href: string;
}

export interface TierImprintEntry {
  name: string;
  category: string;
  subtitle: string;
  tier: TierRank;
  icon: string;
  scaling: string;
  note: string;
  href: string;
}

export interface TierTraitEntry {
  name: string;
  rarity: string;
  source: string;
  tier: TierRank;
  icon: string;
  stats: string;
  note: string;
  href: string;
}

export const slotboundTierListData = {
  "items": [
    {
      "name": "Sturdy Fist",
      "rarity": "Common",
      "tier": "T1",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-b9ee795b6526f7e8b4708423.webp",
      "stats": "All allies basic attack damage +6%. (Lv.1) Max: All allies basic attack damage +15%. (Lv.4)",
      "note": "Cheap Common +6%–15% squad basic attack damage—best wave 1–4 offensive filler.",
      "href": "/games/slotbound/wiki/items?q=Sturdy%20Fist"
    },
    {
      "name": "Sturdy Shield",
      "rarity": "Common",
      "tier": "T1",
      "group": "Shield, Heal & Survival",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-c16bdeb680334c9d1681627c.webp",
      "stats": "At battle start, all allies gain a shield equal to 8% of max HP. Lasts 5 seconds after the first hit. (Lv.1) Max: At battle start, all allies gain a shield equal to 20% of max HP. Lasts 5 seconds after the first hit. (Lv.4)",
      "note": "Squad-wide 8%–20% max HP battle-start shield (lasts 5s after first hit)—saves Judgment & Wave 1–4 bursts.",
      "href": "/games/slotbound/wiki/items?q=Sturdy%20Shield"
    },
    {
      "name": "First Aid",
      "rarity": "Common",
      "tier": "T1",
      "group": "Shield, Heal & Survival",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-dc655267d46adba51bb2bb0d.webp",
      "stats": "Once per battle, instantly heals the first ally to fall to 30% HP or less for 20% of max HP. (Lv.1) Max: Once per battle, instantly heals the first ally to fall to 30% HP or less for 44% of max HP. (Lv.4)",
      "note": "Once per battle emergency 20%–44% max HP heal at ≤30% HP—great cheap insurance for main tanks.",
      "href": "/games/slotbound/wiki/items?q=First%20Aid"
    },
    {
      "name": "Broken Shield",
      "rarity": "Common",
      "tier": "T3",
      "group": "Shield, Heal & Survival",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-6eb97bbd3116e987981ab3c7.webp",
      "stats": "When an ally's shield breaks, one other ally with the lowest HP percentage gains a shield of 6% of max HP. (Lv.1) Max: When an ally's shield breaks, one other ally with the lowest HP percentage gains a shield of 15% of max HP. (Lv.4)",
      "note": "6%–15% shield trickle on shield break—too narrow outside dedicated shield-break loops.",
      "href": "/games/slotbound/wiki/items?q=Broken%20Shield"
    },
    {
      "name": "Hunter’s Lens",
      "rarity": "Common",
      "tier": "T3",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-92763c0854a3a2484c47c28c.webp",
      "stats": "If a ranged basic attack's target dies while the projectile is in flight, it tracks another enemy and deals 20% bonus damage. (Lv.1) Max: If a ranged basic attack's target dies while the projectile is in flight, it tracks another enemy and deals 65% bonus damage. (Lv.4)",
      "note": "Redirects mid-flight ranged overkill shots (+20%–65%)—outperformed by Ricochet Stone.",
      "href": "/games/slotbound/wiki/items?q=Hunter%E2%80%99s%20Lens"
    },
    {
      "name": "Frontline Armor",
      "rarity": "Common",
      "tier": "T1",
      "group": "Shield, Heal & Survival",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-3994f6050ce65292acf0d86e.webp",
      "stats": "The ally placed furthest forward takes 10% less damage. (Lv.1) Max: The ally placed furthest forward takes 25% less damage. (Lv.4)",
      "note": "Foremost unit takes 10%–25% less damage—staple Common tank item.",
      "href": "/games/slotbound/wiki/items?q=Frontline%20Armor"
    },
    {
      "name": "Dust Cloak",
      "rarity": "Common",
      "tier": "T3",
      "group": "Shield, Heal & Survival",
      "unlock": "Meta Tree (Cost 5)",
      "icon": "/images/games/slotbound/icons/png-ac557a9bfbc2829c0719b5e7.webp",
      "stats": "Each battle, ranged allies completely block the first enemy ranged basic attack that hits them. (Lv.1) Max: Each battle, ranged allies completely block the first 4 enemy ranged basic attacks that hit them. (Lv.4)",
      "note": "Blocks first 1–4 enemy ranged basics—niche Stage 2/ranged counter; do not unlock early if keeping C-pool lean.",
      "href": "/games/slotbound/wiki/items?q=Dust%20Cloak"
    },
    {
      "name": "Cursed Mushroom",
      "rarity": "Common",
      "tier": "T1",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Meta Tree (Cost 8)",
      "icon": "/images/games/slotbound/icons/png-d93f61f4b9f0ff11de509d22.webp",
      "stats": "When an enemy dies with poison, bleed, or burn, 60% of its remaining damage over time transfers to one nearby enemy. Max: When an enemy dies with poison, bleed, or burn, 120% of its remaining damage over time transfers to one nearby enemy.",
      "note": "Transfers 60%–120% remaining Poison/Bleed/Burn on death—cornerstone of DoT builds.",
      "href": "/games/slotbound/wiki/items?q=Cursed%20Mushroom"
    },
    {
      "name": "Vanguard Drum",
      "rarity": "Common",
      "tier": "T3",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-1e1dcc42cd305b6aded4845a.webp",
      "stats": "The drum sounds on the first enemy kill. All allies' next basic attack deals 25% more damage. (Lv.1) Max: The drum sounds on the first enemy kill. All allies' next basic attack deals 70% more damage. (Lv.4)",
      "note": "+25%–70% on next squad basic after first kill—single-trigger tempo only.",
      "href": "/games/slotbound/wiki/items?q=Vanguard%20Drum"
    },
    {
      "name": "Ankle Trap",
      "rarity": "Common",
      "tier": "T3",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-36ff7fc07b8f6c146b82e021.webp",
      "stats": "The first basic attack to hit each moving enemy roots them for 0.8s. (Lv.1) Max: The first basic attack to hit each moving enemy roots them for 2s. (Lv.4)",
      "note": "First basic hit roots moving enemies for 0.8s–2s—negligible past early game.",
      "href": "/games/slotbound/wiki/items?q=Ankle%20Trap"
    },
    {
      "name": "Healing Spring",
      "rarity": "Uncommon",
      "tier": "T3",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Meta Tree (Cost 28)",
      "icon": "/images/games/slotbound/icons/png-cf413453f887e16c007cc4b2.webp",
      "stats": "A spring rises in your camp. Allies standing in it recover 1.5% of max HP every second. (Lv.1) Max: A spring rises in your camp. Allies standing in it recover 3.5% of max HP every second. (Lv.3)",
      "note": "1.5%–3.5% HP/sec camp puddle—too weak & positional compared to High Priest/Chalice (only unlock to reach Magic Circle).",
      "href": "/games/slotbound/wiki/items?q=Healing%20Spring"
    },
    {
      "name": "Gate Net",
      "rarity": "Uncommon",
      "tier": "T3",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-20bfe50621d11f2a9c22e08e.webp",
      "stats": "Roots up to 2 enemies near the base for 2 seconds. Activates twice per battle. (Lv.1) Max: Roots up to 4 enemies near the base for 2 seconds. Activates twice per battle. (Lv.3)",
      "note": "Roots 2–4 base-adjacent foes 2s twice per fight—last-ditch leak catcher only.",
      "href": "/games/slotbound/wiki/items?q=Gate%20Net"
    },
    {
      "name": "Oath Helm",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Shield, Heal & Survival",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-4bf5a4a5c03799e5da83179e.webp",
      "stats": "The first ally to fall survives as a statue for 1.5s, then recovers 15% of max HP. (Lv.1) Max: The first ally to fall survives as a statue for 2.5s, then recovers 29% of max HP. (Lv.3)",
      "note": "First dying ally turns statue for 1.5s–2.5s and revives with 15%–29% HP—fallback anti-wipe.",
      "href": "/games/slotbound/wiki/items?q=Oath%20Helm"
    },
    {
      "name": "Scatter Scope",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-c52869f0f62061872e7c981f.webp",
      "stats": "Ranged allies cycle through enemies. Basic attacks deal 15% more damage when switching targets. (Lv.1) Max: Ranged allies cycle through enemies. Basic attacks deal 35% more damage when switching targets. (Lv.3)",
      "note": "+15%–35% basic damage when cycling targets—good on rapid multi-target rangers.",
      "href": "/games/slotbound/wiki/items?q=Scatter%20Scope"
    },
    {
      "name": "Solitary Oath",
      "rarity": "Uncommon",
      "tier": "T1",
      "group": "Shield, Heal & Survival",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-87ab421250cd7fc707733585.webp",
      "stats": "If you deploy 3 or fewer allies, each gains a shield equal to 20% of max HP. (Lv.1) Max: If you deploy 3 or fewer allies, each gains a shield equal to 40% of max HP. (Lv.3)",
      "note": "Grants +20%–40% max HP shield to every ally when deploying ≤3 units—solo-carry / hyper-absorb staple.",
      "href": "/games/slotbound/wiki/items?q=Solitary%20Oath"
    },
    {
      "name": "Ricochet Stone",
      "rarity": "Uncommon",
      "tier": "T1",
      "group": "Basic & Skill Damage",
      "unlock": "Meta Tree (Cost 24)",
      "icon": "/images/games/slotbound/icons/png-2a24021a0592edcd75629565.webp",
      "stats": "On a kill, a ricochet stone flies at another enemy, dealing 50% of the excess damage. (Lv.1) Max: On a kill, a ricochet stone flies at another enemy, dealing 100% of the excess damage. (Lv.3)",
      "note": "Bounces 50% (Lv.1) up to 100% (Lv.3) overkill damage onto another enemy—turns sniper bursts into multi-kills.",
      "href": "/games/slotbound/wiki/items?q=Ricochet%20Stone"
    },
    {
      "name": "Tense String",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-e6e8e02e807fe5c3e248bd21.webp",
      "stats": "Ranged allies deal 45% more basic attack damage, but ASPD -25%. (Lv.1) Max: Ranged allies deal 85% more basic attack damage, but ASPD -25%. (Lv.3)",
      "note": "Big +45%–85% ranged basic damage at -25% ASPD cost—strictly for high-base-ATK slow snipers.",
      "href": "/games/slotbound/wiki/items?q=Tense%20String"
    },
    {
      "name": "Command Banner",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-92770302d9cc52226b4dc23c.webp",
      "stats": "Every 6 seconds, all allies focus their attacks on the foremost enemy for 2 seconds. (Lv.1) Max: Every 6 seconds, all allies focus their attacks on the foremost enemy for 4 seconds. (Lv.3)",
      "note": "Forces full squad focus fire on foremost target for 2s–4s every 6s to crack tough vanguards.",
      "href": "/games/slotbound/wiki/items?q=Command%20Banner"
    },
    {
      "name": "Overflowing Chalice",
      "rarity": "Rare",
      "tier": "T0",
      "group": "Shield, Heal & Survival",
      "unlock": "Meta Tree (Cost 55)",
      "icon": "/images/games/slotbound/icons/png-741d748149190a6fcdd101e4.webp",
      "stats": "75% of an ally's overflowing healing stays as a shield. It lasts 5 seconds and stacks up to 15% of max HP, but doesn't build for 2 seconds after taking damage. Max: 100% of an ally's overflowing healing stays as a shield. It lasts 5 seconds and stacks up to 15% of max HP, but doesn't build for 2 seconds after taking damage. (Lv.2)",
      "note": "Converts 75%/100% overhealing into a 5s shield (up to 15% max HP, 2s pause on hit). Cornerstone sustain engine.",
      "href": "/games/slotbound/wiki/items?q=Overflowing%20Chalice"
    },
    {
      "name": "Guardian Totem",
      "rarity": "Rare",
      "tier": "T2",
      "group": "Terrain & Split-Lane Tech",
      "unlock": "Meta Tree (Cost 80)",
      "icon": "/images/games/slotbound/icons/png-f5138d2122b7912d5d10043f.webp",
      "stats": "A Guardian Totem stands before the base. Enemies touching its line take 80% of the highest ally ATK as damage every 2 seconds. Max: A Guardian Totem stands before the base. Enemies touching its line take 120% of the highest ally ATK as damage every 2 seconds. (Lv.2)",
      "note": "Base-line safety net dealing 80%/120% highest ally ATK every 2s to leaking enemies.",
      "href": "/games/slotbound/wiki/items?q=Guardian%20Totem"
    },
    {
      "name": "Tunnel",
      "rarity": "Rare",
      "tier": "T2",
      "group": "Basic & Skill Damage",
      "unlock": "Meta Tree (Cost 50)",
      "icon": "/images/games/slotbound/icons/png-ffd8ddcb33316910cac70bc5.webp",
      "stats": "At battle start, the rearmost melee ally burrows and pops out behind the rearmost enemy 2 s later. Its first attack after that deals +80% damage. Max: At battle start, the rearmost melee ally burrows and pops out behind the rearmost enemy 2 s later. Its first attack after that deals +120% damage. (Lv.2)",
      "note": "Rearmost melee unit burrows behind enemy backline (+80%/120% opener) to assassinate casters.",
      "href": "/games/slotbound/wiki/items?q=Tunnel"
    },
    {
      "name": "Reaper’s Hourglass",
      "rarity": "Rare",
      "tier": "T1",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Meta Tree (Cost 55)",
      "icon": "/images/games/slotbound/icons/png-8bfbcb921509601ea38cdaa4.webp",
      "stats": "Killing an enemy with a skill refunds 30% of that skill’s cooldown. Triggers once every 8 seconds per unit. Max: Killing an enemy with a skill refunds 45% of that skill’s cooldown. Triggers once every 8 seconds per unit. (Lv.2)",
      "note": "Skill kills refund 30%/45% cooldown per unit (8s ICD). Keeps Archmage, Dominion, and Eclipse firing.",
      "href": "/games/slotbound/wiki/items?q=Reaper%E2%80%99s%20Hourglass"
    },
    {
      "name": "Guardian Blades",
      "rarity": "Rare",
      "tier": "T1",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-386c2cf87dbdc385c745058c.webp",
      "stats": "Two guardian blades float behind the ally with the highest LV and slash nearby enemies. Max: Two guardian blades float behind the ally with the highest LV and slash nearby enemies. Blade damage +50%. (Lv.2)",
      "note": "Orbits highest-LV carry with two slashing blades (+50% max blade damage)—free close-range defense.",
      "href": "/games/slotbound/wiki/items?q=Guardian%20Blades"
    },
    {
      "name": "Wooden Watchtower",
      "rarity": "Rare",
      "tier": "T2",
      "group": "Terrain & Split-Lane Tech",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-65955c884082457294c79d21.webp",
      "stats": "Place 1 ranged ally in a watchtower. Range +100. Enemies target the tower last. Max: Place 1 ranged ally in a watchtower. Range +150. Enemies target the tower last. (Lv.2)",
      "note": "+100/+150 Range and lowest enemy target priority for 1 fragile sniper or healer.",
      "href": "/games/slotbound/wiki/items?q=Wooden%20Watchtower"
    },
    {
      "name": "Magic Circle",
      "rarity": "Uncommon",
      "tier": "T0",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Meta Tree (Cost 28)",
      "icon": "/images/games/slotbound/icons/png-54317ffa3dcfcfa5bc26c5c9.webp",
      "stats": "A magic circle is drawn on your side of the field. Mages standing on it get -20% skill cooldown but take +10% damage. (Lv.1) Max: A magic circle is drawn on your side of the field. Mages standing on it get -40% skill cooldown but take +10% damage. (Lv.3)",
      "note": "Mages on the circle gain -20%→-40% skill cooldown (+10% damage taken). Mandatory for Mage/Summon comps.",
      "href": "/games/slotbound/wiki/items?q=Magic%20Circle"
    },
    {
      "name": "Burning Heart",
      "rarity": "Legendary",
      "tier": "T0",
      "group": "Basic & Skill Damage",
      "unlock": "Meta Tree (Cost 140)",
      "icon": "/images/games/slotbound/icons/png-57295ffc97779df47aa535e2.webp",
      "stats": "Allies' basic attacks deal 50% more damage, but their max HP is -20%. Max: Allies' basic attacks deal 60% more damage, but their max HP is -20%. (Lv.2)",
      "note": "Best endgame basic-attack steroid (+50%/+60%) to beat the 60s Endless DPS check; offset -20% max HP with shields/heals.",
      "href": "/games/slotbound/wiki/items?q=Burning%20Heart"
    },
    {
      "name": "Peddler’s Pack",
      "rarity": "Legendary",
      "tier": "T1",
      "group": "Terrain & Split-Lane Tech",
      "unlock": "Meta Tree (Cost 160)",
      "icon": "/images/games/slotbound/icons/png-83150bb1357500256c22bc3a.webp",
      "stats": "At the start of each battle, 2 random items you don't own come out of the pack. They work at Lv.1 for that battle only. Max: At the start of each battle, 3 random items you don't own come out of the pack. They work at Lv.1 for that battle only. (Lv.2)",
      "note": "Spawns 2/3 unowned Lv.1 items free per battle for extra endgame utility spikes.",
      "href": "/games/slotbound/wiki/items?q=Peddler%E2%80%99s%20Pack"
    },
    {
      "name": "Necklace of Unity",
      "rarity": "Legendary",
      "tier": "T0",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-86b3cb6d212486f71627894a.webp",
      "stats": "Enemies take more damage as more distinct allied classes attack them: 2 classes +8% / 3 classes +16% / 4 or more classes +24%. Max: Enemies take more damage as more distinct allied classes attack them: 2 classes +12% / 3 classes +24% / 4 or more classes +36%. (Lv.2)",
      "note": "Up to +36% boss/elite vulnerability when 4+ classes focus the same enemy. Core multi-class boss multiplier.",
      "href": "/games/slotbound/wiki/items?q=Necklace%20of%20Unity"
    },
    {
      "name": "Rockfall",
      "rarity": "Common",
      "tier": "T3",
      "group": "Terrain & Split-Lane Tech",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-c393ce2f3db70f9c2e3d8c5f.webp",
      "stats": "If there are at least 4 enemies, the 1 rearmost enemy appears 2 seconds later. (Lv.1) Max: If there are at least 4 enemies, the 4 rearmost enemies appear 2 seconds later. (Lv.4)",
      "note": "Omitted from draft table: delays 1–4 rearmost enemies by 2s in ≥4-enemy waves—minor early stalling.",
      "href": "/games/slotbound/wiki/items?q=Rockfall"
    },
    {
      "name": "Escape Cloak",
      "rarity": "Common",
      "tier": "T2",
      "group": "Shield, Heal & Survival",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-19f54f12417248b311dff40d.webp",
      "stats": "The first time each ally falls to 30% HP or lower, they retreat toward the base and gain a shield equal to 8% of their maximum HP. (Lv.1) Max: The first time each ally falls to 30% HP or lower, they retreat toward the base and gain a shield equal to 20% of their maximum HP. (Lv.4)",
      "note": "Omitted from draft table: retreats once at ≤30% HP with an 8%–20% max HP shield—decent budget carry-save.",
      "href": "/games/slotbound/wiki/items?q=Escape%20Cloak"
    },
    {
      "name": "Decoy Dummy",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Shield, Heal & Survival",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-3e257f05b37ecea68ec4b17b.webp",
      "stats": "Place a decoy dummy on the front line at the start of battle. Enemies prioritize attacking it. The first hit it takes alerts all allies to enemies. (Lv.1) Max: Place a decoy dummy on the front line at the start of battle. Enemies prioritize attacking it. The first hit it takes alerts all allies to enemies. (Lv.3)",
      "note": "Frontline taunt dummy draws first enemy volley and immediately wakes the squad.",
      "href": "/games/slotbound/wiki/items?q=Decoy%20Dummy"
    },
    {
      "name": "Branching Bloom",
      "rarity": "Uncommon",
      "tier": "T0",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-2c702c19f321062758420fe0.webp",
      "stats": "Allied attack skills that can hit at least 2 enemies hit 1 additional enemy for 50% damage. (Lv.1) Max: Allied attack skills that can hit at least 2 enemies hit 1 additional enemy for 100% damage. (Lv.3)",
      "note": "Any AoE active hitting 2+ foes gains +1 extra target for 50% (Lv.1) up to 100% (Lv.3) damage—universal AoE DPS boost.",
      "href": "/games/slotbound/wiki/items?q=Branching%20Bloom"
    },
    {
      "name": "Hunting Mask",
      "rarity": "Rare",
      "tier": "T1",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-1ed639086e839a10ed85a509.webp",
      "stats": "The ally with the highest ATK prioritizes the enemy with the highest max HP within range and deals 25% more damage to it. (Lv.1) Max: The ally with the highest ATK prioritizes the enemy with the highest max HP within range and deals 40% more damage to it. (Lv.2)",
      "note": "Forces top-ATK carry onto highest max-HP enemy in range with +25%/40% damage—deletes bosses and bruisers.",
      "href": "/games/slotbound/wiki/items?q=Hunting%20Mask"
    },
    {
      "name": "Guardian Golem",
      "rarity": "Legendary",
      "tier": "T0",
      "group": "Shield, Heal & Survival",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-6ccaaf12167ef3f8d53fe7e4.webp",
      "stats": "Adds 1 stone golem to the battlefield. When an ally is healed, the golem also recovers 30% of the HP restored. (Lv.1) Max: Adds 1 stone golem to the battlefield. When an ally is healed, the golem also recovers 50% of the HP restored. (Lv.2)",
      "note": "Adds an extra frontline Stone Golem that feeds off 30%/50% of all ally healing—win-win anchor for Holy/Forest.",
      "href": "/games/slotbound/wiki/items?q=Guardian%20Golem"
    },
    {
      "name": "Pursuit Wedge",
      "rarity": "Common",
      "tier": "T3",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-129caa1511f25c7c2906c336.webp",
      "stats": "Gain ASPD +15% while attacking enemies that ignore allies and head for the base. (Lv.1) Max: Gain ASPD +45% while attacking enemies that ignore allies and head for the base. (Lv.4)",
      "note": "+15%–45% ASPD strictly vs base-rushing flyers (Bat/Stinger Bat)—hyper-situational.",
      "href": "/games/slotbound/wiki/items?q=Pursuit%20Wedge"
    },
    {
      "name": "Spitecap",
      "rarity": "Common",
      "tier": "T3",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-be44fbc50533b820dc14718b.webp",
      "stats": "When an ally receives a debuff, their next basic attack deals 20% more damage. (Lv.1) Max: When an ally receives a debuff, their next basic attack deals 50% more damage. (Lv.4)",
      "note": "+20%–50% next basic after taking a debuff—Antidote Fruit is far better.",
      "href": "/games/slotbound/wiki/items?q=Spitecap"
    },
    {
      "name": "Crossfire Flare",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-93b378f0ebe5bc4d966631ff.webp",
      "stats": "When a melee ally kills an enemy, the ranged ally with the highest ATK immediately attacks. Ranged kills trigger the reverse. Triggers once every 4s. (Lv.1) Max: When a melee ally kills an enemy, the ranged ally with the highest ATK immediately attacks. Ranged kills trigger the reverse. Triggers once every 2s. (Lv.3)",
      "note": "Triggers bonus ranged/melee attacks on opposite-class kills every 4s→2s.",
      "href": "/games/slotbound/wiki/items?q=Crossfire%20Flare"
    },
    {
      "name": "Eye of Confusion",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-9e9b49e793b9692ac7060c52.webp",
      "stats": "Enemy ranged basic attacks also deal 15% of the shooter's ATK to the first other enemy crossed along their path. The original target is still hit normally. (Lv.1) Max: Enemy ranged basic attacks also deal 35% of the shooter's ATK to the first other enemy crossed along their path. The original target is still hit normally. (Lv.3)",
      "note": "Enemy ranged basics splash 15%–35% shooter ATK through crossed allies—niche anti-swarm counter.",
      "href": "/games/slotbound/wiki/items?q=Eye%20of%20Confusion"
    },
    {
      "name": "Antidote Fruit",
      "rarity": "Rare",
      "tier": "T0",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-7346828ad7f082418d60e133.webp",
      "stats": "Immediately removes poison and stat reductions when an ally receives them. Triggers once every 8 seconds per ally. (Lv.1) Max: Immediately removes poison and stat reductions when an ally receives them. Triggers once every 5 seconds per ally. (Lv.2)",
      "note": "Instantly cleanses poison and stat reductions every 8s→5s per ally. Neutralizes Wasteland & Venom/debuff waves.",
      "href": "/games/slotbound/wiki/items?q=Antidote%20Fruit"
    },
    {
      "name": "Retaliation Sigil",
      "rarity": "Legendary",
      "tier": "T0",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-122c51973309a8d0dd6e26fe.webp",
      "stats": "When an enemy uses a skill, the ally with the highest base ATK who has an active skill casts it once more without changing its cooldown. Triggers once every 8s. (Lv.1) Max: When an enemy uses a skill, the ally with the highest base ATK who has an active skill casts it once more without changing its cooldown. Triggers once every 5s. (Lv.2)",
      "note": "Free recast from highest-base-ATK active-skill ally whenever an enemy casts (8s→5s CD). Huge trigger multiplier.",
      "href": "/games/slotbound/wiki/items?q=Retaliation%20Sigil"
    },
    {
      "name": "Rusty Blade",
      "rarity": "Common",
      "tier": "T1",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-6d2df8c93473453ad71b7103.webp",
      "stats": "A melee ally's first cut on an enemy opens a wound: it bleeds for 20% of that ally's ATK every second for 3 s. Once per enemy. (Lv.1) Max: A melee ally's first cut on an enemy opens a wound: it bleeds for 50% of that ally's ATK every second for 3 s. Once per enemy. (Lv.4)",
      "note": "First melee hit opens a 3s 20%–50% ATK Bleed—cheap trigger for Outlaw/Revenant & Cursed Mushroom.",
      "href": "/games/slotbound/wiki/items?q=Rusty%20Blade"
    },
    {
      "name": "Spiked Buckler",
      "rarity": "Uncommon",
      "tier": "T1",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-9ab594faa6e99334e95ec3d3.webp",
      "stats": "Melee allies' basic attacks deal 8% more damage, and the enemy hit receives 30% less healing for 3 s. (Lv.1) Max: Melee allies' basic attacks deal 16% more damage, and the enemy hit receives 70% less healing for 3 s. (Lv.3)",
      "note": "Melee basics +8%–16% and inflict -30%–70% enemy healing for 3s—hard counters Bloodtail & Regenerate affixes.",
      "href": "/games/slotbound/wiki/items?q=Spiked%20Buckler"
    },
    {
      "name": "Broken Piper Mask",
      "rarity": "Rare",
      "tier": "T1",
      "group": "Terrain & Split-Lane Tech",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-0dc1ccec42347ca3e2a23e83.webp",
      "stats": "The ally with the highest ATK gains 20% max HP. Its first charm, fear or petrification breaks the mask and is removed. Max: The ally with the highest ATK gains 30% max HP. Its first charm, fear or petrification breaks the mask and is removed. (Lv.2)",
      "note": "+20%/30% max HP and breaks to cleanse first Charm/Fear/Petrify on top carry—Stage 3 & Basilisk tech.",
      "href": "/games/slotbound/wiki/items?q=Broken%20Piper%20Mask"
    },
    {
      "name": "Wasteland Camel",
      "rarity": "Legendary",
      "tier": "T2",
      "group": "Terrain & Split-Lane Tech",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-0c348521fdbce89a42808887.webp",
      "stats": "A camel appears on the battlefield. The ally riding it gets Move Speed +60% and ATK +25%. The camel takes hits first; when it falls, the rider dismounts and fights on. Max: A camel appears on the battlefield. The ally riding it gets Move Speed +60% and ATK +35%. The camel takes hits first; when it falls, the rider dismounts and fights on. (Lv.2)",
      "note": "Rides ahead with +60% Move Speed and +25%/35% ATK; absorbs damage before dismounting.",
      "href": "/games/slotbound/wiki/items?q=Wasteland%20Camel"
    },
    {
      "name": "Hardening Powder",
      "rarity": "Common",
      "tier": "T3",
      "group": "Terrain & Split-Lane Tech",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-0b7c212e782c5edb047ba10a.webp",
      "stats": "A marsh an ally steps in hardens for 4 s and no longer reduces Move Speed or ASPD. Once per marsh per battle. (Lv.1) Max: A marsh an ally steps in hardens for 10 s and no longer reduces Move Speed or ASPD. Once per marsh per battle. (Lv.4)",
      "note": "Hardens stepped marshes for 4s–10s against Stage 4 slow—dead item outside Lost Ruins.",
      "href": "/games/slotbound/wiki/items?q=Hardening%20Powder"
    },
    {
      "name": "Mud Armor",
      "rarity": "Common",
      "tier": "T3",
      "group": "Terrain & Split-Lane Tech",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-e4fdd0b500adc899111c8428.webp",
      "stats": "Allies standing in a marsh take 15% less damage. (Lv.1) Max: Allies standing in a marsh take 30% less damage. (Lv.4)",
      "note": "15%–30% damage cut only while standing inside a Stage 4 marsh—dead item elsewhere.",
      "href": "/games/slotbound/wiki/items?q=Mud%20Armor"
    },
    {
      "name": "Ancient Boomerang",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-8dca2562b02836684dff6b6c.webp",
      "stats": "Every 5th basic attack of a ranged ally also throws a boomerang that deals 50% of the ally's ATK to every enemy on its way to the target and back. (Lv.1) Max: Every 5th basic attack of a ranged ally also throws a boomerang that deals 110% of the ally's ATK to every enemy on its way to the target and back. (Lv.3)",
      "note": "Every 5th ranged basic tosses a 50%–110% piercing boomerang through crowded lanes.",
      "href": "/games/slotbound/wiki/items?q=Ancient%20Boomerang"
    },
    {
      "name": "Drowned Scepter",
      "rarity": "Legendary",
      "tier": "T2",
      "group": "Terrain & Split-Lane Tech",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-bfcd1c93c356af53dc14cf37.webp",
      "stats": "When an ally in a marsh uses a skill, 2 enemies in that marsh sink into the mud and stop for 1 s. Once every 8 s for the whole squad. Bosses never sink. Max: When an ally in a marsh uses a skill, 2 enemies in that marsh sink into the mud and stop for 1.5 s. Once every 8 s for the whole squad. Bosses never sink. (Lv.2)",
      "note": "Marsh skill casts mire 2 non-boss enemies for 1s/1.5s (8s squad CD)—Lost Ruins tempo control.",
      "href": "/games/slotbound/wiki/items?q=Drowned%20Scepter"
    },
    {
      "name": "Brimstone Gust",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-be112aeb724c9c936cc6a30b.webp",
      "stats": "When an enemy first drops to 30% HP or less, a brimstone gust pushes it back 40. Bosses are never pushed. (Lv.1) Max: When an enemy first drops to 50% HP or less, a brimstone gust pushes it back 40. Bosses are never pushed. (Lv.3)",
      "note": "Knocks non-boss foes back 40 units once they hit 30%–50% HP—buys space in endless waves.",
      "href": "/games/slotbound/wiki/items?q=Brimstone%20Gust"
    },
    {
      "name": "Demon Pact",
      "rarity": "Uncommon",
      "tier": "T1",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-8d1516256ffd34f92bc03b94.webp",
      "stats": "The 2 allies with an active skill and the highest ATK start with their first skill ready. In return, each pays 15% of their current HP when first using it. (Lv.1) Max: The 2 allies with an active skill and the highest ATK start with their first skill ready. In return, each pays 5% of their current HP when first using it. (Lv.3)",
      "note": "Top 2 active-skill carriers start with skill ready (15%→5% current HP cost)—wins fast wave/boss openings.",
      "href": "/games/slotbound/wiki/items?q=Demon%20Pact"
    },
    {
      "name": "Blast Shield",
      "rarity": "Legendary",
      "tier": "T1",
      "group": "Terrain & Split-Lane Tech",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-7f0dabb333379c328326ace5.webp",
      "stats": "Enemy self-destructs deal 25% less damage to allies and 25% more to other enemies. Max: Enemy self-destructs deal 35% less damage to allies and 35% more to other enemies. (Lv.2)",
      "note": "-25%/35% damage from enemy self-destructs while turning blasts against enemies (+25%/35%). Stage 5 Crimson Hell staple.",
      "href": "/games/slotbound/wiki/items?q=Blast%20Shield"
    },
    {
      "name": "Magnet Boots",
      "rarity": "Common",
      "tier": "T3",
      "group": "Cooldown, DoT & Debuff",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-352a5da555bab8e0c5c415bc.webp",
      "stats": "Allies knocked back or thrown by enemies travel 40% less distance. (Lv.1) Max: Allies knocked back or thrown by enemies travel 90% less distance. (Lv.4)",
      "note": "-40% to -90% knockback travel distance—niche anti-push counter.",
      "href": "/games/slotbound/wiki/items?q=Magnet%20Boots"
    },
    {
      "name": "Gale Sword",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Basic & Skill Damage",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-2838d4baef6b461f37da3825.webp",
      "stats": "A melee ally with no enemy close enough to strike sends a spatial slash at a distant enemy every 4 s for 90% of its ATK. It can also hit the opposite lane. (Lv.1) Max: A melee ally with no enemy close enough to strike sends a spatial slash at a distant enemy every 4 s for 190% of its ATK. It can also hit the opposite lane. (Lv.3)",
      "note": "Idle melees shoot 90%–190% spatial slashes every 4s, including across lanes on Stage 6.",
      "href": "/games/slotbound/wiki/items?q=Gale%20Sword"
    },
    {
      "name": "Dark Hood",
      "rarity": "Rare",
      "tier": "T2",
      "group": "Terrain & Split-Lane Tech",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-52b7f647234a00368f1ea351.webp",
      "stats": "When one lane is cleared of enemies, up to 2 melee allies there cross to the opposite lane 1 s later. Once per battle. Max: When one lane is cleared of enemies, up to 3 melee allies there cross to the opposite lane 1 s later. Once per battle. (Lv.2)",
      "note": "Once per fight, 2/3 melee units cross to the opposite lane 1s after clearing their own—Stage 6 split-lane clutch.",
      "href": "/games/slotbound/wiki/items?q=Dark%20Hood"
    },
    {
      "name": "Rift Star",
      "rarity": "Legendary",
      "tier": "T1",
      "group": "Terrain & Split-Lane Tech",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-424535be12866af05e4fb44e.webp",
      "stats": "Enemy attacks from the opposite lane deal 25% less damage to allies, and allies deal 25% more damage to enemies in the opposite lane. Max: Enemy attacks from the opposite lane deal 35% less damage to allies, and allies deal 35% more damage to enemies in the opposite lane. (Lv.2)",
      "note": "25%/35% opposite-lane mitigation and bonus damage—essential Stage 6 Split Space & dual-lane Endless anchor.",
      "href": "/games/slotbound/wiki/items?q=Rift%20Star"
    },
    {
      "name": "Warrior Manual",
      "rarity": "Common",
      "tier": "T2",
      "group": "Class Manuals",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-011366e935342fa149ded2e2.webp",
      "stats": "Warriors HP +6%. (Lv.1) Max: Warriors HP +24%. (Lv.4)",
      "note": "Warriors HP +6%–24% (plus +1 level beyond cap with 3 Engineer synergy).",
      "href": "/games/slotbound/wiki/items?q=Warrior%20Manual"
    },
    {
      "name": "Archer Manual",
      "rarity": "Common",
      "tier": "T2",
      "group": "Class Manuals",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-be12204d91f8515603edb0f6.webp",
      "stats": "Archers ASPD +5%. (Lv.1) Max: Archers ASPD +20%. (Lv.4)",
      "note": "Archers ASPD +5%–20%—stronger with Versatile or Engineer +1 item level.",
      "href": "/games/slotbound/wiki/items?q=Archer%20Manual"
    },
    {
      "name": "Spearman Manual",
      "rarity": "Common",
      "tier": "T2",
      "group": "Class Manuals",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-ec3cb4e4c9d2f15aa88c30c2.webp",
      "stats": "Spearmen ATK +6%. (Lv.1) Max: Spearmen ATK +24%. (Lv.4)",
      "note": "Spearmen ATK +6%–24%—high value in Lance Master / Revenant carry lines.",
      "href": "/games/slotbound/wiki/items?q=Spearman%20Manual"
    },
    {
      "name": "Mage Manual",
      "rarity": "Common",
      "tier": "T2",
      "group": "Class Manuals",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-4080f12087b6eac565bb78c5.webp",
      "stats": "Mages ATK +5% and ASPD +4%. (Lv.1) Max: Mages ATK +20% and ASPD +16%. (Lv.4)",
      "note": "Mages ATK +5%–20% & ASPD +4%–16%—great double-stat boost for Archmage/High Priest.",
      "href": "/games/slotbound/wiki/items?q=Mage%20Manual"
    },
    {
      "name": "Cavalry Manual",
      "rarity": "Common",
      "tier": "T2",
      "group": "Class Manuals",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-bf793aecbe2b977419c2e59a.webp",
      "stats": "Cavalry HP and ATK +4%. (Lv.1) Max: Cavalry HP and ATK +16%. (Lv.4)",
      "note": "Cavalry HP & ATK +4%–16%—balanced scaling for Wildheart / Winged Hussar.",
      "href": "/games/slotbound/wiki/items?q=Cavalry%20Manual"
    },
    {
      "name": "Duelist Manual",
      "rarity": "Common",
      "tier": "T2",
      "group": "Class Manuals",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-1c70eda42f88e4d491dfc9cb.webp",
      "stats": "Duelists ATK +6%. (Lv.1) Max: Duelists ATK +24%. (Lv.4)",
      "note": "Duelists ATK +6%–24%—high impact on Dominion / Titan / Soul Reaper.",
      "href": "/games/slotbound/wiki/items?q=Duelist%20Manual"
    },
    {
      "name": "Shield Manual",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Class Manuals",
      "unlock": "Meta Tree (Cost 10)",
      "icon": "/images/games/slotbound/icons/png-8226bde9e85127d5a12d44f5.webp",
      "stats": "After their first engagement, warriors take 10% less damage for 6s. (Lv.1) Max: After their first engagement, warriors take 26% less damage for 6s. (Lv.3)",
      "note": "Warriors take 10%–26% less damage for 6s after first engagement—great early frontline buffer.",
      "href": "/games/slotbound/wiki/items?q=Shield%20Manual"
    },
    {
      "name": "Rapid Fire Manual",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Class Manuals",
      "unlock": "Default / Stage",
      "icon": "/images/games/slotbound/icons/png-25445843717b0d5469c39460.webp",
      "stats": "Archers gain +90% ASPD for 3 seconds, then reload for 2 seconds. (Lv.1) Max: Archers gain +150% ASPD for 3 seconds, then reload for 2 seconds. (Lv.3)",
      "note": "Archers surge +90%–150% ASPD for 3s, then reload 2s—bursty wave opener.",
      "href": "/games/slotbound/wiki/items?q=Rapid%20Fire%20Manual"
    }
  ],
  "cores": [
    {
      "name": "Twisted Bell",
      "rarity": "Common",
      "tier": "T2",
      "group": "Drafting & Duplication",
      "trigger": "1/wave (on wave 1st miss)",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-6a3066b672d880c7bd00904e.webp",
      "stats": "If the first spin of each wave has no winning lines, reroll that spin once for free.",
      "note": "Free reroll if the opening spin of a wave bricks completely.",
      "href": "/games/slotbound/wiki/cores?q=Twisted%20Bell"
    },
    {
      "name": "Double Ledger",
      "rarity": "Common",
      "tier": "T2",
      "group": "Symbol Targeting & Shaping",
      "trigger": "First win/spin",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-3e1634f0097781229f34b078.webp",
      "stats": "On the first win of each spin, the symbols in the winning lines disappear and new symbols fall in from above.",
      "note": "Clears winning line symbols and cascades new ones from above for chain reactions.",
      "href": "/games/slotbound/wiki/cores?q=Double%20Ledger"
    },
    {
      "name": "Twin Cherries",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Symbol Targeting & Shaping",
      "trigger": "1st spin miss",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-84565782ada274b54fd23af4.webp",
      "stats": "If the first spin of a wave has no winning lines, the last reel copies the first reel's symbol arrangement.",
      "note": "Last reel copies first reel’s layout if the opening spin misses.",
      "href": "/games/slotbound/wiki/cores?q=Twin%20Cherries"
    },
    {
      "name": "Ban Stamp",
      "rarity": "Common",
      "tier": "T1",
      "group": "Symbol Targeting & Shaping",
      "trigger": "1/wave",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-5b0dda7a60b2a1ff54ab9334.webp",
      "stats": "Choose a symbol currently on the slot machine. That symbol will not appear on the next spin.",
      "note": "Removes 1 selected symbol from the next spin—shrinks 6 symbols to 5 for huge payline odds.",
      "href": "/games/slotbound/wiki/cores?q=Ban%20Stamp"
    },
    {
      "name": "Coin Sack",
      "rarity": "Common",
      "tier": "T1",
      "group": "Economy & Free Spins",
      "trigger": "Battle start",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-d2b3d384024acba02bf3a509.webp",
      "stats": "At battle start, put Gold 20 in the sack per unused spin, lost if you lose that battle. Each time it holds Gold 300, cash out 300.",
      "note": "Banks +20 Gold per unused spin (loses pot on defeat; cashes out 300 at cap)—safe early-campaign savings.",
      "href": "/games/slotbound/wiki/cores?q=Coin%20Sack"
    },
    {
      "name": "Lucky Nail",
      "rarity": "Common",
      "tier": "T2",
      "group": "Symbol Targeting & Shaping",
      "trigger": "1/wave",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-d5438f2bb013df0bdb9d274f.webp",
      "stats": "On a loss, lock 2 matching symbols in a row, then stop the last reel.",
      "note": "Locks 2 matching horizontal symbols on a miss and lets you manually time the final reel.",
      "href": "/games/slotbound/wiki/cores?q=Lucky%20Nail"
    },
    {
      "name": "X2",
      "rarity": "Common",
      "tier": "T2",
      "group": "Economy & Free Spins",
      "trigger": "Manual toggle (+200 Gold)",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-3b0fb6a44e170da7c96c602d.webp",
      "stats": "Pay Gold 200 extra. A win summons double units.",
      "note": "Pay 200 extra Gold to double base summoned units—awesome late with stacked boards.",
      "href": "/games/slotbound/wiki/cores?q=X2"
    },
    {
      "name": "Echo Mirror",
      "rarity": "Common",
      "tier": "T2",
      "group": "Economy & Free Spins",
      "trigger": "1/wave",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-3d7207aeb741c1b3be3132a2.webp",
      "stats": "If a losing spin contains 4 or more of the same symbol, gain Essence +1.",
      "note": "Grants +1 Essence when a losing spin shows 4+ identical symbols—nice early Shop funding.",
      "href": "/games/slotbound/wiki/cores?q=Echo%20Mirror"
    },
    {
      "name": "Greedy Tail",
      "rarity": "Common",
      "tier": "T2",
      "group": "Drafting & Duplication",
      "trigger": "Wave 3rd spin miss",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-1930650eee74a0ded1823fec.webp",
      "stats": "If the third spin of a wave loses, reroll Middle-Click up to 2 times.",
      "note": "Rerolls middle row up to 2 times if your 3rd spin misses (client text reads 'Middle-Click', a mistranslation of Middle Row).",
      "href": "/games/slotbound/wiki/cores?q=Greedy%20Tail"
    },
    {
      "name": "Merc Contract",
      "rarity": "Common",
      "tier": "T2",
      "group": "Drafting & Duplication",
      "trigger": "1/wave (200 Gold)",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-7188977d7938365878f351ad.webp",
      "stats": "Spend Gold 200 to choose 1 of 3 Normal units. Limited uses per run.",
      "note": "Spend 200 Gold to draft 1 of 3 Normal units—brick prevention via Expedition Supply upgrade.",
      "href": "/games/slotbound/wiki/cores?q=Merc%20Contract"
    },
    {
      "name": "Nutrient Leaf",
      "rarity": "Common",
      "tier": "T1",
      "group": "Economy & Free Spins",
      "trigger": "1/wave (after absorb)",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-d263c6a97a23a898698e606e.webp",
      "stats": "After the first absorption of each wave, the next spin costs 50% less.",
      "note": "First absorption each wave cuts next spin cost by 50%—great tempo paired with Bloodline Seal.",
      "href": "/games/slotbound/wiki/cores?q=Nutrient%20Leaf"
    },
    {
      "name": "Old Crown",
      "rarity": "Common",
      "tier": "T0",
      "group": "Symbol Targeting & Shaping",
      "trigger": "Passive",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-7b0f7a349f46c8269b030e09.webp",
      "stats": "The selected symbol's appearance chance increases by 5%. You can change it at any time.",
      "note": "+5% appearance rate for any chosen base symbol (freely swappable)—top Common foundation Core.",
      "href": "/games/slotbound/wiki/cores?q=Old%20Crown"
    },
    {
      "name": "Joker Seed",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Jester Synergy",
      "trigger": "Passive",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-85b79c96a511a3f07c199234.webp",
      "stats": "Each slot has a 1.5% chance to show a Jester.",
      "note": "1.5% Jester chance per slot—budget stepping stone toward Wildcard.",
      "href": "/games/slotbound/wiki/cores?q=Joker%20Seed"
    },
    {
      "name": "Torn Note",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Jester Synergy",
      "trigger": "Every 6th spin",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-728b908cd5f349993a322e0b.webp",
      "stats": "Every 6th spin is guaranteed to contain 1 Jester.",
      "note": "Guarantees 1 Jester every 6th spin—predictable pacing helper.",
      "href": "/games/slotbound/wiki/cores?q=Torn%20Note"
    },
    {
      "name": "Bloodline Seal",
      "rarity": "Uncommon",
      "tier": "T0",
      "group": "Symbol Targeting & Shaping",
      "trigger": "First absorb/wave",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-8c463f241cf3f0f468ceb7df.webp",
      "stats": "After the first absorption of each wave, the next spin contains 3 symbols of the absorbed unit's class.",
      "note": "Guaranteed 3 symbols of the absorbed class on next spin—forces exact carry lines and Absorb LV 29.",
      "href": "/games/slotbound/wiki/cores?q=Bloodline%20Seal"
    },
    {
      "name": "Rewind Clock",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Economy & Free Spins",
      "trigger": "On miss",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-12750c76e1d90c88f9ca479f.webp",
      "stats": "After a loss, the next spin costs Gold 25 less.",
      "note": "-25 Gold off next spin after any miss—small discount vs Gold Tooth.",
      "href": "/games/slotbound/wiki/cores?q=Rewind%20Clock"
    },
    {
      "name": "Copycap",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Symbol Targeting & Shaping",
      "trigger": "1/wave",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-cabe59ba05ec6db90862efb8.webp",
      "stats": "After a failed spin, if a reel's top and bottom symbols match, its middle symbol becomes that symbol.",
      "note": "Turns a reel’s middle cell to match matching top & bottom symbols after a miss.",
      "href": "/games/slotbound/wiki/cores?q=Copycap"
    },
    {
      "name": "Echo Lantern",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Symbol Targeting & Shaping",
      "trigger": "Repeat-symbol win",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-5740ed86109c8e6deebb7877.webp",
      "stats": "Winning again with the previous winning symbol summons 1 additional unit of that symbol.",
      "note": "Repeating the exact winning symbol from last win summons +1 bonus unit.",
      "href": "/games/slotbound/wiki/cores?q=Echo%20Lantern"
    },
    {
      "name": "Black Note",
      "rarity": "Rare",
      "tier": "T1",
      "group": "Jester Synergy",
      "trigger": "1st spin/wave",
      "unlock": "Meta Tree (Cost 12)",
      "icon": "/images/games/slotbound/icons/png-49515343ea26fa091a189eb0.webp",
      "stats": "The first spin of each wave is guaranteed to contain 1 Jester.",
      "note": "Forces 1 guaranteed Jester onto the first spin of every wave—smooth early line consistency.",
      "href": "/games/slotbound/wiki/cores?q=Black%20Note"
    },
    {
      "name": "Resonant Anvil",
      "rarity": "Rare",
      "tier": "T1",
      "group": "Symbol Targeting & Shaping",
      "trigger": "1/wave",
      "unlock": "Meta Tree (Cost 12)",
      "icon": "/images/games/slotbound/icons/png-324ea9c96d0f7b8eb16b9859.webp",
      "stats": "If the winning symbol appears 4 or more times on the slot, summon 1 additional unit of that symbol.",
      "note": "Summons +1 extra unit whenever a winning symbol appears ≥4 times on the board.",
      "href": "/games/slotbound/wiki/cores?q=Resonant%20Anvil"
    },
    {
      "name": "Crooked Fang",
      "rarity": "Rare",
      "tier": "T2",
      "group": "Symbol Targeting & Shaping",
      "trigger": "1/wave",
      "unlock": "Meta Tree (Cost 20)",
      "icon": "/images/games/slotbound/icons/png-47b04cacc94af11a22fc9d7f.webp",
      "stats": "After a losing spin, swap one symbol with the center symbol.",
      "note": "Swap any 1 cell with center after a miss—solid manual board fixer.",
      "href": "/games/slotbound/wiki/cores?q=Crooked%20Fang"
    },
    {
      "name": "Wildcard",
      "rarity": "Legendary",
      "tier": "T0",
      "group": "Jester Synergy",
      "trigger": "2%/slot · Jester win",
      "unlock": "Meta Tree (Cost 40)",
      "icon": "/images/games/slotbound/icons/png-40f3eb81a73f58016b34cca5.webp",
      "stats": "Each slot has a 2% chance to show a Jester. A win with a Jester summons 1 additional unit of the winning symbol.",
      "note": "2% Jester rate per slot + 1 extra summoned unit on every Jester payline.",
      "href": "/games/slotbound/wiki/cores?q=Wildcard"
    },
    {
      "name": "Golden Lever",
      "rarity": "Legendary",
      "tier": "T0",
      "group": "Symbol Targeting & Shaping",
      "trigger": "Every 5th spin",
      "unlock": "Meta Tree (Cost 45)",
      "icon": "/images/games/slotbound/icons/png-0a7f43a3b25d8a977eab5274.webp",
      "stats": "Every 5th spin is a golden spin. A win with a golden symbol raises the summoned unit's rarity by one tier.",
      "note": "Every 5th spin upgrades winning gold units by +1 rarity tier—premier Endless Rare→Legendary→Prism engine.",
      "href": "/games/slotbound/wiki/cores?q=Golden%20Lever"
    },
    {
      "name": "Magic Lamp",
      "rarity": "Rare",
      "tier": "T1",
      "group": "Symbol Targeting & Shaping",
      "trigger": "1/wave",
      "unlock": "Meta Tree (Cost 40)",
      "icon": "/images/games/slotbound/icons/png-d1337400fa03b4f391fc12d3.webp",
      "stats": "On a loss, automatically shifts one reel by one position if it guarantees a win.",
      "note": "Auto-nudges 1 reel by 1 position whenever a miss is 1 step from winning—free board insurance.",
      "href": "/games/slotbound/wiki/cores?q=Magic%20Lamp"
    },
    {
      "name": "Trickster's Cube",
      "rarity": "Rare",
      "tier": "T2",
      "group": "Symbol Targeting & Shaping",
      "trigger": "1/wave",
      "unlock": "Meta Tree (Cost 40)",
      "icon": "/images/games/slotbound/icons/png-d105b1eaf0deb6b5762488bb.webp",
      "stats": "Rotates one 2x2 section of the slot grid 90 degrees clockwise.",
      "note": "Rotates any 2×2 sub-grid 90° clockwise.",
      "href": "/games/slotbound/wiki/cores?q=Trickster's%20Cube"
    },
    {
      "name": "Hammer of Fate",
      "rarity": "Rare",
      "tier": "T2",
      "group": "Symbol Targeting & Shaping",
      "trigger": "1/wave",
      "unlock": "Meta Tree (Cost 60)",
      "icon": "/images/games/slotbound/icons/png-e472420b45f259454c85b87c.webp",
      "stats": "During a spin, you can stop each of the 3 reels manually.",
      "note": "Lets you manually stop each reel individually for skill-based line alignment.",
      "href": "/games/slotbound/wiki/cores?q=Hammer%20of%20Fate"
    },
    {
      "name": "Witch's Torch",
      "rarity": "Uncommon",
      "tier": "T1",
      "group": "Symbol Targeting & Shaping",
      "trigger": "1st win/wave",
      "unlock": "Meta Tree (Cost 14)",
      "icon": "/images/games/slotbound/icons/png-2e05c64033af9d76477c85c3.webp",
      "stats": "On the first win of each wave, rerolls symbols outside winning lines once. Jokers and golden symbols are kept.",
      "note": "Rerolls non-winning cells after wave’s first win while keeping Jesters & Gold symbols—chases multi-line explosions.",
      "href": "/games/slotbound/wiki/cores?q=Witch's%20Torch"
    },
    {
      "name": "Chalice of Greed",
      "rarity": "Uncommon",
      "tier": "T1",
      "group": "Economy & Free Spins",
      "trigger": "Per spin",
      "unlock": "Meta Tree (Cost 8)",
      "icon": "/images/games/slotbound/icons/png-64197dae3b76575d298af141.webp",
      "stats": "On a win, banks Gold 100, up to 300. Collect the savings when battle starts. A losing spin forfeits all savings.",
      "note": "Banks +100 Gold per win (up to 300), lost on miss—explosive economy once your win rate is reliable.",
      "href": "/games/slotbound/wiki/cores?q=Chalice%20of%20Greed"
    },
    {
      "name": "Joker's Grin",
      "rarity": "Uncommon",
      "tier": "T1",
      "group": "Jester Synergy",
      "trigger": "Jester win",
      "unlock": "Meta Tree (Cost 12)",
      "icon": "/images/games/slotbound/icons/png-eb87f7e997023ab562b76fb9.webp",
      "stats": "On a win with Jester, rolls the rarity of 1 unit twice and keeps the higher result.",
      "note": "Rolls rarity twice on 1 unit summoned via Jester, keeping the higher tier.",
      "href": "/games/slotbound/wiki/cores?q=Joker's%20Grin"
    },
    {
      "name": "Four-Leaf Clover",
      "rarity": "Rare",
      "tier": "T1",
      "group": "Symbol Targeting & Shaping",
      "trigger": "1/wave",
      "unlock": "Meta Tree (Cost 45)",
      "icon": "/images/games/slotbound/icons/png-9c7b18a4a6011f882108a85c.webp",
      "stats": "Each wave, a clover appears on 1 random slot cell. A win that includes that cell summons 2 additional units of the winning symbol.",
      "note": "Random clover cell adds +2 summoned units whenever included in a winning line.",
      "href": "/games/slotbound/wiki/cores?q=Four-Leaf%20Clover"
    },
    {
      "name": "Gold Tooth",
      "rarity": "Uncommon",
      "tier": "T0",
      "group": "Economy & Free Spins",
      "trigger": "1/wave",
      "unlock": "Meta Tree (Cost 8)",
      "icon": "/images/games/slotbound/icons/png-c5c8aeda03216587f62454af.webp",
      "stats": "The first win of each wave makes the next spin free.",
      "note": "First win each wave makes your next spin free. Best first Core Rate-Up pick in almost every run.",
      "href": "/games/slotbound/wiki/cores?q=Gold%20Tooth"
    },
    {
      "name": "Echo Shell",
      "rarity": "Legendary",
      "tier": "T0",
      "group": "Drafting & Duplication",
      "trigger": "Passive",
      "unlock": "Meta Tree (Cost 150)",
      "icon": "/images/games/slotbound/icons/png-e2c8ef97396348d8f212c821.webp",
      "stats": "Choose 1 equipped core. It gains 1 extra use per wave. You can change your choice after battle.",
      "note": "Grants +1 wave use to any equipped Core (swappable after combat)—doubles Gold Tooth, Bloodline Seal, or Burstberry.",
      "href": "/games/slotbound/wiki/cores?q=Echo%20Shell"
    },
    {
      "name": "Resonoscope",
      "rarity": "Common",
      "tier": "T2",
      "group": "Nudge Helpers",
      "trigger": "On miss",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-0276a56bea6459e0eee6da03.webp",
      "stats": "After a spin with no winning lines, reveals the symbol that will enter when nudging one random reel.",
      "note": "Previews incoming Nudge symbol on 1 random reel after a miss.",
      "href": "/games/slotbound/wiki/cores?q=Resonoscope"
    },
    {
      "name": "Spare Battery",
      "rarity": "Common",
      "tier": "T2",
      "group": "Nudge Helpers",
      "trigger": "1/wave",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-4563fb92ffb0cf5eb9e2a111.webp",
      "stats": "If a nudge creates no win, regain 1 nudge after the next spin.",
      "note": "Refunds 1 Nudge after the next spin if a Nudge fails to win.",
      "href": "/games/slotbound/wiki/cores?q=Spare%20Battery"
    },
    {
      "name": "Rebound Axis",
      "rarity": "Rare",
      "tier": "T2",
      "group": "Nudge Helpers",
      "trigger": "1/wave",
      "unlock": "Meta Tree (Cost 16)",
      "icon": "/images/games/slotbound/icons/png-c32bcb95481e1cdb86405a67.webp",
      "stats": "After nudging, you may nudge the same reel one additional time.",
      "note": "Allows a second Nudge on the same reel—enables 2-step line fixes.",
      "href": "/games/slotbound/wiki/cores?q=Rebound%20Axis"
    },
    {
      "name": "Reverse Axis",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Nudge Helpers",
      "trigger": "Passive",
      "unlock": "Meta Tree (Cost 10)",
      "icon": "/images/games/slotbound/icons/png-8ed3657b955e1b187f903a26.webp",
      "stats": "When nudging, you can push a reel up as well as down.",
      "note": "Unlocks pushing reels UP as well as DOWN during Nudge.",
      "href": "/games/slotbound/wiki/cores?q=Reverse%20Axis"
    },
    {
      "name": "Cycle Bell",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Nudge Helpers",
      "trigger": "1/wave",
      "unlock": "Meta Tree (Cost 12)",
      "icon": "/images/games/slotbound/icons/png-f048c6e9243bf0f37985b670.webp",
      "stats": "When nudging, the outgoing symbol moves to the other end of the same line. No new symbols appear.",
      "note": "Wraps pushed-off symbols back onto the opposite end of the same column instead of rolling random incoming cells.",
      "href": "/games/slotbound/wiki/cores?q=Cycle%20Bell"
    },
    {
      "name": "Greedy Pearl",
      "rarity": "Common",
      "tier": "T2",
      "group": "Nudge Helpers",
      "trigger": "Passive (cap 100/wave)",
      "unlock": "Meta Tree (Cost 5)",
      "icon": "/images/games/slotbound/icons/png-f7c9dae546f2ea6c60181d40.webp",
      "stats": "Each base symbol nudged off the board grants Gold 50. Up to Gold 100 per wave.",
      "note": "Pays +50 Gold per base symbol nudged off the grid (max 100/wave)—unlocks Rebound Axis line.",
      "href": "/games/slotbound/wiki/cores?q=Greedy%20Pearl"
    },
    {
      "name": "Jester's Candle",
      "rarity": "Rare",
      "tier": "T1",
      "group": "Nudge Helpers",
      "trigger": "Passive",
      "unlock": "Meta Tree (Cost 36)",
      "icon": "/images/games/slotbound/icons/png-d4a0baa3ecd6de55e30cf348.webp",
      "stats": "Each spin, the incoming nudge symbol of one random reel becomes Jester.",
      "note": "Turns 1 random reel’s incoming Nudge symbol into a guaranteed Jester every spin.",
      "href": "/games/slotbound/wiki/cores?q=Jester's%20Candle"
    },
    {
      "name": "Golden Crest",
      "rarity": "Legendary",
      "tier": "T1",
      "group": "Nudge Helpers",
      "trigger": "1/wave (Unlimited wins)",
      "unlock": "Meta Tree (Cost 110)",
      "icon": "/images/games/slotbound/icons/png-1f60501b6e8211b530a2770c.webp",
      "stats": "When a nudge creates a new win, it does not use up a nudge.",
      "note": "Winning via Nudge consumes zero Nudge charges—raises Nudge Machine ceiling dramatically.",
      "href": "/games/slotbound/wiki/cores?q=Golden%20Crest"
    },
    {
      "name": "Hot Chili",
      "rarity": "Common",
      "tier": "T2",
      "group": "Blast Helpers",
      "trigger": "1/wave",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-503ec7b0994bbc0dcdaff16c.webp",
      "stats": "When blasting, you can pick one row to blow up instead of a symbol type.",
      "note": "Blasts an entire horizontal row instead of 1 symbol type.",
      "href": "/games/slotbound/wiki/cores?q=Hot%20Chili"
    },
    {
      "name": "Oracle's Mirror",
      "rarity": "Common",
      "tier": "T2",
      "group": "Blast Helpers",
      "trigger": "Passive",
      "unlock": "Default Pool",
      "icon": "/images/games/slotbound/icons/png-ebf1fbc9f01dcadac5a1b4fb.webp",
      "stats": "While preparing a blast, previews the first incoming symbol on 2 random reels.",
      "note": "Previews the first incoming symbol on 2 random reels before Blasting.",
      "href": "/games/slotbound/wiki/cores?q=Oracle's%20Mirror"
    },
    {
      "name": "Blast Cart",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Blast Helpers",
      "trigger": "1/wave",
      "unlock": "Meta Tree (Cost 20)",
      "icon": "/images/games/slotbound/icons/png-441768e966108f071375dfdc.webp",
      "stats": "Blast 4 or more matching symbols at once to gain Gold 150.",
      "note": "Blasting 4+ matching symbols rewards +150 Gold.",
      "href": "/games/slotbound/wiki/cores?q=Blast%20Cart"
    },
    {
      "name": "Updraft Feather",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Blast Helpers",
      "trigger": "1/wave",
      "unlock": "Meta Tree (Cost 20)",
      "icon": "/images/games/slotbound/icons/png-f8f01c4ed755ecbe135467a5.webp",
      "stats": "After a blast, you can fill the empty spaces from below. The remaining symbols are pushed up.",
      "note": "Lets empty Blast gaps refill from bottom upward.",
      "href": "/games/slotbound/wiki/cores?q=Updraft%20Feather"
    },
    {
      "name": "Spore Shroom",
      "rarity": "Uncommon",
      "tier": "T2",
      "group": "Blast Helpers",
      "trigger": "On Blast",
      "unlock": "Meta Tree (Cost 22)",
      "icon": "/images/games/slotbound/icons/png-fa56c6db82f0e062f0559204.webp",
      "stats": "On the next spin of this wave, each slot has a 40% chance to show the type you blasted.",
      "note": "Next spin gives 40% chance per cell to roll the symbol type you just blasted—pairs with Burstberry & Achievements!",
      "href": "/games/slotbound/wiki/cores?q=Spore%20Shroom"
    },
    {
      "name": "Arsonist's Lighter",
      "rarity": "Rare",
      "tier": "T2",
      "group": "Blast Helpers",
      "trigger": "On Blast",
      "unlock": "Meta Tree (Cost 50)",
      "icon": "/images/games/slotbound/icons/png-e26f6e45e2694e50d4eddee4.webp",
      "stats": "When blasting, you can pick 1 more symbol to blow up along with it.",
      "note": "Lets you blast 1 additional symbol type simultaneously—key for 6+ cell clears.",
      "href": "/games/slotbound/wiki/cores?q=Arsonist's%20Lighter"
    },
    {
      "name": "Powder Keg",
      "rarity": "Rare",
      "tier": "T1",
      "group": "Blast Helpers",
      "trigger": "1/wave",
      "unlock": "Meta Tree (Cost 55)",
      "icon": "/images/games/slotbound/icons/png-eb4d764f722088439bdf3913.webp",
      "stats": "Each wave, a powder keg lands on 1 random cell. With 3+ of its symbol, blast them without a blast charge.",
      "note": "Triggers a free charge-less Blast whenever the keg symbol lands 3+ times on board.",
      "href": "/games/slotbound/wiki/cores?q=Powder%20Keg"
    },
    {
      "name": "Burstberry",
      "rarity": "Legendary",
      "tier": "T0",
      "group": "Blast Helpers",
      "trigger": "5+ matching symbols",
      "unlock": "Meta Tree (Cost 150)",
      "icon": "/images/games/slotbound/icons/png-f1e2636fdebef902afca4cf4.webp",
      "stats": "With 5 or more matching symbols on the board, blast them all to summon 2 of that unit. Uses no blast charge.",
      "note": "Detonates 5+ matching symbols charge-free to summon 2 copies—king of Blast Machine burst setups.",
      "href": "/games/slotbound/wiki/cores?q=Burstberry"
    }
  ],
  "imprints": [
    {
      "name": "Amplify (Skill)",
      "category": "Buff",
      "subtitle": "Area Increase",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-6a0b2454e04a476bb0d5aaa4.webp",
      "scaling": "Lv.1: Skill size +30% → Lv.5: Skill size +50%",
      "note": "+30%→+50% skill AoE size—widens High Priest heals, Magic storms, and Undine waves.",
      "href": "/games/slotbound/wiki/imprints?q=Amplify%20(Skill)"
    },
    {
      "name": "Bash",
      "category": "Buff",
      "subtitle": "Stun",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-a0b9567614dfcd08f4b19447.webp",
      "scaling": "Lv.1: 18% chance on attack: stun target for 0.5s → Lv.5: 18% chance on attack: stun target for 1.3s",
      "note": "18% chance to stun for 0.5s→1.3s—useful interrupt filler.",
      "href": "/games/slotbound/wiki/imprints?q=Bash"
    },
    {
      "name": "Blind",
      "category": "Buff",
      "subtitle": "Blind",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-467531db5c24bd474ea93661.webp",
      "scaling": "Lv.1: 16% chance on attack: blind target for 0.4s (attacks miss) → Lv.5: 16% chance on attack: blind target for 1.3s (attacks miss)",
      "note": "16% chance to blind for 0.4s→1.3s—too RNG compared to Fortify or Chill.",
      "href": "/games/slotbound/wiki/imprints?q=Blind"
    },
    {
      "name": "Block",
      "category": "Buff",
      "subtitle": "Block",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-b6c4ab66750d07ee767ce1dc.webp",
      "scaling": "Lv.1: 15% chance to block incoming attacks → Lv.5: 30% chance to block incoming attacks",
      "note": "15%→30% incoming attack block rate—solid layered defense alongside Fortify.",
      "href": "/games/slotbound/wiki/imprints?q=Block"
    },
    {
      "name": "Buildup",
      "category": "Buff",
      "subtitle": "Strike Boost",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-da5f57417633c5b9f5d6d55a.webp",
      "scaling": "Lv.1: After a basic attack, the next basic attack is empowered by ATK +25%. → Lv.5: After a basic attack, the next basic attack is empowered by ATK +80%.",
      "note": "Alternates empowering next basic by +25%→+80%—weaker than Volley/Relentless overall.",
      "href": "/games/slotbound/wiki/imprints?q=Buildup"
    },
    {
      "name": "Chain",
      "category": "Spawn",
      "subtitle": "Chain Hit",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-b20c3c8a54d4d67ccf0ca322.webp",
      "scaling": "Lv.1: On hit, damage chains once to the nearest other enemy. → Lv.5: On hit, damage chains 5 times, each time to the nearest other enemy.",
      "note": "Chains basic hits to 1→5 nearby targets—helps single-target carries clear fodder.",
      "href": "/games/slotbound/wiki/imprints?q=Chain"
    },
    {
      "name": "Chill",
      "category": "Buff",
      "subtitle": "Slow",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-1ec37cd243dde489d79ca9dd.webp",
      "scaling": "Lv.1: On attack: reduces the target's ASPD and Move Speed by 25% for 2s (half against bosses). → Lv.5: On attack: reduces the target's ASPD and Move Speed by 45% for 2s (half against bosses).",
      "note": "Reduces enemy ASPD & Move Speed by 25%→45% for 2s (half vs bosses)—protects frontlines cleanly.",
      "href": "/games/slotbound/wiki/imprints?q=Chill"
    },
    {
      "name": "Colossus",
      "category": "Spawn",
      "subtitle": "Colossus",
      "tier": "T0",
      "icon": "/images/games/slotbound/icons/png-0786214e842e453f5cbc19e2.webp",
      "scaling": "Lv.1: Summon a Colossus (200% of this unit's HP, 40% of this unit's ATK) → Lv.5: Summon a Colossus (400% of this unit's HP, 90% of this unit's ATK). After knocking enemies back, the Colossus stuns them for 0.8s",
      "note": "Summons a massive frontline Colossus (up to 400% HP / 90% ATK); Lv.3+ adds 0.8s knockback stun.",
      "href": "/games/slotbound/wiki/imprints?q=Colossus"
    },
    {
      "name": "Earthquake",
      "category": "Body",
      "subtitle": "AoE Stun",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-093c332c8398d3b1b6c05d81.webp",
      "scaling": "Lv.1: Attacks have a 12% chance to deal 100% ATK damage to all enemies on the battlefield and stun them. → Lv.5: Attacks have a 12% chance to deal 180% ATK damage to all enemies on the battlefield and stun them.",
      "note": "12% chance on attack to hit ALL battlefield enemies for 100%→180% ATK + stun.",
      "href": "/games/slotbound/wiki/imprints?q=Earthquake"
    },
    {
      "name": "Enlarge",
      "category": "Buff",
      "subtitle": "Giant Form",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-128fe70f7ad0db0fa103e17f.webp",
      "scaling": "Lv.1: When hit: 15% chance to become Giant for 3s, gaining +30% max HP and +25% ATK. → Lv.5: When hit: 15% chance to become Giant for 5s, gaining +40% max HP and +35% ATK.",
      "note": "15% when hit to gain +30%→+40% HP & +25%→+35% ATK for 3s→5s—unreliable uptime.",
      "href": "/games/slotbound/wiki/imprints?q=Enlarge"
    },
    {
      "name": "Execute",
      "category": "Buff",
      "subtitle": "Execute",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-e96dc3194ff28909b6486010.webp",
      "scaling": "Lv.1: On hit, instantly kills enemies at 10% HP or less. → Lv.5: On hit, instantly kills enemies at 18% HP or less.",
      "note": "Instantly executes non-boss/regular targets at ≤10%→18% HP—cuts through fat late-game HP sponges.",
      "href": "/games/slotbound/wiki/imprints?q=Execute"
    },
    {
      "name": "Fear",
      "category": "Body",
      "subtitle": "Panic",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-8cb643ca7232464af7a2a123.webp",
      "scaling": "Lv.1: Hits have a 15% chance to make the target flee in fear for 0.8s. → Lv.5: Hits have a 25% chance to make the target flee in fear for 1.2s.",
      "note": "15%→25% Fear forces targets to flee (can pull mobs out of AoE/melee range).",
      "href": "/games/slotbound/wiki/imprints?q=Fear"
    },
    {
      "name": "Fortify",
      "category": "Buff",
      "subtitle": "DMG Reduce",
      "tier": "T0",
      "icon": "/images/games/slotbound/icons/png-66eaa090bfa40f4e4702b115.webp",
      "scaling": "Lv.1: DMG taken -15% → Lv.5: DMG taken -34%",
      "note": "Universal 15%→34% damage reduction. Mandatory tank/Endless mitigation anchor.",
      "href": "/games/slotbound/wiki/imprints?q=Fortify"
    },
    {
      "name": "Knockback",
      "category": "Body",
      "subtitle": "Knockback",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-60e7c87e7f638f3f34ee0c71.webp",
      "scaling": "Lv.1: 18% chance on attack: slightly knock back target → Lv.5: 18% chance on attack: launch target far away",
      "note": "18% knockback pushes frontline threats away—sometimes disrupts tight cleave clumps.",
      "href": "/games/slotbound/wiki/imprints?q=Knockback"
    },
    {
      "name": "Lifesteal",
      "category": "Buff",
      "subtitle": "Lifesteal",
      "tier": "T0",
      "icon": "/images/games/slotbound/icons/png-95f87a16d0d61e7a3844e2f4.webp",
      "scaling": "Lv.1: Recover 4% of dmg dealt as HP → Lv.5: Recover 12% of dmg dealt as HP",
      "note": "4%→12% universal damage lifesteal—keeps hyper-carries alive vs thorn/reflect elites.",
      "href": "/games/slotbound/wiki/imprints?q=Lifesteal"
    },
    {
      "name": "Majesty",
      "category": "Debuff",
      "subtitle": "Debuff Foes",
      "tier": "T0",
      "icon": "/images/games/slotbound/icons/png-528ae011faececa9dbb7a36d.webp",
      "scaling": "Lv.1: Presence: all enemies -12% ATK, -15% Max HP → Lv.5: Presence: all enemies -42% ATK, -45% Max HP",
      "note": "Global aura (-12%→-42% enemy ATK & -15%→-45% enemy Max HP)—scales exponentially into deep Endless.",
      "href": "/games/slotbound/wiki/imprints?q=Majesty"
    },
    {
      "name": "Meteor",
      "category": "Spawn",
      "subtitle": "Cataclysm",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-5ea19aa232dbb2231c9d595e.webp",
      "scaling": "Lv.1: Basic attacks have a 10% chance to call down a meteor, dealing 180% ATK damage to each of up to 3 nearby enemies. Higher maximum HP increases the meteor size and blast radius. → Lv.5: Basic attacks have a 10% chance to call down a meteor, dealing 300% ATK damage to each of up to 3 nearby enemies. Higher maximum HP increases the meteor size and blast radius.",
      "note": "10% basic chance for HP-scaled 180%→300% meteor—gimmicky low proc rate.",
      "href": "/games/slotbound/wiki/imprints?q=Meteor"
    },
    {
      "name": "Overdrive",
      "category": "Buff",
      "subtitle": "Kill Boost",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-6f7df75973f6544c49d3a7df.webp",
      "scaling": "Lv.1: After defeating an enemy, the next basic attack is empowered by ATK +100%. → Lv.5: After defeating an enemy, the next basic attack is empowered by ATK +300%.",
      "note": "Kills empower next basic by +100%→+300% ATK—snappy sweep pacing.",
      "href": "/games/slotbound/wiki/imprints?q=Overdrive"
    },
    {
      "name": "Overlord",
      "category": "Spawn",
      "subtitle": "Shadow Lord",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-d8a6d165940a9288fbf2698b.webp",
      "scaling": "Lv.1: Turn up to 2 enemies this unit slays into followers. Boss followers stay only until the next boss fight. → Lv.5: Turn up to 4 enemies this unit slays into followers with +50% HP and ATK. Boss followers get no bonus and stay only until the next boss fight.",
      "note": "Converts 2→4 slain enemies into followers (+50% HP/ATK at Lv.5; Boss followers last until next boss).",
      "href": "/games/slotbound/wiki/imprints?q=Overlord"
    },
    {
      "name": "Pierce",
      "category": "Buff",
      "subtitle": "Piercing Hit",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-160ecfc4cfe38ce5997a5213.webp",
      "scaling": "Lv.1: Basic attacks pierce up to 1 additional target, dealing ATK 25% damage. → Lv.5: Basic attacks pierce up to 3 additional targets, dealing ATK 35% damage.",
      "note": "Basics pierce 1→3 extra targets (25%→35% ATK in live v1.0.4 data; draft mistakenly wrote 45%).",
      "href": "/games/slotbound/wiki/imprints?q=Pierce"
    },
    {
      "name": "Poison",
      "category": "Buff",
      "subtitle": "Poison",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-629cb0b2bb27b302cc056a7e.webp",
      "scaling": "Lv.1: 25% chance on attack: poison the target for 2s, dealing 1.2% of its max HP every 0.5s → Lv.5: 25% chance on attack: poison the target for 5s, dealing 2% of its max HP every 0.5s",
      "note": "25% chance to deal 1.2%→2% target max HP per 0.5s—decent vs high-HP non-bosses, countered by Endless Ash Host (-40% DoT).",
      "href": "/games/slotbound/wiki/imprints?q=Poison"
    },
    {
      "name": "Relentless",
      "category": "Buff",
      "subtitle": "Combo Speed",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-a8db3dd10788acd100c7e273.webp",
      "scaling": "Lv.1: Gain ASPD +4% per consecutive attack (max 4 stacks) → Lv.5: Gain ASPD +6% per consecutive attack (max 6 stacks)",
      "note": "Consecutive strikes stack +4%×4 to +6%×6 ASPD—great sustain DPS on fast carries.",
      "href": "/games/slotbound/wiki/imprints?q=Relentless"
    },
    {
      "name": "Revival",
      "category": "Buff",
      "subtitle": "Revive",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-0d26f799d0296cc2957ccaa0.webp",
      "scaling": "Lv.1: Revive once at 40% HP with +20% ATK for 8s → Lv.5: Revive once at 80% HP with +40% ATK for 16s",
      "note": "Single revive at 40%→80% HP with +20%→+40% ATK for 8s→16s—crucial mistake/burst insurance.",
      "href": "/games/slotbound/wiki/imprints?q=Revival"
    },
    {
      "name": "Ruin",
      "category": "Buff",
      "subtitle": "DoT Aura",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-e3f248ead0951b898ed4ef44.webp",
      "scaling": "Lv.1: Presence: all enemies take 6% ATK as DoT/sec → Lv.5: Presence: all enemies take 20% ATK as DoT/sec",
      "note": "Global 6%→20% ATK/sec DoT aura shuts down Regenerate enemies—avoid feeding vs Endless Ash Host (-40% DoT taken).",
      "href": "/games/slotbound/wiki/imprints?q=Ruin"
    },
    {
      "name": "Self-Destruct",
      "category": "Body",
      "subtitle": "Explosion",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-c077016e1a2505f548ad36bb.webp",
      "scaling": "Lv.1: On death, explodes, dealing 60% of its max HP to each nearby enemy and stunning them for 1s. → Lv.5: On death, explodes, dealing 100% of its max HP to each nearby enemy and stunning them for 1s.",
      "note": "60%→100% max HP explosion + 1s stun on death—waste on main units; only for sacrifice fodder.",
      "href": "/games/slotbound/wiki/imprints?q=Self-Destruct"
    },
    {
      "name": "Shadow Clone",
      "category": "Spawn",
      "subtitle": "Clone",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-9389f5bb045faefcb0ff4f53.webp",
      "scaling": "Lv.1: Summon a clone (55% of this unit's HP, 70% of its ATK) to fight alongside it for 8s. A new clone appears 2s after the last one is gone. → Lv.5: Summon a clone (75% of this unit's HP, 90% of its ATK) to fight alongside it for 8s. A new clone appears 2s after the last one is gone.",
      "note": "Maintains a clone inheriting 55%→75% HP and 70%→90% ATK (respawns every 2s)—strong Undead/swarm soak.",
      "href": "/games/slotbound/wiki/imprints?q=Shadow%20Clone"
    },
    {
      "name": "Shrink",
      "category": "Debuff",
      "subtitle": "Weaken",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-6cc3414f31330ea32fd56b42.webp",
      "scaling": "Lv.1: On basic attack, has a 10% chance to shrink the enemy for 3 seconds. Shrunk enemies have ATK -20%, and their ASPD becomes slower than this unit's. → Lv.5: On basic attack, has a 20% chance to shrink the enemy for 3 seconds. Shrunk enemies have ATK -40%, and their ASPD becomes slower than this unit's.",
      "note": "10%→20% chance to shrink (-20%→-40% ATK)—redundant when running Titan.",
      "href": "/games/slotbound/wiki/imprints?q=Shrink"
    },
    {
      "name": "Skyward Strike",
      "category": "Body",
      "subtitle": "Launch",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-c642bd32e097036a3dc9a12c.webp",
      "scaling": "Lv.1: Hits have a 12% chance to launch the enemy into the air for 0.8s. When it lands, nearby enemies take 110% ATK damage. → Lv.5: Hits have a 12% chance to launch the enemy into the air for 1.2s. When it lands, nearby enemies take 200% ATK damage.",
      "note": "12% launch (0.8s→1.2s) plus 110%→200% landing splash.",
      "href": "/games/slotbound/wiki/imprints?q=Skyward%20Strike"
    },
    {
      "name": "Soul Split",
      "category": "Spawn",
      "subtitle": "Soul Split",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-298ca3cc0f2b2477446a34e6.webp",
      "scaling": "Lv.1: Basic attack hits pull the enemy's soul out of its body for 3s. Damage dealt to the soul is also dealt to the body. → Lv.5: Basic attack hits pull the enemy's soul out of its body for 5s. Damage dealt to the soul is also dealt to the body.",
      "note": "Pulls enemy soul for 3s→5s so hits echo onto the main body.",
      "href": "/games/slotbound/wiki/imprints?q=Soul%20Split"
    },
    {
      "name": "Timeless",
      "category": "Buff",
      "subtitle": "Time Stop",
      "tier": "T0",
      "icon": "/images/games/slotbound/icons/png-1016a2c53edd20c5d6929ecf.webp",
      "scaling": "Lv.1: 8% chance on attack: stop time for 3s → Lv.5: 18% chance on attack: stop time for 6s",
      "note": "8%→18% chance on attack to Freeze Time for 3s→6s—premier high-ASPD Endless crowd control.",
      "href": "/games/slotbound/wiki/imprints?q=Timeless"
    },
    {
      "name": "Transfer",
      "category": "Buff",
      "subtitle": "Spread",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-d762720e5341c554d2eedb46.webp",
      "scaling": "Lv.1: On attack, 30% of the damage dealt spreads to 1 other nearby enemy. → Lv.5: On attack, 30% of the damage dealt spreads to 3 other nearby enemies.",
      "note": "Spreads 30% attack damage to 1→3 nearby foes for supplementary cleave.",
      "href": "/games/slotbound/wiki/imprints?q=Transfer"
    },
    {
      "name": "Undying Soul",
      "category": "Buff",
      "subtitle": "Soul",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-1927f5436086ed9bd9e483f1.webp",
      "scaling": "Lv.1: On death: remain in battle as a Soul (40% ATK) → Lv.5: On death: remain in battle as a Soul (80% ATK)",
      "note": "Fights after death as a 40%→80% ATK ghost—niche sacrifice setups only.",
      "href": "/games/slotbound/wiki/imprints?q=Undying%20Soul"
    },
    {
      "name": "Volley",
      "category": "Spawn",
      "subtitle": "Extra Strike",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-85cd8ca207a8a135d49c051b.webp",
      "scaling": "Lv.1: Every 3rd basic attack immediately strikes the same target again for ATK 40% damage. → Lv.5: Every 3rd basic attack immediately strikes the same target again for ATK 130% damage.",
      "note": "Every 3rd basic fires an instant 40%→130% extra hit—boosts total DPS & breaks multi-hit shields.",
      "href": "/games/slotbound/wiki/imprints?q=Volley"
    }
  ],
  "traits": [
    {
      "name": "Battle Instinct",
      "rarity": "Common",
      "source": "Spawn",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-2ec9327b2d41f8b4f2caeff6.webp",
      "stats": "ATK +6~10%",
      "note": "+6%–10% flat ATK—rock-solid Common roll.",
      "href": "/games/slotbound/wiki/traits?q=Battle%20Instinct"
    },
    {
      "name": "Survival Instinct",
      "rarity": "Common",
      "source": "Spawn",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-59409e55f53bab3ca04b15d3.webp",
      "stats": "HP +8~12%",
      "note": "+8%–12% flat max HP—solid Common tank/absorber roll.",
      "href": "/games/slotbound/wiki/traits?q=Survival%20Instinct"
    },
    {
      "name": "Reflexes",
      "rarity": "Common",
      "source": "Spawn",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-9834add56759215ac04a592d.webp",
      "stats": "ASPD +4~8%",
      "note": "+4%–8% ASPD—accelerates Imprints like Timeless, Volley, and Passive procs.",
      "href": "/games/slotbound/wiki/traits?q=Reflexes"
    },
    {
      "name": "Opening Strike",
      "rarity": "Common",
      "source": "Both",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-81f7c531cabbf0a08831a9ad.webp",
      "stats": "First attack ATK +60~120%",
      "note": "+60%–120% only on the very first basic attack of battle.",
      "href": "/games/slotbound/wiki/traits?q=Opening%20Strike"
    },
    {
      "name": "Finishing Blow",
      "rarity": "Common",
      "source": "Both",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-3ad38421e331fa0de7ad2c1b.webp",
      "stats": "Damage to the last remaining enemy: ATK +12~24%",
      "note": "+12%–24% only against the final surviving enemy.",
      "href": "/games/slotbound/wiki/traits?q=Finishing%20Blow"
    },
    {
      "name": "Kill Haste",
      "rarity": "Rare",
      "source": "Both",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-29da42ac7cce644d435d8115.webp",
      "stats": "On kill: ASPD +15~35% for 5s",
      "note": "+15%–35% ASPD for 5s on kill—smooth wave-clear tempo.",
      "href": "/games/slotbound/wiki/traits?q=Kill%20Haste"
    },
    {
      "name": "Undying",
      "rarity": "Common",
      "source": "Both",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-08786d20c3bdb89911cc850a.webp",
      "stats": "On death: survive once for 1s at 1 HP",
      "note": "Fixed Lv.1: survives once for 1s at 1 HP—negligible outside ultra-close duels.",
      "href": "/games/slotbound/wiki/traits?q=Undying"
    },
    {
      "name": "Frenzy",
      "rarity": "Rare",
      "source": "Both",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-52a4c8329ecbb05bc5ca6df8.webp",
      "stats": "ATK +18~32% / Damage Taken +10~18%",
      "note": "+18%–32% ATK vs +10%–18% Damage Taken—glass cannon tradeoff for safe backlines.",
      "href": "/games/slotbound/wiki/traits?q=Frenzy"
    },
    {
      "name": "Blood Feud",
      "rarity": "Rare",
      "source": "Both",
      "tier": "T0",
      "icon": "/images/games/slotbound/icons/png-13a22fc4000fa3efde496442.webp",
      "stats": "Missing HP grants up to ATK +25~45%",
      "note": "Up to +25%–45% ATK from missing HP—massive melee bruiser/Berserker scaling.",
      "href": "/games/slotbound/wiki/traits?q=Blood%20Feud"
    },
    {
      "name": "Battle Fervor",
      "rarity": "Rare",
      "source": "Both",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-8ac88e59a58d2928e86c2a19.webp",
      "stats": "Every 2s after battle starts: ATK +3~7% (max 5 stacks)",
      "note": "+3%–7% ATK every 2s (5 stacks, up to +35%)—great boss & Endurance scaling.",
      "href": "/games/slotbound/wiki/traits?q=Battle%20Fervor"
    },
    {
      "name": "Bloodbath",
      "rarity": "Rare",
      "source": "Both",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-7d255b45903547194b03df1e.webp",
      "stats": "ATK +4~8% per fallen ally",
      "note": "+4%–8% ATK per fallen ally (Meta Tree unlock)—explosive inside Lich Lord & summon armies.",
      "href": "/games/slotbound/wiki/traits?q=Bloodbath"
    },
    {
      "name": "Lunchbox",
      "rarity": "Common",
      "source": "Spawn",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-610dc5e45d0d8947585af623.webp",
      "stats": "When this unit is absorbed: Absorb LV +1~5",
      "note": "Absorb fodder Trait: grants +1–5 extra Absorb LV when fed to a carry—NEVER keep as active combatant.",
      "href": "/games/slotbound/wiki/traits?q=Lunchbox"
    },
    {
      "name": "Golden Egg",
      "rarity": "Common",
      "source": "Spawn",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-472bcdd7f39de21d01547c91.webp",
      "stats": "When this unit is absorbed: Essence +1~5",
      "note": "Absorb fodder Trait: grants +1–5 Essence when absorbed—feed immediately to carry.",
      "href": "/games/slotbound/wiki/traits?q=Golden%20Egg"
    },
    {
      "name": "Concentration",
      "rarity": "Legendary",
      "source": "Promotion",
      "tier": "T0",
      "icon": "/images/games/slotbound/icons/png-950430cba3fb77d7d01b4bc9.webp",
      "stats": "This unit does not count toward the maximum unit capacity.",
      "note": "Fixed Lv.1: unit occupies 0 deployment slots! Unconditional endgame population cheat.",
      "href": "/games/slotbound/wiki/traits?q=Concentration"
    },
    {
      "name": "Combat Shift",
      "rarity": "Legendary",
      "source": "Promotion",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-db46be0a0f035cb0e382d7ff.webp",
      "stats": "Above 50% HP: ATK +20%. At 50% HP or below: Damage Taken -20%",
      "note": "Fixed Lv.1: +20% ATK above 50% HP, -20% Damage Taken at/below 50% HP. Versatile S-tier all-rounder.",
      "href": "/games/slotbound/wiki/traits?q=Combat%20Shift"
    },
    {
      "name": "Kill Recovery",
      "rarity": "Rare",
      "source": "Both",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-9b153dc6ca7b3de86ac172dd.webp",
      "stats": "On kill, restore 4~8% of max HP. Up to 3 times per battle",
      "note": "Heals 4%–8% max HP on kill (max 3/battle)—light sustain supplement.",
      "href": "/games/slotbound/wiki/traits?q=Kill%20Recovery"
    },
    {
      "name": "Lone Wolf",
      "rarity": "Rare",
      "source": "Promotion",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-d24945e08404a4593b499e87.webp",
      "stats": "If there are no other allies of the same class: ATK +8~16%, damage taken -3~7%",
      "note": "+8%–16% ATK & -3%–7% damage taken with zero same-class allies—fits Rainbow comps.",
      "href": "/games/slotbound/wiki/traits?q=Lone%20Wolf"
    },
    {
      "name": "Growth Acceleration",
      "rarity": "Common",
      "source": "Spawn",
      "tier": "T3",
      "icon": "/images/games/slotbound/icons/png-1256993bf649e16b37ce9983.webp",
      "stats": "When this unit is absorbed: Gold +50~250",
      "note": "Absorb fodder Trait: grants +50–250 Gold when absorbed—feed immediately to carry.",
      "href": "/games/slotbound/wiki/traits?q=Growth%20Acceleration"
    },
    {
      "name": "Base Guardian",
      "rarity": "Rare",
      "source": "Promotion",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-ecd9f579196aef5228ea494d.webp",
      "stats": "Prioritize enemies near the base and deal ATK +15~35% damage to that enemy",
      "note": "Prioritizes base-adjacent leaks for +15%–35% ATK—anti-rush backstop.",
      "href": "/games/slotbound/wiki/traits?q=Base%20Guardian"
    },
    {
      "name": "Rear Guard",
      "rarity": "Legendary",
      "source": "Both",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-a8363043cab2299b4dbad442.webp",
      "stats": "ATK +30~50% in Judgment Wave",
      "note": "+30%–50% ATK exclusively in Judgment Waves (5/15/25)—anti-spike insurance.",
      "href": "/games/slotbound/wiki/traits?q=Rear%20Guard"
    },
    {
      "name": "Solitude",
      "rarity": "Legendary",
      "source": "Both",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-77812394e5db6d7b80d90c33.webp",
      "stats": "ATK +30~50% in Boss Wave",
      "note": "+30%–50% ATK exclusively in Boss Waves (10/20/30)—huge vs Wave 30 blockers.",
      "href": "/games/slotbound/wiki/traits?q=Solitude"
    },
    {
      "name": "Skill Acceleration",
      "rarity": "Rare",
      "source": "Promotion",
      "tier": "T0",
      "icon": "/images/games/slotbound/icons/png-0df09b95e648a79b0d50719b.webp",
      "stats": "Active skill cooldown -8~16%",
      "note": "-8% to -16% active skill cooldown—S-tier on healers, controllers, and Archmage/Dominion.",
      "href": "/games/slotbound/wiki/traits?q=Skill%20Acceleration"
    },
    {
      "name": "Calculated Luck",
      "rarity": "Rare",
      "source": "Spawn",
      "tier": "T0",
      "icon": "/images/games/slotbound/icons/png-77b84ed26caf786ca81be923.webp",
      "stats": "Every 2 nudges or blasts that create a new winning line grant ATK +1%.",
      "note": "Fixed Lv.1: +1% ATK per 2 Nudge/Blast line wins—infinite scaling across Campaign & Endless.",
      "href": "/games/slotbound/wiki/traits?q=Calculated%20Luck"
    },
    {
      "name": "Combat Experience",
      "rarity": "Common",
      "source": "Spawn",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-7ef8bbaaa491e39ad616850e.webp",
      "stats": "Every 10 enemies killed: basic attack damage +1%.",
      "note": "Fixed Lv.1: +1% basic attack damage every 10 kills—snowballs fast in Campaign & Endless.",
      "href": "/games/slotbound/wiki/traits?q=Combat%20Experience"
    },
    {
      "name": "Predatory Instinct",
      "rarity": "Rare",
      "source": "Both",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-8e8b1f606b12f171a7508004.webp",
      "stats": "Basic attacks prioritize the attackable enemy with the lowest current HP.",
      "note": "Fixed Lv.1: targets lowest-HP attackable enemy—cleans up wounded priority targets cleanly.",
      "href": "/games/slotbound/wiki/traits?q=Predatory%20Instinct"
    },
    {
      "name": "Versatile",
      "rarity": "Legendary",
      "source": "Promotion",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-ab91c1e02c41a3dd676623d5.webp",
      "stats": "Receives the effects of every class's basic training manuals you own, regardless of its own class.",
      "note": "Fixed Lv.1: absorbs ALL owned basic class Training Manuals regardless of unit class!",
      "href": "/games/slotbound/wiki/traits?q=Versatile"
    },
    {
      "name": "Opportunity Strikes",
      "rarity": "Common",
      "source": "Both",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-6bbefbc90e358d12ce51d1e3.webp",
      "stats": "Basic attack damage +15~35% against debuffed enemies.",
      "note": "+15%–35% basic damage against debuffed targets—pairs with Chill/Bleed/Silence.",
      "href": "/games/slotbound/wiki/traits?q=Opportunity%20Strikes"
    },
    {
      "name": "Rapid Strikes",
      "rarity": "Rare",
      "source": "Promotion",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-66b03efc355ec8db3e60bbcc.webp",
      "stats": "ASPD +40%. ATK -30%.",
      "note": "Fixed Lv.1: +40% ASPD, -30% ATK—strictly for on-hit Imprint procs (Timeless/Volley/Poison).",
      "href": "/games/slotbound/wiki/traits?q=Rapid%20Strikes"
    },
    {
      "name": "Anchored Stance",
      "rarity": "Rare",
      "source": "Promotion",
      "tier": "T2",
      "icon": "/images/games/slotbound/icons/png-3bf21c83f1efacf87628676d.webp",
      "stats": "Cannot move voluntarily. Range +40, ATK +15%.",
      "note": "Fixed Lv.1: immobile but +40 Range & +15% ATK (Meta Tree unlock)—ideal for backline snipers/Mages.",
      "href": "/games/slotbound/wiki/traits?q=Anchored%20Stance"
    },
    {
      "name": "Chain Casting",
      "rarity": "Rare",
      "source": "Promotion",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-cc2f59ef87b7b4767e43921f.webp",
      "stats": "Kills with an attack skill reduce its remaining cooldown by 15~35%. Once per cast.",
      "note": "Skill kills refund 15%–35% cooldown once per cast—keeps wave-clear nukers cycling fast.",
      "href": "/games/slotbound/wiki/traits?q=Chain%20Casting"
    },
    {
      "name": "Bounty",
      "rarity": "Common",
      "source": "Both",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-27c5e8f0ae6f7c2ebd10eece.webp",
      "stats": "Gain Gold +5~9 for each enemy killed.",
      "note": "+5–9 Gold per enemy kill—strong early/mid economy snowball.",
      "href": "/games/slotbound/wiki/traits?q=Bounty"
    },
    {
      "name": "Heavyweight",
      "rarity": "Rare",
      "source": "Promotion",
      "tier": "T1",
      "icon": "/images/games/slotbound/icons/png-5f7b6b6d16230101a47d9f4b.webp",
      "stats": "Occupies 2 unit slots. HP +50%, ATK +35%.",
      "note": "Fixed Lv.1: occupies 2 capacity slots for +50% HP & +35% ATK—compresses power when slots exceed good units.",
      "href": "/games/slotbound/wiki/traits?q=Heavyweight"
    }
  ]
} as const;
