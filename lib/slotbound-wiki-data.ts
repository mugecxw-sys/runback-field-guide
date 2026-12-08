import type { SlotboundWikiCard } from '@/components/game-wiki/slotbound-wiki-config';
import cat0 from '@/public/data/slotbound-units-1.0.4.json';
import cat1 from '@/public/data/slotbound-enemies-1.0.4.json';
import cat2 from '@/public/data/slotbound-skills-1.0.4.json';
import cat3 from '@/public/data/slotbound-items-1.0.4.json';
import cat4 from '@/public/data/slotbound-cores-1.0.4.json';
import cat5 from '@/public/data/slotbound-fate-stones-1.0.4.json';
import cat6 from '@/public/data/slotbound-factions-1.0.4.json';
import cat7 from '@/public/data/slotbound-imprints-1.0.4.json';
import cat8 from '@/public/data/slotbound-traits-1.0.4.json';
import cat9 from '@/public/data/slotbound-awakening-effects-1.0.4.json';
import cat10 from '@/public/data/slotbound-upgrades-1.0.4.json';
import cat11 from '@/public/data/slotbound-quests-1.0.4.json';
import cat12 from '@/public/data/slotbound-achievements-1.0.4.json';
import cat13 from '@/public/data/slotbound-endless-tribes-1.0.4.json';
import cat14 from '@/public/data/slotbound-endless-elites-1.0.4.json';

const entriesByCategory: Record<string, SlotboundWikiCard[]> = {
  "units": cat0.entities as SlotboundWikiCard[],
  "enemies": cat1.entities as SlotboundWikiCard[],
  "skills": cat2.entities as SlotboundWikiCard[],
  "items": cat3.entities as SlotboundWikiCard[],
  "cores": cat4.entities as SlotboundWikiCard[],
  "fate-stones": cat5.entities as SlotboundWikiCard[],
  "factions": cat6.entities as SlotboundWikiCard[],
  "imprints": cat7.entities as SlotboundWikiCard[],
  "traits": cat8.entities as SlotboundWikiCard[],
  "awakening-effects": cat9.entities as SlotboundWikiCard[],
  "upgrades": cat10.entities as SlotboundWikiCard[],
  "quests": cat11.entities as SlotboundWikiCard[],
  "achievements": cat12.entities as SlotboundWikiCard[],
  "endless-tribes": cat13.entities as SlotboundWikiCard[],
  "endless-elites": cat14.entities as SlotboundWikiCard[],
};

export function getSlotboundWikiEntries(categorySlug: string): SlotboundWikiCard[] {
  return entriesByCategory[categorySlug] ?? [];
}
