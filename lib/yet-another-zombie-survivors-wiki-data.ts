import type { YazsWikiCard } from '@/components/game-wiki/yet-another-zombie-survivors-config';
import catSurvivors from '@/public/data/yet-another-zombie-survivors-survivors-1.0.2.json';
import catWeapons from '@/public/data/yet-another-zombie-survivors-weapons-1.0.2.json';
import catAbilities from '@/public/data/yet-another-zombie-survivors-abilities-1.0.2.json';
import catItems from '@/public/data/yet-another-zombie-survivors-items-1.0.2.json';
import catBadges from '@/public/data/yet-another-zombie-survivors-badges-1.0.2.json';
import catPassives from '@/public/data/yet-another-zombie-survivors-passives-1.0.2.json';
import catSkillTree from '@/public/data/yet-another-zombie-survivors-skill-tree-1.0.2.json';
import catBosses from '@/public/data/yet-another-zombie-survivors-bosses-1.0.2.json';
import catEnemies from '@/public/data/yet-another-zombie-survivors-enemies-1.0.2.json';
import catArenas from '@/public/data/yet-another-zombie-survivors-arenas-1.0.2.json';
import catQuests from '@/public/data/yet-another-zombie-survivors-quests-1.0.2.json';
import catAchievements from '@/public/data/yet-another-zombie-survivors-achievements-1.0.2.json';

const entriesByCategory: Record<string, YazsWikiCard[]> = {
  survivors: catSurvivors as YazsWikiCard[],
  weapons: catWeapons as YazsWikiCard[],
  abilities: catAbilities as YazsWikiCard[],
  items: catItems as YazsWikiCard[],
  badges: catBadges as YazsWikiCard[],
  passives: catPassives as YazsWikiCard[],
  'skill-tree': catSkillTree as YazsWikiCard[],
  bosses: catBosses as YazsWikiCard[],
  enemies: catEnemies as YazsWikiCard[],
  arenas: catArenas as YazsWikiCard[],
  quests: catQuests as YazsWikiCard[],
  achievements: catAchievements as YazsWikiCard[],
};

export function getYazsWikiEntries(categorySlug: string): YazsWikiCard[] {
  return entriesByCategory[categorySlug] ?? [];
}
