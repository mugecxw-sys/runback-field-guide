/**
 * 每个板块挑 3 个「主要条目」放进 sitemap。
 *
 * 为什么不全放：1118 个实体页里 86% 的描述不足 80 字符（中位数 44），
 * 一次性提交会被判低价值页面。先用每板块 3 条代表性页面换收录信号，
 * 其余页面靠 Hub → 板块 → 搜索内链被发现，等收录稳定后再决定是否扩量。
 */
export const cultOfTheLambFeaturedSlugs: Record<string, string[]> = {
  items: ['lumber', 'stone', 'devotion'],
  meals: ['paltry-pumpkin-soup', 'hearty-meat-broth', 'splendid-vegetable-feast'],
  structures: ['farm-plot', 'shrine', 'kitchen'],
  weapons: ['crusaders-blade', 'vampiric-sword', 'golden-end'],
  curses: ['touch-of-turua', 'maelstrom', 'divine-blast'],
  tarot: ['the-hearts-i', 'the-lovers-i', 'all-seeing-sun'],
  relics: ['beads-of-the-anchorite', 'claunecks-mirror', 'pouch-of-the-kephomite'],
  fleece: ['fleece-of-the-lamb', 'golden-fleece', 'fleece-of-the-glass-cannon'],
  clothing: ['spring-tunic', 'mystic-robes', 'gothic-dress'],
  flockade: ['mutton-scribe', 'antons-rotten-scribe', 'tartys-just-scribe'],
  doctrines: ['inspire', 'the-glory-of-construction', 'faithful-trait'],
  rituals: ['sacrifice-of-the-flesh', 'consume-follower', 'faith-of-the-flock'],
  traits: ['natural-skeptic', 'cannibal', 'grass-eater'],
};
