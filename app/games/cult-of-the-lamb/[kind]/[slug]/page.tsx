import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AdSlot, ContactRail, GameShell } from '@/components/game-wiki/game-wiki';
import { cultOfTheLambWikiConfig } from '@/components/game-wiki/cult-of-the-lamb-config';
import { CultOfTheLambEntityArticle } from '@/components/game-wiki/cult-of-the-lamb-database';
import { CultOfTheLambFamilyArticle } from '@/components/game-wiki/cult-of-the-lamb-family';
import {
  cultOfTheLambBoards,
  findCultOfTheLambBoard,
  findCultOfTheLambEntity,
  findCultOfTheLambFamily,
  getCultOfTheLambFamilies,
} from '@/lib/cult-of-the-lamb-databases';
import { siteUrl } from '@/lib/repo-guide-pages';
import { toPlainText } from '@/lib/cult-of-the-lamb-text';
import {
  countWords,
  evaluateEntityIndexability,
  MIN_INDEXABLE_BODY_WORDS,
} from '@/lib/seo-thresholds';
import {
  cultOfTheLambEntitySchema,
  cultOfTheLambFamilySchema,
  jsonLdString,
} from '@/lib/cult-of-the-lamb-schema';

type Props = { params: Promise<{ kind: string; slug: string }> };

export function generateStaticParams() {
  return cultOfTheLambBoards.flatMap((board) => [
    ...board.entities.map((entity) => ({ kind: board.kind, slug: entity.slug })),
    ...getCultOfTheLambFamilies(board).map((family) => ({ kind: board.kind, slug: family.slug })),
  ]);
}

function Breadcrumb({ boardLabel, kind, trail }: { boardLabel: string; kind: string; trail: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-[var(--secondary)]">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <a href="/" className="hover:underline">Home</a>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <a href="/games/cult-of-the-lamb" className="hover:underline">Cult of the Lamb</a>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <a href={`/games/cult-of-the-lamb/${kind}`} className="hover:underline">{boardLabel}</a>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">{trail}</li>
      </ol>
    </nav>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kind, slug } = await params;
  const board = findCultOfTheLambBoard(kind);
  if (!board) return {};

  const family = findCultOfTheLambFamily(board, slug);
  if (family) {
    const title = `${family.label} — ${board.label} — Cult of the Lamb`;
    const description = `All ${family.entities.length} ${family.label} tiers in Cult of the Lamb, with the base values for each upgrade step.`;
    const url = `${siteUrl}/games/cult-of-the-lamb/${kind}/${family.slug}`;
    const familyText = [
      description,
      ...family.entities.map((tier) => `${tier.name} ${toPlainText(tier.description)}`),
    ].join(' ');
    const indexable = countWords(familyText) >= MIN_INDEXABLE_BODY_WORDS;
    return {
      title: `${title} | RUNBACK`,
      description,
      robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
      alternates: { canonical: url },
      openGraph: { title, description, type: 'website', url },
      twitter: { card: 'summary', title, description },
    };
  }

  const entity = findCultOfTheLambEntity(kind, slug);
  if (!entity) return {};

  const title = `${entity.name} — ${board.label} — Cult of the Lamb`;
  // meta 里不能带 [[icon:...]]，否则搜索结果摘要会把它印出来
  const plain = toPlainText(entity.description);
  const prose = [plain, entity.lore ? toPlainText(entity.lore) : ''].filter(Boolean).join(' ');
  const seo = evaluateEntityIndexability({ body: prose, kindCount: board.count });
  const description = plain.length > 155 ? `${plain.slice(0, 152)}…` : plain;
  const url = `${siteUrl}/games/cult-of-the-lamb/${kind}/${slug}`;
  return {
    title: `${title} | RUNBACK`,
    description,
    robots: seo.indexable ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: { title, description, type: 'article', url },
    twitter: { card: 'summary', title, description },
  };
}

export default async function CultOfTheLambEntityPage({ params }: Props) {
  const { kind, slug } = await params;
  const board = findCultOfTheLambBoard(kind);
  if (!board) notFound();

  const family = findCultOfTheLambFamily(board, slug);
  const entity = family ? undefined : findCultOfTheLambEntity(kind, slug);
  if (!family && !entity) notFound();

  const schema = family
    ? cultOfTheLambFamilySchema({
        kind: board.kind,
        boardLabel: board.label,
        familyLabel: family.label,
        familySlug: family.slug,
        tiers: family.entities.map((tier) => ({
          name: tier.name,
          slug: tier.slug,
          tier: typeof tier.stats?.tier === 'number' ? Number(tier.stats.tier) : undefined,
        })),
      })
    : cultOfTheLambEntitySchema({
        kind: board.kind,
        boardLabel: board.label,
        slug: entity!.slug,
        name: entity!.name,
        description: toPlainText(entity!.description),
        gameVersion: board.gameVersion,
        verifiedAt: board.verifiedAt,
        image: entity!.icon,
      });

  return (
    <GameShell
      config={cultOfTheLambWikiConfig}
      activeHref={`/games/cult-of-the-lamb/${board.kind}`}
      breadcrumb={
        <Breadcrumb boardLabel={board.label} kind={board.kind} trail={family ? family.label : entity!.name} />
      }
      rightRail={
        <>
          <AdSlot variant="box" />
          <ContactRail />
        </>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(schema) }} />
      {family ? (
        <CultOfTheLambFamilyArticle board={board} family={family} />
      ) : (
        <CultOfTheLambEntityArticle board={board} entity={entity!} />
      )}
      <div className="my-8 border-y border-[var(--gold-border)]/20 py-4" aria-hidden="true">
        <AdSlot variant="inline" />
      </div>
    </GameShell>
  );
}
