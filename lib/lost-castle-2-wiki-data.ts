import type { LostCastle2WikiCard } from '@/components/game-wiki/lost-castle-2-config';
import catWeapons from '@/public/data/lost-castle-2-weapons-2026.11.05.json';
import catArmors from '@/public/data/lost-castle-2-armors-2026.11.05.json';
import catSkills from '@/public/data/lost-castle-2-skills-2026.11.05.json';
import catPerks from '@/public/data/lost-castle-2-perks-2026.11.05.json';
import catTreasures from '@/public/data/lost-castle-2-treasures-2026.11.05.json';
import catActiveItems from '@/public/data/lost-castle-2-active-items-2026.11.05.json';
import catPotions from '@/public/data/lost-castle-2-potions-2026.11.05.json';
import catAlchemy from '@/public/data/lost-castle-2-alchemy-2026.11.05.json';
import catInscriptions from '@/public/data/lost-castle-2-inscriptions-2026.11.05.json';
import catValuables from '@/public/data/lost-castle-2-valuables-and-shards-2026.11.05.json';
import catBosses from '@/public/data/lost-castle-2-bosses-2026.11.05.json';
import catMonsters from '@/public/data/lost-castle-2-monsters-2026.11.05.json';
import catPowers from '@/public/data/lost-castle-2-powers-2026.11.05.json';
import catQuests from '@/public/data/lost-castle-2-quests-and-achievements-2026.11.05.json';
import catCamp from '@/public/data/lost-castle-2-camp-and-npcs-2026.11.05.json';

const entriesByCategory: Record<string, LostCastle2WikiCard[]> = {
  weapons: catWeapons as LostCastle2WikiCard[],
  armors: catArmors as LostCastle2WikiCard[],
  skills: catSkills as LostCastle2WikiCard[],
  perks: catPerks as LostCastle2WikiCard[],
  treasures: catTreasures as LostCastle2WikiCard[],
  'active-items': catActiveItems as LostCastle2WikiCard[],
  potions: catPotions as LostCastle2WikiCard[],
  alchemy: catAlchemy as LostCastle2WikiCard[],
  inscriptions: catInscriptions as LostCastle2WikiCard[],
  'valuables-and-shards': catValuables as LostCastle2WikiCard[],
  bosses: catBosses as LostCastle2WikiCard[],
  monsters: catMonsters as LostCastle2WikiCard[],
  powers: catPowers as LostCastle2WikiCard[],
  'quests-and-achievements': catQuests as LostCastle2WikiCard[],
  'camp-and-npcs': catCamp as LostCastle2WikiCard[],
};

export function getLostCastle2WikiEntries(
  categorySlug: string,
): LostCastle2WikiCard[] {
  return entriesByCategory[categorySlug] ?? [];
}
