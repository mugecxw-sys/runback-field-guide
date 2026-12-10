// Generated & verified from public/data/slotbound-units-1.0.4.json, skills, and catalog=10 awakening-effects (Steam Build 27012123)
export interface UnitPromotionBranch {
  t2Name: string;
  t2Icon: string;
  t2Stats: string;
  t2Skill: string;
  t3Name: string;
  t3Icon: string;
  t3Stats: string;
  faction: string;
  skillName: string;
  skillMeta: string;
  skillSummary: string;
  skillHref: string;
  role: string;
  verdict: string;
}

export interface UnitPromotionLine {
  baseName: string;
  classKey: string;
  classLabel: string;
  rarity: string;
  baseIcon: string;
  baseStats: string;
  branchA: UnitPromotionBranch;
  branchB: UnitPromotionBranch;
  comparison: string;
  disambiguation: string | null;
}

export interface AwakeningPickEntry {
  code: string;
  name: string;
  summary: string;
}

export interface SignatureAwakeningGroup {
  target: string;
  codes: string[];
  tier: string;
  why: string;
  effects: AwakeningPickEntry[];
}

export interface ClassAwakeningTierGroup {
  classKey: string;
  classLabel: string;
  t0: AwakeningPickEntry[];
  t1: AwakeningPickEntry[];
  caution: AwakeningPickEntry[];
  note: string;
}

export interface FullAwakeningEntry {
  code: string;
  classKey: string;
  name: string;
  kind: string;
  summary: string;
  href: string;
}

export const slotboundUnitsGuideData = {
  "thresholdTiers": [
    {
      "rarity": "Normal",
      "lv2": "LV 5",
      "lv3": "LV 12",
      "growth": "2.2× / 4.8×",
      "imprints": "1 Slot"
    },
    {
      "rarity": "Advanced",
      "lv2": "LV 6",
      "lv3": "LV 14",
      "growth": "2.7× / 6.0×",
      "imprints": "2 Slots"
    },
    {
      "rarity": "Rare / Special",
      "lv2": "LV 8",
      "lv3": "LV 18",
      "growth": "3.1× / 7.2×",
      "imprints": "3 Slots"
    },
    {
      "rarity": "Legendary",
      "lv2": "LV 10",
      "lv3": "LV 20",
      "growth": "3.6× / 9.5×",
      "imprints": "4 Slots"
    },
    {
      "rarity": "Prism",
      "lv2": "LV 16",
      "lv3": "LV 28",
      "growth": "4.2× / 12.8×",
      "imprints": "5 Slots"
    }
  ],
  "awakeningMilestones": [
    {
      "slot": "Slot 1",
      "req": "3★ Max Promotion + Absorb LV 30"
    },
    {
      "slot": "Slot 2",
      "req": "3★ Max Promotion + Absorb LV 60"
    },
    {
      "slot": "Slot 3",
      "req": "3★ Max Promotion + Absorb LV 100"
    },
    {
      "slot": "Slot 4",
      "req": "3★ Max Promotion + Absorb LV 160"
    },
    {
      "slot": "Slot 5",
      "req": "3★ Max Promotion + Absorb LV 250"
    }
  ],
  "classes": [
    {
      "id": "warrior",
      "label": "Warrior (W)",
      "weight": "20%",
      "note": "25 Units · 5 Lines · High-frequency frontline tanks, shields, and cleave bruisers.",
      "unitCount": 25
    },
    {
      "id": "archer",
      "label": "Archer (A)",
      "weight": "20%",
      "note": "25 Units · 5 Lines · High-frequency multi-shot wave clear, snipers, and Celestial revive.",
      "unitCount": 25
    },
    {
      "id": "spear",
      "label": "Spear (S)",
      "weight": "20%",
      "note": "25 Units · 5 Lines · Taunt shields, bleed carries, hooks, and long-reach piercers.",
      "unitCount": 25
    },
    {
      "id": "mage",
      "label": "Mage (M)",
      "weight": "15%",
      "note": "25 Units · 5 Lines · Best squad heals, debuff cleanses, multi-beam nukes, and undead swarms.",
      "unitCount": 25
    },
    {
      "id": "cavalry",
      "label": "Cavalry (H)",
      "weight": "15%",
      "note": "25 Units · 5 Lines · Full-squad ASPD auras, wooden cages, and 2v1 Chrono rifts.",
      "unitCount": 25
    },
    {
      "id": "duelist",
      "label": "Duelist (D)",
      "weight": "10%",
      "note": "25 Units · 5 Lines · Hardest 10% symbol weight, but hosts top endgame nukes, silence, and Titan shrink.",
      "unitCount": 25
    },
    {
      "id": "jester",
      "label": "Jester (J)",
      "weight": "Special",
      "note": "5 Units · 1 Line · Special Stone (15%) or Jester Cores; Charm control or -2s squad cooldown ferrets.",
      "unitCount": 5
    }
  ],
  "unitLines": [
    {
      "baseName": "Warrior",
      "classKey": "warrior",
      "classLabel": "Warrior (W)",
      "rarity": "Normal",
      "baseIcon": "/images/games/slotbound/icons/png-3a3ddd8431ab050d62a96940.webp",
      "baseStats": "HP 70 · ATK 9 · ASPD 30 · Range 50",
      "branchA": {
        "t2Name": "Soldier",
        "t2Icon": "/images/games/slotbound/icons/png-acac0ba6e8db8711848a99e8.webp",
        "t2Stats": "HP 120 · ATK 15 · ASPD 32 · Range 50",
        "t2Skill": "Guard Stance",
        "t3Name": "Knight",
        "t3Icon": "/images/games/slotbound/icons/png-fdac292edd835a80a0674067.webp",
        "t3Stats": "HP 300 · ATK 25 · ASPD 26 · Range 50",
        "faction": "Empire",
        "skillName": "Counter Stance",
        "skillMeta": "Knight · CD 4s",
        "skillSummary": "Raises a shield, blocks all damage for 1.5 seconds, and reflects damage to attackers.",
        "skillHref": "/games/slotbound/wiki/skills?q=Counter%20Stance",
        "role": "Reflect Frontline Tank",
        "verdict": "Pick Knight when you need an early damage-reflecting shield tank for Judgment & Empire comps."
      },
      "branchB": {
        "t2Name": "Pirate",
        "t2Icon": "/images/games/slotbound/icons/png-58d5eee2c31c9ef5d15ee928.webp",
        "t2Stats": "HP 90 · ATK 22 · ASPD 34 · Range 50",
        "t2Skill": "Blade Wave",
        "t3Name": "Pirate King",
        "t3Icon": "/images/games/slotbound/icons/png-1cc10e536e316baedff0dd48.webp",
        "t3Stats": "HP 160 · ATK 36 · ASPD 36 · Range 50",
        "faction": "Outlaw",
        "skillName": "Storm Blade",
        "skillMeta": "Pirate King · CD 4s",
        "skillSummary": "Launches a storm blade forward, dealing ATK 130% damage to enemies.",
        "skillHref": "/games/slotbound/wiki/skills?q=Storm%20Blade",
        "role": "Piercing Wave Cleaver",
        "verdict": "Pick Pirate King when your frontline holds and you need multi-target cleave with high ASPD."
      },
      "comparison": "Pick Knight to plug early frontlines; pick Pirate King (with Guardbreaker) for Outlaw/cleave DPS.",
      "disambiguation": null
    },
    {
      "baseName": "Mace Soldier",
      "classKey": "warrior",
      "classLabel": "Warrior (W)",
      "rarity": "Advanced",
      "baseIcon": "/images/games/slotbound/icons/png-1382bb25ee7b7d6f6011a2ba.webp",
      "baseStats": "HP 100 · ATK 16 · ASPD 28 · Range 50",
      "branchA": {
        "t2Name": "Elf Soldier",
        "t2Icon": "/images/games/slotbound/icons/png-e5e97790035dfe23e41fc228.webp",
        "t2Stats": "HP 160 · ATK 26 · ASPD 32 · Range 50",
        "t2Skill": "Guard Thrust",
        "t3Name": "Elf Knight",
        "t3Icon": "/images/games/slotbound/icons/png-76e589cd7ecae4e646e2faf0.webp",
        "t3Stats": "HP 320 · ATK 32 · ASPD 30 · Range 50",
        "faction": "Forest",
        "skillName": "Guardblade",
        "skillMeta": "Elf Knight · CD 4s",
        "skillSummary": "Strikes up to 2 enemies for 100% ATK damage and takes 20% less damage for 2 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Guardblade",
        "role": "Damage-Reducing Off-Tank",
        "verdict": "Deals 2-target AoE damage while cutting incoming damage by 20% for 2s."
      },
      "branchB": {
        "t2Name": "Bowman",
        "t2Icon": "/images/games/slotbound/icons/png-d72baabf82c808915bc073f5.webp",
        "t2Stats": "HP 150 · ATK 24 · ASPD 36 · Range 50",
        "t2Skill": "Heavy Kick",
        "t3Name": "Bagg",
        "t3Icon": "/images/games/slotbound/icons/png-32e280d80252819b174bd9a1.webp",
        "t3Stats": "HP 280 · ATK 40 · ASPD 30 · Range 50",
        "faction": "Tribe",
        "skillName": "Beast Kick",
        "skillMeta": "Bagg · CD 4s",
        "skillSummary": "Kicks 2 enemies for 110% ATK damage each and applies Move Speed -40%.",
        "skillHref": "/games/slotbound/wiki/skills?q=Beast%20Kick",
        "role": "Heavy Slow Bruiser",
        "verdict": "Despite the “Bowman” Tier-2 localization name, this line stays melee Warrior and slows 2 enemies by 40%."
      },
      "comparison": "Go Elf Knight for Forest synergy & durability; go Bowman → Bagg for Tribe synergy & 40% movement slow.",
      "disambiguation": "Localization quirk: Tier-2 “Bowman” is still a melee Warrior line evolving into Bagg (Tribe)."
    },
    {
      "baseName": "Fighter",
      "classKey": "warrior",
      "classLabel": "Warrior (W)",
      "rarity": "Rare",
      "baseIcon": "/images/games/slotbound/icons/png-4fcc91843755643ac8d1566b.webp",
      "baseStats": "HP 140 · ATK 25 · ASPD 30 · Range 50",
      "branchA": {
        "t2Name": "Holy Knight",
        "t2Icon": "/images/games/slotbound/icons/png-cb96682d794d20787cc79f43.webp",
        "t2Stats": "HP 240 · ATK 32 · ASPD 30 · Range 50",
        "t2Skill": "Holy Barrier",
        "t3Name": "Templar",
        "t3Icon": "/images/games/slotbound/icons/png-803083882e1ca63b9d499bfa.webp",
        "t3Stats": "HP 420 · ATK 44 · ASPD 28 · Range 50",
        "faction": "Holy",
        "skillName": "Guardian Oath",
        "skillMeta": "Templar · CD 6s · Targets 3",
        "skillSummary": "Roars to grant the Templar and the 2 allies with the lowest HP a shared shield equal to 40% of the Templar's maximum HP for 3 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Guardian%20Oath",
        "role": "Premier Squad Shield Tank",
        "verdict": "Grants self + 2 lowest-HP allies a massive 40% max HP shield for 3s—top Holy defensive anchor."
      },
      "branchB": {
        "t2Name": "Flame Fighter",
        "t2Icon": "/images/games/slotbound/icons/png-6277e49d71d5e9ef46d02e3a.webp",
        "t2Stats": "HP 190 · ATK 40 · ASPD 34 · Range 50",
        "t2Skill": "Flame Eruption",
        "t3Name": "Flare",
        "t3Icon": "/images/games/slotbound/icons/png-459821501a0062dd74a79604.webp",
        "t3Stats": "HP 260 · ATK 64 · ASPD 34 · Range 50",
        "faction": "Arcane",
        "skillName": "Combustion Blast",
        "skillMeta": "Flare · CD 6s · Targets 3",
        "skillSummary": "Launches flames that deal 100% ATK damage and inflict Burn on each of up to 3 enemies. On enemies already affected by Burn, the Burn explodes, dealing an additional 80% ATK damage.",
        "skillHref": "/games/slotbound/wiki/skills?q=Combustion%20Blast",
        "role": "Burn Detonation Carry",
        "verdict": "Applies Burn to 3 targets and detonates already-burning targets for +80% bonus ATK damage."
      },
      "comparison": "Templar is a cornerstone endgame tank for Holy/Forest sustain comps; Flare fits Arcane Burn comps.",
      "disambiguation": null
    },
    {
      "baseName": "Skull Fighter",
      "classKey": "warrior",
      "classLabel": "Warrior (W)",
      "rarity": "Legendary",
      "baseIcon": "/images/games/slotbound/icons/png-4e7782e851b6a7246667ab11.webp",
      "baseStats": "HP 180 · ATK 38 · ASPD 30 · Range 50",
      "branchA": {
        "t2Name": "Spellblade",
        "t2Icon": "/images/games/slotbound/icons/png-16f8464c371c74135f0be0a8.webp",
        "t2Stats": "HP 280 · ATK 50 · ASPD 32 · Range 50",
        "t2Skill": "Spellblade Vortex",
        "t3Name": "Gaze",
        "t3Icon": "/images/games/slotbound/icons/png-19080403a4400ab814a9525b.webp",
        "t3Stats": "HP 340 · ATK 78 · ASPD 34 · Range 50",
        "faction": "Abyss",
        "skillName": "Arcane Collapse",
        "skillMeta": "Gaze · CD 7s · Targets 3",
        "skillSummary": "Hurls a green orb at the farthest enemy. The orb pulls in up to 2 nearby enemies, then explodes, dealing ATK 90% damage to each.",
        "skillHref": "/games/slotbound/wiki/skills?q=Arcane%20Collapse",
        "role": "Backline Pull Controller",
        "verdict": "Hurls an orb at the farthest enemy, pulling 2 nearby foes together before a 90% AoE blast."
      },
      "branchB": {
        "t2Name": "Dark Swordsman",
        "t2Icon": "/images/games/slotbound/icons/png-3c69b8cfe4ec69c18f9fb6e9.webp",
        "t2Stats": "HP 240 · ATK 76 · ASPD 24 · Range 50",
        "t2Skill": "Shadow Harvest",
        "t3Name": "Magnus",
        "t3Icon": "/images/games/slotbound/icons/png-293e8492427a2af1192fd051.webp",
        "t3Stats": "HP 500 · ATK 135 · ASPD 12 · Range 55",
        "faction": "Abyss",
        "skillName": "Ruin Tremor",
        "skillMeta": "Magnus · CD 5s · Targets 3",
        "skillSummary": "On a kill, stomps the ground, dealing ATK 70% damage to up to 3 nearby enemies and gaining a shield for 3 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Ruin%20Tremor",
        "role": "Kill-Trigger Juggernaut",
        "verdict": "Heavy 135 ATK brawler whose passive triggers on kills for 70% AoE damage + a 3s shield."
      },
      "comparison": "Gaze disrupts enemy backlines cleanly; Magnus brings massive raw ATK and self-shield sustain.",
      "disambiguation": null
    },
    {
      "baseName": "Slayer",
      "classKey": "warrior",
      "classLabel": "Warrior (W)",
      "rarity": "Prism",
      "baseIcon": "/images/games/slotbound/icons/png-ef83eea225803eb9e04f0059.webp",
      "baseStats": "HP 240 · ATK 46 · ASPD 32 · Range 50",
      "branchA": {
        "t2Name": "Dullahan",
        "t2Icon": "/images/games/slotbound/icons/png-b1744fcc274fa1f684a92392.webp",
        "t2Stats": "HP 300 · ATK 56 · ASPD 44 · Range 50",
        "t2Skill": "Flash Slash",
        "t3Name": "Phantom",
        "t3Icon": "/images/games/slotbound/icons/png-93d9de89e0717af622ab346d.webp",
        "t3Stats": "HP 520 · ATK 72 · ASPD 52 · Range 50",
        "faction": "Undead",
        "skillName": "Flash Barrage",
        "skillMeta": "Phantom · Targets 3",
        "skillSummary": "Every 7 basic attacks, teleports between enemies, slashing up to 3 different enemies in turn before returning.",
        "skillHref": "/games/slotbound/wiki/skills?q=Flash%20Barrage",
        "role": "Backline Teleport Assassin",
        "verdict": "Every 7th basic attack teleports through up to 3 different enemies (up to 490% opening hit with Twin Flash)."
      },
      "branchB": {
        "t2Name": "White Knight",
        "t2Icon": "/images/games/slotbound/icons/png-5bf6738c830d6b9dcad263a3.webp",
        "t2Stats": "HP 430 · ATK 64 · ASPD 28 · Range 50",
        "t2Skill": "Guardian Swordfall",
        "t3Name": "Grail Knight",
        "t3Icon": "/images/games/slotbound/icons/png-ac09ae239d5fc66f28bea048.webp",
        "t3Stats": "HP 780 · ATK 88 · ASPD 24 · Range 50",
        "faction": "Holy",
        "skillName": "Grail Swordfall",
        "skillMeta": "Grail Knight · CD 8s · Targets 3",
        "skillSummary": "Drops giant swords of light in front of up to 3 allies, dealing ATK 70% damage to nearby enemies. Each sword blocks one direct attack on its ally, then shatters, dealing ATK 50% damage to nearby enemies.",
        "skillHref": "/games/slotbound/wiki/skills?q=Grail%20Swordfall",
        "role": "Clutch Hit-Blocking Guardian",
        "verdict": "Places Guardian Swords on 3 allies that completely nullify 1 direct hit and shatter for 50% AoE damage."
      },
      "comparison": "Phantom excels as a high-ASPD Undead carry; Grail Knight is an S-tier late-game anti-burst protector.",
      "disambiguation": "Do not confuse Undead Warrior “Phantom” (Slayer → Dullahan → Phantom) with Undead Archer “Mirage” (Skeleton Archer)."
    },
    {
      "baseName": "Archer",
      "classKey": "archer",
      "classLabel": "Archer (A)",
      "rarity": "Normal",
      "baseIcon": "/images/games/slotbound/icons/png-4598fca53b2cc0d8628f2fea.webp",
      "baseStats": "HP 40 · ATK 8 · ASPD 26 · Range 150",
      "branchA": {
        "t2Name": "Crossbowman",
        "t2Icon": "/images/games/slotbound/icons/png-02a2f19bfb4e0497cf9a73c2.webp",
        "t2Stats": "HP 70 · ATK 16 · ASPD 22 · Range 150",
        "t2Skill": "Multishot",
        "t3Name": "Longbowman",
        "t3Icon": "/images/games/slotbound/icons/png-1038f99ddc489cb432e901c5.webp",
        "t3Stats": "HP 120 · ATK 26 · ASPD 24 · Range 150",
        "faction": "Empire",
        "skillName": "TripleShot",
        "skillMeta": "Longbowman · CD 4s",
        "skillSummary": "Fires 3 arrows at up to 3 enemies, each dealing ATK 100% damage.",
        "skillHref": "/games/slotbound/wiki/skills?q=TripleShot",
        "role": "3-Target Wave Clear",
        "verdict": "Fires 3 arrows across 3 targets every 4s for reliable early wave clearing."
      },
      "branchB": {
        "t2Name": "Patroller",
        "t2Icon": "/images/games/slotbound/icons/png-11d7463b81191dd54c2bafef.webp",
        "t2Stats": "HP 60 · ATK 12 · ASPD 32 · Range 150",
        "t2Skill": "Precision Shot",
        "t3Name": "Marksman",
        "t3Icon": "/images/games/slotbound/icons/png-4ecafd1806ff94ebe3d9e66d.webp",
        "t3Stats": "HP 110 · ATK 24 · ASPD 30 · Range 150",
        "faction": "Tribe",
        "skillName": "Headshot",
        "skillMeta": "Marksman · CD 4s",
        "skillSummary": "Aims at an enemy's weak point, dealing ATK 200% damage and bonus damage if the enemy is at or below HP 50%.",
        "skillHref": "/games/slotbound/wiki/skills?q=Headshot",
        "role": "Execute Finisher",
        "verdict": "Deals 200% single-target damage with an extra +50% execute bonus below 50% HP."
      },
      "comparison": "Longbowman suits Empire swarms/cleave; Marksman finishes wounded elites and early bosses cleanly.",
      "disambiguation": null
    },
    {
      "baseName": "Scout",
      "classKey": "archer",
      "classLabel": "Archer (A)",
      "rarity": "Advanced",
      "baseIcon": "/images/games/slotbound/icons/png-42d2fc42ebc207fb7d55c72e.webp",
      "baseStats": "HP 60 · ATK 14 · ASPD 24 · Range 150",
      "branchA": {
        "t2Name": "Elf Archer",
        "t2Icon": "/images/games/slotbound/icons/png-58fd680793e8016304a640d3.webp",
        "t2Stats": "HP 90 · ATK 18 · ASPD 34 · Range 150",
        "t2Skill": "Shackle Arrow",
        "t3Name": "High Elf",
        "t3Icon": "/images/games/slotbound/icons/png-7be4a0e05ce4982bba342251.webp",
        "t3Stats": "HP 170 · ATK 26 · ASPD 38 · Range 150",
        "faction": "Forest",
        "skillName": "Gale Bow",
        "skillMeta": "High Elf · CD 4s",
        "skillSummary": "Rapidly fires 3 arrows, each dealing 85% ATK damage and applying Move Speed -25% to the enemy hit.",
        "skillHref": "/games/slotbound/wiki/skills?q=Gale%20Bow",
        "role": "High-ASPD Kite DPS",
        "verdict": "38 ASPD kiter that slows 3 enemies by 25% for 2s every 4s."
      },
      "branchB": {
        "t2Name": "Ranger",
        "t2Icon": "/images/games/slotbound/icons/png-659df03f2223e0c56f74d455.webp",
        "t2Stats": "HP 85 · ATK 32 · ASPD 16 · Range 110",
        "t2Skill": "Piercing Bullet",
        "t3Name": "Deadeye",
        "t3Icon": "/images/games/slotbound/icons/png-f4b9072978e0b023c8ce80cc.webp",
        "t3Stats": "HP 150 · ATK 62 · ASPD 17 · Range 110",
        "faction": "Outlaw",
        "skillName": "Deadly Bullet",
        "skillMeta": "Deadeye · CD 5s",
        "skillSummary": "Targets the enemy with the highest HP, dealing 200% ATK damage and increasing damage taken by 15%.",
        "skillHref": "/games/slotbound/wiki/skills?q=Deadly%20Bullet",
        "role": "Frontline Bruiser (+Vulnerability)",
        "verdict": "Targets the highest-HP enemy for 200% damage and applies +15% damage taken debuff for 3s."
      },
      "comparison": "High Elf anchors Forest slow/ASPD teams; Deadeye drops bosses and beefy Judgment bruisers fast.",
      "disambiguation": null
    },
    {
      "baseName": "Gunslinger",
      "classKey": "archer",
      "classLabel": "Archer (A)",
      "rarity": "Rare",
      "baseIcon": "/images/games/slotbound/icons/png-5b08faa72d64be66d824c0fa.webp",
      "baseStats": "HP 70 · ATK 26 · ASPD 16 · Range 145",
      "branchA": {
        "t2Name": "Artillerist",
        "t2Icon": "/images/games/slotbound/icons/png-ddeebe89732a9e746200bc85.webp",
        "t2Stats": "HP 95 · ATK 38 · ASPD 16 · Range 160",
        "t2Skill": "Suppressive Round",
        "t3Name": "Cannoneer",
        "t3Icon": "/images/games/slotbound/icons/png-000a5b48d84b6429d4c77bc0.webp",
        "t3Stats": "HP 125 · ATK 52 · ASPD 16 · Range 160",
        "faction": "Outlaw",
        "skillName": "Shatter Cannon",
        "skillMeta": "Cannoneer · CD 6s · Targets 1",
        "skillSummary": "Fires a powerful cannonball at the enemy with the longest Range, dealing 200% ATK damage and reducing their Range to 60 for 4 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Shatter%20Cannon",
        "role": "Anti-Ranged Shutdown",
        "verdict": "Hits the farthest enemy for 200% and clamps their Range down to 60 for 4s."
      },
      "branchB": {
        "t2Name": "Grenadier",
        "t2Icon": "/images/games/slotbound/icons/png-7278ae63c414c82da92012b6.webp",
        "t2Stats": "HP 85 · ATK 28 · ASPD 8 · Range 140",
        "t2Skill": "Timed Keg",
        "t3Name": "Demolitionist",
        "t3Icon": "/images/games/slotbound/icons/png-9a4194d9d668983c5559c416.webp",
        "t3Stats": "HP 115 · ATK 36 · ASPD 9 · Range 140",
        "faction": "Engineer",
        "skillName": "Concussion Bomb",
        "skillMeta": "Demolitionist · CD 7s · Targets 3",
        "skillSummary": "Launches a large bomb, dealing 140% ATK damage to each of up to 3 enemies. Enemies with a debuff are stunned for 0.5 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Concussion%20Bomb",
        "role": "Debuff Combo Stunner",
        "verdict": "Explodes on 3 enemies for 140% damage and adds a 0.5s stun to already-debuffed targets."
      },
      "comparison": "Cannoneer neutralizes sniper bosses/backlines; Demolitionist chains AoE stuns with Engineer/CC comps.",
      "disambiguation": null
    },
    {
      "baseName": "Skeleton Archer",
      "classKey": "archer",
      "classLabel": "Archer (A)",
      "rarity": "Legendary",
      "baseIcon": "/images/games/slotbound/icons/png-69b2bc5b333883ade24941ef.webp",
      "baseStats": "HP 95 · ATK 36 · ASPD 22 · Range 150",
      "branchA": {
        "t2Name": "Dark Archer",
        "t2Icon": "/images/games/slotbound/icons/png-e2ec781c04c32e1000c9ca0d.webp",
        "t2Stats": "HP 135 · ATK 44 · ASPD 28 · Range 150",
        "t2Skill": "Arrow Rain",
        "t3Name": "Raven",
        "t3Icon": "/images/games/slotbound/icons/png-4ebb211824503b929f45b520.webp",
        "t3Stats": "HP 210 · ATK 60 · ASPD 34 · Range 150",
        "faction": "Abyss",
        "skillName": "Twilight Barrage",
        "skillMeta": "Raven · CD 8s · Targets 4",
        "skillSummary": "Unleashes a downpour of arrows that pushes enemies back; each arrow deals ATK 60% damage.",
        "skillHref": "/games/slotbound/wiki/skills?q=Twilight%20Barrage",
        "role": "Knockback Arrow Barrage",
        "verdict": "Rains up to 4 arrows (60% each) that push back incoming swarms cleanly."
      },
      "branchB": {
        "t2Name": "Illusion Archer",
        "t2Icon": "/images/games/slotbound/icons/png-ec1562bfcbe4324683eed8ec.webp",
        "t2Stats": "HP 115 · ATK 72 · ASPD 16 · Range 160",
        "t2Skill": "Hollow Arrow",
        "t3Name": "Mirage",
        "t3Icon": "/images/games/slotbound/icons/png-0d6f101c9b2157578706642c.webp",
        "t3Stats": "HP 175 · ATK 112 · ASPD 16 · Range 160",
        "faction": "Undead",
        "skillName": "Devouring Arrow",
        "skillMeta": "Mirage · CD 8s · Targets 1",
        "skillSummary": "Fires a giant illusion arrow that deals ATK 240% damage. In flight it devours up to 3 enemy basic-attack projectiles and grows stronger.",
        "skillHref": "/games/slotbound/wiki/skills?q=Devouring%20Arrow",
        "role": "Projectile-Devouring Railgun",
        "verdict": "Fires a 240% piercing shot that consumes up to 3 enemy basic projectiles mid-flight for bonus damage."
      },
      "comparison": "Raven provides constant Abyss crowd control; Mirage counters enemy ranged volleys while hitting for 112 base ATK.",
      "disambiguation": null
    },
    {
      "baseName": "Sharpshooter",
      "classKey": "archer",
      "classLabel": "Archer (A)",
      "rarity": "Prism",
      "baseIcon": "/images/games/slotbound/icons/png-071287a7af493de240848ef0.webp",
      "baseStats": "HP 130 · ATK 46 · ASPD 24 · Range 150",
      "branchA": {
        "t2Name": "Cupid",
        "t2Icon": "/images/games/slotbound/icons/png-52da9d3917f72651ee45234e.webp",
        "t2Stats": "HP 190 · ATK 58 · ASPD 28 · Range 150",
        "t2Skill": "Salvation Arrow",
        "t3Name": "Seraph",
        "t3Icon": "/images/games/slotbound/icons/png-fd8404a9301b4d69486b8754.webp",
        "t3Stats": "HP 280 · ATK 84 · ASPD 30 · Range 150",
        "faction": "Celestial",
        "skillName": "Celestial Return",
        "skillMeta": "Seraph · Targets 1",
        "skillSummary": "Revives the first ally to fall at 60% of their max HP and makes that ally's skill ready to use at once.",
        "skillHref": "/games/slotbound/wiki/skills?q=Celestial%20Return",
        "role": "Instant Clutch Revive Support",
        "verdict": "Passive revives the first fallen ally at 60% max HP with their active skill ready immediately."
      },
      "branchB": {
        "t2Name": "Silver Sniper",
        "t2Icon": "/images/games/slotbound/icons/png-02338535f76f177c0b0a4eb6.webp",
        "t2Stats": "HP 160 · ATK 104 · ASPD 16 · Range 200",
        "t2Skill": "Chain Snipe",
        "t3Name": "Eclipse",
        "t3Icon": "/images/games/slotbound/icons/png-951a5aef7f053628723d46ca.webp",
        "t3Stats": "HP 220 · ATK 130 · ASPD 16 · Range 250",
        "faction": "Engineer",
        "skillName": "Eclipse Snipe",
        "skillMeta": "Eclipse · CD 8s · Targets 3",
        "skillSummary": "Snipes the enemy with the lowest HP, dealing ATK 300% damage. Each kill snipes the next enemy, striking up to 3 enemies.",
        "skillHref": "/games/slotbound/wiki/skills?q=Eclipse%20Snipe",
        "role": "250-Range Chain Sniper",
        "verdict": "300% lowest-HP snipe that chains up to 2 bonus shots (150% / 100%) on each kill."
      },
      "comparison": "Seraph saves fragile carries from one-shots in Endless; Eclipse sweeps backlines or nukes bosses (510% with Duel Snipe).",
      "disambiguation": null
    },
    {
      "baseName": "Spearman",
      "classKey": "spear",
      "classLabel": "Spear (S)",
      "rarity": "Normal",
      "baseIcon": "/images/games/slotbound/icons/png-eb8c791a65ab9bb2829364e9.webp",
      "baseStats": "HP 65 · ATK 12 · ASPD 25 · Range 55",
      "branchA": {
        "t2Name": "Spearguard",
        "t2Icon": "/images/games/slotbound/icons/png-59dd31ea23b9291306bd400b.webp",
        "t2Stats": "HP 120 · ATK 18 · ASPD 27 · Range 55",
        "t2Skill": "Down Strike",
        "t3Name": "Guard",
        "t3Icon": "/images/games/slotbound/icons/png-cdbe7ae30662b50212f70dfb.webp",
        "t3Stats": "HP 240 · ATK 26 · ASPD 25 · Range 55",
        "faction": "Empire",
        "skillName": "Impact Strike",
        "skillMeta": "Guard · CD 4s",
        "skillSummary": "Strikes an enemy hard for ATK 170% damage and knocks the target back.",
        "skillHref": "/games/slotbound/wiki/skills?q=Impact%20Strike",
        "role": "Knockback Line Holder",
        "verdict": "Delivers 170% single-target damage with knockback to keep melee waves off your carries."
      },
      "branchB": {
        "t2Name": "Raider",
        "t2Icon": "/images/games/slotbound/icons/png-c4027474eea93b3052ec693f.webp",
        "t2Stats": "HP 95 · ATK 20 · ASPD 30 · Range 55",
        "t2Skill": "Bleeding Strike",
        "t3Name": "Outlaw",
        "t3Icon": "/images/games/slotbound/icons/png-ee76ec69a5c0dec84e5b336e.webp",
        "t3Stats": "HP 180 · ATK 34 · ASPD 30 · Range 55",
        "faction": "Outlaw",
        "skillName": "Savage Slash",
        "skillMeta": "Outlaw · CD 4s",
        "skillSummary": "Slashes an enemy for ATK 130% damage and inflicts stronger bleeding that deals ATK 30% damage each second. Deals ATK 170% damage if the enemy is already bleeding.",
        "skillHref": "/games/slotbound/wiki/skills?q=Savage%20Slash",
        "role": "Bleed Scaler",
        "verdict": "Applies 30%/sec Bleed for 3s, jumping straight to 170% burst if the target is already bleeding."
      },
      "comparison": "Guard stabilizes early waves for Empire; Outlaw pairs with Bleed items like Rusty Blade and Cursed Mushroom.",
      "disambiguation": null
    },
    {
      "baseName": "Infantry",
      "classKey": "spear",
      "classLabel": "Spear (S)",
      "rarity": "Advanced",
      "baseIcon": "/images/games/slotbound/icons/png-3934f86e71cf7982173f2b7c.webp",
      "baseStats": "HP 90 · ATK 21 · ASPD 24 · Range 55",
      "branchA": {
        "t2Name": "Elf Infantry",
        "t2Icon": "/images/games/slotbound/icons/png-6cc50d2a0106a1082423d837.webp",
        "t2Stats": "HP 165 · ATK 24 · ASPD 28 · Range 55",
        "t2Skill": "Guardian Challenge",
        "t3Name": "High Elf Infantry",
        "t3Icon": "/images/games/slotbound/icons/png-964f97d9bbb2e0cb79bec98b.webp",
        "t3Stats": "HP 290 · ATK 30 · ASPD 32 · Range 55",
        "faction": "Forest",
        "skillName": "Ironwall Challenge",
        "skillMeta": "High Elf Infantry · CD 5s",
        "skillSummary": "Taunts up to 4 nearby enemies for 3 seconds and blocks all damage with a shield for 1.5 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Ironwall%20Challenge",
        "role": "Premier Taunt Shield",
        "verdict": "Taunts 4 enemies for 3s while blocking all incoming damage for 1.5s—the best Advanced tank."
      },
      "branchB": {
        "t2Name": "Viking",
        "t2Icon": "/images/games/slotbound/icons/png-248ccf6987eeafc0833a2e42.webp",
        "t2Stats": "HP 135 · ATK 36 · ASPD 24 · Range 55",
        "t2Skill": "Battle Cry",
        "t3Name": "Barbarian",
        "t3Icon": "/images/games/slotbound/icons/png-7a1f29cbc41a00033642d5fc.webp",
        "t3Stats": "HP 200 · ATK 60 · ASPD 24 · Range 55",
        "faction": "Tribe",
        "skillName": "Berserk Axe",
        "skillMeta": "Barbarian · CD 5s",
        "skillSummary": "Throws an axe for 160% ATK damage and gains ATK +25% for 3 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Berserk%20Axe",
        "role": "Self-Buffing Berserker",
        "verdict": "Throws a 160% axe and gains +25% ATK for 3s on a 5s cooldown."
      },
      "comparison": "High Elf Infantry is widely considered the strongest Advanced tank in Campaign; Barbarian leans into Tribe ATK.",
      "disambiguation": null
    },
    {
      "baseName": "Spear Fighter",
      "classKey": "spear",
      "classLabel": "Spear (S)",
      "rarity": "Rare",
      "baseIcon": "/images/games/slotbound/icons/png-22788268c288985f1e137a31.webp",
      "baseStats": "HP 130 · ATK 30 · ASPD 26 · Range 60",
      "branchA": {
        "t2Name": "Elder Spearman",
        "t2Icon": "/images/games/slotbound/icons/png-be94fd15856acde5bf8fe0cc.webp",
        "t2Stats": "HP 210 · ATK 38 · ASPD 26 · Range 60",
        "t2Skill": "Burst Thrust",
        "t3Name": "Spartan",
        "t3Icon": "/images/games/slotbound/icons/png-4ec13487292a08492b2cfde8.webp",
        "t3Stats": "HP 380 · ATK 64 · ASPD 16 · Range 60",
        "faction": "Empire",
        "skillName": "Crushing Counter",
        "skillMeta": "Spartan · CD 6s · Targets 2",
        "skillSummary": "Blocks one basic attack with a shield, then slams the spear down to unleash a shockwave in front, dealing 150% ATK damage to each of up to 2 enemies.",
        "skillHref": "/games/slotbound/wiki/skills?q=Crushing%20Counter",
        "role": "Block-Counter Bruiser",
        "verdict": "Blocks the next incoming basic attack, then slams 2 enemies for 150% ATK damage."
      },
      "branchB": {
        "t2Name": "Arena Spearman",
        "t2Icon": "/images/games/slotbound/icons/png-0f8bea0d900d78819fd8c266.webp",
        "t2Stats": "HP 185 · ATK 44 · ASPD 28 · Range 60",
        "t2Skill": "Collision Drive",
        "t3Name": "Gladiator",
        "t3Icon": "/images/games/slotbound/icons/png-653eb48dd9d4cd316ea0f9ee.webp",
        "t3Stats": "HP 250 · ATK 58 · ASPD 30 · Range 60",
        "faction": "Outlaw",
        "skillName": "Spear Cyclone",
        "skillMeta": "Gladiator · CD 6s · Targets 3",
        "skillSummary": "Rapidly spins the spear, dealing 25% ATK damage 5 times to up to 3 nearby enemies and knocking away up to 2 basic-attack projectiles.",
        "skillHref": "/games/slotbound/wiki/skills?q=Spear%20Cyclone",
        "role": "Projectile-Clearing Whirlwind",
        "verdict": "Strikes 3 enemies 5 times (25% each) while destroying 2 enemy basic projectiles."
      },
      "comparison": "Spartan wins heavy frontline duels; Gladiator adds multi-hit synergy plus projectile defense.",
      "disambiguation": null
    },
    {
      "baseName": "Bone Spearman",
      "classKey": "spear",
      "classLabel": "Spear (S)",
      "rarity": "Legendary",
      "baseIcon": "/images/games/slotbound/icons/png-b9103169efc8e4f52b7a8d91.webp",
      "baseStats": "HP 175 · ATK 42 · ASPD 24 · Range 60",
      "branchA": {
        "t2Name": "Black Guard",
        "t2Icon": "/images/games/slotbound/icons/png-bd241aaa4f5873328e192e63.webp",
        "t2Stats": "HP 300 · ATK 56 · ASPD 22 · Range 75",
        "t2Skill": "Chain Spear",
        "t3Name": "Executioner",
        "t3Icon": "/images/games/slotbound/icons/png-4f1578b8cd364ea3e34b2145.webp",
        "t3Stats": "HP 460 · ATK 82 · ASPD 24 · Range 80",
        "faction": "Abyss",
        "skillName": "Execution Chain",
        "skillMeta": "Executioner · CD 7s · Targets 1",
        "skillSummary": "Hurls a chained spear at the farthest enemy, dealing ATK 180% damage and dragging it in front of him. The enemy hit bleeds for 3 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Execution%20Chain",
        "role": "Long-Range Backline Hook",
        "verdict": "Hooks the farthest enemy within 180 range for 180% damage plus a 3s Bleed."
      },
      "branchB": {
        "t2Name": "Wraithspear",
        "t2Icon": "/images/games/slotbound/icons/png-0db9e13c726a94ee91677873.webp",
        "t2Stats": "HP 220 · ATK 68 · ASPD 28 · Range 60",
        "t2Skill": "Spectral Rush",
        "t3Name": "Revenant",
        "t3Icon": "/images/games/slotbound/icons/png-afe10a686a760cf6bfe389de.webp",
        "t3Stats": "HP 300 · ATK 90 · ASPD 30 · Range 65",
        "faction": "Undead",
        "skillName": "Spectral Return",
        "skillMeta": "Revenant · CD 8s · Targets 4",
        "skillSummary": "A wraith breaks out of his body and pierces up to 4 enemies, dealing ATK 100% damage to each, then ATK 80% to each again on its way back.",
        "skillHref": "/games/slotbound/wiki/skills?q=Spectral%20Return",
        "role": "Boomerang Piercing Carry",
        "verdict": "Hurls a spectral spear piercing up to 4 foes (100% out, 80% back) for steady line cleave."
      },
      "comparison": "Executioner drags priority casters into kill range; Revenant burns down stacked lanes with Rapid Bleeding.",
      "disambiguation": null
    },
    {
      "baseName": "Lancer",
      "classKey": "spear",
      "classLabel": "Spear (S)",
      "rarity": "Prism",
      "baseIcon": "/images/games/slotbound/icons/png-975cf5c26e14a8dfc0150eb6.webp",
      "baseStats": "HP 220 · ATK 52 · ASPD 28 · Range 60",
      "branchA": {
        "t2Name": "Sky Spearman",
        "t2Icon": "/images/games/slotbound/icons/png-63e19f57604274e75be49113.webp",
        "t2Stats": "HP 320 · ATK 68 · ASPD 28 · Range 65",
        "t2Skill": "Rift Arsenal",
        "t3Name": "Valkyrie",
        "t3Icon": "/images/games/slotbound/icons/png-a4df7832b5cbf43ce265eaa4.webp",
        "t3Stats": "HP 480 · ATK 104 · ASPD 30 · Range 70",
        "faction": "Celestial",
        "skillName": "Celestial Arsenal",
        "skillMeta": "Valkyrie · CD 8s · Targets 4",
        "skillSummary": "Draws a spear from a rift and fires it, dealing ATK 200% damage. For 5 seconds, when other allies use active skills, fires up to 3 extra spears.",
        "skillHref": "/games/slotbound/wiki/skills?q=Celestial%20Arsenal",
        "role": "Skill-Chaining Barrage Carry",
        "verdict": "Launches a 200% lance; for 5s, every allied active skill fires up to 3 bonus 100% lances."
      },
      "branchB": {
        "t2Name": "Spear Adept",
        "t2Icon": "/images/games/slotbound/icons/png-f3b9ad804e5917c271164361.webp",
        "t2Stats": "HP 290 · ATK 68 · ASPD 22 · Range 80",
        "t2Skill": "Lance Extension",
        "t3Name": "Lance Master",
        "t3Icon": "/images/games/slotbound/icons/png-cadcf619d72e6580c2abae9a.webp",
        "t3Stats": "HP 380 · ATK 110 · ASPD 22 · Range 90",
        "faction": "Empire",
        "skillName": "Peerless Spear",
        "skillMeta": "Lance Master · CD 8s · Targets 3",
        "skillSummary": "For 4 seconds, the spear lengthens and basic attacks pierce up to 3 enemies ahead. Deals ATK 130% damage to the main target and 60% to each enemy behind.",
        "skillHref": "/games/slotbound/wiki/skills?q=Peerless%20Spear",
        "role": "160-Range Cleave Titan",
        "verdict": "Extends lance reach to 160 for 4s, piercing 3 foes per thrust (130% primary / 60% behind)."
      },
      "comparison": "Valkyrie spikes hard inside high-skill-frequency Mage/Outlaw teams; Lance Master controls long frontline corridors.",
      "disambiguation": null
    },
    {
      "baseName": "Mage",
      "classKey": "mage",
      "classLabel": "Mage (M)",
      "rarity": "Normal",
      "baseIcon": "/images/games/slotbound/icons/png-32ff8e4b34c5ec8393c8932c.webp",
      "baseStats": "HP 55 · ATK 17 · ASPD 23 · Range 140",
      "branchA": {
        "t2Name": "Shaman",
        "t2Icon": "/images/games/slotbound/icons/png-30190911c1305801eb5113c6.webp",
        "t2Stats": "HP 80 · ATK 25 · ASPD 24 · Range 140",
        "t2Skill": "Arcane Orb",
        "t3Name": "Arch-Shaman",
        "t3Icon": "/images/games/slotbound/icons/png-1ba1186e671d163feb853e31.webp",
        "t3Stats": "HP 140 · ATK 36 · ASPD 24 · Range 140",
        "faction": "Tribe",
        "skillName": "Arcane Core",
        "skillMeta": "CD 4s",
        "skillSummary": "Creates an arcane core that continuously deals ATK 40% damage to nearby enemies for 2 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Arcane%20Core",
        "role": "Sustained Zone Damage",
        "verdict": "Drops an arcane field dealing continuous 40% damage over 2s to up to 3 enemies."
      },
      "branchB": {
        "t2Name": "Healer",
        "t2Icon": "/images/games/slotbound/icons/png-7daeba42099028e3fbd79721.webp",
        "t2Stats": "HP 90 · ATK 18 · ASPD 26 · Range 115",
        "t2Skill": "Healing Field",
        "t3Name": "High Priest",
        "t3Icon": "/images/games/slotbound/icons/png-6cfad7506778c158169c1587.webp",
        "t3Stats": "HP 160 · ATK 30 · ASPD 26 · Range 115",
        "faction": "Holy",
        "skillName": "Healing Sanctuary",
        "skillMeta": "High Priest · CD 4s",
        "skillSummary": "Creates a healing sanctuary that repeatedly restores HP 7% to the 3 allies with the lowest HP in range for 3 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Healing%20Sanctuary",
        "role": "Best Squad Healer in the Game",
        "verdict": "Heals the 3 lowest-HP allies for 7% HP every 0.5s over 3s. Auto-pick in ~90% of runs."
      },
      "comparison": "High Priest is the undisputed sustain backbone across Campaign & Endless; Arch-Shaman is purely early Tribe damage.",
      "disambiguation": null
    },
    {
      "baseName": "Sorcerer",
      "classKey": "mage",
      "classLabel": "Mage (M)",
      "rarity": "Advanced",
      "baseIcon": "/images/games/slotbound/icons/png-fa3f0291685877e6cd2ca742.webp",
      "baseStats": "HP 80 · ATK 25 · ASPD 24 · Range 140",
      "branchA": {
        "t2Name": "Elf Mage",
        "t2Icon": "/images/games/slotbound/icons/png-07a84b997a10b94136ace96f.webp",
        "t2Stats": "HP 100 · ATK 30 · ASPD 27 · Range 140",
        "t2Skill": "Binding Bolt",
        "t3Name": "Elf Sage",
        "t3Icon": "/images/games/slotbound/icons/png-2e98bd0c8ff6da38893faf75.webp",
        "t3Stats": "HP 150 · ATK 40 · ASPD 32 · Range 140",
        "faction": "Forest",
        "skillName": "Binding Circle",
        "skillMeta": "Elf Sage · CD 5s",
        "skillSummary": "Creates a circle that deals 90% ATK damage to up to 3 enemies and binds them for 1 second.",
        "skillHref": "/games/slotbound/wiki/skills?q=Binding%20Circle",
        "role": "AoE Root Control",
        "verdict": "Hits up to 3 enemies for 90% damage and roots them in place for 1s every 5s."
      },
      "branchB": {
        "t2Name": "Wild Mage",
        "t2Icon": "/images/games/slotbound/icons/png-7fed2af962ef78054fc0bfc5.webp",
        "t2Stats": "HP 130 · ATK 42 · ASPD 20 · Range 50",
        "t2Skill": "Savage Tusk",
        "t3Name": "Primitive Mage",
        "t3Icon": "/images/games/slotbound/icons/png-550fc0578dcaacec540d24f3.webp",
        "t3Stats": "HP 230 · ATK 75 · ASPD 18 · Range 50",
        "faction": "Tribe",
        "skillName": "Mountain Roar",
        "skillMeta": "Primitive Mage · CD 10s",
        "skillSummary": "Summons a bear that taunts nearby enemies on arrival. If one already exists, restores its HP.",
        "skillHref": "/games/slotbound/wiki/skills?q=Mountain%20Roar",
        "role": "Taunt Bear Summoner",
        "verdict": "Summons an aggressive taunting bear (or heals it if already alive) to absorb heavy hits."
      },
      "comparison": "Elf Sage locks waves for Forest kiting; Primitive Mage acts as a budget extra frontline via Bear summon.",
      "disambiguation": null
    },
    {
      "baseName": "Arcanist",
      "classKey": "mage",
      "classLabel": "Mage (M)",
      "rarity": "Rare",
      "baseIcon": "/images/games/slotbound/icons/png-2f479a20c939fa546de0fc22.webp",
      "baseStats": "HP 105 · ATK 36 · ASPD 24 · Range 140",
      "branchA": {
        "t2Name": "Crystal Mage",
        "t2Icon": "/images/games/slotbound/icons/png-4cf89df760cd4268149f3c71.webp",
        "t2Stats": "HP 140 · ATK 44 · ASPD 24 · Range 140",
        "t2Skill": "Cleansing Wave",
        "t3Name": "Undine",
        "t3Icon": "/images/games/slotbound/icons/png-453cbb35bb11fb1a583ad14f.webp",
        "t3Stats": "HP 190 · ATK 58 · ASPD 25 · Range 140",
        "faction": "Forest",
        "skillName": "Triple Tide",
        "skillMeta": "Undine · CD 7s · Targets 3",
        "skillSummary": "Unleashes waves that deal 110% ATK damage to each of up to 3 enemies and knock them back. Restores 6% of maximum HP and removes a debuff from up to 2 allies the waves pass through.",
        "skillHref": "/games/slotbound/wiki/skills?q=Triple%20Tide",
        "role": "Knockback + Heal + Cleanse",
        "verdict": "Knocks back 3 enemies (110%), heals 2 allies for 6%, and cleanses 1 debuff."
      },
      "branchB": {
        "t2Name": "Flamecaller",
        "t2Icon": "/images/games/slotbound/icons/png-8cff2a0fddee3e171e416943.webp",
        "t2Stats": "HP 125 · ATK 38 · ASPD 22 · Range 140",
        "t2Skill": "Flame Call",
        "t3Name": "Salamander",
        "t3Icon": "/images/games/slotbound/icons/png-3b56061b2a3f9d5fa8d7d6e7.webp",
        "t3Stats": "HP 165 · ATK 48 · ASPD 22 · Range 140",
        "faction": "Arcane",
        "skillName": "Flame Descent",
        "skillMeta": "Salamander · CD 8s · Targets 3",
        "skillSummary": "Summons 1 Flame Spirit. If it is already present, launches a giant fireball together with the spirit, dealing 110% ATK damage to each of up to 3 enemies.",
        "skillHref": "/games/slotbound/wiki/skills?q=Flame%20Descent",
        "role": "Dual Flame Spirit Turret",
        "verdict": "Summons a Flame Spirit; subsequent casts fire dual 110% fireballs hitting up to 3 enemies."
      },
      "comparison": "Undine provides irreplaceable anti-debuff cleanse & wave pushback; Salamander brings Arcane burn DPS.",
      "disambiguation": null
    },
    {
      "baseName": "Bone Mage",
      "classKey": "mage",
      "classLabel": "Mage (M)",
      "rarity": "Legendary",
      "baseIcon": "/images/games/slotbound/icons/png-d50b687fdf1db354772325b1.webp",
      "baseStats": "HP 125 · ATK 46 · ASPD 24 · Range 140",
      "branchA": {
        "t2Name": "Abyss Mage",
        "t2Icon": "/images/games/slotbound/icons/png-cb6e1764ca18833ac259ea8c.webp",
        "t2Stats": "HP 150 · ATK 72 · ASPD 18 · Range 140",
        "t2Skill": "Abyssal Ray",
        "t3Name": "Archmage",
        "t3Icon": "/images/games/slotbound/icons/png-31b780e97932d3660edcb3e4.webp",
        "t3Stats": "HP 220 · ATK 110 · ASPD 20 · Range 140",
        "faction": "Abyss",
        "skillName": "Arcane Unleashing",
        "skillMeta": "Archmage · CD 6s · Targets 3",
        "skillSummary": "Three beams that grow stronger deal a total of ATK 660% damage over 3 seconds. With few enemies, several beams focus on one enemy.",
        "skillHref": "/games/slotbound/wiki/skills?q=Arcane%20Unleashing",
        "role": "Focused Multi-Beam Nuker",
        "verdict": "Channels 3 escalating beams totaling 660% damage—cuts straight through high-HP/Stone/Evade elites."
      },
      "branchB": {
        "t2Name": "Dark Mage",
        "t2Icon": "/images/games/slotbound/icons/png-6f8d39d550a15b8ae970baf0.webp",
        "t2Stats": "HP 175 · ATK 48 · ASPD 24 · Range 140",
        "t2Skill": "Life Siphon",
        "t3Name": "Warlock",
        "t3Icon": "/images/games/slotbound/icons/png-62ff6aac6339269b8694a430.webp",
        "t3Stats": "HP 245 · ATK 72 · ASPD 24 · Range 140",
        "faction": "Undead",
        "skillName": "Soul Feast",
        "skillMeta": "Warlock · CD 7s · Targets 2",
        "skillSummary": "Fires skull bolts at up to 2 enemies, dealing ATK 180% damage to each, storing half the health taken in orbs. The orbs heal allies at 70% health or lower.",
        "skillHref": "/games/slotbound/wiki/skills?q=Soul%20Feast",
        "role": "Vampiric Heal-Orb Carry",
        "verdict": "Strikes 2 enemies (180% each) and banks 50% life-drain into an orb healing allies below 70% HP."
      },
      "comparison": "Archmage is a premier Abyss single/multi-beam carry; Warlock adds hybrid Undead damage + off-healing.",
      "disambiguation": null
    },
    {
      "baseName": "Forbidden Mage",
      "classKey": "mage",
      "classLabel": "Mage (M)",
      "rarity": "Prism",
      "baseIcon": "/images/games/slotbound/icons/png-3e9e3bbd78eb9e9694d988a7.webp",
      "baseStats": "HP 160 · ATK 62 · ASPD 24 · Range 140",
      "branchA": {
        "t2Name": "Diviner",
        "t2Icon": "/images/games/slotbound/icons/png-b7e1c273c35e6723a63b65ad.webp",
        "t2Stats": "HP 220 · ATK 80 · ASPD 24 · Range 150",
        "t2Skill": "Spell Echo",
        "t3Name": "Oracle",
        "t3Icon": "/images/games/slotbound/icons/png-7e02d0e12fff064e3c5405d4.webp",
        "t3Stats": "HP 320 · ATK 112 · ASPD 24 · Range 150",
        "faction": "Arcane",
        "skillName": "Prophetic Mirror",
        "skillMeta": "Oracle · CD 9s · Targets 2",
        "skillSummary": "Up to 2 allies each cast their next attack spell once more. The copied spells strike at 80% power, based on your own ATK.",
        "skillHref": "/games/slotbound/wiki/skills?q=Prophetic%20Mirror",
        "role": "Twin Spell Duplicator",
        "verdict": "Empowers 2 allies’ next attack spell to recast at 80% of Oracle’s own ATK (160% with Single Prophecy)."
      },
      "branchB": {
        "t2Name": "Lich",
        "t2Icon": "/images/games/slotbound/icons/png-07c1a68fbd29f8b2e3a04448.webp",
        "t2Stats": "HP 200 · ATK 68 · ASPD 22 · Range 150",
        "t2Skill": "Call of the Dead",
        "t3Name": "Lich Lord",
        "t3Icon": "/images/games/slotbound/icons/png-a8ea8bf5aff7981d1481045e.webp",
        "t3Stats": "HP 280 · ATK 96 · ASPD 22 · Range 150",
        "faction": "Undead",
        "skillName": "Legion of the Dead",
        "skillMeta": "Lich Lord · CD 8s · Targets 3",
        "skillSummary": "Summons 3 undead. When recast, replaces up to 2 fallen summons.",
        "skillHref": "/games/slotbound/wiki/skills?q=Legion%20of%20the%20Dead",
        "role": "Undead Horde Engine",
        "verdict": "Summons 3 undead warriors, then reinforces fallen summons up to 2 per cast."
      },
      "comparison": "Oracle multiplies Archmage/Dominion burst; Lich Lord floods the board with expendable frontline bodies.",
      "disambiguation": null
    },
    {
      "baseName": "Cavalry",
      "classKey": "cavalry",
      "classLabel": "Cavalry (H)",
      "rarity": "Normal",
      "baseIcon": "/images/games/slotbound/icons/png-258f25efffb6114b796679b0.webp",
      "baseStats": "HP 90 · ATK 17 · ASPD 23 · Range 55",
      "branchA": {
        "t2Name": "Charger",
        "t2Icon": "/images/games/slotbound/icons/png-45a24b923c579927a6a4b7b5.webp",
        "t2Stats": "HP 150 · ATK 28 · ASPD 24 · Range 55",
        "t2Skill": "Ground Slam",
        "t3Name": "Heavy Cavalry",
        "t3Icon": "/images/games/slotbound/icons/png-13ad3fc8f80982941de878a9.webp",
        "t3Stats": "HP 320 · ATK 34 · ASPD 22 · Range 55",
        "faction": "Empire",
        "skillName": "Crushing Slam",
        "skillMeta": "Heavy Cavalry · CD 4s",
        "skillSummary": "Sends a shockwave that hits up to 2 enemies twice for ATK 70% damage per hit and stuns them for 0.5 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Crushing%20Slam",
        "role": "Stun Charge Frontliner",
        "verdict": "Double-hits 2 enemies for 70% each plus a 0.5s stun every 4s."
      },
      "branchB": {
        "t2Name": "Axe Cavalry",
        "t2Icon": "/images/games/slotbound/icons/png-5aa40d7ef815247df8a5c0af.webp",
        "t2Stats": "HP 110 · ATK 38 · ASPD 24 · Range 55",
        "t2Skill": "Blood Price",
        "t3Name": "Outlaw Cavalry",
        "t3Icon": "/images/games/slotbound/icons/png-060af79c31faee4c6f10c2cc.webp",
        "t3Stats": "HP 180 · ATK 58 · ASPD 24 · Range 55",
        "faction": "Outlaw",
        "skillName": "Blood Rampage",
        "skillMeta": "Outlaw Cavalry · CD 4s",
        "skillSummary": "Consumes 15% HP to deal ATK 220% damage to up to 3 enemies ahead.",
        "skillHref": "/games/slotbound/wiki/skills?q=Blood%20Rampage",
        "role": "HP-Sacrifice Burst Cav",
        "verdict": "Spends 15% current HP to slam 3 enemies for 220% ATK damage on a 4s cooldown."
      },
      "comparison": "Heavy Cavalry stabilizes Empire early; Outlaw Cavalry converts excess HP into fast wave-clear burst.",
      "disambiguation": null
    },
    {
      "baseName": "Iron Cavalry",
      "classKey": "cavalry",
      "classLabel": "Cavalry (H)",
      "rarity": "Advanced",
      "baseIcon": "/images/games/slotbound/icons/png-64a2a5fb4eb35c7c1100b80e.webp",
      "baseStats": "HP 125 · ATK 25 · ASPD 24 · Range 55",
      "branchA": {
        "t2Name": "Elf Cavalry",
        "t2Icon": "/images/games/slotbound/icons/png-624a765a67d67a62e7687928.webp",
        "t2Stats": "HP 190 · ATK 30 · ASPD 28 · Range 55",
        "t2Skill": "Assault Guard",
        "t3Name": "High Elf Cavalry",
        "t3Icon": "/images/games/slotbound/icons/png-fb7caabf068ca38d2fef8de6.webp",
        "t3Stats": "HP 340 · ATK 38 · ASPD 30 · Range 55",
        "faction": "Forest",
        "skillName": "Assault Barrier",
        "skillMeta": "High Elf Cavalry · CD 5s",
        "skillSummary": "Deals 100% ATK damage to up to 2 enemies. The caster and the lowest-HP nearby ally take 20% less damage.",
        "skillHref": "/games/slotbound/wiki/skills?q=Assault%20Barrier",
        "role": "Dual-Ally Mitigation",
        "verdict": "Hits 2 enemies (100%) while cutting damage taken by self + lowest-HP ally by 20% for 2.5s."
      },
      "branchB": {
        "t2Name": "Savage Cavalry",
        "t2Icon": "/images/games/slotbound/icons/png-d95b7383e6b39bdd7034f618.webp",
        "t2Stats": "HP 150 · ATK 50 · ASPD 23 · Range 55",
        "t2Skill": "Assault Strike",
        "t3Name": "Raging Cavalry",
        "t3Icon": "/images/games/slotbound/icons/png-5dad50e0a6ee179c59268e66.webp",
        "t3Stats": "HP 220 · ATK 75 · ASPD 24 · Range 55",
        "faction": "Tribe",
        "skillName": "Frenzied Assault",
        "skillMeta": "Raging Cavalry · CD 5s",
        "skillSummary": "Strikes for 180% ATK damage, briefly stuns, and gains ASPD +20% for 2 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Frenzied%20Assault",
        "role": "Stun & ASPD Frenzy",
        "verdict": "Deals 180% with brief stun and grants self +20% ASPD for 2s."
      },
      "comparison": "High Elf Cavalry protects squishy teammates; Raging Cavalry snowballs early Tribe pressure.",
      "disambiguation": null
    },
    {
      "baseName": "Light Cavalry",
      "classKey": "cavalry",
      "classLabel": "Cavalry (H)",
      "rarity": "Rare",
      "baseIcon": "/images/games/slotbound/icons/png-1beb6a7182cb27004be0e2f8.webp",
      "baseStats": "HP 170 · ATK 32 · ASPD 24 · Range 55",
      "branchA": {
        "t2Name": "Steppe Cavalry",
        "t2Icon": "/images/games/slotbound/icons/png-a82bd8c0cb525db6f2610e79.webp",
        "t2Stats": "HP 210 · ATK 48 · ASPD 14 · Range 55",
        "t2Skill": "Call of the Plains",
        "t3Name": "Centaur",
        "t3Icon": "/images/games/slotbound/icons/png-926610825bbc62b871c39fa8.webp",
        "t3Stats": "HP 300 · ATK 68 · ASPD 16 · Range 60",
        "faction": "Tribe",
        "skillName": "Wild Stampede",
        "skillMeta": "Centaur · CD 8s · Targets 4",
        "skillSummary": "Four wild horses race across the battlefield, dealing 160% ATK damage to each of up to 4 enemies and knocking them back.",
        "skillHref": "/games/slotbound/wiki/skills?q=Wild%20Stampede",
        "role": "Full-Lane Knockback Stampede",
        "verdict": "Sends 4 wild horses sweeping across the battlefield to knock back 4 enemies for 160% each."
      },
      "branchB": {
        "t2Name": "Hussar",
        "t2Icon": "/images/games/slotbound/icons/png-187ba8e9d776559a99fdeda5.webp",
        "t2Stats": "HP 260 · ATK 34 · ASPD 28 · Range 55",
        "t2Skill": "Victory Signal",
        "t3Name": "Winged Hussar",
        "t3Icon": "/images/games/slotbound/icons/png-11134be27297f6b6d2ca5644.webp",
        "t3Stats": "HP 400 · ATK 44 · ASPD 28 · Range 55",
        "faction": "Empire",
        "skillName": "Wings of Victory",
        "skillMeta": "Winged Hussar · Targets all",
        "skillSummary": "Each kill or 6 basic attack hits against bosses fills 1 wing segment. At 4 segments, grants all allies ASPD +25% and Move Speed +30% for 4 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Wings%20of%20Victory",
        "role": "Top Squad ASPD/Move Aura",
        "verdict": "4 wing charges grant +25% ASPD and +30% Move Speed squad-wide for 4s (2 charges with Quick Signal!)."
      },
      "comparison": "Centaur buys huge breathing room vs rush waves; Winged Hussar is the premier Empire offensive buffer.",
      "disambiguation": null
    },
    {
      "baseName": "Dread Cavalry",
      "classKey": "cavalry",
      "classLabel": "Cavalry (H)",
      "rarity": "Legendary",
      "baseIcon": "/images/games/slotbound/icons/png-b6a35b230860fb66604d6f19.webp",
      "baseStats": "HP 220 · ATK 46 · ASPD 24 · Range 55",
      "branchA": {
        "t2Name": "Nightmare",
        "t2Icon": "/images/games/slotbound/icons/png-5b722b525d193f246da271dd.webp",
        "t2Stats": "HP 300 · ATK 72 · ASPD 22 · Range 55",
        "t2Skill": "Nightmare Flurry",
        "t3Name": "Apocalypse",
        "t3Icon": "/images/games/slotbound/icons/png-66be923e286603fd0d968ccc.webp",
        "t3Stats": "HP 430 · ATK 104 · ASPD 22 · Range 55",
        "faction": "Undead",
        "skillName": "Cataclysm Flurry",
        "skillMeta": "Apocalypse · Targets 1",
        "skillSummary": "Basic attacks have a 20% chance to unleash 5 magic thrusts in a row, dealing a total of ATK 280% damage.",
        "skillHref": "/games/slotbound/wiki/skills?q=Cataclysm%20Flurry",
        "role": "5-Hit Combo Finisher",
        "verdict": "Passive 20% chance per basic attack (2s CD) to fire a 5-thrust combo totaling 280% ATK."
      },
      "branchB": {
        "t2Name": "Moon Priestess",
        "t2Icon": "/images/games/slotbound/icons/png-728bd4ad1de29c0f81a6d96c.webp",
        "t2Stats": "HP 230 · ATK 50 · ASPD 24 · Range 150",
        "t2Skill": "Moonlit Memory",
        "t3Name": "Crescent Queen",
        "t3Icon": "/images/games/slotbound/icons/png-0298c0b0b5b54f52355c54ee.webp",
        "t3Stats": "HP 320 · ATK 70 · ASPD 26 · Range 160",
        "faction": "Celestial",
        "skillName": "Crescent Requital",
        "skillMeta": "Crescent Queen · CD 9s · Targets 3",
        "skillSummary": "For 5 seconds, moonlight remembers 35% of the direct damage allies take. When it ends, the remembered damage heals up to 3 allies, and half of it strikes the enemy with the highest health.",
        "skillHref": "/games/slotbound/wiki/skills?q=Crescent%20Requital",
        "role": "Damage-Stored Heal & Reflect",
        "verdict": "Absorbs 35% of allies’ direct damage for 5s, healing 3 allies at end and hitting highest-HP foe for half."
      },
      "comparison": "Apocalypse thrives on ASPD scaling for Undead; Crescent Queen turns lethal Endless bursts into squad sustain.",
      "disambiguation": null
    },
    {
      "baseName": "Beast Cavalry",
      "classKey": "cavalry",
      "classLabel": "Cavalry (H)",
      "rarity": "Prism",
      "baseIcon": "/images/games/slotbound/icons/png-290ec00017ce363a8c68ab00.webp",
      "baseStats": "HP 280 · ATK 54 · ASPD 26 · Range 55",
      "branchA": {
        "t2Name": "Sylvan",
        "t2Icon": "/images/games/slotbound/icons/png-a06f29e94d7365eea756785c.webp",
        "t2Stats": "HP 420 · ATK 66 · ASPD 24 · Range 55",
        "t2Skill": "Bramble Prison",
        "t3Name": "Wildheart",
        "t3Icon": "/images/games/slotbound/icons/png-4b33a11fd0b07904b162ba1d.webp",
        "t3Stats": "HP 680 · ATK 94 · ASPD 24 · Range 60",
        "faction": "Forest",
        "skillName": "Elderwood Prison",
        "skillMeta": "Wildheart · CD 8s · Targets 2",
        "skillSummary": "Deals ATK 140% damage to up to 2 enemies and traps each in a wooden cage. Trapped enemies must break their own cages with their attacks first.",
        "skillHref": "/games/slotbound/wiki/skills?q=Elderwood%20Prison",
        "role": "Wooden Cage Hard CC Tank",
        "verdict": "Hits 2 foes (140%) and traps them in a wooden cage for 3.5s, forcing enemies to break free first."
      },
      "branchB": {
        "t2Name": "Phase",
        "t2Icon": "/images/games/slotbound/icons/png-e60671e43f4bf2ad095a8f43.webp",
        "t2Stats": "HP 320 · ATK 78 · ASPD 28 · Range 55",
        "t2Skill": "Dimensional Duel",
        "t3Name": "Chrono Walker",
        "t3Icon": "/images/games/slotbound/icons/png-3611fe8ec0d3c716f13c8410.webp",
        "t3Stats": "HP 440 · ATK 108 · ASPD 28 · Range 60",
        "faction": "Arcane",
        "skillName": "Temporal Assault",
        "skillMeta": "Chrono Walker · CD 9s · Targets 1",
        "skillSummary": "Slashes an enemy for ATK 240% damage, then fights it alongside 1 ally in a rift in time for 3 seconds. Gains ASPD +50% for the duration.",
        "skillHref": "/games/slotbound/wiki/skills?q=Temporal%20Assault",
        "role": "3s Chrono-Rift 2v1 Isolation",
        "verdict": "240% nuke that drags the target into a 2v1 rift with 1 ally for 3s at +50% ASPD."
      },
      "comparison": "Wildheart (Elderwood Prison) stalls entire boss waves safely; Chrono Walker deletes dangerous priority threats.",
      "disambiguation": null
    },
    {
      "baseName": "Duelist",
      "classKey": "duelist",
      "classLabel": "Duelist (D)",
      "rarity": "Normal",
      "baseIcon": "/images/games/slotbound/icons/png-cb62103744777cd0a4b2afca.webp",
      "baseStats": "HP 120 · ATK 23 · ASPD 24 · Range 60",
      "branchA": {
        "t2Name": "Emperor",
        "t2Icon": "/images/games/slotbound/icons/png-4578fbf4d526ddeaac92945c.webp",
        "t2Stats": "HP 180 · ATK 34 · ASPD 25 · Range 60",
        "t2Skill": "Blood Surge",
        "t3Name": "Sword Emperor",
        "t3Icon": "/images/games/slotbound/icons/png-49ccc7d118606e035d165a1e.webp",
        "t3Stats": "HP 260 · ATK 44 · ASPD 28 · Range 60",
        "faction": "Empire",
        "skillName": "Emperor's Roar",
        "skillMeta": "Sword Emperor · CD 5s",
        "skillSummary": "Roars to gather strength, then deals ATK 300% damage to an enemy.",
        "skillHref": "/games/slotbound/wiki/skills?q=Emperor's%20Roar",
        "role": "Charged 300% Executioner",
        "verdict": "Channels for 1.2s to deliver a massive 300% single-target strike every 5s."
      },
      "branchB": {
        "t2Name": "Veteran",
        "t2Icon": "/images/games/slotbound/icons/png-6945fa648bb322a669f15175.webp",
        "t2Stats": "HP 210 · ATK 30 · ASPD 24 · Range 60",
        "t2Skill": "Piercing Thrust",
        "t3Name": "General",
        "t3Icon": "/images/games/slotbound/icons/png-7a62b09a9fd8c391149d3ceb.webp",
        "t3Stats": "HP 360 · ATK 40 · ASPD 24 · Range 60",
        "faction": "Outlaw",
        "skillName": "Earth Crush",
        "skillMeta": "General · CD 4s",
        "skillSummary": "Slams the ground, dealing ATK 160% damage to each of up to 2 enemies.",
        "skillHref": "/games/slotbound/wiki/skills?q=Earth%20Crush",
        "role": "Dual-Target Cleave Bruiser",
        "verdict": "Strikes 2 enemies simultaneously for 160% ATK damage on a snappy 4s cooldown."
      },
      "comparison": "Sword Emperor bursts down early Empire single targets; General covers wider Outlaw swarms with 360 base HP.",
      "disambiguation": null
    },
    {
      "baseName": "Druid",
      "classKey": "duelist",
      "classLabel": "Duelist (D)",
      "rarity": "Advanced",
      "baseIcon": "/images/games/slotbound/icons/png-f5a7acb22b5e40f14c58ac64.webp",
      "baseStats": "HP 160 · ATK 34 · ASPD 26 · Range 60",
      "branchA": {
        "t2Name": "Ent",
        "t2Icon": "/images/games/slotbound/icons/png-a722cbc17c9594cbd8613689.webp",
        "t2Stats": "HP 300 · ATK 48 · ASPD 22 · Range 60",
        "t2Skill": "Life Sap",
        "t3Name": "Ent Lord",
        "t3Icon": "/images/games/slotbound/icons/png-7ee7e608fdfe507dfe7388b4.webp",
        "t3Stats": "HP 480 · ATK 58 · ASPD 22 · Range 60",
        "faction": "Forest",
        "skillName": "Root Drain",
        "skillMeta": "Ent Lord · CD 5s",
        "skillSummary": "Deals 80% ATK damage to up to 3 nearby enemies and restores 4% max HP for each enemy hit.",
        "skillHref": "/games/slotbound/wiki/skills?q=Root%20Drain",
        "role": "Premier Lifesteal Tank",
        "verdict": "Hits up to 3 nearby enemies (80%) while healing 4% max HP per enemy hit."
      },
      "branchB": {
        "t2Name": "Victor",
        "t2Icon": "/images/games/slotbound/icons/png-03dd41a5aae63840ef1713fd.webp",
        "t2Stats": "HP 180 · ATK 40 · ASPD 24 · Range 60",
        "t2Skill": "Volt Saw",
        "t3Name": "Frankenstein",
        "t3Icon": "/images/games/slotbound/icons/png-a84d54546585ec0bd8640894.webp",
        "t3Stats": "HP 280 · ATK 65 · ASPD 24 · Range 60",
        "faction": "Engineer",
        "skillName": "Overload Discharge",
        "skillMeta": "Frankenstein · CD 5s",
        "skillSummary": "Deals 90% ATK damage to up to 4 enemies. Kills chain 45% ATK damage to up to 2 nearby enemies.",
        "skillHref": "/games/slotbound/wiki/skills?q=Overload%20Discharge",
        "role": "Chain-Lightning Sweeper",
        "verdict": "Hits 4 enemies for 90% and chains 45% shock damage to 2 nearby foes on every kill."
      },
      "comparison": "Ent Lord is Forest’s cornerstone self-sustaining tank; Frankenstein brings Engineer shock wave clear.",
      "disambiguation": null
    },
    {
      "baseName": "Guardian",
      "classKey": "duelist",
      "classLabel": "Duelist (D)",
      "rarity": "Rare",
      "baseIcon": "/images/games/slotbound/icons/png-d0353373a2fb12dc685b8561.webp",
      "baseStats": "HP 220 · ATK 46 · ASPD 26 · Range 60",
      "branchA": {
        "t2Name": "Paladin",
        "t2Icon": "/images/games/slotbound/icons/png-d40c6560fbef7cac84ea18e7.webp",
        "t2Stats": "HP 340 · ATK 60 · ASPD 22 · Range 60",
        "t2Skill": "Condemning Strike",
        "t3Name": "Arbiter",
        "t3Icon": "/images/games/slotbound/icons/png-e3495f456d17f2771070ae5a.webp",
        "t3Stats": "HP 520 · ATK 84 · ASPD 22 · Range 60",
        "faction": "Holy",
        "skillName": "Judgment’s Radiance",
        "skillMeta": "Arbiter · CD 7s · Targets 2",
        "skillSummary": "Raises a hammer to release a burst of light, dealing ATK 180% damage to each of up to 2 nearby enemies and preventing skill use for 3 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Judgment%E2%80%99s%20Radiance",
        "role": "3s Squad Silence Specialist",
        "verdict": "Hits 2 enemies (180%) and silences skills for 3s (1.5s vs bosses). Essential anti-caster tech."
      },
      "branchB": {
        "t2Name": "Frostblade",
        "t2Icon": "/images/games/slotbound/icons/png-a03a8a663c5af6582ed7466e.webp",
        "t2Stats": "HP 260 · ATK 54 · ASPD 28 · Range 60",
        "t2Skill": "Frost Spike",
        "t3Name": "Frost Empress",
        "t3Icon": "/images/games/slotbound/icons/png-2eb47781c48878f33cc5a02e.webp",
        "t3Stats": "HP 360 · ATK 74 · ASPD 28 · Range 60",
        "faction": "Arcane",
        "skillName": "Glacial Shatter",
        "skillMeta": "Frost Empress · CD 7s · Targets 3",
        "skillSummary": "Ice pillars deal ATK 80% damage to each of up to 3 enemies in front and freeze them for 1.5 seconds. Shattering pillars deal an additional ATK 70% damage to each.",
        "skillHref": "/games/slotbound/wiki/skills?q=Glacial%20Shatter",
        "role": "AoE Freeze + Shatter Burst",
        "verdict": "Deals 80% + 1.5s Freeze to 3 targets; shattering ice pops for another 70% AoE damage."
      },
      "comparison": "Arbiter shuts down deadly enemy spellcasters (Holy); Frost Empress stalls swarms & amplifies Seal Assault.",
      "disambiguation": null
    },
    {
      "baseName": "Shade",
      "classKey": "duelist",
      "classLabel": "Duelist (D)",
      "rarity": "Legendary",
      "baseIcon": "/images/games/slotbound/icons/png-f9544cb027d7fe85e42f84ef.webp",
      "baseStats": "HP 250 · ATK 54 · ASPD 26 · Range 60",
      "branchA": {
        "t2Name": "Specter",
        "t2Icon": "/images/games/slotbound/icons/png-2eeeb1cd46bf911bc58d3f54.webp",
        "t2Stats": "HP 430 · ATK 86 · ASPD 18 · Range 60",
        "t2Skill": "Shrink Ray",
        "t3Name": "Titan",
        "t3Icon": "/images/games/slotbound/icons/png-9501b6c92ef49933660e871c.webp",
        "t3Stats": "HP 650 · ATK 124 · ASPD 16 · Range 60",
        "faction": "Undead",
        "skillName": "Titan's Gaze",
        "skillMeta": "Titan · CD 7s · Targets 2",
        "skillSummary": "Fires a Shrink Ray, dealing ATK 140% damage to up to 2 enemies in front. Enemies hit shrink for 3 seconds, dealing 35% less direct damage.",
        "skillHref": "/games/slotbound/wiki/skills?q=Titan's%20Gaze",
        "role": "Endless No.1 Mitigation Carry",
        "verdict": "Hits 2 foes (140%) and shrinks them for 3s—cutting their direct damage dealt by 35% (5.5s with Lingering Gaze!)."
      },
      "branchB": {
        "t2Name": "Reaper",
        "t2Icon": "/images/games/slotbound/icons/png-a2cc756d038438c09b4487a9.webp",
        "t2Stats": "HP 300 · ATK 90 · ASPD 22 · Range 60",
        "t2Skill": "Reaper's Dance",
        "t3Name": "Soul Reaper",
        "t3Icon": "/images/games/slotbound/icons/png-bbd733bcd7789942377eab17.webp",
        "t3Stats": "HP 430 · ATK 128 · ASPD 22 · Range 60",
        "faction": "Abyss",
        "skillName": "Soul Severance",
        "skillMeta": "Soul Reaper · CD 8s · Targets 4",
        "skillSummary": "Unleashes the power of twin scythes in every direction, dealing ATK 180% damage to up to 4 nearby enemies each.",
        "skillHref": "/games/slotbound/wiki/skills?q=Soul%20Severance",
        "role": "4-Target Spinning Cleaver",
        "verdict": "Whirls for 180% damage against up to 4 surrounding enemies with 128 base ATK."
      },
      "comparison": "Titan is nearly mandatory in deep Endless to survive boss bursts; Soul Reaper clears crowded Abyss lanes fast.",
      "disambiguation": null
    },
    {
      "baseName": "Angel",
      "classKey": "duelist",
      "classLabel": "Duelist (D)",
      "rarity": "Prism",
      "baseIcon": "/images/games/slotbound/icons/png-2ccf685f7d16417ec0e48364.webp",
      "baseStats": "HP 320 · ATK 66 · ASPD 26 · Range 60",
      "branchA": {
        "t2Name": "Archangel",
        "t2Icon": "/images/games/slotbound/icons/png-e3942eaa3aeaf67fde6926a2.webp",
        "t2Stats": "HP 460 · ATK 92 · ASPD 24 · Range 60",
        "t2Skill": "Heaven's Judgment",
        "t3Name": "Dominion",
        "t3Icon": "/images/games/slotbound/icons/png-509f7d925cca7aa1864582c4.webp",
        "t3Stats": "HP 700 · ATK 124 · ASPD 24 · Range 65",
        "faction": "Celestial",
        "skillName": "Absolute Judgment",
        "skillMeta": "Dominion · CD 9s · Targets 1",
        "skillSummary": "Judges an enemy with light for ATK 450% damage. Judging the same enemy again in a row raises the damage to 650%, then 850%.",
        "skillHref": "/games/slotbound/wiki/skills?q=Absolute%20Judgment",
        "role": "Single-Target Boss Nuke",
        "verdict": "Escalates consecutive hits on the same target from 450% → 650% → 850% ATK damage."
      },
      "branchB": {
        "t2Name": "Fallen Angel",
        "t2Icon": "/images/games/slotbound/icons/png-9f3cd4265a842def07132f70.webp",
        "t2Stats": "HP 350 · ATK 72 · ASPD 20 · Range 60",
        "t2Skill": "Rupturing Descent",
        "t3Name": "Angel of Ruin",
        "t3Icon": "/images/games/slotbound/icons/png-0f147b7614944422c934b1ef.webp",
        "t3Stats": "HP 560 · ATK 108 · ASPD 18 · Range 65",
        "faction": "Abyss",
        "skillName": "Doom Resonance",
        "skillMeta": "Angel of Ruin · CD 9s · Targets 4",
        "skillSummary": "Plunges down, dealing 200% ATK damage to each of up to 4 enemies. A shockwave bursts from each enemy hit, dealing 60% ATK damage to the other enemies hit nearby.",
        "skillHref": "/games/slotbound/wiki/skills?q=Doom%20Resonance",
        "role": "Dive Shockwave AoE",
        "verdict": "Slams 4 enemies for 200%, triggering 60% shockwaves around every struck enemy."
      },
      "comparison": "Dominion is the highest single-target boss killer in Slotbound; Angel of Ruin shines in dense Abyss AoE waves.",
      "disambiguation": null
    },
    {
      "baseName": "Jester",
      "classKey": "jester",
      "classLabel": "Jester (J)",
      "rarity": "Special",
      "baseIcon": "/images/games/slotbound/icons/png-a2e9117ff15dc0e014d3d9bf.webp",
      "baseStats": "HP 90 · ATK 32 · ASPD 20 · Range 140",
      "branchA": {
        "t2Name": "Trickster",
        "t2Icon": "/images/games/slotbound/icons/png-8e8f0ac1b04e5a74e23be961.webp",
        "t2Stats": "HP 125 · ATK 42 · ASPD 19 · Range 145",
        "t2Skill": "Charm",
        "t3Name": "Illusionist",
        "t3Icon": "/images/games/slotbound/icons/png-bc5043c7530f4c6677c4b472.webp",
        "t3Stats": "HP 210 · ATK 66 · ASPD 19 · Range 150",
        "faction": "Unaligned",
        "skillName": "Mass Charm",
        "skillMeta": "Illusionist · CD 10s · Targets 2",
        "skillSummary": "Turns up to 2 nearest non-boss enemies into allies for 3 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Mass%20Charm",
        "role": "Dual Enemy Charm Engine",
        "verdict": "Charms the 2 closest non-boss enemies for 3s to fight on your side (150% ATK vs immune bosses with Spite)."
      },
      "branchB": {
        "t2Name": "Ferret Tamer",
        "t2Icon": "/images/games/slotbound/icons/png-6d70912f35431e6aca59e41f.webp",
        "t2Stats": "HP 155 · ATK 34 · ASPD 20 · Range 140",
        "t2Skill": "Ferret Courier",
        "t3Name": "Ringmaster",
        "t3Icon": "/images/games/slotbound/icons/png-0c0bd82e9afe442b24b7362f.webp",
        "t3Stats": "HP 275 · ATK 50 · ASPD 20 · Range 140",
        "faction": "Unaligned",
        "skillName": "Ferret Express",
        "skillMeta": "Ringmaster · CD 8s · Targets 2",
        "skillSummary": "The ferret delivers cards to up to 2 allies, reducing each ally's remaining skill cooldown by 2 seconds.",
        "skillHref": "/games/slotbound/wiki/skills?q=Ferret%20Express",
        "role": "Squad Cooldown Delivery Engine",
        "verdict": "Dispatches ferrets reducing 2 allies’ active skill cooldowns by -2s per trigger."
      },
      "comparison": "Obtained mostly via Special Stone (15%). Pick Illusionist to turn enemy elites against each other; pick Ringmaster to turbo-charge healers & Archmages.",
      "disambiguation": null
    }
  ],
  "signaturePicks": [
    {
      "target": "Templar",
      "codes": [
        "W19",
        "W20"
      ],
      "tier": "T0",
      "why": "Protects +1 ally and adds up to +25% shared max HP shield—makes Templar unkillable.",
      "effects": [
        {
          "code": "W19",
          "name": "Wider Oath",
          "summary": "Lv.1: Guardian Oath protects 1 additional ally. Shared shield +5%. → Lv.5: Guardian Oath protects 1 additional ally. Shared shield +15%."
        },
        {
          "code": "W20",
          "name": "Deep Oath",
          "summary": "Lv.1: Guardian Oath: shared shield +10%. → Lv.5: Guardian Oath: shared shield +25%."
        }
      ]
    },
    {
      "target": "Grail Knight",
      "codes": [
        "W29",
        "W30"
      ],
      "tier": "T0",
      "why": "Blocks a 2nd hit up to 50% and drops 1 extra 8s Guardian Sword—huge anti-burst Endless safety.",
      "effects": [
        {
          "code": "W29",
          "name": "Stalwart Swords",
          "summary": "Lv.1: Each guardian sword fully blocks the first hit, then blocks 20% of a second hit before vanishing. → Lv.5: Each guardian sword fully blocks the first hit, then blocks 50% of a second hit before vanishing."
        },
        {
          "code": "W30",
          "name": "Wider Swordfall",
          "summary": "Lv.1: Place a guardian sword over 1 additional ally. Swords last 6 seconds. → Lv.5: Place a guardian sword over 1 additional ally. Swords last 8 seconds."
        }
      ]
    },
    {
      "target": "Phantom",
      "codes": [
        "W27"
      ],
      "tier": "T0",
      "why": "Focuses Flash Barrage on 2 priority targets with a 490% opening strike.",
      "effects": [
        {
          "code": "W27",
          "name": "Twin Flash",
          "summary": "Lv.1: Flash Barrage strikes only 2 enemies. First: 340% ATK. Second: 150%. → Lv.5: Flash Barrage strikes only 2 enemies. First: 490% ATK. Second: 225%."
        }
      ]
    },
    {
      "target": "Pirate King / Outlaw / Executioner",
      "codes": [
        "W17",
        "S11",
        "S14"
      ],
      "tier": "T0",
      "why": "100% Defense Ignore punches straight through armored bosses; Rapid Bleeding halves bleed tick duration + 20% total.",
      "effects": [
        {
          "code": "W17",
          "name": "Guardbreaker",
          "summary": "Lv.1: Basic attacks ignore 40% of enemy defenses. → Lv.5: Basic attacks ignore 100% of enemy defenses."
        },
        {
          "code": "S11",
          "name": "Guard Piercer",
          "summary": "Lv.1: Basic attacks ignore 40% of enemy defenses. → Lv.5: Basic attacks ignore 100% of enemy defenses."
        },
        {
          "code": "S14",
          "name": "Rapid Bleeding",
          "summary": "Lv.1: Bleeds you inflict deal their damage in half the time. Total bleed damage +5%. → Lv.5: Bleeds you inflict deal their damage in half the time. Total bleed damage +20%."
        }
      ]
    },
    {
      "target": "Eclipse",
      "codes": [
        "A26"
      ],
      "tier": "T0",
      "why": "Turns Eclipse Snipe into a single-target 510% boss-killer beam.",
      "effects": [
        {
          "code": "A26",
          "name": "Duel Snipe",
          "summary": "Lv.1: Eclipse Snipe deals 390% ATK damage to 1 enemy, with no follow-up shots. → Lv.5: Eclipse Snipe deals 510% ATK damage to 1 enemy, with no follow-up shots."
        }
      ]
    },
    {
      "target": "High Priest",
      "codes": [
        "M13",
        "M14"
      ],
      "tier": "T0",
      "why": "Transfers up to 100% overheal to injured adjacent allies—zero wasted healing ticks.",
      "effects": [
        {
          "code": "M13",
          "name": "Healing Relay",
          "summary": "Lv.1: Transfer 60% of a fully healed ally's remaining healing to an injured ally beside you. → Lv.5: Transfer 100% of a fully healed ally's remaining healing to an injured ally beside you."
        },
        {
          "code": "M14",
          "name": "Shared Healing",
          "summary": "Lv.1: Share 20% of excess healing with 1 injured ally beside you. → Lv.5: Share 45% of excess healing with 1 injured ally beside you."
        }
      ]
    },
    {
      "target": "Undine",
      "codes": [
        "M25"
      ],
      "tier": "T0",
      "why": "Cleanses 1 extra debuff and pushes Triple Tide healing by +35%.",
      "effects": [
        {
          "code": "M25",
          "name": "Deep Cleansing",
          "summary": "Lv.1: Triple Tide removes 1 additional debuff. Healing +15%. → Lv.5: Triple Tide removes 1 additional debuff. Healing +35%."
        }
      ]
    },
    {
      "target": "Archmage",
      "codes": [
        "M30",
        "M29"
      ],
      "tier": "T0",
      "why": "Splits Arcane Unleashing into 4 focus-fire beams (+15% damage) and front-loads damage.",
      "effects": [
        {
          "code": "M30",
          "name": "Fourfold Unleashing",
          "summary": "Lv.1: Arcane Unleashing splits into four beams. Total damage +5%. With fewer enemies, multiple beams focus on the same target. → Lv.5: Arcane Unleashing splits into four beams. Total damage +15%. With fewer enemies, multiple beams focus on the same target."
        },
        {
          "code": "M29",
          "name": "Reversed Beam",
          "summary": "Lv.1: Arcane Unleashing starts at full strength and grows weaker. Total damage +5%. → Lv.5: Arcane Unleashing starts at full strength and grows weaker. Total damage +15%."
        }
      ]
    },
    {
      "target": "Oracle",
      "codes": [
        "M34",
        "M33"
      ],
      "tier": "T0",
      "why": "Cuts Prophetic Mirror CD from 9s → 6s and duplicates at 160% of Oracle’s ATK.",
      "effects": [
        {
          "code": "M34",
          "name": "Swift Prophecy",
          "summary": "Lv.1: Prophetic Mirror: cooldown becomes 8 seconds. → Lv.5: Prophetic Mirror: cooldown becomes 6 seconds."
        },
        {
          "code": "M33",
          "name": "Single Prophecy",
          "summary": "Lv.1: Copy an attack spell from 1 ally: the nearest. Copy power: 120%, based on your ATK. → Lv.5: Copy an attack spell from 1 ally: the nearest. Copy power: 160%, based on your ATK."
        }
      ]
    },
    {
      "target": "Lich Lord",
      "codes": [
        "M35",
        "M36"
      ],
      "tier": "T0",
      "why": "Drops Legion cooldown to 5.5s and forces all undead summons to focus-fire +20%.",
      "effects": [
        {
          "code": "M35",
          "name": "Relentless Legion",
          "summary": "Lv.1: Legion of the Dead: cooldown becomes 7 seconds. → Lv.5: Legion of the Dead: cooldown becomes 5.5 seconds."
        },
        {
          "code": "M36",
          "name": "Focus Order",
          "summary": "Lv.1: Your undead prioritize your attack target. Their basic attack damage against it +8%. → Lv.5: Your undead prioritize your attack target. Their basic attack damage against it +20%."
        }
      ]
    },
    {
      "target": "Winged Hussar",
      "codes": [
        "H18",
        "H19"
      ],
      "tier": "T0",
      "why": "Fires squad ASPD buffs at just 2 charges while cleansing Stun/Silence/Fear from 5 allies.",
      "effects": [
        {
          "code": "H18",
          "name": "Quick Signal",
          "summary": "Lv.1: Send the signal at 2 wing charges. Its attack speed bonus becomes 12%. → Lv.5: Send the signal at 2 wing charges. Its attack speed bonus becomes 20%."
        },
        {
          "code": "H19",
          "name": "Rallying Signal",
          "summary": "Lv.1: When you send the signal, remove 1 stun, silence or fear from each of 1 allies receiving it. → Lv.5: When you send the signal, remove 1 stun, silence or fear from each of 5 allies receiving it."
        }
      ]
    },
    {
      "target": "Crescent Queen",
      "codes": [
        "H22",
        "H23"
      ],
      "tier": "T0",
      "why": "Converts 35% of stored damage into shields or funnels 130% emergency heal onto 1 dying carry.",
      "effects": [
        {
          "code": "H22",
          "name": "Lunar Veil",
          "summary": "Lv.1: Crescent Requital divides 15% of its stored amount into shields for its healing targets. → Lv.5: Crescent Requital divides 35% of its stored amount into shields for its healing targets."
        },
        {
          "code": "H23",
          "name": "Cradled Moon",
          "summary": "Lv.1: Crescent Requital heals only 1 ally: the one with the lowest HP percentage. Total healing: 110%. → Lv.5: Crescent Requital heals only 1 ally: the one with the lowest HP percentage. Total healing: 130%."
        }
      ]
    },
    {
      "target": "Wildheart",
      "codes": [
        "H24",
        "H25"
      ],
      "tier": "T0",
      "why": "Scales Elderwood Prison durability to 40% max HP and locks 3 enemies simultaneously.",
      "effects": [
        {
          "code": "H24",
          "name": "Thick Roots",
          "summary": "Lv.1: Cage durability becomes 20% of your max HP. → Lv.5: Cage durability becomes 40% of your max HP."
        },
        {
          "code": "H25",
          "name": "Spreading Roots",
          "summary": "Lv.1: Elderwood Prison imprisons 3 enemies. Each takes 110% ATK damage. → Lv.5: Elderwood Prison imprisons 3 enemies. Each takes 130% ATK damage."
        }
      ]
    },
    {
      "target": "Titan",
      "codes": [
        "D20"
      ],
      "tier": "T0",
      "why": "Extends -35% enemy damage Shrink duration from 3s → 5.5s for near-100% Endless uptime.",
      "effects": [
        {
          "code": "D20",
          "name": "Lingering Gaze",
          "summary": "Lv.1: Titan's Gaze: shrink duration becomes 3.5 seconds. → Lv.5: Titan's Gaze: shrink duration becomes 5.5 seconds."
        }
      ]
    },
    {
      "target": "Arbiter / Frost Empress",
      "codes": [
        "D15",
        "D16"
      ],
      "tier": "T0",
      "why": "Squad gains +12% damage vs silenced/frozen foes; Arbiter slashes silenced enemies’ ATK by 40%.",
      "effects": [
        {
          "code": "D15",
          "name": "Seal Assault",
          "summary": "Lv.1: Allies deal 5% more damage to enemies you have silenced or frozen. → Lv.5: Allies deal 12% more damage to enemies you have silenced or frozen."
        },
        {
          "code": "D16",
          "name": "Weight of Silence",
          "summary": "Lv.1: Enemies silenced by your judgment also deal 15% less basic attack damage. → Lv.5: Enemies silenced by your judgment also deal 40% less basic attack damage."
        }
      ]
    },
    {
      "target": "Dominion",
      "codes": [
        "D25"
      ],
      "tier": "T0",
      "why": "Splashes 150% ATK from Absolute Judgment onto an adjacent enemy—doubles wave clear.",
      "effects": [
        {
          "code": "D25",
          "name": "Shared Verdict",
          "summary": "Lv.1: Absolute Judgment also deals 60% ATK damage to 1 nearby enemy. → Lv.5: Absolute Judgment also deals 150% ATK damage to 1 nearby enemy."
        }
      ]
    },
    {
      "target": "Illusionist / Ringmaster",
      "codes": [
        "J11",
        "J13",
        "J14"
      ],
      "tier": "T0",
      "why": "Deals 150% ATK vs charm-immune bosses, speeds ferret by +80%, and delivers CD cuts to 1 more ally.",
      "effects": [
        {
          "code": "J11",
          "name": "Spite",
          "summary": "Lv.1: Against enemies immune to charm, deal 60% of your ATK as damage instead. → Lv.5: Against enemies immune to charm, deal 150% of your ATK as damage instead."
        },
        {
          "code": "J13",
          "name": "Express Delivery",
          "summary": "Lv.1: Your delivery ferret gains 20% Move Speed. → Lv.5: Your delivery ferret gains 80% Move Speed."
        },
        {
          "code": "J14",
          "name": "Extra Delivery",
          "summary": "Lv.1: Deliveries reach 1 additional ally. Additional delivery effect: 30% of the original. → Lv.5: Deliveries reach 1 additional ally. Additional delivery effect: 60% of the original."
        }
      ]
    }
  ],
  "classPoolRecommendations": [
    {
      "classKey": "warrior",
      "classLabel": "Warrior Pool (10:W)",
      "t0": [
        {
          "code": "W17",
          "name": "Guardbreaker",
          "summary": "Lv.1: Basic attacks ignore 40% of enemy defenses. → Lv.5: Basic attacks ignore 100% of enemy defenses."
        },
        {
          "code": "W14",
          "name": "Wide Cleave",
          "summary": "Lv.1: Area attacks hit 1 additional enemy. Additional damage: 15% of your ATK. → Lv.5: Area attacks hit 1 additional enemy. Additional damage: 30% of your ATK."
        },
        {
          "code": "W11",
          "name": "Crowd Guard",
          "summary": "Lv.1: Take 10% less damage while at least 2 enemies are beside you. → Lv.5: Take 24% less damage while at least 2 enemies are beside you."
        }
      ],
      "t1": [
        {
          "code": "W01",
          "name": "Front Guard",
          "summary": "Lv.1: Take 15% less damage from enemy projectiles coming from the front. → Lv.5: Take 30% less damage from enemy projectiles coming from the front."
        },
        {
          "code": "W10",
          "name": "Rescue Shield",
          "summary": "Lv.1: Grant 1 ally beside you at 35% HP or lower a shield equal to 10% of their max HP. 1 use per battle. → Lv.5: Grant 1 ally beside you at 35% HP or lower a shield equal to 24% of their max HP. 1 use per battle."
        },
        {
          "code": "W12",
          "name": "Finisher",
          "summary": "Lv.1: Deal 20% more basic attack damage to enemies at 30% HP or lower. → Lv.5: Deal 40% more basic attack damage to enemies at 30% HP or lower."
        }
      ],
      "caution": [
        {
          "code": "W06",
          "name": "Bodyguard",
          "summary": "Lv.1: Take 12% of the damage meant for 1 ally right behind you. → Lv.5: Take 30% of the damage meant for 1 ally right behind you."
        }
      ],
      "note": "Guardbreaker (100% def ignore) scales late-game melee DPS; Crowd Guard is staple tank mitigation. Skip Bodyguard unless the Warrior is ultra-tanky."
    },
    {
      "classKey": "archer",
      "classLabel": "Archer Pool (10:A)",
      "t0": [
        {
          "code": "A13",
          "name": "Follow-up Shot",
          "summary": "Lv.1: Fire 1 additional projectile at an enemy hit by your skill. Additional damage: 30% of your ATK. → Lv.5: Fire 1 additional projectile at an enemy hit by your skill. Additional damage: 80% of your ATK."
        },
        {
          "code": "A11",
          "name": "Extra Volley",
          "summary": "Lv.1: Shooting skills hit 1 additional enemy. Additional shot damage: 30% of one original shot. → Lv.5: Shooting skills hit 1 additional enemy. Additional shot damage: 60% of one original shot."
        },
        {
          "code": "A14",
          "name": "Spread Fire",
          "summary": "Lv.1: Skills that attack multiple enemies deal 8% more damage. → Lv.5: Skills that attack multiple enemies deal 20% more damage."
        }
      ],
      "t1": [
        {
          "code": "A04",
          "name": "Focus Fire",
          "summary": "Lv.1: Deal 6% more basic attack damage to enemies an ally is also attacking. → Lv.5: Deal 16% more basic attack damage to enemies an ally is also attacking."
        },
        {
          "code": "A07",
          "name": "Range Pressure",
          "summary": "Lv.1: Your basic attacks reduce the ranged target’s basic attack Range by 18. → Lv.5: Your basic attacks reduce the ranged target’s basic attack Range by 44."
        },
        {
          "code": "A01",
          "name": "Long Shot",
          "summary": "Lv.1: Deal 5% more basic attack damage to distant enemies. → Lv.5: Deal 14% more basic attack damage to distant enemies."
        }
      ],
      "caution": [
        {
          "code": "A09",
          "name": "Heavy Shot",
          "summary": "Lv.1: Basic attack damage +15%. ASPD -10%. → Lv.5: Basic attack damage +30%. ASPD -10%."
        }
      ],
      "note": "Follow-up Shot, Extra Volley, and Spread Fire turn shooting skills into AoE barrages. Avoid Heavy Shot (-10% ASPD) on on-hit passives."
    },
    {
      "classKey": "spear",
      "classLabel": "Spear Pool (10:S)",
      "t0": [
        {
          "code": "S11",
          "name": "Guard Piercer",
          "summary": "Lv.1: Basic attacks ignore 40% of enemy defenses. → Lv.5: Basic attacks ignore 100% of enemy defenses."
        },
        {
          "code": "S06",
          "name": "Pierce",
          "summary": "Lv.1: Basic attacks also hit 1 enemy behind the target for 10% of your ATK. → Lv.5: Basic attacks also hit 1 enemy behind the target for 25% of your ATK."
        },
        {
          "code": "S07",
          "name": "Break the Front",
          "summary": "Lv.1: Deal 20% more basic attack damage to enemies at 70% HP or higher. → Lv.5: Deal 40% more basic attack damage to enemies at 70% HP or higher."
        }
      ],
      "t1": [
        {
          "code": "S12",
          "name": "Side Thrust",
          "summary": "Lv.1: Basic attacks also hit 1 other enemy beside the target for extra damage equal to 8% of your ATK. → Lv.5: Basic attacks also hit 1 other enemy beside the target for extra damage equal to 20% of your ATK."
        },
        {
          "code": "S04",
          "name": "Brace for Impact",
          "summary": "Lv.1: Take 20% less damage from each enemy's first melee attack. Slightly knock that attacker back. → Lv.5: Take 50% less damage from each enemy's first melee attack. Slightly knock that attacker back."
        },
        {
          "code": "S10",
          "name": "Ally Guard",
          "summary": "Lv.1: 1 melee ally beside you takes 12% less projectile damage. → Lv.5: 1 melee ally beside you takes 30% less projectile damage."
        }
      ],
      "caution": [
        {
          "code": "S03",
          "name": "Second Rank",
          "summary": "Lv.1: With an ally right in front of you, deal 5% more basic attack damage. → Lv.5: With an ally right in front of you, deal 14% more basic attack damage."
        },
        {
          "code": "S09",
          "name": "Long Thrust",
          "summary": "Lv.1: With an ally right in front of you, basic attack Range +8. → Lv.5: With an ally right in front of you, basic attack Range +20."
        }
      ],
      "note": "Guard Piercer + Pierce + Break the Front clear waves fastest; Second Rank / Long Thrust are strictly back-row sub-DPS picks."
    },
    {
      "classKey": "mage",
      "classLabel": "Mage Pool (10:M)",
      "t0": [
        {
          "code": "M10",
          "name": "Mixed Magic",
          "summary": "Lv.1: Skill damage +3% for each other class beside you, up to 3 classes. → Lv.5: Skill damage +7% for each other class beside you, up to 3 classes."
        },
        {
          "code": "M08",
          "name": "Wide Spell",
          "summary": "Lv.1: Attack skill area +10%. → Lv.5: Attack skill area +30%."
        },
        {
          "code": "M03",
          "name": "Spell Ward",
          "summary": "Lv.1: 1 ally beside you takes 8% less skill damage. → Lv.5: 1 ally beside you takes 20% less skill damage."
        }
      ],
      "t1": [
        {
          "code": "M05",
          "name": "Magic Wall",
          "summary": "Lv.1: Take 6% less projectile damage. Projectiles cannot pierce through you. → Lv.5: Take 16% less projectile damage. Projectiles cannot pierce through you."
        },
        {
          "code": "M01",
          "name": "Clear Mind",
          "summary": "Lv.1: Stuns and silences on you last 10% less time. → Lv.5: Stuns and silences on you last 25% less time."
        },
        {
          "code": "M17",
          "name": "Shared Ward",
          "summary": "Lv.1: 2 allies beside you take 6% less area damage. → Lv.5: 2 allies beside you take 16% less area damage."
        }
      ],
      "caution": [
        {
          "code": "M15",
          "name": "Focused Heal",
          "summary": "Lv.1: Heal 1 fewer ally. Healing per ally +30%. → Lv.5: Heal 1 fewer ally. Healing per ally +60%."
        }
      ],
      "note": "Mixed Magic (+21% skill damage beside 3 other classes) & Wide Spell define spell/heal Mages. Only take Focused Heal in 1-tank comps."
    },
    {
      "classKey": "cavalry",
      "classLabel": "Cavalry Pool (10:H)",
      "t0": [
        {
          "code": "H02",
          "name": "Steady Charge",
          "summary": "Lv.1: You cannot be knocked back while moving. Take 4% less damage while moving. → Lv.5: You cannot be knocked back while moving. Take 10% less damage while moving."
        },
        {
          "code": "H04",
          "name": "Ranged Hunter",
          "summary": "Lv.1: Deal 10% more basic attack damage to ranged enemies. → Lv.5: Deal 25% more basic attack damage to ranged enemies."
        },
        {
          "code": "H13",
          "name": "Breakthrough",
          "summary": "Lv.1: Your first basic attack against each enemy deals 15% more damage. That attack also slightly knocks the enemy back. → Lv.5: Your first basic attack against each enemy deals 38% more damage. That attack also slightly knocks the enemy back."
        }
      ],
      "t1": [
        {
          "code": "H05",
          "name": "Trample",
          "summary": "Lv.1: After moving, your basic attack also hits 1 other enemy beside the target for extra damage equal to 20% of your ATK. → Lv.5: After moving, your basic attack also hits 1 other enemy beside the target for extra damage equal to 50% of your ATK."
        },
        {
          "code": "H08",
          "name": "Pursuit",
          "summary": "Lv.1: Basic attacks aimed at moving enemies deal 20% more damage. → Lv.5: Basic attacks aimed at moving enemies deal 40% more damage."
        },
        {
          "code": "H15",
          "name": "Formation Guard",
          "summary": "Lv.1: You and 1 melee ally beside you take 6% less projectile damage. → Lv.5: You and 1 melee ally beside you take 16% less projectile damage."
        }
      ],
      "caution": [
        {
          "code": "H01",
          "name": "Mobile Vanguard",
          "summary": "Lv.1: Gain 10% Move Speed. → Lv.5: Gain 25% Move Speed."
        },
        {
          "code": "H09",
          "name": "Mobility",
          "summary": "Lv.1: Movement slows on you are 20% weaker. → Lv.5: Movement slows on you are 50% weaker."
        }
      ],
      "note": "Steady Charge prevents knockback interrupts; Ranged Hunter + Breakthrough speed backline dives. Pure move-speed nodes come last."
    },
    {
      "classKey": "duelist",
      "classLabel": "Duelist Pool (10:D)",
      "t0": [
        {
          "code": "D06",
          "name": "Impact Guard",
          "summary": "Lv.1: If a single hit would deal at least 10% of your max HP, reduce that hit's damage by 10%. → Lv.5: If a single hit would deal at least 10% of your max HP, reduce that hit's damage by 25%."
        },
        {
          "code": "D02",
          "name": "Exploit Opening",
          "summary": "Lv.1: Deal 20% more basic attack damage to enemies using a skill. → Lv.5: Deal 45% more basic attack damage to enemies using a skill."
        },
        {
          "code": "D01",
          "name": "Focus",
          "summary": "Lv.1: Each consecutive basic attack against the same enemy increases basic attack damage by 2%. Stacks up to 5 times. → Lv.5: Each consecutive basic attack against the same enemy increases basic attack damage by 5%. Stacks up to 5 times."
        }
      ],
      "t1": [
        {
          "code": "D04",
          "name": "Paired Strike",
          "summary": "Lv.1: When using basic attacks against the same enemy as a melee ally beside you, deal extra damage equal to 8% of your ATK to that enemy. → Lv.5: When using basic attacks against the same enemy as a melee ally beside you, deal extra damage equal to 20% of your ATK to that enemy."
        },
        {
          "code": "D12",
          "name": "Ranged Guard",
          "summary": "Lv.1: Take 10% less projectile damage. → Lv.5: Take 25% less projectile damage."
        },
        {
          "code": "D08",
          "name": "Blade Focus",
          "summary": "Lv.1: Basic attack damage +5%. → Lv.5: Basic attack damage +14%."
        }
      ],
      "caution": [
        {
          "code": "D03",
          "name": "Isolation",
          "summary": "Lv.1: Deal 8% more basic attack damage to enemies separated from other enemies. → Lv.5: Deal 20% more basic attack damage to enemies separated from other enemies."
        },
        {
          "code": "D10",
          "name": "Isolated Guard",
          "summary": "Lv.1: Take 8% less damage from enemies separated from other enemies. → Lv.5: Take 20% less damage from enemies separated from other enemies."
        }
      ],
      "note": "Impact Guard (-25% damage on hits >=10% max HP) is S-tier anti-one-shot tech. Isolation nodes only help on stray stragglers."
    },
    {
      "classKey": "jester",
      "classLabel": "Jester Pool (10:J)",
      "t0": [
        {
          "code": "J08",
          "name": "Misdirection",
          "summary": "Lv.1: Basic attacks redirect the target’s next basic attack toward another enemy. Power: 60%. 1 time per enemy. Excludes bosses. → Lv.5: Basic attacks redirect the target’s next basic attack toward another enemy. Power: 100%. 1 time per enemy. Excludes bosses."
        },
        {
          "code": "J04",
          "name": "Support Card",
          "summary": "Lv.1: Follow up the basic attacks of 1 ally of a different class beside you. Additional projectile damage: 5% of that ally's basic attack damage. → Lv.5: Follow up the basic attacks of 1 ally of a different class beside you. Additional projectile damage: 15% of that ally's basic attack damage."
        }
      ],
      "t1": [
        {
          "code": "J06",
          "name": "Return to Sender",
          "summary": "Lv.1: When hit by an enemy projectile, reflect 15% of the damage taken back to the attacker. → Lv.5: When hit by an enemy projectile, reflect 30% of the damage taken back to the attacker."
        },
        {
          "code": "J02",
          "name": "Weakening Card",
          "summary": "Lv.1: Basic attacks reduce the target’s next attack damage by 5%. Also affects attack skills. → Lv.5: Basic attacks reduce the target’s next attack damage by 12%. Also affects attack skills."
        }
      ],
      "caution": [
        {
          "code": "J07",
          "name": "Trick Cloak",
          "summary": "Lv.1: Take 20% less poison, bleed, and burn damage. → Lv.5: Take 40% less poison, bleed, and burn damage."
        }
      ],
      "note": "Misdirection forces non-boss enemies to hit teammates for 100%; Trick Cloak (DoT cut) rarely matters on safe backline Jesters."
    }
  ],
  "allAwakenings": [
    {
      "code": "A01",
      "classKey": "archer",
      "name": "Long Shot",
      "kind": "Passive",
      "summary": "Lv.1: Deal 5% more basic attack damage to distant enemies. → Lv.5: Deal 14% more basic attack damage to distant enemies.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Long%20Shot"
    },
    {
      "code": "A02",
      "classKey": "archer",
      "name": "Close Shot",
      "kind": "Passive",
      "summary": "Lv.1: Deal 16% more basic attack damage to enemies beside you. → Lv.5: Deal 36% more basic attack damage to enemies beside you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Close%20Shot"
    },
    {
      "code": "A04",
      "classKey": "archer",
      "name": "Focus Fire",
      "kind": "Passive",
      "summary": "Lv.1: Deal 6% more basic attack damage to enemies an ally is also attacking. → Lv.5: Deal 16% more basic attack damage to enemies an ally is also attacking.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Focus%20Fire"
    },
    {
      "code": "A05",
      "classKey": "archer",
      "name": "Solo Shot",
      "kind": "Passive",
      "summary": "Lv.1: Deal 8% more basic attack damage while no other ally is beside you. → Lv.5: Deal 18% more basic attack damage while no other ally is beside you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Solo%20Shot"
    },
    {
      "code": "A07",
      "classKey": "archer",
      "name": "Range Pressure",
      "kind": "Passive",
      "summary": "Lv.1: Your basic attacks reduce the ranged target’s basic attack Range by 18. → Lv.5: Your basic attacks reduce the ranged target’s basic attack Range by 44.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Range%20Pressure"
    },
    {
      "code": "A08",
      "classKey": "archer",
      "name": "Long Reach",
      "kind": "Passive",
      "summary": "Lv.1: Basic attack Range +12. → Lv.5: Basic attack Range +25.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Long%20Reach"
    },
    {
      "code": "A09",
      "classKey": "archer",
      "name": "Heavy Shot",
      "kind": "Passive",
      "summary": "Lv.1: Basic attack damage +15%. ASPD -10%. → Lv.5: Basic attack damage +30%. ASPD -10%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Heavy%20Shot"
    },
    {
      "code": "A11",
      "classKey": "archer",
      "name": "Extra Volley",
      "kind": "Unique",
      "summary": "Lv.1: Shooting skills hit 1 additional enemy. Additional shot damage: 30% of one original shot. → Lv.5: Shooting skills hit 1 additional enemy. Additional shot damage: 60% of one original shot.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Extra%20Volley"
    },
    {
      "code": "A12",
      "classKey": "archer",
      "name": "Spread Out",
      "kind": "Passive",
      "summary": "Lv.1: Take 12% less area damage while no other ally is beside you. → Lv.5: Take 30% less area damage while no other ally is beside you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Spread%20Out"
    },
    {
      "code": "A13",
      "classKey": "archer",
      "name": "Follow-up Shot",
      "kind": "Unique",
      "summary": "Lv.1: Fire 1 additional projectile at an enemy hit by your skill. Additional damage: 30% of your ATK. → Lv.5: Fire 1 additional projectile at an enemy hit by your skill. Additional damage: 80% of your ATK.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Follow-up%20Shot"
    },
    {
      "code": "A14",
      "classKey": "archer",
      "name": "Spread Fire",
      "kind": "Unique",
      "summary": "Lv.1: Skills that attack multiple enemies deal 8% more damage. → Lv.5: Skills that attack multiple enemies deal 20% more damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Spread%20Fire"
    },
    {
      "code": "A15",
      "classKey": "archer",
      "name": "Double Blast",
      "kind": "Unique",
      "summary": "Lv.1: Skill explosions detonate once more. The extra blast hits 2 nearby enemies for 15% of your ATK. → Lv.5: Skill explosions detonate once more. The extra blast hits 2 nearby enemies for 35% of your ATK.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Double%20Blast"
    },
    {
      "code": "A16",
      "classKey": "archer",
      "name": "Cannon Pursuit",
      "kind": "Unique",
      "summary": "Lv.1: Prioritize enemies suppressed by Shatter Cannon. Basic attack damage against them +10%. → Lv.5: Prioritize enemies suppressed by Shatter Cannon. Basic attack damage against them +25%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Cannon%20Pursuit"
    },
    {
      "code": "A17",
      "classKey": "archer",
      "name": "Piercing Shell",
      "kind": "Unique",
      "summary": "Lv.1: Before reaching its target, Shatter Cannon deals 50% ATK damage to 1 other enemy in its path. → Lv.5: Before reaching its target, Shatter Cannon deals 120% ATK damage to 1 other enemy in its path.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Piercing%20Shell"
    },
    {
      "code": "A18",
      "classKey": "archer",
      "name": "Repelling Bomb",
      "kind": "Unique",
      "summary": "Lv.1: Concussion Bomb knocks enemies back. Bosses and knockback-immune enemies only take damage. → Lv.5: Concussion Bomb knocks enemies back. Bosses and knockback-immune enemies only take damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Repelling%20Bomb"
    },
    {
      "code": "A19",
      "classKey": "archer",
      "name": "Scatter Charge",
      "kind": "Unique",
      "summary": "Lv.1: Concussion Bomb hits 5 enemies instead of 3. Each takes 115% ATK damage. → Lv.5: Concussion Bomb hits 5 enemies instead of 3. Each takes 135% ATK damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Scatter%20Charge"
    },
    {
      "code": "A20",
      "classKey": "archer",
      "name": "Focused Barrage",
      "kind": "Unique",
      "summary": "Lv.1: Twilight Barrage focuses on the enemy with the most HP. Total damage +8%. → Lv.5: Twilight Barrage focuses on the enemy with the most HP. Total damage +20%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Focused%20Barrage"
    },
    {
      "code": "A21",
      "classKey": "archer",
      "name": "Rapid Descent",
      "kind": "Unique",
      "summary": "Lv.1: Twilight Barrage: casting and falling speed +20%. Damage +5%. → Lv.5: Twilight Barrage: casting and falling speed +60%. Damage +15%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Rapid%20Descent"
    },
    {
      "code": "A22",
      "classKey": "archer",
      "name": "Devouring Ward",
      "kind": "Unique",
      "summary": "Lv.1: When Devouring Arrow hits an enemy, gain a shield equal to 8% of your max HP. → Lv.5: When Devouring Arrow hits an enemy, gain a shield equal to 16% of your max HP.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Devouring%20Ward"
    },
    {
      "code": "A23",
      "classKey": "archer",
      "name": "Void Pierce",
      "kind": "Unique",
      "summary": "Lv.1: Devouring Arrow pierces its first enemy and deals 50% ATK damage to 1 enemy behind it. → Lv.5: Devouring Arrow pierces its first enemy and deals 130% ATK damage to 1 enemy behind it.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Void%20Pierce"
    },
    {
      "code": "A24",
      "classKey": "archer",
      "name": "Return Ward",
      "kind": "Unique",
      "summary": "Lv.1: An ally revived by Celestial Return gains a shield equal to 12% of their max HP. → Lv.5: An ally revived by Celestial Return gains a shield equal to 25% of their max HP.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Return%20Ward"
    },
    {
      "code": "A25",
      "classKey": "archer",
      "name": "Hymn of the Living",
      "kind": "Unique",
      "summary": "Lv.1: While Celestial Return remains unused, basic attack damage +8%. → Lv.5: While Celestial Return remains unused, basic attack damage +18%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Hymn%20of%20the%20Living"
    },
    {
      "code": "A26",
      "classKey": "archer",
      "name": "Duel Snipe",
      "kind": "Unique",
      "summary": "Lv.1: Eclipse Snipe deals 390% ATK damage to 1 enemy, with no follow-up shots. → Lv.5: Eclipse Snipe deals 510% ATK damage to 1 enemy, with no follow-up shots.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Duel%20Snipe"
    },
    {
      "code": "A27",
      "classKey": "archer",
      "name": "Loaded Aftershot",
      "kind": "Unique",
      "summary": "Lv.1: A snipe kill adds 30% ATK damage to your next basic attack. Stores only 1 charge. → Lv.5: A snipe kill adds 80% ATK damage to your next basic attack. Stores only 1 charge.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Loaded%20Aftershot"
    },
    {
      "code": "D01",
      "classKey": "duelist",
      "name": "Focus",
      "kind": "Passive",
      "summary": "Lv.1: Each consecutive basic attack against the same enemy increases basic attack damage by 2%. Stacks up to 5 times. → Lv.5: Each consecutive basic attack against the same enemy increases basic attack damage by 5%. Stacks up to 5 times.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Focus"
    },
    {
      "code": "D02",
      "classKey": "duelist",
      "name": "Exploit Opening",
      "kind": "Passive",
      "summary": "Lv.1: Deal 20% more basic attack damage to enemies using a skill. → Lv.5: Deal 45% more basic attack damage to enemies using a skill.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Exploit%20Opening"
    },
    {
      "code": "D03",
      "classKey": "duelist",
      "name": "Isolation",
      "kind": "Passive",
      "summary": "Lv.1: Deal 8% more basic attack damage to enemies separated from other enemies. → Lv.5: Deal 20% more basic attack damage to enemies separated from other enemies.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Isolation"
    },
    {
      "code": "D04",
      "classKey": "duelist",
      "name": "Paired Strike",
      "kind": "Passive",
      "summary": "Lv.1: When using basic attacks against the same enemy as a melee ally beside you, deal extra damage equal to 8% of your ATK to that enemy. → Lv.5: When using basic attacks against the same enemy as a melee ally beside you, deal extra damage equal to 20% of your ATK to that enemy.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Paired%20Strike"
    },
    {
      "code": "D05",
      "classKey": "duelist",
      "name": "Face-off",
      "kind": "Passive",
      "summary": "Lv.1: Deal 6% more basic attack damage to enemies attacking you. → Lv.5: Deal 16% more basic attack damage to enemies attacking you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Face-off"
    },
    {
      "code": "D06",
      "classKey": "duelist",
      "name": "Impact Guard",
      "kind": "Passive",
      "summary": "Lv.1: If a single hit would deal at least 10% of your max HP, reduce that hit's damage by 10%. → Lv.5: If a single hit would deal at least 10% of your max HP, reduce that hit's damage by 25%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Impact%20Guard"
    },
    {
      "code": "D08",
      "classKey": "duelist",
      "name": "Blade Focus",
      "kind": "Passive",
      "summary": "Lv.1: Basic attack damage +5%. → Lv.5: Basic attack damage +14%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Blade%20Focus"
    },
    {
      "code": "D10",
      "classKey": "duelist",
      "name": "Isolated Guard",
      "kind": "Passive",
      "summary": "Lv.1: Take 8% less damage from enemies separated from other enemies. → Lv.5: Take 20% less damage from enemies separated from other enemies.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Isolated%20Guard"
    },
    {
      "code": "D11",
      "classKey": "duelist",
      "name": "Back to Back",
      "kind": "Passive",
      "summary": "Lv.1: With an ally right behind you, take 10% less melee damage. → Lv.5: With an ally right behind you, take 20% less melee damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Back%20to%20Back"
    },
    {
      "code": "D12",
      "classKey": "duelist",
      "name": "Ranged Guard",
      "kind": "Passive",
      "summary": "Lv.1: Take 10% less projectile damage. → Lv.5: Take 25% less projectile damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Ranged%20Guard"
    },
    {
      "code": "D13",
      "classKey": "duelist",
      "name": "Shared Roots",
      "kind": "Unique",
      "summary": "Lv.1: Share 10% of the healing you would receive from Root Drain with 1 injured ally beside you. → Lv.5: Share 25% of the healing you would receive from Root Drain with 1 injured ally beside you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Shared%20Roots"
    },
    {
      "code": "D14",
      "classKey": "duelist",
      "name": "Long Arc",
      "kind": "Unique",
      "summary": "Lv.1: Attack skills gain 10 Range. → Lv.5: Attack skills gain 25 Range.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Long%20Arc"
    },
    {
      "code": "D15",
      "classKey": "duelist",
      "name": "Seal Assault",
      "kind": "Unique",
      "summary": "Lv.1: Allies deal 5% more damage to enemies you have silenced or frozen. → Lv.5: Allies deal 12% more damage to enemies you have silenced or frozen.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Seal%20Assault"
    },
    {
      "code": "D16",
      "classKey": "duelist",
      "name": "Weight of Silence",
      "kind": "Unique",
      "summary": "Lv.1: Enemies silenced by your judgment also deal 15% less basic attack damage. → Lv.5: Enemies silenced by your judgment also deal 40% less basic attack damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Weight%20of%20Silence"
    },
    {
      "code": "D17",
      "classKey": "duelist",
      "name": "Stern Judgment",
      "kind": "Unique",
      "summary": "Lv.1: Judgment’s Radiance: damage +15%. → Lv.5: Judgment’s Radiance: damage +35%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Stern%20Judgment"
    },
    {
      "code": "D18",
      "classKey": "duelist",
      "name": "Glacial Armor",
      "kind": "Unique",
      "summary": "Lv.1: When Glacial Shatter bursts on an enemy, gain a shield equal to 6% of your max HP. Triggers 1 time per cast. → Lv.5: When Glacial Shatter bursts on an enemy, gain a shield equal to 12% of your max HP. Triggers 1 time per cast.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Glacial%20Armor"
    },
    {
      "code": "D19",
      "classKey": "duelist",
      "name": "Instant Shatter",
      "kind": "Unique",
      "summary": "Lv.1: The second hit of Glacial Shatter triggers immediately. → Lv.5: The second hit of Glacial Shatter triggers immediately. Second-hit damage +30%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Instant%20Shatter"
    },
    {
      "code": "D20",
      "classKey": "duelist",
      "name": "Lingering Gaze",
      "kind": "Unique",
      "summary": "Lv.1: Titan's Gaze: shrink duration becomes 3.5 seconds. → Lv.5: Titan's Gaze: shrink duration becomes 5.5 seconds.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Lingering%20Gaze"
    },
    {
      "code": "D21",
      "classKey": "duelist",
      "name": "Gaze Hunt",
      "kind": "Unique",
      "summary": "Lv.1: Prioritize enemies you shrank. Basic attack damage against them +8%. → Lv.5: Prioritize enemies you shrank. Basic attack damage against them +20%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Gaze%20Hunt"
    },
    {
      "code": "D22",
      "classKey": "duelist",
      "name": "Inner Harvest",
      "kind": "Unique",
      "summary": "Lv.1: Soul Severance hits only the 2 nearest enemies. Each takes 220% ATK damage. → Lv.5: Soul Severance hits only the 2 nearest enemies. Each takes 300% ATK damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Inner%20Harvest"
    },
    {
      "code": "D23",
      "classKey": "duelist",
      "name": "Soul Draw",
      "kind": "Unique",
      "summary": "Lv.1: Soul Severance pulls enemies it hits toward you. Bosses are not moved. → Lv.5: Soul Severance pulls enemies it hits toward you. Bosses are not moved.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Soul%20Draw"
    },
    {
      "code": "D24",
      "classKey": "duelist",
      "name": "Opening Verdict",
      "kind": "Unique",
      "summary": "Lv.1: Absolute Judgment: first damage tier +10%. → Lv.5: Absolute Judgment: first damage tier +25%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Opening%20Verdict"
    },
    {
      "code": "D25",
      "classKey": "duelist",
      "name": "Shared Verdict",
      "kind": "Unique",
      "summary": "Lv.1: Absolute Judgment also deals 60% ATK damage to 1 nearby enemy. → Lv.5: Absolute Judgment also deals 150% ATK damage to 1 nearby enemy.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Shared%20Verdict"
    },
    {
      "code": "D26",
      "classKey": "duelist",
      "name": "Empowered Descent",
      "kind": "Unique",
      "summary": "Lv.1: Doom Resonance: landing slam damage +15%. → Lv.5: Doom Resonance: landing slam damage +35%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Empowered%20Descent"
    },
    {
      "code": "D27",
      "classKey": "duelist",
      "name": "Ruinous Landing",
      "kind": "Unique",
      "summary": "Lv.1: Doom Resonance landing slam area +5%. → Lv.5: Doom Resonance landing slam area +20%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Ruinous%20Landing"
    },
    {
      "code": "H01",
      "classKey": "cavalry",
      "name": "Mobile Vanguard",
      "kind": "Passive",
      "summary": "Lv.1: Gain 10% Move Speed. → Lv.5: Gain 25% Move Speed.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Mobile%20Vanguard"
    },
    {
      "code": "H02",
      "classKey": "cavalry",
      "name": "Steady Charge",
      "kind": "Passive",
      "summary": "Lv.1: You cannot be knocked back while moving. Take 4% less damage while moving. → Lv.5: You cannot be knocked back while moving. Take 10% less damage while moving.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Steady%20Charge"
    },
    {
      "code": "H03",
      "classKey": "cavalry",
      "name": "Lead Guard",
      "kind": "Passive",
      "summary": "Lv.1: With an ally right behind you, take 6% less damage. → Lv.5: With an ally right behind you, take 16% less damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Lead%20Guard"
    },
    {
      "code": "H04",
      "classKey": "cavalry",
      "name": "Ranged Hunter",
      "kind": "Passive",
      "summary": "Lv.1: Deal 10% more basic attack damage to ranged enemies. → Lv.5: Deal 25% more basic attack damage to ranged enemies.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Ranged%20Hunter"
    },
    {
      "code": "H05",
      "classKey": "cavalry",
      "name": "Trample",
      "kind": "Passive",
      "summary": "Lv.1: After moving, your basic attack also hits 1 other enemy beside the target for extra damage equal to 20% of your ATK. → Lv.5: After moving, your basic attack also hits 1 other enemy beside the target for extra damage equal to 50% of your ATK.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Trample"
    },
    {
      "code": "H07",
      "classKey": "cavalry",
      "name": "Side by Side",
      "kind": "Passive",
      "summary": "Lv.1: Deal 5% more basic attack damage while another ally is beside you. → Lv.5: Deal 14% more basic attack damage while another ally is beside you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Side%20by%20Side"
    },
    {
      "code": "H08",
      "classKey": "cavalry",
      "name": "Pursuit",
      "kind": "Passive",
      "summary": "Lv.1: Basic attacks aimed at moving enemies deal 20% more damage. → Lv.5: Basic attacks aimed at moving enemies deal 40% more damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Pursuit"
    },
    {
      "code": "H09",
      "classKey": "cavalry",
      "name": "Mobility",
      "kind": "Passive",
      "summary": "Lv.1: Movement slows on you are 20% weaker. → Lv.5: Movement slows on you are 50% weaker.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Mobility"
    },
    {
      "code": "H10",
      "classKey": "cavalry",
      "name": "Pathfinder",
      "kind": "Passive",
      "summary": "Lv.1: 1 ally right behind you: Move Speed +15%. → Lv.5: 1 ally right behind you: Move Speed +38%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Pathfinder"
    },
    {
      "code": "H11",
      "classKey": "cavalry",
      "name": "Restraint",
      "kind": "Unique",
      "summary": "Lv.1: Skills cost 10% less HP. → Lv.5: Skills cost 25% less HP.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Restraint"
    },
    {
      "code": "H12",
      "classKey": "cavalry",
      "name": "Wing Guard",
      "kind": "Unique",
      "summary": "Lv.1: Allies buffed by your wings take 6% less area damage. → Lv.5: Allies buffed by your wings take 16% less area damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Wing%20Guard"
    },
    {
      "code": "H13",
      "classKey": "cavalry",
      "name": "Breakthrough",
      "kind": "Passive",
      "summary": "Lv.1: Your first basic attack against each enemy deals 15% more damage. That attack also slightly knocks the enemy back. → Lv.5: Your first basic attack against each enemy deals 38% more damage. That attack also slightly knocks the enemy back.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Breakthrough"
    },
    {
      "code": "H14",
      "classKey": "cavalry",
      "name": "Wing Charge",
      "kind": "Passive",
      "summary": "Lv.1: Gain 1 wing segment for every 7 basic attacks against non-boss enemies. → Lv.5: Gain 1 wing segment for every 3 basic attacks against non-boss enemies.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Wing%20Charge"
    },
    {
      "code": "H15",
      "classKey": "cavalry",
      "name": "Formation Guard",
      "kind": "Passive",
      "summary": "Lv.1: You and 1 melee ally beside you take 6% less projectile damage. → Lv.5: You and 1 melee ally beside you take 16% less projectile damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Formation%20Guard"
    },
    {
      "code": "H16",
      "classKey": "cavalry",
      "name": "Fivefold Stampede",
      "kind": "Unique",
      "summary": "Lv.1: Summon 1 more wild horse and hit up to 5 enemies. → Lv.5: Summon 1 more wild horse and hit up to 5 enemies. Stampede damage +15%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Fivefold%20Stampede"
    },
    {
      "code": "H17",
      "classKey": "cavalry",
      "name": "Heavy Breakthrough",
      "kind": "Unique",
      "summary": "Lv.1: Wild horses deal an extra 50% ATK damage to enemies immune to their knockback. → Lv.5: Wild horses deal an extra 110% ATK damage to enemies immune to their knockback.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Heavy%20Breakthrough"
    },
    {
      "code": "H18",
      "classKey": "cavalry",
      "name": "Quick Signal",
      "kind": "Unique",
      "summary": "Lv.1: Send the signal at 2 wing charges. Its attack speed bonus becomes 12%. → Lv.5: Send the signal at 2 wing charges. Its attack speed bonus becomes 20%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Quick%20Signal"
    },
    {
      "code": "H19",
      "classKey": "cavalry",
      "name": "Rallying Signal",
      "kind": "Unique",
      "summary": "Lv.1: When you send the signal, remove 1 stun, silence or fear from each of 1 allies receiving it. → Lv.5: When you send the signal, remove 1 stun, silence or fear from each of 5 allies receiving it.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Rallying%20Signal"
    },
    {
      "code": "H20",
      "classKey": "cavalry",
      "name": "Relentless Thrust",
      "kind": "Unique",
      "summary": "Lv.1: If your flurry kills its target, transfer the remaining hits to 1 nearby enemy, once. Transferred damage: 50%. → Lv.5: If your flurry kills its target, transfer the remaining hits to 1 nearby enemy, once. Transferred damage: 80%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Relentless%20Thrust"
    },
    {
      "code": "H21",
      "classKey": "cavalry",
      "name": "Opening Cataclysm",
      "kind": "Unique",
      "summary": "Lv.1: Your first basic attack each battle always becomes Cataclysm Flurry. → Lv.5: Your first basic attack each battle always becomes Cataclysm Flurry. That flurry deals 20% more damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Opening%20Cataclysm"
    },
    {
      "code": "H22",
      "classKey": "cavalry",
      "name": "Lunar Veil",
      "kind": "Unique",
      "summary": "Lv.1: Crescent Requital divides 15% of its stored amount into shields for its healing targets. → Lv.5: Crescent Requital divides 35% of its stored amount into shields for its healing targets.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Lunar%20Veil"
    },
    {
      "code": "H23",
      "classKey": "cavalry",
      "name": "Cradled Moon",
      "kind": "Unique",
      "summary": "Lv.1: Crescent Requital heals only 1 ally: the one with the lowest HP percentage. Total healing: 110%. → Lv.5: Crescent Requital heals only 1 ally: the one with the lowest HP percentage. Total healing: 130%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Cradled%20Moon"
    },
    {
      "code": "H24",
      "classKey": "cavalry",
      "name": "Thick Roots",
      "kind": "Unique",
      "summary": "Lv.1: Cage durability becomes 20% of your max HP. → Lv.5: Cage durability becomes 40% of your max HP.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Thick%20Roots"
    },
    {
      "code": "H25",
      "classKey": "cavalry",
      "name": "Spreading Roots",
      "kind": "Unique",
      "summary": "Lv.1: Elderwood Prison imprisons 3 enemies. Each takes 110% ATK damage. → Lv.5: Elderwood Prison imprisons 3 enemies. Each takes 130% ATK damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Spreading%20Roots"
    },
    {
      "code": "H26",
      "classKey": "cavalry",
      "name": "Shared Time",
      "kind": "Unique",
      "summary": "Lv.1: During Temporal Assault, your companion's ASPD +15%. → Lv.5: During Temporal Assault, your companion's ASPD +40%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Shared%20Time"
    },
    {
      "code": "H27",
      "classKey": "cavalry",
      "name": "Expedition Ward",
      "kind": "Unique",
      "summary": "Lv.1: Starting Temporal Assault shields you and your companion for 40% of your ATK each. → Lv.5: Starting Temporal Assault shields you and your companion for 90% of your ATK each.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Expedition%20Ward"
    },
    {
      "code": "J01",
      "classKey": "jester",
      "name": "Mischief",
      "kind": "Passive",
      "summary": "Lv.1: Enemies attacking you lose 10% ASPD. → Lv.5: Enemies attacking you lose 25% ASPD.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Mischief"
    },
    {
      "code": "J02",
      "classKey": "jester",
      "name": "Weakening Card",
      "kind": "Passive",
      "summary": "Lv.1: Basic attacks reduce the target’s next attack damage by 5%. Also affects attack skills. → Lv.5: Basic attacks reduce the target’s next attack damage by 12%. Also affects attack skills.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Weakening%20Card"
    },
    {
      "code": "J04",
      "classKey": "jester",
      "name": "Support Card",
      "kind": "Passive",
      "summary": "Lv.1: Follow up the basic attacks of 1 ally of a different class beside you. Additional projectile damage: 5% of that ally's basic attack damage. → Lv.5: Follow up the basic attacks of 1 ally of a different class beside you. Additional projectile damage: 15% of that ally's basic attack damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Support%20Card"
    },
    {
      "code": "J05",
      "classKey": "jester",
      "name": "Rear Card",
      "kind": "Passive",
      "summary": "Lv.1: With an ally right in front of you, basic attack Range +10. → Lv.5: With an ally right in front of you, basic attack Range +25.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Rear%20Card"
    },
    {
      "code": "J06",
      "classKey": "jester",
      "name": "Return to Sender",
      "kind": "Passive",
      "summary": "Lv.1: When hit by an enemy projectile, reflect 15% of the damage taken back to the attacker. → Lv.5: When hit by an enemy projectile, reflect 30% of the damage taken back to the attacker.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Return%20to%20Sender"
    },
    {
      "code": "J07",
      "classKey": "jester",
      "name": "Trick Cloak",
      "kind": "Passive",
      "summary": "Lv.1: Take 20% less poison, bleed, and burn damage. → Lv.5: Take 40% less poison, bleed, and burn damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Trick%20Cloak"
    },
    {
      "code": "J08",
      "classKey": "jester",
      "name": "Misdirection",
      "kind": "Passive",
      "summary": "Lv.1: Basic attacks redirect the target’s next basic attack toward another enemy. Power: 60%. 1 time per enemy. Excludes bosses. → Lv.5: Basic attacks redirect the target’s next basic attack toward another enemy. Power: 100%. 1 time per enemy. Excludes bosses.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Misdirection"
    },
    {
      "code": "J09",
      "classKey": "jester",
      "name": "Betrayal",
      "kind": "Unique",
      "summary": "Lv.1: Enemies you charm deal 10% more basic attack damage. → Lv.5: Enemies you charm deal 25% more basic attack damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Betrayal"
    },
    {
      "code": "J10",
      "classKey": "jester",
      "name": "Puppet",
      "kind": "Unique",
      "summary": "Lv.1: Enemies you charm take 15% less damage. → Lv.5: Enemies you charm take 30% less damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Puppet"
    },
    {
      "code": "J11",
      "classKey": "jester",
      "name": "Spite",
      "kind": "Unique",
      "summary": "Lv.1: Against enemies immune to charm, deal 60% of your ATK as damage instead. → Lv.5: Against enemies immune to charm, deal 150% of your ATK as damage instead.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Spite"
    },
    {
      "code": "J12",
      "classKey": "jester",
      "name": "Parting Trick",
      "kind": "Unique",
      "summary": "Lv.1: When your charm ends, deal 50% of your ATK as damage to that enemy. → Lv.5: When your charm ends, deal 130% of your ATK as damage to that enemy.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Parting%20Trick"
    },
    {
      "code": "J13",
      "classKey": "jester",
      "name": "Express Delivery",
      "kind": "Unique",
      "summary": "Lv.1: Your delivery ferret gains 20% Move Speed. → Lv.5: Your delivery ferret gains 80% Move Speed.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Express%20Delivery"
    },
    {
      "code": "J14",
      "classKey": "jester",
      "name": "Extra Delivery",
      "kind": "Unique",
      "summary": "Lv.1: Deliveries reach 1 additional ally. Additional delivery effect: 30% of the original. → Lv.5: Deliveries reach 1 additional ally. Additional delivery effect: 60% of the original.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Extra%20Delivery"
    },
    {
      "code": "J15",
      "classKey": "jester",
      "name": "Send-off",
      "kind": "Passive",
      "summary": "Lv.1: At the start of battle, grant 1 ally of a different class beside you a shield equal to 8% of their max HP. → Lv.5: At the start of battle, grant 1 ally of a different class beside you a shield equal to 18% of their max HP.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Send-off"
    },
    {
      "code": "J16",
      "classKey": "jester",
      "name": "Encourage",
      "kind": "Passive",
      "summary": "Lv.1: 1 ally of a different class beside you has stuns last 30% less time. → Lv.5: 1 ally of a different class beside you has stuns last 60% less time.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Encourage"
    },
    {
      "code": "M01",
      "classKey": "mage",
      "name": "Clear Mind",
      "kind": "Passive",
      "summary": "Lv.1: Stuns and silences on you last 10% less time. → Lv.5: Stuns and silences on you last 25% less time.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Clear%20Mind"
    },
    {
      "code": "M02",
      "classKey": "mage",
      "name": "Shelter",
      "kind": "Passive",
      "summary": "Lv.1: With an ally right in front of you, take 8% less projectile damage. → Lv.5: With an ally right in front of you, take 20% less projectile damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Shelter"
    },
    {
      "code": "M03",
      "classKey": "mage",
      "name": "Spell Ward",
      "kind": "Passive",
      "summary": "Lv.1: 1 ally beside you takes 8% less skill damage. → Lv.5: 1 ally beside you takes 20% less skill damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Spell%20Ward"
    },
    {
      "code": "M04",
      "classKey": "mage",
      "name": "Unbind",
      "kind": "Passive",
      "summary": "Lv.1: 1 ally of a different class beside you suffers 25% weaker movement slows. → Lv.5: 1 ally of a different class beside you suffers 55% weaker movement slows.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Unbind"
    },
    {
      "code": "M05",
      "classKey": "mage",
      "name": "Magic Wall",
      "kind": "Passive",
      "summary": "Lv.1: Take 6% less projectile damage. Projectiles cannot pierce through you. → Lv.5: Take 16% less projectile damage. Projectiles cannot pierce through you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Magic%20Wall"
    },
    {
      "code": "M06",
      "classKey": "mage",
      "name": "Frontline Aid",
      "kind": "Passive",
      "summary": "Lv.1: 1 melee ally of another class beside you deals 5% more basic attack damage. → Lv.5: 1 melee ally of another class beside you deals 15% more basic attack damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Frontline%20Aid"
    },
    {
      "code": "M08",
      "classKey": "mage",
      "name": "Wide Spell",
      "kind": "Unique",
      "summary": "Lv.1: Attack skill area +10%. → Lv.5: Attack skill area +30%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Wide%20Spell"
    },
    {
      "code": "M10",
      "classKey": "mage",
      "name": "Mixed Magic",
      "kind": "Passive",
      "summary": "Lv.1: Skill damage +3% for each other class beside you, up to 3 classes. → Lv.5: Skill damage +7% for each other class beside you, up to 3 classes.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Mixed%20Magic"
    },
    {
      "code": "M11",
      "classKey": "mage",
      "name": "Core Burst",
      "kind": "Unique",
      "summary": "Lv.1: When the Arcane Core disappears, it explodes. The blast hits 2 enemies near the core for 25% of your ATK. → Lv.5: When the Arcane Core disappears, it explodes. The blast hits 2 enemies near the core for 50% of your ATK.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Core%20Burst"
    },
    {
      "code": "M12",
      "classKey": "mage",
      "name": "Spell Weaken",
      "kind": "Passive",
      "summary": "Lv.1: Basic attacks reduce the target’s next skill damage by 6%. → Lv.5: Basic attacks reduce the target’s next skill damage by 16%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Spell%20Weaken"
    },
    {
      "code": "M13",
      "classKey": "mage",
      "name": "Healing Relay",
      "kind": "Unique",
      "summary": "Lv.1: Transfer 60% of a fully healed ally's remaining healing to an injured ally beside you. → Lv.5: Transfer 100% of a fully healed ally's remaining healing to an injured ally beside you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Healing%20Relay"
    },
    {
      "code": "M14",
      "classKey": "mage",
      "name": "Shared Healing",
      "kind": "Unique",
      "summary": "Lv.1: Share 20% of excess healing with 1 injured ally beside you. → Lv.5: Share 45% of excess healing with 1 injured ally beside you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Shared%20Healing"
    },
    {
      "code": "M15",
      "classKey": "mage",
      "name": "Focused Heal",
      "kind": "Unique",
      "summary": "Lv.1: Heal 1 fewer ally. Healing per ally +30%. → Lv.5: Heal 1 fewer ally. Healing per ally +60%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Focused%20Heal"
    },
    {
      "code": "M16",
      "classKey": "mage",
      "name": "Wound Guard",
      "kind": "Passive",
      "summary": "Lv.1: 1 most injured ally beside you takes 20% less poison, bleed, and burn damage. → Lv.5: 1 most injured ally beside you takes 40% less poison, bleed, and burn damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Wound%20Guard"
    },
    {
      "code": "M17",
      "classKey": "mage",
      "name": "Shared Ward",
      "kind": "Passive",
      "summary": "Lv.1: 2 allies beside you take 6% less area damage. → Lv.5: 2 allies beside you take 16% less area damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Shared%20Ward"
    },
    {
      "code": "M18",
      "classKey": "mage",
      "name": "Wide Healing",
      "kind": "Unique",
      "summary": "Lv.1: Heal 1 additional ally. Healing per ally -20%. → Lv.5: Heal 1 additional ally. Healing per ally -10%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Wide%20Healing"
    },
    {
      "code": "M19",
      "classKey": "mage",
      "name": "Successor",
      "kind": "Summon",
      "summary": "Lv.1: Your next summon appears where the previous summon fell. It gains a shield equal to 8% of its max HP. → Lv.5: Your next summon appears where the previous summon fell. It gains a shield equal to 20% of its max HP.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Successor"
    },
    {
      "code": "M20",
      "classKey": "mage",
      "name": "Quick Arrival",
      "kind": "Summon",
      "summary": "Lv.1: Your summons gain 15% Move Speed. → Lv.5: Your summons gain 38% Move Speed.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Quick%20Arrival"
    },
    {
      "code": "M22",
      "classKey": "mage",
      "name": "Summoned Guard",
      "kind": "Summon",
      "summary": "Lv.1: 1 of your summons prioritizes enemies attacking you. It deals 6% more basic attack damage to those enemies. → Lv.5: 1 of your summons prioritizes enemies attacking you. It deals 16% more basic attack damage to those enemies.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Summoned%20Guard"
    },
    {
      "code": "M23",
      "classKey": "mage",
      "name": "Pack Defense",
      "kind": "Summon",
      "summary": "Lv.1: A summon takes 10% less damage while at least 2 enemies are beside it. → Lv.5: A summon takes 24% less damage while at least 2 enemies are beside it.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Pack%20Defense"
    },
    {
      "code": "M24",
      "classKey": "mage",
      "name": "Close Guard",
      "kind": "Summon",
      "summary": "Lv.1: Take 8% less damage while your summon is beside you. → Lv.5: Take 20% less damage while your summon is beside you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Close%20Guard"
    },
    {
      "code": "M25",
      "classKey": "mage",
      "name": "Deep Cleansing",
      "kind": "Unique",
      "summary": "Lv.1: Triple Tide removes 1 additional debuff. Healing +15%. → Lv.5: Triple Tide removes 1 additional debuff. Healing +35%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Deep%20Cleansing"
    },
    {
      "code": "M26",
      "classKey": "mage",
      "name": "Forceful Tide",
      "kind": "Unique",
      "summary": "Lv.1: Triple Tide: damage +5%. Knocks enemies farther back. → Lv.5: Triple Tide: damage +15%. Knocks enemies farther back.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Forceful%20Tide"
    },
    {
      "code": "M27",
      "classKey": "mage",
      "name": "Undying Ember",
      "kind": "Unique",
      "summary": "Lv.1: Your Flame Spirit gains max HP equal to 20% of your max HP. → Lv.5: Your Flame Spirit gains max HP equal to 50% of your max HP.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Undying%20Ember"
    },
    {
      "code": "M28",
      "classKey": "mage",
      "name": "Flaming Arrival",
      "kind": "Unique",
      "summary": "Lv.1: Summoning a Flame Spirit also fires a fireball, dealing 50% of its usual damage. → Lv.5: Summoning a Flame Spirit also fires a fireball, dealing 90% of its usual damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Flaming%20Arrival"
    },
    {
      "code": "M29",
      "classKey": "mage",
      "name": "Reversed Beam",
      "kind": "Unique",
      "summary": "Lv.1: Arcane Unleashing starts at full strength and grows weaker. Total damage +5%. → Lv.5: Arcane Unleashing starts at full strength and grows weaker. Total damage +15%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Reversed%20Beam"
    },
    {
      "code": "M30",
      "classKey": "mage",
      "name": "Fourfold Unleashing",
      "kind": "Unique",
      "summary": "Lv.1: Arcane Unleashing splits into four beams. Total damage +5%. With fewer enemies, multiple beams focus on the same target. → Lv.5: Arcane Unleashing splits into four beams. Total damage +15%. With fewer enemies, multiple beams focus on the same target.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Fourfold%20Unleashing"
    },
    {
      "code": "M31",
      "classKey": "mage",
      "name": "Soul Armor",
      "kind": "Unique",
      "summary": "Lv.1: An ally receiving a life orb gains a shield equal to 20% of your ATK. → Lv.5: An ally receiving a life orb gains a shield equal to 45% of your ATK.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Soul%20Armor"
    },
    {
      "code": "M32",
      "classKey": "mage",
      "name": "Lone Feast",
      "kind": "Unique",
      "summary": "Lv.1: Soul Feast deals 220% ATK damage to 1 enemy and creates 1 life orb. → Lv.5: Soul Feast deals 300% ATK damage to 1 enemy and creates 1 life orb.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Lone%20Feast"
    },
    {
      "code": "M33",
      "classKey": "mage",
      "name": "Single Prophecy",
      "kind": "Unique",
      "summary": "Lv.1: Copy an attack spell from 1 ally: the nearest. Copy power: 120%, based on your ATK. → Lv.5: Copy an attack spell from 1 ally: the nearest. Copy power: 160%, based on your ATK.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Single%20Prophecy"
    },
    {
      "code": "M34",
      "classKey": "mage",
      "name": "Swift Prophecy",
      "kind": "Unique",
      "summary": "Lv.1: Prophetic Mirror: cooldown becomes 8 seconds. → Lv.5: Prophetic Mirror: cooldown becomes 6 seconds.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Swift%20Prophecy"
    },
    {
      "code": "M35",
      "classKey": "mage",
      "name": "Relentless Legion",
      "kind": "Unique",
      "summary": "Lv.1: Legion of the Dead: cooldown becomes 7 seconds. → Lv.5: Legion of the Dead: cooldown becomes 5.5 seconds.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Relentless%20Legion"
    },
    {
      "code": "M36",
      "classKey": "mage",
      "name": "Focus Order",
      "kind": "Unique",
      "summary": "Lv.1: Your undead prioritize your attack target. Their basic attack damage against it +8%. → Lv.5: Your undead prioritize your attack target. Their basic attack damage against it +20%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Focus%20Order"
    },
    {
      "code": "S01",
      "classKey": "spear",
      "name": "Spear Tip",
      "kind": "Passive",
      "summary": "Lv.1: Deal 6% more basic attack damage to enemies not beside you. → Lv.5: Deal 16% more basic attack damage to enemies not beside you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Spear%20Tip"
    },
    {
      "code": "S03",
      "classKey": "spear",
      "name": "Second Rank",
      "kind": "Passive",
      "summary": "Lv.1: With an ally right in front of you, deal 5% more basic attack damage. → Lv.5: With an ally right in front of you, deal 14% more basic attack damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Second%20Rank"
    },
    {
      "code": "S04",
      "classKey": "spear",
      "name": "Brace for Impact",
      "kind": "Passive",
      "summary": "Lv.1: Take 20% less damage from each enemy's first melee attack. Slightly knock that attacker back. → Lv.5: Take 50% less damage from each enemy's first melee attack. Slightly knock that attacker back.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Brace%20for%20Impact"
    },
    {
      "code": "S05",
      "classKey": "spear",
      "name": "Slowing Presence",
      "kind": "Passive",
      "summary": "Lv.1: Enemies beside you lose 10% Move Speed. → Lv.5: Enemies beside you lose 25% Move Speed.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Slowing%20Presence"
    },
    {
      "code": "S06",
      "classKey": "spear",
      "name": "Pierce",
      "kind": "Passive",
      "summary": "Lv.1: Basic attacks also hit 1 enemy behind the target for 10% of your ATK. → Lv.5: Basic attacks also hit 1 enemy behind the target for 25% of your ATK.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Pierce"
    },
    {
      "code": "S07",
      "classKey": "spear",
      "name": "Break the Front",
      "kind": "Passive",
      "summary": "Lv.1: Deal 20% more basic attack damage to enemies at 70% HP or higher. → Lv.5: Deal 40% more basic attack damage to enemies at 70% HP or higher.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Break%20the%20Front"
    },
    {
      "code": "S08",
      "classKey": "spear",
      "name": "Rear Cover",
      "kind": "Passive",
      "summary": "Lv.1: 1 ally right behind you takes 6% less melee damage. → Lv.5: 1 ally right behind you takes 16% less melee damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Rear%20Cover"
    },
    {
      "code": "S09",
      "classKey": "spear",
      "name": "Long Thrust",
      "kind": "Passive",
      "summary": "Lv.1: With an ally right in front of you, basic attack Range +8. → Lv.5: With an ally right in front of you, basic attack Range +20.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Long%20Thrust"
    },
    {
      "code": "S10",
      "classKey": "spear",
      "name": "Ally Guard",
      "kind": "Passive",
      "summary": "Lv.1: 1 melee ally beside you takes 12% less projectile damage. → Lv.5: 1 melee ally beside you takes 30% less projectile damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Ally%20Guard"
    },
    {
      "code": "S11",
      "classKey": "spear",
      "name": "Guard Piercer",
      "kind": "Passive",
      "summary": "Lv.1: Basic attacks ignore 40% of enemy defenses. → Lv.5: Basic attacks ignore 100% of enemy defenses.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Guard%20Piercer"
    },
    {
      "code": "S12",
      "classKey": "spear",
      "name": "Side Thrust",
      "kind": "Passive",
      "summary": "Lv.1: Basic attacks also hit 1 other enemy beside the target for extra damage equal to 8% of your ATK. → Lv.5: Basic attacks also hit 1 other enemy beside the target for extra damage equal to 20% of your ATK.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Side%20Thrust"
    },
    {
      "code": "S13",
      "classKey": "spear",
      "name": "Shield Riposte",
      "kind": "Unique",
      "summary": "Lv.1: Your first basic attack after a shield skill deals extra damage equal to 25% of your ATK. → Lv.5: Your first basic attack after a shield skill deals extra damage equal to 55% of your ATK.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Shield%20Riposte"
    },
    {
      "code": "S14",
      "classKey": "spear",
      "name": "Rapid Bleeding",
      "kind": "Unique",
      "summary": "Lv.1: Bleeds you inflict deal their damage in half the time. Total bleed damage +5%. → Lv.5: Bleeds you inflict deal their damage in half the time. Total bleed damage +20%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Rapid%20Bleeding"
    },
    {
      "code": "S15",
      "classKey": "spear",
      "name": "Spinning Finish",
      "kind": "Unique",
      "summary": "Lv.1: The final hit of a spinning skill deals 40% more damage. → Lv.5: The final hit of a spinning skill deals 100% more damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Spinning%20Finish"
    },
    {
      "code": "S16",
      "classKey": "spear",
      "name": "Side Shield",
      "kind": "Unique",
      "summary": "Lv.1: During your shield stance, block 1 basic hit for 1 melee ally beside you. Absorb up to 8% of your max HP. → Lv.5: During your shield stance, block 1 basic hit for 1 melee ally beside you. Absorb up to 20% of your max HP.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Side%20Shield"
    },
    {
      "code": "S17",
      "classKey": "spear",
      "name": "Focused Counter",
      "kind": "Unique",
      "summary": "Lv.1: Crushing Counter focuses on 1 enemy, dealing 190% ATK damage. → Lv.5: Crushing Counter focuses on 1 enemy, dealing 260% ATK damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Focused%20Counter"
    },
    {
      "code": "S18",
      "classKey": "spear",
      "name": "Guarding Cyclone",
      "kind": "Unique",
      "summary": "Lv.1: During Spear Cyclone, take 10% less direct damage. Deflect up to 3 enemy basic attack projectiles. → Lv.5: During Spear Cyclone, take 25% less direct damage. Deflect up to 7 enemy basic attack projectiles.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Guarding%20Cyclone"
    },
    {
      "code": "S19",
      "classKey": "spear",
      "name": "Drawing Cyclone",
      "kind": "Unique",
      "summary": "Lv.1: The first hit of Spear Cyclone pulls enemies a short distance toward you. Bosses and enemies immune to forced movement only take damage. → Lv.5: The first hit of Spear Cyclone pulls enemies a short distance toward you. Bosses and enemies immune to forced movement only take damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Drawing%20Cyclone"
    },
    {
      "code": "S20",
      "classKey": "spear",
      "name": "Barbed Chain",
      "kind": "Unique",
      "summary": "Lv.1: As Execution Chain flies, deal 40% ATK damage to 1 other enemy in its path. → Lv.5: As Execution Chain flies, deal 100% ATK damage to 1 other enemy in its path.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Barbed%20Chain"
    },
    {
      "code": "S21",
      "classKey": "spear",
      "name": "Unyielding Chain",
      "kind": "Unique",
      "summary": "Lv.1: Execution Chain deals 25% more direct damage to enemies that cannot be pulled. → Lv.5: Execution Chain deals 55% more direct damage to enemies that cannot be pulled.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Unyielding%20Chain"
    },
    {
      "code": "S22",
      "classKey": "spear",
      "name": "Returning Essence",
      "kind": "Unique",
      "summary": "Lv.1: When your specter returns, restore 3% of your max HP. → Lv.5: When your specter returns, restore 7% of your max HP.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Returning%20Essence"
    },
    {
      "code": "S23",
      "classKey": "spear",
      "name": "Anchored Guard",
      "kind": "Unique",
      "summary": "Lv.1: While your specter is outside your body, take 15% less direct damage. → Lv.5: While your specter is outside your body, take 30% less direct damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Anchored%20Guard"
    },
    {
      "code": "S24",
      "classKey": "spear",
      "name": "Opening Spear",
      "kind": "Unique",
      "summary": "Lv.1: Celestial Arsenal: first spear damage +10%. → Lv.5: Celestial Arsenal: first spear damage +30%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Opening%20Spear"
    },
    {
      "code": "S25",
      "classKey": "spear",
      "name": "Shared Arsenal",
      "kind": "Unique",
      "summary": "Lv.1: Extra spears follow the attack target of the ally who cast a skill. Extra spear damage +12%. → Lv.5: Extra spears follow the attack target of the ally who cast a skill. Extra spear damage +30%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Shared%20Arsenal"
    },
    {
      "code": "S26",
      "classKey": "spear",
      "name": "Focused Spear",
      "kind": "Unique",
      "summary": "Lv.1: During Peerless Spear, basic attacks hit only 1 enemy for 160% ATK damage. → Lv.5: During Peerless Spear, basic attacks hit only 1 enemy for 220% ATK damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Focused%20Spear"
    },
    {
      "code": "S27",
      "classKey": "spear",
      "name": "Unshaken Spear",
      "kind": "Unique",
      "summary": "Lv.1: During Peerless Spear, resist knockback and take 8% less direct damage. → Lv.5: During Peerless Spear, resist knockback and take 20% less direct damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Unshaken%20Spear"
    },
    {
      "code": "W01",
      "classKey": "warrior",
      "name": "Front Guard",
      "kind": "Passive",
      "summary": "Lv.1: Take 15% less damage from enemy projectiles coming from the front. → Lv.5: Take 30% less damage from enemy projectiles coming from the front.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Front%20Guard"
    },
    {
      "code": "W02",
      "classKey": "warrior",
      "name": "Riposte",
      "kind": "Passive",
      "summary": "Lv.1: After taking an enemy hit, your next basic attack deals 5% more damage. → Lv.5: After taking an enemy hit, your next basic attack deals 14% more damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Riposte"
    },
    {
      "code": "W03",
      "classKey": "warrior",
      "name": "Rear Guard",
      "kind": "Passive",
      "summary": "Lv.1: 1 ally right behind you takes 12% less projectile damage. → Lv.5: 1 ally right behind you takes 30% less projectile damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Rear%20Guard"
    },
    {
      "code": "W04",
      "classKey": "warrior",
      "name": "Breakout",
      "kind": "Passive",
      "summary": "Lv.1: Deal 10% more basic attack damage while at least 2 enemies are beside you. → Lv.5: Deal 25% more basic attack damage while at least 2 enemies are beside you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Breakout"
    },
    {
      "code": "W05",
      "classKey": "warrior",
      "name": "Single Focus",
      "kind": "Passive",
      "summary": "Lv.1: When your basic attack hits only 1 enemy, basic attack damage +5%. → Lv.5: When your basic attack hits only 1 enemy, basic attack damage +14%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Single%20Focus"
    },
    {
      "code": "W06",
      "classKey": "warrior",
      "name": "Bodyguard",
      "kind": "Passive",
      "summary": "Lv.1: Take 12% of the damage meant for 1 ally right behind you. → Lv.5: Take 30% of the damage meant for 1 ally right behind you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Bodyguard"
    },
    {
      "code": "W09",
      "classKey": "warrior",
      "name": "Counterblow",
      "kind": "Passive",
      "summary": "Lv.1: When hit by an enemy attack, reflect 8% of the damage taken. → Lv.5: When hit by an enemy attack, reflect 20% of the damage taken.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Counterblow"
    },
    {
      "code": "W10",
      "classKey": "warrior",
      "name": "Rescue Shield",
      "kind": "Passive",
      "summary": "Lv.1: Grant 1 ally beside you at 35% HP or lower a shield equal to 10% of their max HP. 1 use per battle. → Lv.5: Grant 1 ally beside you at 35% HP or lower a shield equal to 24% of their max HP. 1 use per battle.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Rescue%20Shield"
    },
    {
      "code": "W11",
      "classKey": "warrior",
      "name": "Crowd Guard",
      "kind": "Passive",
      "summary": "Lv.1: Take 10% less damage while at least 2 enemies are beside you. → Lv.5: Take 24% less damage while at least 2 enemies are beside you.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Crowd%20Guard"
    },
    {
      "code": "W12",
      "classKey": "warrior",
      "name": "Finisher",
      "kind": "Passive",
      "summary": "Lv.1: Deal 20% more basic attack damage to enemies at 30% HP or lower. → Lv.5: Deal 40% more basic attack damage to enemies at 30% HP or lower.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Finisher"
    },
    {
      "code": "W13",
      "classKey": "warrior",
      "name": "Guarding Shield",
      "kind": "Unique",
      "summary": "Lv.1: While your defensive skill is active, 1 ally right behind you takes 10% less damage. → Lv.5: While your defensive skill is active, 1 ally right behind you takes 25% less damage.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Guarding%20Shield"
    },
    {
      "code": "W14",
      "classKey": "warrior",
      "name": "Wide Cleave",
      "kind": "Unique",
      "summary": "Lv.1: Area attacks hit 1 additional enemy. Additional damage: 15% of your ATK. → Lv.5: Area attacks hit 1 additional enemy. Additional damage: 30% of your ATK.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Wide%20Cleave"
    },
    {
      "code": "W15",
      "classKey": "warrior",
      "name": "Wide Strike",
      "kind": "Passive",
      "summary": "Lv.1: Basic attack area +12%. The target limit stays the same. → Lv.5: Basic attack area +30%. The target limit stays the same.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Wide%20Strike"
    },
    {
      "code": "W16",
      "classKey": "warrior",
      "name": "Spreading Fire",
      "kind": "Unique",
      "summary": "Lv.1: Burns you inflict spread to 1 nearby enemy. Spread burn damage: 40% of the original. → Lv.5: Burns you inflict spread to 1 nearby enemy. Spread burn damage: 80% of the original.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Spreading%20Fire"
    },
    {
      "code": "W17",
      "classKey": "warrior",
      "name": "Guardbreaker",
      "kind": "Passive",
      "summary": "Lv.1: Basic attacks ignore 40% of enemy defenses. → Lv.5: Basic attacks ignore 100% of enemy defenses.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Guardbreaker"
    },
    {
      "code": "W18",
      "classKey": "warrior",
      "name": "Covering Offense",
      "kind": "Passive",
      "summary": "Lv.1: 1 ally right behind you: basic attack damage +6%. → Lv.5: 1 ally right behind you: basic attack damage +16%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Covering%20Offense"
    },
    {
      "code": "W19",
      "classKey": "warrior",
      "name": "Wider Oath",
      "kind": "Unique",
      "summary": "Lv.1: Guardian Oath protects 1 additional ally. Shared shield +5%. → Lv.5: Guardian Oath protects 1 additional ally. Shared shield +15%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Wider%20Oath"
    },
    {
      "code": "W20",
      "classKey": "warrior",
      "name": "Deep Oath",
      "kind": "Unique",
      "summary": "Lv.1: Guardian Oath: shared shield +10%. → Lv.5: Guardian Oath: shared shield +25%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Deep%20Oath"
    },
    {
      "code": "W21",
      "classKey": "warrior",
      "name": "Blazing Blade",
      "kind": "Unique",
      "summary": "Lv.1: Basic attacks burn their main target for 3 seconds. Burn damage: 5% ATK each second. → Lv.5: Basic attacks burn their main target for 3 seconds. Burn damage: 15% ATK each second.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Blazing%20Blade"
    },
    {
      "code": "W22",
      "classKey": "warrior",
      "name": "Fuel Burst",
      "kind": "Unique",
      "summary": "Lv.1: Combustion Blast: direct damage +15%. → Lv.5: Combustion Blast: direct damage +40%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Fuel%20Burst"
    },
    {
      "code": "W23",
      "classKey": "warrior",
      "name": "Frontline Collapse",
      "kind": "Unique",
      "summary": "Lv.1: Arcane Collapse targets the nearest enemy. Pull area +10%. → Lv.5: Arcane Collapse targets the nearest enemy. Pull area +30%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Frontline%20Collapse"
    },
    {
      "code": "W24",
      "classKey": "warrior",
      "name": "Core Rupture",
      "kind": "Unique",
      "summary": "Lv.1: Arcane Collapse deals an extra 30% ATK damage to its central target. → Lv.5: Arcane Collapse deals an extra 80% ATK damage to its central target.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Core%20Rupture"
    },
    {
      "code": "W25",
      "classKey": "warrior",
      "name": "Shattering Armor",
      "kind": "Unique",
      "summary": "Lv.1: When an enemy breaks your Ruin Tremor shield, deal 40% ATK damage to 1 enemy: the nearest. → Lv.5: When an enemy breaks your Ruin Tremor shield, deal 100% ATK damage to 1 enemy: the nearest.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Shattering%20Armor"
    },
    {
      "code": "W26",
      "classKey": "warrior",
      "name": "Tremor Shelter",
      "kind": "Unique",
      "summary": "Lv.1: Using Ruin Tremor shields 1 ally beside you for 4% of your max HP. → Lv.5: Using Ruin Tremor shields 1 ally beside you for 10% of your max HP.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Tremor%20Shelter"
    },
    {
      "code": "W27",
      "classKey": "warrior",
      "name": "Twin Flash",
      "kind": "Unique",
      "summary": "Lv.1: Flash Barrage strikes only 2 enemies. First: 340% ATK. Second: 150%. → Lv.5: Flash Barrage strikes only 2 enemies. First: 490% ATK. Second: 225%.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Twin%20Flash"
    },
    {
      "code": "W28",
      "classKey": "warrior",
      "name": "Gathered Afterimages",
      "kind": "Unique",
      "summary": "Lv.1: If Flash Barrage lacks enough targets, add 20% of its unused slash power to the first slash. → Lv.5: If Flash Barrage lacks enough targets, add 50% of its unused slash power to the first slash.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Gathered%20Afterimages"
    },
    {
      "code": "W29",
      "classKey": "warrior",
      "name": "Stalwart Swords",
      "kind": "Unique",
      "summary": "Lv.1: Each guardian sword fully blocks the first hit, then blocks 20% of a second hit before vanishing. → Lv.5: Each guardian sword fully blocks the first hit, then blocks 50% of a second hit before vanishing.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Stalwart%20Swords"
    },
    {
      "code": "W30",
      "classKey": "warrior",
      "name": "Wider Swordfall",
      "kind": "Unique",
      "summary": "Lv.1: Place a guardian sword over 1 additional ally. Swords last 6 seconds. → Lv.5: Place a guardian sword over 1 additional ally. Swords last 8 seconds.",
      "href": "/games/slotbound/wiki/awakening-effects?q=Wider%20Swordfall"
    }
  ]
} as const;
