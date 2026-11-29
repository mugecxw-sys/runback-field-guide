/**
 * Shared SEO indexability and thin-content threshold helpers.
 * Rules source: docs/framework-v1.md §4.3 & §5, docs/game-template.md §3.6.
 */

export const MIN_INDEXABLE_BODY_WORDS = 80;
export const MIN_KIND_ENTITIES_WITHOUT_BODY = 100;
export const MIN_GAME_ENTITIES_FOR_LIVE = 100;
export const MIN_GAME_ARTICLES_FOR_LIVE = 5;

export function countWords(text?: string | null): number {
  if (!text) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export interface SeoGateResult {
  indexable: boolean;
  reason: string;
}

/**
 * Per docs/framework-v1.md §4.3 (#6) & docs/game-template.md (#6):
 * A game may be LIVE and indexed at Hub level only when status is LIVE and
 * total entities >= 100 OR guide articles >= 5.
 */
export function evaluateGameHubIndexability(params: {
  status: 'LIVE' | 'DRAFT';
  entityCount: number;
  guideCount: number;
}): SeoGateResult {
  if (params.status !== 'LIVE') {
    return { indexable: false, reason: 'game status is not LIVE' };
  }
  if (
    params.entityCount < MIN_GAME_ENTITIES_FOR_LIVE &&
    params.guideCount < MIN_GAME_ARTICLES_FOR_LIVE
  ) {
    return {
      indexable: false,
      reason: `below live threshold (${params.entityCount} entities < ${MIN_GAME_ENTITIES_FOR_LIVE} and ${params.guideCount} guides < ${MIN_GAME_ARTICLES_FOR_LIVE})`,
    };
  }
  return { indexable: true, reason: 'meets live hub threshold' };
}

/**
 * Per docs/framework-v1.md §5:
 * "body 缺失且实体数 < 100 的 kind：整个 kind 先 noindex。"
 */
export function evaluateKindIndexability(params: {
  count: number;
  entities: Array<{ body?: string | null }>;
}): SeoGateResult {
  const withSufficientBody = params.entities.filter(
    (entity) => countWords(entity.body) >= MIN_INDEXABLE_BODY_WORDS,
  ).length;
  if (params.count >= MIN_KIND_ENTITIES_WITHOUT_BODY) {
    return { indexable: true, reason: `kind count >= ${MIN_KIND_ENTITIES_WITHOUT_BODY}` };
  }
  if (withSufficientBody > 0 && withSufficientBody === params.entities.length) {
    return { indexable: true, reason: `all entities have >= ${MIN_INDEXABLE_BODY_WORDS}-word body` };
  }
  return {
    indexable: false,
    reason: `body < ${MIN_INDEXABLE_BODY_WORDS} words and kind count ${params.count} < ${MIN_KIND_ENTITIES_WITHOUT_BODY}`,
  };
}

/**
 * Per docs/framework-v1.md §4.2, §4.3 (#5) & §5:
 * Individual entity detail pages require >= 80-word authored `body` prose
 * (or belong to a kind meeting the bulk collection index threshold).
 */
export function evaluateEntityIndexability(params: {
  body?: string | null;
  kindCount: number;
}): SeoGateResult {
  const words = countWords(params.body);
  if (words >= MIN_INDEXABLE_BODY_WORDS) {
    return { indexable: true, reason: `authored body has ${words} words` };
  }
  if (params.kindCount >= MIN_KIND_ENTITIES_WITHOUT_BODY) {
    return {
      indexable: false,
      reason: `missing >= ${MIN_INDEXABLE_BODY_WORDS}-word authored body (thin-content entity page)`,
    };
  }
  return {
    indexable: false,
    reason: `authored body missing/short (${words} < ${MIN_INDEXABLE_BODY_WORDS} words) in < ${MIN_KIND_ENTITIES_WITHOUT_BODY} kind`,
  };
}
