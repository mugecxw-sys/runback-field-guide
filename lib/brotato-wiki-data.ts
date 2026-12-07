import type { BrotatoWikiCard } from '@/components/game-wiki/brotato-config';
import cat0 from '@/public/data/brotato-characters-1.2.0.6.json';
import cat1 from '@/public/data/brotato-weapons-1.2.0.6.json';
import cat2 from '@/public/data/brotato-weapon-classes-1.2.0.6.json';
import cat3 from '@/public/data/brotato-items-1.2.0.6.json';
import cat4 from '@/public/data/brotato-upgrades-1.2.0.6.json';
import cat5 from '@/public/data/brotato-pets-1.2.0.6.json';
import cat6 from '@/public/data/brotato-enemies-1.2.0.6.json';
import cat7 from '@/public/data/brotato-difficulties-1.2.0.6.json';
import cat8 from '@/public/data/brotato-challenges-1.2.0.6.json';
import cat9 from '@/public/data/brotato-stats-1.2.0.6.json';

const entriesByCategory: Record<string, BrotatoWikiCard[]> = {
  characters: cat0.entities as BrotatoWikiCard[],
  weapons: cat1.entities as BrotatoWikiCard[],
  'weapon-classes': cat2.entities as BrotatoWikiCard[],
  items: cat3.entities as BrotatoWikiCard[],
  upgrades: cat4.entities as BrotatoWikiCard[],
  pets: cat5.entities as BrotatoWikiCard[],
  enemies: cat6.entities as BrotatoWikiCard[],
  difficulties: cat7.entities as BrotatoWikiCard[],
  challenges: cat8.entities as BrotatoWikiCard[],
  stats: cat9.entities as BrotatoWikiCard[],
};

export function getBrotatoWikiEntries(categorySlug: string): BrotatoWikiCard[] {
  return entriesByCategory[categorySlug] ?? [];
}
