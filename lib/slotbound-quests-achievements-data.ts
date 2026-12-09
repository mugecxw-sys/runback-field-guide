// Generated & verified from public/data/slotbound-quests-1.0.4.json & slotbound-achievements-1.0.4.json (Steam Build 27012123)
export interface QuestGuideEntry {
  index: number;
  name: string;
  grade: 'C' | 'B' | 'A' | 'S';
  stones: string;
  requirement: string;
  verdict: string;
  tip: string;
  href: string;
}

export interface AchievementGuideEntry {
  index: number;
  name: string;
  category: 'Stage & Endless' | 'Slot, Stone & Growth' | 'High-Difficulty Challenge' | 'Collection & Lifetime';
  badge: string;
  requirement: string;
  tip: string | null;
  href: string;
}

export interface ComboFarmingRoute {
  id: string;
  title: string;
  stage: string;
  achievements: string[];
  steps: string[];
}

export const slotboundQuestsAchievementsData = {
  "quests": [
    {
      "index": 41,
      "name": "Harvest",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "6 slot wins within 6 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Harvest"
    },
    {
      "index": 42,
      "name": "First Promotion",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "Promote 1 unit to 2★ within 4 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=First%20Promotion"
    },
    {
      "index": 43,
      "name": "The Adept",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "Give a unit 2 imprints within 5 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=The%20Adept"
    },
    {
      "index": 44,
      "name": "Focused Absorption",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "Absorb 5 times within 6 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Focused%20Absorption"
    },
    {
      "index": 45,
      "name": "Steady Three",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "3 wins in a row 1 death max",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Steady%20Three"
    },
    {
      "index": 46,
      "name": "Healthy Three",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "3 wins in a row Team ends at 70% HP+ total",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Healthy%20Three"
    },
    {
      "index": 47,
      "name": "Hands Off",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "4 wins in a row No Nudge",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Hands%20Off"
    },
    {
      "index": 48,
      "name": "Shopless March",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "4 wins in a row No shop use",
      "verdict": "Watch / Reroll Candidate",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Shopless%20March"
    },
    {
      "index": 49,
      "name": "All In",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "5 spins in one wave",
      "verdict": "Keep / Tempo",
      "tip": "Requires 5 spins in a single wave—great if pairing Gold Tooth / Rewind Clock, skip if broke.",
      "href": "/games/slotbound/wiki/quests?q=All%20In"
    },
    {
      "index": 50,
      "name": "Reserve Funds",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "3 wins in a row Start battles with 500 Gold+",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Reserve%20Funds"
    },
    {
      "index": 51,
      "name": "Same Banner",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "3 wins in a row 3+ units of one class",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Same%20Banner"
    },
    {
      "index": 52,
      "name": "Light Judgment",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "Beat the next Judgment 1 death max",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Light%20Judgment"
    },
    {
      "index": 53,
      "name": "Healthy Judgment",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "Beat the next Judgment Team ends at 50% HP+ total",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Healthy%20Judgment"
    },
    {
      "index": 54,
      "name": "Two Recruits",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "Beat the next Judgment At least 2 1★ units survive",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Two%20Recruits"
    },
    {
      "index": 55,
      "name": "Four-Class Judgment",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "Beat the next Judgment With 4+ classes",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Four-Class%20Judgment"
    },
    {
      "index": 56,
      "name": "Two at Once",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "2 slot wins in one wave, within 4 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Two%20at%20Once"
    },
    {
      "index": 57,
      "name": "Close Call",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "2 Nudge wins within 7 waves",
      "verdict": "Nudge Only · Reroll on Blast",
      "tip": "Requires Nudge Machine wins—immediately Reroll if you are running the Blast Slot Machine (or keep on Nudge Machine with Rebound/Reverse Axis).",
      "href": "/games/slotbound/wiki/quests?q=Close%20Call"
    },
    {
      "index": 58,
      "name": "Line of Five",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "4 wins in a row 5+ units in every battle",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Line%20of%20Five"
    },
    {
      "index": 59,
      "name": "Gambler's Instinct",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "A slot win while holding 200 Gold or less within 3 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Gambler's%20Instinct"
    },
    {
      "index": 60,
      "name": "Law of Odds",
      "grade": "C",
      "stones": "Pool C: Origin, Breeze, Twin, Omen Stone",
      "requirement": "3 wins in a row Only units at an odd LV",
      "verdict": "Watch / Reroll Candidate",
      "tip": "Requires winning 3 waves in a row using ONLY odd-LV units (LV 1, 3, 5, 7...)! Watch Absorb carefully or reroll.",
      "href": "/games/slotbound/wiki/quests?q=Law%20of%20Odds"
    },
    {
      "index": 19,
      "name": "Bountiful Harvest",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "9 slot wins within 8 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Bountiful%20Harvest"
    },
    {
      "index": 20,
      "name": "Double Promotion",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "Promote 2 units to 2★ within 8 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Double%20Promotion"
    },
    {
      "index": 21,
      "name": "Deeper Imprint",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "Raise an imprint to level 3 within 5 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Deeper%20Imprint"
    },
    {
      "index": 22,
      "name": "Flawless Three",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "3 wins in a row No deaths",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Flawless%20Three"
    },
    {
      "index": 23,
      "name": "Healthy Four",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "4 wins in a row Team ends at 70% HP+ total",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Healthy%20Four"
    },
    {
      "index": 24,
      "name": "Sealed Nudge",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "5 wins in a row No Nudge",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Sealed%20Nudge"
    },
    {
      "index": 25,
      "name": "Self-Sufficient",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "6 wins in a row No shop use",
      "verdict": "Watch / Reroll Candidate",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Self-Sufficient"
    },
    {
      "index": 26,
      "name": "Three Veterans",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "3 wins in a row With 3+ units at 2★ or higher",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Three%20Veterans"
    },
    {
      "index": 27,
      "name": "Fine Margins",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "3 Nudge wins within 8 waves",
      "verdict": "Nudge Only · Reroll on Blast",
      "tip": "Requires Nudge Machine wins—immediately Reroll if you are running the Blast Slot Machine (or keep on Nudge Machine with Rebound/Reverse Axis).",
      "href": "/games/slotbound/wiki/quests?q=Fine%20Margins"
    },
    {
      "index": 28,
      "name": "War Chest",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "3 wins in a row Start battles with 1,200 Gold+",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=War%20Chest"
    },
    {
      "index": 29,
      "name": "Three at Once",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "3 slot wins in one wave",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Three%20at%20Once"
    },
    {
      "index": 30,
      "name": "Lossless Raid",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "Beat the next Judgment No deaths",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Lossless%20Raid"
    },
    {
      "index": 31,
      "name": "Boss Breaker",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "Beat the next boss 1 death max",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Boss%20Breaker"
    },
    {
      "index": 32,
      "name": "Two-Star Grit",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "Beat the next boss With 2+ units at 2★ or higher",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Two-Star%20Grit"
    },
    {
      "index": 33,
      "name": "Hale Judgment",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "Beat the next Judgment Team ends at 70% HP+ total",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Hale%20Judgment"
    },
    {
      "index": 34,
      "name": "One Banner Judgment",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "Beat the next Judgment 4+ units of one class",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=One%20Banner%20Judgment"
    },
    {
      "index": 35,
      "name": "Bond",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "3 wins in a row 1+ faction synergy active",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Bond"
    },
    {
      "index": 36,
      "name": "Double-Line Luck",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "Win 2 lines in one spin within 7 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Double-Line%20Luck"
    },
    {
      "index": 37,
      "name": "Fate's Choice",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "Win 2 classes in one spin within 8 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Fate's%20Choice"
    },
    {
      "index": 38,
      "name": "Last One Standing",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "Win with only 1 unit standing within 10 waves",
      "verdict": "Watch / Reroll Candidate",
      "tip": "Risky intentionally throwing allies to 1 unit left—usually reroll unless running solo carry.",
      "href": "/games/slotbound/wiki/quests?q=Last%20One%20Standing"
    },
    {
      "index": 39,
      "name": "Boot Camp",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "Beat the next Judgment With 3+ 1★ units",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Boot%20Camp"
    },
    {
      "index": 40,
      "name": "Relay Race",
      "grade": "B",
      "stones": "Pool B: Milestone, Rift, Special, Mastery Stone",
      "requirement": "3 wins in a row A new top damage dealer each time",
      "verdict": "Watch / Reroll Candidate",
      "tip": "Requires 3 consecutive distinct top-DPS units—clumsy if funnels are on 1 carry; reroll unless balanced team.",
      "href": "/games/slotbound/wiki/quests?q=Relay%20Race"
    },
    {
      "index": 1,
      "name": "Storm Harvest",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "11 slot wins within 8 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Storm%20Harvest"
    },
    {
      "index": 2,
      "name": "Perfected",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "Promote 1 unit to 3★ within 10 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Perfected"
    },
    {
      "index": 3,
      "name": "Imprint Master",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "Raise an imprint to level 4 within 7 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Imprint%20Master"
    },
    {
      "index": 4,
      "name": "Flawless Five",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "5 wins in a row No deaths",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Flawless%20Five"
    },
    {
      "index": 5,
      "name": "Overwhelming Three",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "3 wins in a row Team ends at 80% HP+ total",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Overwhelming%20Three"
    },
    {
      "index": 6,
      "name": "Edge Master",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "4 Nudge wins within 9 waves",
      "verdict": "Nudge Only · Reroll on Blast",
      "tip": "Requires Nudge Machine wins—immediately Reroll if you are running the Blast Slot Machine (or keep on Nudge Machine with Rebound/Reverse Axis).",
      "href": "/games/slotbound/wiki/quests?q=Edge%20Master"
    },
    {
      "index": 7,
      "name": "Isolated March",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "5 wins in a row No Nudge or shop use",
      "verdict": "Watch / Reroll Candidate",
      "tip": "Reroll if shop power is needed; fine early on Wave 1–4 with strong natural lines.",
      "href": "/games/slotbound/wiki/quests?q=Isolated%20March"
    },
    {
      "index": 8,
      "name": "Five-Class Boss",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "Beat the next boss With 5+ classes",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Five-Class%20Boss"
    },
    {
      "index": 9,
      "name": "Four Lines at Once",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "4 winning lines in total in one wave",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Four%20Lines%20at%20Once"
    },
    {
      "index": 10,
      "name": "Locked Vault",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "3 wins in a row Start battles with 2,000 Gold+",
      "verdict": "Watch / Reroll Candidate",
      "tip": "Heavy eco lock (2,000+ Gold for 3 waves). Keep in Endless/rich runs; reroll in tight Campaign pushes.",
      "href": "/games/slotbound/wiki/quests?q=Locked%20Vault"
    },
    {
      "index": 11,
      "name": "Steady Six",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "6 wins in a row 1 death max",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Steady%20Six"
    },
    {
      "index": 12,
      "name": "Overwhelming Raid",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "Beat the next boss Team ends at 50% HP+ total",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Overwhelming%20Raid"
    },
    {
      "index": 13,
      "name": "Flawless Boss",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "Beat the next boss No deaths",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Flawless%20Boss"
    },
    {
      "index": 14,
      "name": "One Banner Boss",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "Beat the next boss 5+ units of one class",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=One%20Banner%20Boss"
    },
    {
      "index": 15,
      "name": "Twin Depths",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "Raise imprints to level 3 on 2 units within 8 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Twin%20Depths"
    },
    {
      "index": 16,
      "name": "Double Bond",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "3 wins in a row 2+ faction synergies active",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Double%20Bond"
    },
    {
      "index": 17,
      "name": "Six Fates",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "Beat the next boss With all 6 classes",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Six%20Fates"
    },
    {
      "index": 18,
      "name": "Blessing of Six",
      "grade": "A",
      "stones": "Pool A: Blessing, Gambit, Constellation, Sanctum Stone",
      "requirement": "Win all 6 classes within 10 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Blessing%20of%20Six"
    },
    {
      "index": 61,
      "name": "Back to Back",
      "grade": "S",
      "stones": "Pool S: Zenith, Eclipse, Galaxy Stone",
      "requirement": "Beat the next 2 Judgments No deaths",
      "verdict": "Watch / Reroll Candidate",
      "tip": "Demands beating 2 consecutive Judgments with 0 unit deaths—brutal on Stage 5/6 Hard; keep only with strong Templar/shield comp.",
      "href": "/games/slotbound/wiki/quests?q=Back%20to%20Back"
    },
    {
      "index": 62,
      "name": "Endless Harvest",
      "grade": "S",
      "stones": "Pool S: Zenith, Eclipse, Galaxy Stone",
      "requirement": "16 slot wins within 10 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Endless%20Harvest"
    },
    {
      "index": 63,
      "name": "Steady Seven",
      "grade": "S",
      "stones": "Pool S: Zenith, Eclipse, Galaxy Stone",
      "requirement": "7 wins in a row 1 death max",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Steady%20Seven"
    },
    {
      "index": 64,
      "name": "Imprint Apex",
      "grade": "S",
      "stones": "Pool S: Zenith, Eclipse, Galaxy Stone",
      "requirement": "Raise an imprint to level 5 within 9 waves",
      "verdict": "Watch / Reroll Candidate",
      "tip": "Requires raising an Imprint to Lv.5 within 9 waves—easy with Constellation/Twin Stones, hard early.",
      "href": "/games/slotbound/wiki/quests?q=Imprint%20Apex"
    },
    {
      "index": 65,
      "name": "Triple Promotion",
      "grade": "S",
      "stones": "Pool S: Zenith, Eclipse, Galaxy Stone",
      "requirement": "Promote 3 units to 2★ within 10 waves",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Triple%20Promotion"
    },
    {
      "index": 66,
      "name": "Two Perfected",
      "grade": "S",
      "stones": "Pool S: Zenith, Eclipse, Galaxy Stone",
      "requirement": "Promote 2 units to 3★ within 14 waves",
      "verdict": "Watch / Reroll Candidate",
      "tip": "Promote two 3★ units within 14 waves—smooth with Normal/Advanced carries; harder with Prism carries.",
      "href": "/games/slotbound/wiki/quests?q=Two%20Perfected"
    },
    {
      "index": 67,
      "name": "Iron Five",
      "grade": "S",
      "stones": "Pool S: Zenith, Eclipse, Galaxy Stone",
      "requirement": "5 wins in a row Team ends at 70% HP+ total",
      "verdict": "Keep / Tempo",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=Iron%20Five"
    },
    {
      "index": 68,
      "name": "United Legion",
      "grade": "S",
      "stones": "Pool S: Zenith, Eclipse, Galaxy Stone",
      "requirement": "5 wins in a row 2+ faction synergies active, 1 death max",
      "verdict": "Standard Clear",
      "tip": "Track counter on HUD; pair with Nudge/Blast or Twin/Constellation stones when chasing multi-win quotas.",
      "href": "/games/slotbound/wiki/quests?q=United%20Legion"
    }
  ],
  "achievements": [
    {
      "index": 1,
      "name": "First Victory",
      "category": "Stage & Endless",
      "badge": "Victory",
      "requirement": "Win 1 battle.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=First%20Victory"
    },
    {
      "index": 2,
      "name": "First Clear",
      "category": "Stage & Endless",
      "badge": "Stage Clear",
      "requirement": "Clear 1 campaign battlefield on any difficulty.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=First%20Clear"
    },
    {
      "index": 3,
      "name": "Master of the Open Forest",
      "category": "Stage & Endless",
      "badge": "Stage Clear",
      "requirement": "Clear Open Forest on Hard.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Master%20of%20the%20Open%20Forest"
    },
    {
      "index": 4,
      "name": "Master of the Deep Cave",
      "category": "Stage & Endless",
      "badge": "Stage Clear",
      "requirement": "Clear Deep Cave on Hard.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Master%20of%20the%20Deep%20Cave"
    },
    {
      "index": 5,
      "name": "Master of the Wasteland",
      "category": "Stage & Endless",
      "badge": "Stage Clear",
      "requirement": "Clear Wasteland on Hard.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Master%20of%20the%20Wasteland"
    },
    {
      "index": 6,
      "name": "Master of the Lost Ruins",
      "category": "Stage & Endless",
      "badge": "Stage Clear",
      "requirement": "Clear Lost Ruins on Hard.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Master%20of%20the%20Lost%20Ruins"
    },
    {
      "index": 7,
      "name": "Master of Crimson Hell",
      "category": "Stage & Endless",
      "badge": "Stage Clear",
      "requirement": "Clear Crimson Hell on Hard.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Master%20of%20Crimson%20Hell"
    },
    {
      "index": 8,
      "name": "Master of Split Space",
      "category": "Stage & Endless",
      "badge": "Stage Clear",
      "requirement": "Clear Split Space on Hard.",
      "tip": "Official localized name for Stage 6 Hard clear (Split Space). Stack Rift Star + Dark Hood + Titan + High Priest.",
      "href": "/games/slotbound/wiki/achievements?q=Master%20of%20Split%20Space"
    },
    {
      "index": 9,
      "name": "Total Conquest",
      "category": "Stage & Endless",
      "badge": "Stage Clear",
      "requirement": "Clear all 6 battlefields on every difficulty.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Total%20Conquest"
    },
    {
      "index": 10,
      "name": "Into the Abyss",
      "category": "Stage & Endless",
      "badge": "Endless Reach",
      "requirement": "Defeat the wave 10 boss in Endless Mode.",
      "tip": "Unlocks naturally during deep Endless prep.",
      "href": "/games/slotbound/wiki/achievements?q=Into%20the%20Abyss"
    },
    {
      "index": 11,
      "name": "Bronze Medal",
      "category": "Stage & Endless",
      "badge": "Endless Reach",
      "requirement": "Reach wave 50 in Endless Mode.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Bronze%20Medal"
    },
    {
      "index": 12,
      "name": "Silver Medal",
      "category": "Stage & Endless",
      "badge": "Endless Reach",
      "requirement": "Reach wave 70 in Endless Mode.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Silver%20Medal"
    },
    {
      "index": 13,
      "name": "Gold Medal",
      "category": "Stage & Endless",
      "badge": "Endless Reach",
      "requirement": "Reach wave 90 in Endless Mode.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Gold%20Medal"
    },
    {
      "index": 14,
      "name": "Abyss Medal",
      "category": "Stage & Endless",
      "badge": "Endless Reach",
      "requirement": "Reach wave 110 in Endless Mode.",
      "tip": "Requires reaching Endless Wave 110; build Templar + High Priest + Titan + Burning Heart + 4-tier Faction synergies.",
      "href": "/games/slotbound/wiki/achievements?q=Abyss%20Medal"
    },
    {
      "index": 15,
      "name": "The Endless One",
      "category": "Stage & Endless",
      "badge": "Endless Reach",
      "requirement": "Reach wave 130 in Endless Mode.",
      "tip": "Endless Wave 130 pinnacle—use Zenith/Eclipse Stones, Concentration Trait, and 100% Def-Ignore / Shrink.",
      "href": "/games/slotbound/wiki/achievements?q=The%20Endless%20One"
    },
    {
      "index": 16,
      "name": "Six Abysses",
      "category": "Stage & Endless",
      "badge": "Endless Reach",
      "requirement": "Reach wave 110 in Endless Mode on all 6 battlefields.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Six%20Abysses"
    },
    {
      "index": 17,
      "name": "Name on the Board",
      "category": "Stage & Endless",
      "badge": "Event",
      "requirement": "Get an Endless Mode run onto the leaderboard.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Name%20on%20the%20Board"
    },
    {
      "index": 18,
      "name": "Stop the Clock",
      "category": "Stage & Endless",
      "badge": "Event",
      "requirement": "Get a campaign clear onto the clear time leaderboard.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Stop%20the%20Clock"
    },
    {
      "index": 19,
      "name": "Jackpot!",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Hit a jackpot: the same symbol on all 9 slots.",
      "tip": "Base 9-same odds are 0.000161% (1 in 620,000); trivialize with Old Crown + Bloodline Seal + Ban Stamp + Wildcard + Nudge.",
      "href": "/games/slotbound/wiki/achievements?q=Jackpot!"
    },
    {
      "index": 20,
      "name": "First Judgment",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Lose the wave 5 Judgment.",
      "tip": "Fastest unlocked on Stage 1 Normal/Easy by skipping upgrades/spawns on Waves 1–4 and intentionally losing Wave 5.",
      "href": "/games/slotbound/wiki/achievements?q=First%20Judgment"
    },
    {
      "index": 21,
      "name": "Four Lines",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Get 4 or more winning lines in a single spin.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Four%20Lines"
    },
    {
      "index": 22,
      "name": "Roll of Fate",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Use a Fate Stone for the first time.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Roll%20of%20Fate"
    },
    {
      "index": 23,
      "name": "Perfect Demolition",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Remove 6 or more symbols with a single blast.",
      "tip": "Use Blast Machine with Spore Shroom + Arsonist’s Lighter to clear 6+ matching cells in one detonation.",
      "href": "/games/slotbound/wiki/achievements?q=Perfect%20Demolition"
    },
    {
      "index": 24,
      "name": "Fate Collector",
      "category": "Slot, Stone & Growth",
      "badge": "Milestone",
      "requirement": "Complete 30 different stone quests (across runs).",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Fate%20Collector"
    },
    {
      "index": 25,
      "name": "Become One",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Absorb a unit for the first time.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Become%20One"
    },
    {
      "index": 26,
      "name": "Three Stars",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Raise 1 unit to 3 stars.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Three%20Stars"
    },
    {
      "index": 27,
      "name": "A Legend Appears",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Summon a Legendary unit for the first time.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=A%20Legend%20Appears"
    },
    {
      "index": 28,
      "name": "Prism Light",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Summon a Prism unit.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Prism%20Light"
    },
    {
      "index": 29,
      "name": "Engraved Power",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Give a unit its first imprint.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Engraved%20Power"
    },
    {
      "index": 30,
      "name": "Faction Bond",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Activate a faction synergy at its highest tier.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Faction%20Bond"
    },
    {
      "index": 31,
      "name": "Ten Banners",
      "category": "Slot, Stone & Growth",
      "badge": "Milestone",
      "requirement": "Activate the highest synergy tier of all 10 factions (across runs).",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Ten%20Banners"
    },
    {
      "index": 32,
      "name": "The King's Army",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Win a battle with 5 or more 3-star units deployed.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=The%20King's%20Army"
    },
    {
      "index": 33,
      "name": "Devourer of All",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Have 1 unit absorb units of all 6 classes.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Devourer%20of%20All"
    },
    {
      "index": 34,
      "name": "Bloated Beast",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Raise 1 unit's Absorb LV to 100.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Bloated%20Beast"
    },
    {
      "index": 35,
      "name": "Jester Troupe",
      "category": "Slot, Stone & Growth",
      "badge": "Event",
      "requirement": "Own 2 Jesters at the same time.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Jester%20Troupe"
    },
    {
      "index": 36,
      "name": "Flawless",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Clear a battlefield on Normal or Hard without losing a life.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Flawless"
    },
    {
      "index": 37,
      "name": "Undying Legion",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Clear a battlefield on Normal or Hard without losing a single unit.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Undying%20Legion"
    },
    {
      "index": 38,
      "name": "Pride of the Commons",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Win a boss wave with only Normal-grade units.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Pride%20of%20the%20Commons"
    },
    {
      "index": 39,
      "name": "One Against Many",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Win a battle on wave 5 or later with just 1 unit deployed.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=One%20Against%20Many"
    },
    {
      "index": 40,
      "name": "Close Call",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Win a battle with only 1 life left.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Close%20Call"
    },
    {
      "index": 41,
      "name": "Frugal Victory",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Clear a battlefield on Normal or Hard without buying any shop items.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Frugal%20Victory"
    },
    {
      "index": 42,
      "name": "Beyond Judgment",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Clear Normal or Hard, winning every Judgment wave without losing a unit.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Beyond%20Judgment"
    },
    {
      "index": 43,
      "name": "Rolling in Gold",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Hold 10,000 gold.",
      "tip": "Push past Endless Wave 40 with Tactical Interest + Coin Sack + Chalice of Greed and hold spending for a few waves.",
      "href": "/games/slotbound/wiki/achievements?q=Rolling%20in%20Gold"
    },
    {
      "index": 44,
      "name": "Last Heart",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Clear a campaign battlefield with only 1 life left.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Last%20Heart"
    },
    {
      "index": 45,
      "name": "David and Goliath",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Win a boss wave while owning just 1 Normal-grade unit.",
      "tip": "Requirement reads “while owning just 1 Normal-grade unit” — keep only 1 maxed Normal carry through Stage 1 Wave 10 Boss (Grimwolf Orc) to stack with One Against Many & Pride of the Commons.",
      "href": "/games/slotbound/wiki/achievements?q=David%20and%20Goliath"
    },
    {
      "index": 46,
      "name": "Few but Elite",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Clear a battlefield on Hard without ever owning more than 3 units.",
      "tip": "Clear Hard owning ≤3 total units at all times (feed everything else immediately into your 1 carry + up to 2 supports).",
      "href": "/games/slotbound/wiki/achievements?q=Few%20but%20Elite"
    },
    {
      "index": 47,
      "name": "Babylon",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Defeat the final boss on Hard with every unit from a different faction.",
      "tip": "Before fighting Stage 1 Hard Wave 30 Boss (Orc Arch Shaman), double-check every deployed unit belongs to a distinct Faction.",
      "href": "/games/slotbound/wiki/achievements?q=Babylon"
    },
    {
      "index": 48,
      "name": "Ordinary Is Special",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Clear Normal or Hard without raising any unit to 2 stars.",
      "tip": "Keep Legendary/Prism units at 1★ by stopping Absorb below LV 10 (Legendary) / LV 16 (Prism) on Stage 1 Normal.",
      "href": "/games/slotbound/wiki/achievements?q=Ordinary%20Is%20Special"
    },
    {
      "index": 49,
      "name": "Friends to the End",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Clear a battlefield keeping 1 unit from the first wave until the end.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Friends%20to%20the%20End"
    },
    {
      "index": 50,
      "name": "True Gambler",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Clear Normal or Hard without using a nudge or a blast.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=True%20Gambler"
    },
    {
      "index": 51,
      "name": "God of Nudges",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Complete 3 or more winning lines with a single nudge.",
      "tip": "Pair Rebound Axis + Cycle Bell + Old Crown + Jester’s Candle on Nudge Machine to complete 3+ lines in one Nudge.",
      "href": "/games/slotbound/wiki/achievements?q=God%20of%20Nudges"
    },
    {
      "index": 52,
      "name": "God of Destruction",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Complete 4 or more winning lines with a single blast.",
      "tip": "Trigger Spore Shroom on Blast Machine then detonate the high-density follow-up board to connect 4+ paylines.",
      "href": "/games/slotbound/wiki/achievements?q=God%20of%20Destruction"
    },
    {
      "index": 53,
      "name": "Pure Blood",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Defeat the final boss on Hard with units of a single faction.",
      "tip": "Best cleared on Stage 1 Hard with Empire (16-unit full-class coverage) or Forest sustain, advancing Ten Banners simultaneously.",
      "href": "/games/slotbound/wiki/achievements?q=Pure%20Blood"
    },
    {
      "index": 54,
      "name": "Baby Boomer",
      "category": "High-Difficulty Challenge",
      "badge": "Event",
      "requirement": "Summon 8 or more units in a single spin.",
      "tip": "Combine Twin Cherries / X2 / Wildcard / Constellation Stone / Four-Leaf Clover to summon 8+ units in one spin.",
      "href": "/games/slotbound/wiki/achievements?q=Baby%20Boomer"
    },
    {
      "index": 55,
      "name": "Every Soldier",
      "category": "Collection & Lifetime",
      "badge": "Milestone",
      "requirement": "Record 100% of the units in the Collection.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Every%20Soldier"
    },
    {
      "index": 56,
      "name": "Know Your Enemy",
      "category": "Collection & Lifetime",
      "badge": "Milestone",
      "requirement": "Record 100% of the enemies in the Collection (Endless Mode excluded).",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Know%20Your%20Enemy"
    },
    {
      "index": 57,
      "name": "Core Collector",
      "category": "Collection & Lifetime",
      "badge": "Milestone",
      "requirement": "Record 100% of the cores in the Collection.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Core%20Collector"
    },
    {
      "index": 58,
      "name": "Item Collector",
      "category": "Collection & Lifetime",
      "badge": "Milestone",
      "requirement": "Record 100% of the items in the Collection.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Item%20Collector"
    },
    {
      "index": 59,
      "name": "Origin Seeker",
      "category": "Collection & Lifetime",
      "badge": "Milestone",
      "requirement": "Buy 30 upgrades.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Origin%20Seeker"
    },
    {
      "index": 60,
      "name": "The Full Tree",
      "category": "Collection & Lifetime",
      "badge": "Milestone",
      "requirement": "Buy every upgrade.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=The%20Full%20Tree"
    },
    {
      "index": 61,
      "name": "Regular",
      "category": "Collection & Lifetime",
      "badge": "Milestone",
      "requirement": "Play 50 hours of runs.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Regular"
    },
    {
      "index": 62,
      "name": "Battle-Hardened",
      "category": "Collection & Lifetime",
      "badge": "Milestone",
      "requirement": "Finish 100 runs, win or lose (restarts excluded).",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Battle-Hardened"
    },
    {
      "index": 63,
      "name": "Boss Hunter",
      "category": "Collection & Lifetime",
      "badge": "Milestone",
      "requirement": "Defeat 100 bosses (campaign and Endless Mode combined).",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Boss%20Hunter"
    },
    {
      "index": 64,
      "name": "Slotbound Master",
      "category": "Collection & Lifetime",
      "badge": "Milestone",
      "requirement": "Earn all 63 other achievements.",
      "tip": null,
      "href": "/games/slotbound/wiki/achievements?q=Slotbound%20Master"
    }
  ],
  "comboRoutes": [
    {
      "id": "combo-1",
      "title": "Combo 1: Normal 7-in-1 Zero-Error Sweep",
      "stage": "Stage 1: Open Forest · Normal (20 Waves)",
      "achievements": [
        "Flawless",
        "Undying Legion",
        "Beyond Judgment",
        "Frugal Victory",
        "True Gambler",
        "Friends to the End",
        "Ordinary Is Special (Optional)"
      ],
      "steps": [
        "Select Stage 1 Open Forest on Normal. Never open the Shop and never click Nudge or Blast all run.",
        "Lock your very first Wave 1 unit into the squad and invest Absorb fodder into it so Friends to the End completes automatically.",
        "Draft Holy/Forest sustain (Templar + High Priest + Ent Lord) so zero units die across Judgment Waves and 0 base life is lost.",
        "Optional 7th stack (Ordinary Is Special): rely on high-base-stat 1★ Legendary/Prism pulls kept strictly under LV 10 / LV 16 Absorb so nobody promotes to 2★."
      ]
    },
    {
      "id": "combo-2",
      "title": "Combo 2: Hard 1-Normal Solo Carry into 3-Unit Beast",
      "stage": "Stage 1: Open Forest · Hard (30 Waves)",
      "achievements": [
        "One Against Many",
        "David and Goliath",
        "Pride of the Commons",
        "Few but Elite",
        "Bloated Beast",
        "Devourer of All"
      ],
      "steps": [
        "Select Stage 1 Hard and hold ONLY 1 Normal-grade carry on your roster early (Soldier → Knight or Pirate → Pirate King with Lifesteal/Fortify). Absorb every other pull immediately.",
        "Solo the Wave 10 Boss (Grimwolf Orc) with that single Normal carry deployed to pop One Against Many, David and Goliath, and Pride of the Commons simultaneously.",
        "After Wave 10, add at most 2 non-Normal supports (staying ≤3 owned units at all times), feed your carry to Absorb LV 100 across all 6 classes, and defeat Wave 30 Orc Arch Shaman for Few but Elite, Bloated Beast, and Devourer of All."
      ]
    },
    {
      "id": "combo-3",
      "title": "Combo 3: Reel Control, Jackpot & Blast Machine Burst",
      "stage": "Stage 1 + Endless (Nudge & Blast Machines)",
      "achievements": [
        "Jackpot!",
        "Four Lines",
        "God of Nudges",
        "Baby Boomer",
        "Perfect Demolition",
        "God of Destruction",
        "Rolling in Gold"
      ],
      "steps": [
        "Board-control run: combine Old Crown + Bloodline Seal + Ban Stamp + Black Note + Wildcard + Jester’s Candle alongside Rebound Axis / Reverse Axis to line up 3–4+ lines in one Nudge (God of Nudges, Four Lines) and all-9 Jackpot!. Stack X2 / Four-Leaf Clover / Constellation Stone for Baby Boomer (8+ units).",
        "Blast Machine run: draft Arsonist’s Lighter + Spore Shroom + Burstberry. Blast once to seed 40% matching cells next spin, then blast the 6+ packed board to claim Perfect Demolition and God of Destruction.",
        "For Rolling in Gold (10,000 Gold), ride Tactical Interest + Coin Sack + Chalice of Greed past Endless Wave 40 and hold gold for 3–4 waves."
      ]
    },
    {
      "id": "combo-4",
      "title": "Combo 4: Hard Faction Endgame Pair (Pure Blood vs. Babylon)",
      "stage": "Stage 1: Open Forest · Hard (30 Waves)",
      "achievements": [
        "Pure Blood",
        "Babylon",
        "Faction Bond",
        "Ten Banners"
      ],
      "steps": [
        "Pure Blood (1 Faction): Pick Empire (16 units spanning every role cleanly) or Forest sustain on Stage 1 Hard; keeps runs smooth while advancing Ten Banners.",
        "Babylon (All Distinct Factions): Assemble 4–5 endgame carries from completely separate factions—for example Lance Master (Empire) + Templar (Holy) + Undine (Forest) + Lich Lord (Undead) + Oracle (Arcane). Verify zero duplicate faction tags before Wave 30 Orc Arch Shaman."
      ]
    },
    {
      "id": "combo-5",
      "title": "Combo 5: Fast 5-Minute Clutch & Easter-Egg Farm",
      "stage": "Stage 1: Open Forest · Easy (10 Waves)",
      "achievements": [
        "First Judgment",
        "Close Call",
        "Last Heart"
      ],
      "steps": [
        "First Judgment: Start Stage 1 Easy/Normal, skip early spawns/upgrades through Waves 1–4, and intentionally forfeit Wave 5 Judgment.",
        "Close Call + Last Heart: Start Stage 1 Easy (10 waves total), deliberately leak weak early waves until Base HP sits at exactly 1 Life, then clear cleanly through Wave 10 Boss Grimwolf Orc in ~5 minutes."
      ]
    }
  ]
} as const;
