import Image from 'next/image';
import {
  cultOfTheLambIconSlugs,
  type CultOfTheLambBoard,
  type CultOfTheLambEntity,
  type CultOfTheLambFamily,
} from '@/lib/cult-of-the-lamb-databases';
import { toPlainText } from '@/lib/cult-of-the-lamb-text';
import iconStyles from './cult-of-the-lamb-icons.module.css';

const familyHref = (kind: string, slug: string) => `/games/cult-of-the-lamb/${kind}/${slug}`;

/** 表里只放真正会变化的数值列：武器的 min/max/avg 三列同值时没有信息量 */
const FAMILY_STAT_KEYS: Record<string, string[]> = {
  weapons: ['average_damage', 'combo_count', 'combo_total'],
  curses: ['damage', 'cooldown', 'cast_time'],
};

function statKeysFor(board: CultOfTheLambBoard): string[] {
  const preferred = FAMILY_STAT_KEYS[board.kind];
  if (preferred) return preferred.filter((key) => key in board.statLabels);
  return Object.keys(board.statLabels).filter((key) => key !== 'tier' && key !== 'meal_quality');
}

/** 某个武器类型 / 法术系的页面：一阶一行，带数值 */
export function CultOfTheLambFamilyArticle({
  board,
  family,
}: {
  board: CultOfTheLambBoard;
  family: CultOfTheLambFamily;
}) {
  const entities = family.entities;
  const statLabels = board.statLabels;
  const statKeys = statKeysFor(board);
  const first = entities[0];
  const hasIcon = first?.icon && cultOfTheLambIconSlugs[board.kind]?.includes(first.slug);
  const maxTier = Math.max(...entities.map((entity) => Number(entity.stats?.tier ?? 0)));
  const hasGaps = maxTier > entities.length;

  return (
    <article>
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--gold)]">{board.label}</p>
      <div className="mt-3 flex flex-wrap items-start gap-5">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center">
          {hasIcon && first?.icon ? (
            <Image
              unoptimized
              src={first.icon}
              alt=""
              width={96}
              height={96}
              className={`h-24 w-24 object-contain ${board.kind === 'traits' ? iconStyles.invertOnLight : ''}`}
            />
          ) : (
            <span className="text-xs uppercase tracking-[0.1em] text-[var(--secondary)]">No icon</span>
          )}
        </div>
        <div className="min-w-0">
          <h1 className="font-serif text-3xl font-semibold leading-tight text-[var(--heading)] sm:text-4xl">
            {family.label}
          </h1>
          <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[var(--secondary)]">
            {entities.length} tiers
          </p>
        </div>
      </div>

      <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[var(--text)]">
        Every {family.label.toLowerCase()} in the build, from the base version to the final upgrade. Values are the
        game&apos;s base numbers before difficulty modifiers.
      </p>

      <div className="mt-6 overflow-x-auto border border-[var(--gold-border)]/25">
        <table className="w-full min-w-[46rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-[var(--gold-border)]/25 text-left text-[11px] uppercase tracking-[0.12em] text-[var(--gold-label)]">
              <th scope="col" className="py-2 pl-3 pr-2 font-bold">Tier</th>
              <th scope="col" className="px-2 py-2 font-bold">Name</th>
              <th scope="col" className="px-2 py-2 font-bold">Effect</th>
              {statKeys.map((key) => (
                <th key={key} scope="col" className="py-2 pl-2 pr-3 text-right font-bold">
                  {statLabels[key]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {entities.map((entity) => (
              <tr key={entity.id} className="border-b border-[var(--neutral-edge)]/10 align-top last:border-b-0">
                <td className="py-2 pl-3 pr-2 font-mono text-[var(--gold-label)]">
                  T{entity.stats?.tier ?? '—'}
                </td>
                <td className="px-2 py-2">
                  <a
                    href={familyHref(board.kind, entity.slug)}
                    className="font-semibold text-[var(--heading)] underline-offset-2 hover:underline"
                  >
                    {entity.name}
                  </a>
                </td>
                <td className="px-2 py-2 text-[var(--secondary)]">
                  <span className="line-clamp-2">{toPlainText(entity.description)}</span>
                </td>
                {statKeys.map((key) => (
                  <td key={key} className="py-2 pl-2 pr-3 text-right font-mono text-[var(--secondary)]">
                    {formatStat(entity, key)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-[var(--secondary)]">
        {hasGaps && (
          <span className="mr-2">
            Tier numbers follow the game&apos;s own order; a missing number is an entry that has no usable name in this
            build, not a gap in the list.
          </span>
        )}
        <a href={`/games/cult-of-the-lamb/${board.kind}`} className="underline underline-offset-2">
          ← All {board.label.toLowerCase()}
        </a>
      </p>
    </article>
  );
}

function formatStat(entity: CultOfTheLambEntity, key: string): string {
  const value = entity.stats?.[key];
  if (value === undefined || value === null || value === '') return '—';
  return String(value);
}
