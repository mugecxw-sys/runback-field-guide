import inlineIconData from './cult-of-the-lamb-inline-icons.json';

type IconRef = { slug: string; name: string } | null;

const tokens = (inlineIconData as { tokens: Record<string, IconRef> }).tokens;

/** `icon_HalfRedHeart` → `Half Red Heart`，只做分词，不改写含义 */
export function humanizeIconToken(token: string): string {
  return token
    .replace(/^icon_/i, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .trim();
}

/**
 * 物品表里对不上的 UI 图标，用句子本身已经写明的词代替（不是推断）：
 *   "Gain a Spirit Heart<icon_UIHeartSpirit>"      → Spirit Heart
 *   "Gain 2 Diseased Hearts<icon_UIHeartBlack>"    → Diseased Heart
 *   "Gain 1 Frozen Heart <icon_UIHeartIce>"        → Frozen Heart
 *   "Gain 1 Molten Heart <icon_UIHeartFire>"       → Molten Heart
 *   "10% chance of enemies dropping Sin <icon_SinDoctrine>" → Sin
 *   "Fervour <icon_blackSoul> replenishes fully"   → Fervour
 */
const TOKEN_LABELS: Record<string, string> = {
  icon_UIHeartSpirit: 'Spirit Heart',
  icon_UIHeartBlack: 'Diseased Heart',
  icon_UIHeartFire: 'Molten Heart',
  icon_UIHeartIce: 'Frozen Heart',
  icon_SinDoctrine: 'Sin',
  icon_blackSoul: 'Fervour',
  icon_FaithUp: 'Faith',
  icon_FaithDown: 'Faith',
  icon_Freezing: 'Freezing',
  icon_spirits: 'Spirits',
};

/** 渲染层统一入口：能对上物品就用物品名，否则用上面这张表，再否则按词拆 */
export function iconTokenLabel(token: string): string {
  const hit = resolveIconToken(token);
  return hit?.name ?? TOKEN_LABELS[token] ?? humanizeIconToken(token);
}

/** token → 对应物品实体（没有就 null），供行内图标渲染 */
export function resolveIconToken(token: string): IconRef {
  return tokens[token] ?? null;
}

/**
 * 去掉 `[[icon:...]]` 标记，换成可读文字。
 * 列表页/摘要只能放纯文本，否则会直接印出 token 原文。
 */
/**
 * 去掉 `[[icon:...]]` 标记，换成可读文字。
 * 列表页/摘要只能放纯文本，否则会直接印出 token 原文。
 *
 * 有一类 token 是纯装饰：句子本身已经写了名字，比如
 *   "Gain 2 Diseased Hearts<sprite icon_UIHeartBlack>" / "Gain 1 Frozen Heart <sprite>"
 * 这种情况直接丢掉 token，否则会变成 "Diseased HeartsDiseased Heart"。
 */
export function toPlainText(text: string): string {
  const escaped = (word: string) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  return text
    .replace(/\[\[icon:([^\]]+)\]\]/g, (_match, token: string, offset: number, whole: string) => {
      const label = iconTokenLabel(token);
      const before = whole.slice(0, offset);
      const words = label.split(' ').filter((word) => word.length > 2);
      const alreadySaid =
        words.length > 0 &&
        words.every((word) => new RegExp(`\\b${escaped(word)}s?\\b`, 'i').test(before));
      return alreadySaid ? '' : ` ${label} `;
    })
    .replace(/\s+([,.;:])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export type TextSegment =
  | { type: 'text'; value: string }
  | { type: 'icon'; token: string };

/** 页面渲染用：把文本切成「文字段 / 图标段」 */
export function splitIconTokens(text: string): TextSegment[] {
  return text
    .split(/(\[\[icon:[^\]]+\]\])/g)
    .filter((part) => part.length > 0)
    .map((part) => {
      const match = /^\[\[icon:([^\]]+)\]\]$/.exec(part);
      return match ? { type: 'icon', token: match[1] } : { type: 'text', value: part };
    });
}

/** 最高 4 级（CookingData.GetSatationLevel 的取值上限） */
export const MEAL_QUALITY_MAX = 4;

export function qualityStars(level: number): string {
  const clamped = Math.max(0, Math.min(MEAL_QUALITY_MAX, Math.round(level)));
  return '★'.repeat(clamped) + '☆'.repeat(MEAL_QUALITY_MAX - clamped);
}
