import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { nineKingsWikiConfig } from '@/components/game-wiki/9-kings-config';
import { NineKingsDatabaseGrid } from '@/components/game-wiki/9-kings-database-grid';
import { AdSlot, GameBreadcrumb, GameShell } from '@/components/game-wiki/game-wiki';
import { ContactRail } from '@/components/game-wiki/game-wiki';
import {
  findNineKingsBoard,
  nineKingsListBoards,
  type NineKingsDatabaseKind,
} from '@/lib/9-kings-databases';
import { buildNineKingsBoardSchema, nineKingsJsonLdString } from '@/lib/9-kings-schema';
import { evaluateKindIndexability } from '@/lib/seo-thresholds';

const BOARD_INTROS: Partial<Record<NineKingsDatabaseKind, string>> = {
  cards:
    'All 67 playable Troops, Towers, Buildings, Castles, Spells, and Enchantments with crisp 63×49 card illustrations, Level 1–3 scaling tables, and embedded summon combat stats.',
  kings:
    'All 7 currently playable Kings with starting Castle cards, opening hand slots, Kingdom deck pools, opposing wave squads, and embedded Final Boss combat stats. Note: 2 remaining monarchs (King of Nomads and King of Time) exist only as unimplemented non-playable stubs in the game build.',
  perks:
    'All 27 active King and Universal Perks unlocked through Kingdom XP levels, with max rank caps and per-rank modifiers.',
  decrees:
    'All 46 active Royal Decrees drafted during Royal Council years, including repeatable pick caps and Frog transformation stats on Abracadabra.',
  prophecies:
    'All 5 Prophet Blessings offered in Year 7 and resolved on Year 17 across targeted plots or the whole kingdom.',
  merchants:
    'All 3 active Merchant Shops (Architect, Sage, Warmonger) with gold cost scaling, reroll increments, 2% special slot odds, and complete card pools.',
  difficulties:
    'All 25 difficulty ranks from Peasant through King IX IX with XP multipliers, extra enemy squad scaling, and per-wave enemy stat boosts.',
  achievements:
    'All 13 Steam achievements in unlock progression order.',
};

export function generateStaticParams() {
  return nineKingsListBoards.map((board) => ({ kind: board.kind }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kind: string }>;
}): Promise<Metadata> {
  const { kind } = await params;
  const board = kind === 'systems' ? undefined : findNineKingsBoard(kind);
  if (!board) return {};
  const desc = BOARD_INTROS[board.kind] ?? `Verified ${board.label} database for 9 Kings.`;
  const seo = evaluateKindIndexability(board);
  return {
    title: `9 Kings ${board.label} (${board.count}) — RUNBACK Wiki`,
    description: desc,
    robots: seo.indexable ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: `/games/9-kings/${board.kind}` },
  };
}

export default async function NineKingsBoardPage({
  params,
}: {
  params: Promise<{ kind: string }>;
}) {
  const { kind } = await params;
  // Strategy A: only list boards are public routes (/enemies & /summons strictly 404; /systems uses its dedicated route)
  if (kind === 'systems') notFound();
  const board = findNineKingsBoard(kind);
  if (!board) notFound();

  const schema = buildNineKingsBoardSchema(board);
  const intro = BOARD_INTROS[board.kind] ?? `${board.count} verified ${board.label.toLowerCase()} entries for 9 Kings.`;

  return (
    <GameShell
      config={nineKingsWikiConfig}
      activeHref={`/games/9-kings/${board.kind}`}
      breadcrumb={
        <GameBreadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Games', href: '/#game-library' },
            { label: '9 Kings', href: '/games/9-kings' },
            { label: board.label },
          ]}
        />
      }
      rightRail={
        <>
          <AdSlot variant="box" />
          <ContactRail />
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: nineKingsJsonLdString(schema) }}
      />
      <header className="mb-6 border-b border-[var(--gold-border)]/25 pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold-label)]">
          RUNBACK → 9 Kings Database
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[var(--heading)] sm:text-4xl">
          {board.label} ({board.count})
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--body-soft)]">{intro}</p>
      </header>
      <AdSlot variant="inline" />
      <NineKingsDatabaseGrid board={board} />
    </GameShell>
  );
}
