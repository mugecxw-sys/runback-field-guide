import type { HadesIIBuildPageData } from '@/components/game-wiki/hades-ii-build-template';
import hadesIIBuildsFile from '@/public/data/hades-ii-builds-1.143476.json';

export type HadesIIBuildFaqItem = {
  question: string;
  answer: string;
};

export const hadesIIBuildsVersion: string = hadesIIBuildsFile.version;

export const hadesIIBuilds: HadesIIBuildPageData[] =
  hadesIIBuildsFile.builds as HadesIIBuildPageData[];

export const hadesIIBuildsFaq: HadesIIBuildFaqItem[] =
  hadesIIBuildsFile.faq as HadesIIBuildFaqItem[];

const hadesIIBuildsBySlug = new Map(hadesIIBuilds.map((b) => [b.slug, b]));

export function getHadesIIBuild(
  slug: string,
): HadesIIBuildPageData | undefined {
  return hadesIIBuildsBySlug.get(slug);
}

export function getOtherHadesIIBuilds(currentSlug: string) {
  const current = hadesIIBuildsBySlug.get(currentSlug);
  const sameWeapon = hadesIIBuilds.filter(
    (b) => b.slug !== currentSlug && b.weaponName === current?.weaponName,
  );
  const otherWeapons: HadesIIBuildPageData[] = [];
  const seenWeapons = new Set<string>(
    current ? [current.weaponName] : [],
  );
  for (const b of hadesIIBuilds) {
    if (b.slug === currentSlug || seenWeapons.has(b.weaponName)) continue;
    seenWeapons.add(b.weaponName);
    otherWeapons.push(b);
  }
  return [...sameWeapon, ...otherWeapons].slice(0, 8).map((b) => ({
    href: b.href,
    label: `${b.weaponName} · ${b.aspectName.replace(/^Aspect of /, '')}`,
  }));
}
