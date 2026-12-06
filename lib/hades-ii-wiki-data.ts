import type { HadesIIWikiCard } from '@/components/game-wiki/hades-ii-wiki-config';
import cat0 from '@/public/data/hades-ii-weapons-138174.json';
import cat1 from '@/public/data/hades-ii-aspects-138174.json';
import cat2 from '@/public/data/hades-ii-hammer-upgrades-138174.json';
import cat3 from '@/public/data/hades-ii-keepsakes-138174.json';
import cat4 from '@/public/data/hades-ii-boons-138174.json';
import cat5 from '@/public/data/hades-ii-encounter-rewards-138174.json';
import cat6 from '@/public/data/hades-ii-arcana-138174.json';
import cat7 from '@/public/data/hades-ii-familiars-138174.json';
import cat8 from '@/public/data/hades-ii-hexes-138174.json';
import cat9 from '@/public/data/hades-ii-incantations-138174.json';
import cat10 from '@/public/data/hades-ii-resources-138174.json';
import cat11 from '@/public/data/hades-ii-gathering-tools-138174.json';
import cat12 from '@/public/data/hades-ii-run-items-138174.json';
import cat13 from '@/public/data/hades-ii-regions-138174.json';
import cat14 from '@/public/data/hades-ii-guardians-138174.json';
import cat15 from '@/public/data/hades-ii-boss-encounters-138174.json';
import cat16 from '@/public/data/hades-ii-enemies-138174.json';
import cat17 from '@/public/data/hades-ii-characters-138174.json';
import cat18 from '@/public/data/hades-ii-chaos-trials-138174.json';
import cat19 from '@/public/data/hades-ii-vows-138174.json';
import cat20 from '@/public/data/hades-ii-prophecies-138174.json';
import cat21 from '@/public/data/hades-ii-badges-138174.json';

const entriesByCategory: Record<string, HadesIIWikiCard[]> = {
  "weapons": cat0.entities as HadesIIWikiCard[],
  "aspects": cat1.entities as HadesIIWikiCard[],
  "hammer-upgrades": cat2.entities as HadesIIWikiCard[],
  "keepsakes": cat3.entities as HadesIIWikiCard[],
  "boons": cat4.entities as HadesIIWikiCard[],
  "encounter-rewards": cat5.entities as HadesIIWikiCard[],
  "arcana": cat6.entities as HadesIIWikiCard[],
  "familiars": cat7.entities as HadesIIWikiCard[],
  "hexes": cat8.entities as HadesIIWikiCard[],
  "incantations": cat9.entities as HadesIIWikiCard[],
  "resources": cat10.entities as HadesIIWikiCard[],
  "gathering-tools": cat11.entities as HadesIIWikiCard[],
  "run-items": cat12.entities as HadesIIWikiCard[],
  "regions": cat13.entities as HadesIIWikiCard[],
  "guardians": cat14.entities as HadesIIWikiCard[],
  "boss-encounters": cat15.entities as HadesIIWikiCard[],
  "enemies": cat16.entities as HadesIIWikiCard[],
  "characters": cat17.entities as HadesIIWikiCard[],
  "chaos-trials": cat18.entities as HadesIIWikiCard[],
  "vows": cat19.entities as HadesIIWikiCard[],
  "prophecies": cat20.entities as HadesIIWikiCard[],
  "badges": cat21.entities as HadesIIWikiCard[],
};

export function getHadesIIWikiEntries(categorySlug: string): HadesIIWikiCard[] {
  return entriesByCategory[categorySlug] ?? [];
}
