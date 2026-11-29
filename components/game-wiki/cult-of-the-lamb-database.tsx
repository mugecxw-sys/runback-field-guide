import Image from 'next/image';
import { cultOfTheLambIconSlugs, type CultOfTheLambBoard, type CultOfTheLambEntity } from '@/lib/cult-of-the-lamb-databases';
import { iconTokenLabel, qualityStars, resolveIconToken, splitIconTokens } from '@/lib/cult-of-the-lamb-text';
import iconStyles from './cult-of-the-lamb-icons.module.css';

/**
 * 把说明里的 [[icon:icon_X]] 渲染成行内小图标。
 * 只有能在物品表里按 id 精确对上的才出图；对不上的退化成浅色小字标签，不编造图标。
 */
export function CultOfTheLambInlineText({ text }: { text: string }) {
  return (
    <>
      {splitIconTokens(text).map((segment, index) => {
        if (segment.type === 'text') return <span key={index}>{segment.value}</span>;
        const hit = resolveIconToken(segment.token);
        const iconPath = hit && cultOfTheLambIconSlugs.items.includes(hit.slug)
          ? `/images/games/cult-of-the-lamb/items/${hit.slug}.webp`
          : null;
        if (!hit || !iconPath) {
          return (
            <span key={index} className="mx-0.5 text-[var(--secondary)]/80">
              {iconTokenLabel(segment.token)}
            </span>
          );
        }
        return (
          <Image
            unoptimized
            key={index}
            src={iconPath}
            alt={hit.name}
            title={hit.name}
            width={18}
            height={18}
            className="mx-0.5 inline-block h-[1.1em] w-[1.1em] translate-y-[0.15em] object-contain"
          />
        );
      })}
    </>
  );
}

/** traits 图标是白色线稿，浅色主题下几乎看不见 → 反相 */
const needsInvertOnLight = (kind: string) => kind === 'traits';

function IconTile({ entity, size }: { entity: CultOfTheLambEntity; size: number }) {
  // 有些实体在源数据里没有 icon_id（例如 clothing 48 条），但截图补图后清单里有它
  const available = cultOfTheLambIconSlugs[entity.kind]?.includes(entity.slug);
  const src = available
    ? entity.icon ?? `/images/games/cult-of-the-lamb/${entity.kind}/${entity.slug}.webp`
    : null;
  if (!src) {
    return (
      <div
        className="flex shrink-0 items-center justify-center border border-dashed border-[var(--gold-border)]/30 bg-[var(--wiki-page-bg)] text-[10px] uppercase tracking-[0.1em] text-[var(--secondary)]"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        No icon
      </div>
    );
  }
  return (
    <Image
      unoptimized
      src={src}
      alt=""
      width={size}
      height={size}
      className={`shrink-0 object-contain ${needsInvertOnLight(entity.kind) ? iconStyles.invertOnLight : ''}`}
      style={{ width: size, height: size }}
    />
  );
}

const formatQuantity = (quantity: number | null) => (quantity === null ? '' : `×${quantity}`);

/**
 * 实体详情页：标题区 + infobox + 数值表 + 造价/配方 + 相关。
 */
export function CultOfTheLambEntityArticle({ board, entity }: { board: CultOfTheLambBoard; entity: CultOfTheLambEntity }) {
  const stats = Object.entries(entity.stats ?? {});
  const costs = entity.costs ?? entity.ingredients ?? [];
  const related = (entity.related ?? [])
    .map((id) => {
      const [, kind, slug] = id.split(':');
      return { kind, slug };
    })
    .filter((ref) => ref.kind === 'items');

  // 武器的同品类升级链：按 tier 排序，自身高亮
  const progression =
    typeof entity.stats?.tier === 'number' && entity.category
      ? board.entities
          .filter((other) => other.category === entity.category && typeof other.stats?.tier === 'number')
          .map((other) => ({ slug: other.slug, name: other.name, tier: Number(other.stats?.tier) }))
          .sort((a, b) => a.tier - b.tier)
      : [];

  return (
    <article>
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--gold)]">{board.label}</p>
      <div className="mt-3 flex flex-wrap items-start gap-5">
        <IconTile entity={entity} size={96} />
        <div className="min-w-0">
          <h1 className="font-serif text-3xl font-semibold leading-tight text-[var(--heading)] sm:text-4xl">
            {entity.name}
          </h1>
          {entity.category && (
            <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[var(--secondary)]">{entity.category}</p>
          )}
      </div>
      </div>

      <p className="mt-5 max-w-3xl text-[15px] leading-7 text-[var(--text)]">
        <CultOfTheLambInlineText text={entity.description} />
      </p>

      {entity.lore && (
        <p className="mt-3 max-w-3xl border-l border-[var(--gold-border)]/40 pl-3 text-sm italic leading-6 text-[var(--secondary)]">
          <CultOfTheLambInlineText text={entity.lore} />
        </p>
      )}

      {stats.length > 0 && (
        <section className="mt-8" aria-labelledby="at-a-glance">
          <h2 id="at-a-glance" className="font-serif text-xl font-semibold text-[var(--heading)]">
            At a glance
          </h2>
          <dl className="mt-3 max-w-md border border-[var(--gold-border)]/25">
            {stats.map(([key, value]) => (
              <div
                key={key}
                className="flex items-baseline justify-between gap-4 border-b border-[var(--neutral-edge)]/10 px-3 py-2 last:border-b-0"
              >
                <dt className="text-sm text-[var(--secondary)]">{board.statLabels[key] ?? key}</dt>
                <dd className="font-mono text-sm text-[var(--heading)]">
                  {key === 'meal_quality' ? (
                    <span className="tracking-[0.15em]" aria-label={`${value} of 4`}>
                      {qualityStars(Number(value))}
                    </span>
                  ) : (
                    String(value)
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {progression.length > 1 && (
        <section className="mt-8" aria-labelledby="progression">
          <h2 id="progression" className="font-serif text-xl font-semibold text-[var(--heading)]">
            Upgrade path
          </h2>
          <p className="mt-1 text-xs text-[var(--secondary)]">
            Every {entity.category} tier in the build, in the order the game defines them.
          </p>
          <ol className="mt-3 flex flex-wrap gap-2">
            {progression.map((tier) => (
              <li key={tier.slug}>
                {tier.slug === entity.slug ? (
                  <span
                    aria-current="page"
                    className="inline-flex items-center gap-2 border border-[var(--orange-text)]/70 bg-[var(--surface)] px-2.5 py-1 text-sm font-semibold text-[var(--heading)]"
                  >
                    <span className="font-mono text-[11px] text-[var(--gold-label)]">T{tier.tier}</span>
                    {tier.name}
                  </span>
                ) : (
                  <a
                    href={`/games/cult-of-the-lamb/${board.kind}/${tier.slug}`}
                    className="inline-flex items-center gap-2 border border-[var(--gold-border)]/25 px-2.5 py-1 text-sm text-[var(--heading)] hover:border-[var(--orange-text)]/70"
                  >
                    <span className="font-mono text-[11px] text-[var(--gold-label)]">T{tier.tier}</span>
                    {tier.name}
                  </a>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}

      {costs.length > 0 && (
        <section className="mt-8" aria-labelledby="costs">
          <h2 id="costs" className="font-serif text-xl font-semibold text-[var(--heading)]">
            {board.kind === 'structures' ? 'Build cost' : 'Recipe'}
          </h2>
          <ul className="mt-3 max-w-md border border-[var(--gold-border)]/25">
            {costs.map((cost) => (
              <li
                key={`${cost.slug}-${cost.quantity}`}
                className="flex items-baseline justify-between gap-4 border-b border-[var(--neutral-edge)]/10 px-3 py-2 last:border-b-0"
              >
                <a
                  href={`/games/cult-of-the-lamb/items/${cost.slug}`}
                  className="text-sm text-[var(--heading)] underline-offset-2 hover:underline"
                >
                  {cost.name}
                </a>
                <span className="font-mono text-sm text-[var(--secondary)]">{formatQuantity(cost.quantity)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-8" aria-labelledby="related">
          <h2 id="related" className="font-serif text-xl font-semibold text-[var(--heading)]">
            Related items
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {related.map((ref) => (
              <li key={ref.slug}>
                <a
                  href={`/games/cult-of-the-lamb/items/${ref.slug}`}
                  className="inline-block border border-[var(--gold-border)]/25 px-2.5 py-1 text-sm text-[var(--heading)] hover:border-[var(--orange-text)]/70"
                >
                  {ref.slug.replace(/-/g, ' ')}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-10 text-xs text-[var(--secondary)]">
        <a href={`/games/cult-of-the-lamb/${board.kind}`} className="underline underline-offset-2">
          ← All {board.label.toLowerCase()}
        </a>
      </p>
    </article>
  );
}
