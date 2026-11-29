#!/usr/bin/env node
/**
 * Cult of the Lamb —— P0 数据整理（分层 → 去重合并 → 分类 → 洗文本 → 校验）
 *
 * 输入（只读，不修改）：
 *   --src 或 COTL_SRC，默认 C:/Users/46067/Desktop/cotl
 *
 * 输出：
 *   public/data/cult-of-the-lamb-<kind>-<ver>.json   对外层（白名单字段，英文）
 *   public/data/cult-of-the-lamb-index-<ver>.json    板块索引
 *   lib/cult-of-the-lamb/internal/<kind>.internal.json  内部层（全字段 + 溯源 + 中文）
 *   lib/cult-of-the-lamb/internal/tier-map.json      分层结果
 *   lib/cult-of-the-lamb/internal/icon-plan.json     图标产出计划（id → 路径 + 尺寸档）
 *   lib/cult-of-the-lamb/internal/unresolved.json    无名字/无说明的行及原因
 *   lib/cult-of-the-lamb/internal/conflicts.json     去重合并时的字段冲突
 *   docs/cult-of-the-lamb-build-report.md            人读报告
 *
 * 铁律：
 *   - 不推断缺失的名字/图标/描述；缺就是缺，进 unresolved 并给机器可读 reason。
 *   - public 层不得出现任何源码/解包痕迹（见 FORBIDDEN_FIELDS）。
 *   - 有残留富文本或重复 slug 时直接非零退出。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(__dirname, '..', '..');

const argv = process.argv.slice(2);
const argOf = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};

const SRC = path.resolve(argOf('src', process.env.COTL_SRC || 'C:/Users/46067/Desktop/cotl'));
const DATA_DIR = path.join(SRC, 'data');
const LOC_FILE = path.join(SRC, 'mapping', 'loc_zh_en.csv');
const VERSION = '1.0.0';
const GAME = 'cult-of-the-lamb';
const GAME_VERSION = '1.5.26.1059';
const VERIFIED_AT = '2026-11-22';

// ---------------------------------------------------------------- 分层

/** A = 出实体页；B = 出数值页；C = 内部，不上站 */
const TIER = {
  A: [
    'items', 'meals', 'structures', 'weapons', 'equipment', 'weapon_damage', 'weapon_combos',
    'curses', 'curse_damage', 'tarot_cards', 'relics', 'fleece', 'clothing', 'flockade_pieces',
    'doctrines', 'doctrine_system', 'doctrine_categories', 'doctrine_sermon_tiers',
    'rituals', 'follower_traits', 'follower_roles',
  ],
  B: ['difficulty', 'progression_curves', 'structure_research_cost'],
};

const TIER_REASON = {
  ing: '纯枚举（只有 data_id + enum_value），没有任何可展示文本',
  rawso: '原始 ScriptableObject 转储，字段是 Unity 序列化名，未整理',
  map: '图标/ID 映射表，属于解包中间产物',
  cfg: 'prefab 配置，字段是工程参数，不是玩家可见信息',
  combat: '战斗连段数值，作为 weapons 页的附属字段，不单独成页',
  quest: '任务文本与索引，名称是目标模板，需先有叙事层才能上站',
  enemy: '无名字、无描述、无 2D 图标，当前不可用',
};

const TIER_REASON_BY_FILE = {
  ingredient_types: TIER_REASON.ing,
  structure_icons: TIER_REASON.map,
  structures_config: TIER_REASON.cfg,
  structure_cost: '建筑造价明细，作为 structures 页的附属字段',
  recipes: '配方明细，作为 meals 页的附属字段',
  weapon_combos: TIER_REASON.combat,
  weapon_attachments: '武器附件数值，无名字无描述',
  objectives_text: '任务目标文本库，作为 quests 页素材',
  objectives_types: '任务目标类型枚举，作为 quests 页素材',
  quests: TIER_REASON.quest,
  quest_objectives: TIER_REASON.quest,
  quest_pools: '随机任务池的静态变量名，纯内部',
  enemies: TIER_REASON.enemy,
  upgrade_types: '347 行里 126 行无描述、101 个图标缺失；补齐描述后再定是否建「升级/技能」页',
  follower_looks: '外观枚举，56 行只有 4 个名字，不足以成页',
  follower_names: '名字池（51 条文本），不是实体',
};

// ---------------------------------------------------------------- 分类

/**
 * 每个板块：主表 + 附属表（同名合并）
 * aux 只补主表为空的字段，不覆盖。
 */
const BOARDS = [
  {
    kind: 'items', label: 'Items', main: 'items', aux: [],
    nameFields: ['name_en'], descFields: ['desc_en'],
    // 料理的 data_id 与 items 共用（106 = MEAL_BERRIES）→ 这些行由 meals 板块负责，避免两个页面同文
    skipMain: (row, f) => f.mealsIds.has(String(row.data_id)),
    iconSize: 128, // 源图短边中位数 100px，做 256 只是放大
    stats: (r) => ({ fuel_value: r.fuel_weight, food_value: r.food_satiation }),
  },
  {
    kind: 'meals', label: 'Meals', main: 'meals', aux: [],
    nameFields: ['name_en'], descFields: ['desc_en'],
    iconSize: 128, // 中位数 93px
    // 等级/饱食度来自 CookingData.GetSatationLevel / GetSatationAmount，按枚举名对照（见 MEAL_QUALITY）
    stats: (r, c) => {
      const quality = MEAL_QUALITY[c.itemEnumByDataId.get(String(r.data_id))];
      return { meal_quality: quality?.level, satiation: quality?.satiation ?? r.food_satiation };
    },
    ingredients: (r) => r.recipe,
  },
  {
    kind: 'structures', label: 'Structures', main: 'structures', aux: ['structure_cost'],
    nameFields: ['name_en'], descFields: ['desc_en'],
    iconSize: 256, // 中位数 358px
    stats: (r) => ({ build_cost_total: r.build_cost_total, research_cost: r.research_cost }),
    costs: (r) => r.build_cost,
  },
  {
    kind: 'weapons', label: 'Weapons', main: 'weapons', aux: ['equipment', 'weapon_damage'],
    nameFields: ['name_en'], descFields: ['desc_en', 'description_en'],
    // equipment 是个大杂烩（武器+法术+其它），只接收 enum_member 落在武器品类里的行
    auxFilter: (row, table, f) => {
      if (table !== 'equipment') return true;
      const member = String(row.enum_member || '');
      return f.weaponMembers.has(member) || f.weaponClasses.has(member.split('_')[0]);
    },
    // equipment_type_name 是枚举名（Sword_Healing），primary_* 才是品类词（Sword）
    category: (r) => r.primary_equipment_type_name ?? null,
    family: (r) => r.primary_equipment_type_name ?? null,
    iconSize: 256, // 中位数 159px
    // 数值是「裸伤害」（hp/次），实际伤害 = 裸值 × 难度等倍率，标签必须写明 Base
    stats: (r, c) => ({
      tier: c.weaponTierByType.get(r.equipment_type),
      damage_min: r.damage_min, damage_max: r.damage_max, average_damage: r.damage_avg,
      combo_count: r.combo_count, combo_total: r.damage_total,
    }),
  },
  {
    kind: 'curses', label: 'Curses', main: 'curses', aux: ['curse_damage'],
    nameFields: ['name_en'], descFields: ['desc_en', 'description_en'],
    // 基础法术类型（Tentacles / EnemyBlast / Fireball…）是人话，可作为分类与分组
    category: (r) => (hasText(r.primary_equipment_type_name) ? humanizeIdent(r.primary_equipment_type_name) : null),
    family: (r) => (hasText(r.primary_equipment_type_name) ? humanizeIdent(r.primary_equipment_type_name) : null),
    iconSize: 256, // 中位数 174px
    stats: (r, c) => ({
      tier: c.curseTierByType.get(r.equipment_type),
      damage: r.damage, cooldown: r.delay, cast_time: r.casting_duration,
    }),
  },
  {
    kind: 'tarot', label: 'Tarot Cards', main: 'tarot_cards', aux: [],
    nameFields: ['name_en'], descFields: ['desc_en', 'description_en'],
    iconSize: 256, // 中位数 312px，卡面细节多
    stats: () => ({}),
  },
  {
    kind: 'relics', label: 'Relics', main: 'relics', aux: [],
    nameFields: ['name_en'], descFields: ['desc_en', 'description_en'],
    // relic_type_name 是枚举名（CashForHearts_Corrupted）；sub_type 才是人话，
    // 但 "Any"/"None" 表示「无子类型」，直接显示会误导 → 当作没有分类
    category: (r) => {
      const sub = r.relic_sub_type_name;
      if (!hasText(sub) || /^(any|none)$/i.test(sub.trim())) return null;
      return sub;
    },
    iconSize: 256, // 中位数 225px
    stats: (r) => ({ charge_requirement: r.damage_required_to_charge }),
  },
  {
    kind: 'fleece', label: 'Fleece', main: 'fleece', aux: [],
    nameFields: ['name_en'], descFields: ['desc_en', 'description_en'],
    iconSize: 128, // 中位数 99px
    stats: () => ({}),
  },
  {
    kind: 'clothing', label: 'Clothing', main: 'clothing', aux: [],
    nameFields: ['name_en'], descFields: ['description_en', 'desc_en'],
    // clothing_type_name 是 DLC 枚举名（Cultist_DLC），不是品类词 → 不设 category
    iconSize: 128,
    stats: (r) => ({ cost: r.cost, cost_count: r.cost_count, protection: r.protection_type_name }),
  },
  {
    kind: 'flockade', label: 'Flockade Pieces', main: 'flockade_pieces', aux: [],
    nameFields: ['name_en'], descFields: ['description_en', 'desc_en'],
    // piece_type_name 是 Scribe / ScribeCursed 这类内部名，不做玩家分类
    iconSize: 256, // 中位数 179px
    stats: () => ({}),
  },
  {
    kind: 'doctrines', label: 'Doctrines', main: 'doctrines', aux: ['doctrine_system'],
    nameFields: ['name_en'], descFields: ['desc_en', 'description_en'],
    // sermon_category 是枚举（WorkAndWorship），人类可读名在 doctrine_categories.name_en（Work & Worship）
    category: (r, ctx) => ctx.doctrineCategoryLabel.get(r.sermon_category) ?? null,
    iconSize: 256, // 中位数 512px
    stats: (r) => ({ tier: r.category_order }),
  },
  {
    kind: 'rituals', label: 'Rituals', main: 'rituals', aux: [],
    nameFields: ['name_en'], descFields: ['desc_en', 'description_en'],
    iconSize: 256, // 中位数 512px
    stats: () => ({}),
  },
  {
    kind: 'traits', label: 'Follower Traits', main: 'follower_traits', aux: [],
    nameFields: ['name_en'], descFields: ['desc_en', 'description_en'],
    iconSize: 128, // 中位数 58px，做 256 是 4 倍放大
    stats: () => ({}),
  },
  {
    // 不属于任何原有板块、但确实是游戏内容的条目（选择卡 / 建筑升级形态 / 仪式对象）
    kind: 'others', label: 'Other content', pick: true,
    nameFields: ['name_en'], descFields: ['desc_en'],
    iconSize: 128,
    stats: () => ({}),
  },
];

/** 每个板块 stats 的英文显示标签（页面直接用，不猜含义） */
const STAT_LABELS = {
  items: { fuel_value: 'Fuel value', food_value: 'Food value' },
  meals: { meal_quality: 'Meal quality', satiation: 'Satiation' },
  structures: { build_cost_total: 'Total materials', research_cost: 'Research cost' },
  weapons: {
    tier: 'Tier',
    damage_min: 'Base damage (min)', damage_max: 'Base damage (max)',
    average_damage: 'Base damage per hit', combo_count: 'Combo hits', combo_total: 'Base combo total',
  },
  curses: { damage: 'Base damage', cooldown: 'Delay between casts', cast_time: 'Cast time' },
  tarot: {},
  relics: { charge_requirement: 'Charge requirement' },
  fleece: {},
  clothing: { cost: 'Cost', cost_count: 'Amount', protection: 'Protection' },
  flockade: {},
  doctrines: { tier: 'Tier' },
  rituals: {},
  traits: {},
};

/** 绝对不允许出现在 public 层的字段（源码/解包痕迹） */
/**
 * 料理等级：来自 CookingData.GetSatationLevel()（反编译源码 53395-53445 行），0-4 级；
 * 饱食度来自同一类的 GetSatationAmount()（53273-53315 行）。
 * 表里没有这两列，只能按枚举名对照源码搬过来——所以在这里显式列出，不用推断。
 */
const MEAL_QUALITY = {
  MEAL_GRASS: { level: 0, satiation: 60 },
  MEAL_POOP: { level: 0, satiation: 60 },
  MEAL: { level: 1, satiation: 60 },
  MEAL_BERRIES: { level: 1, satiation: 60 },
  MEAL_BAD_FISH: { level: 1, satiation: 60 },
  MEAL_BAD_MIXED: { level: 1, satiation: 60 },
  MEAL_BAD_MEAT: { level: 1, satiation: 60 },
  MEAL_BURNED: { level: 1, satiation: 60 },
  MEAL_DEADLY: { level: 1, satiation: 60 },
  MEAL_FOLLOWER_MEAT: { level: 1, satiation: 60 },
  MEAL_MUSHROOMS: { level: 1, satiation: 60 },
  MEAL_MILK_BAD: { level: 1, satiation: 60 },
  MEAL_MEAT: { level: 2, satiation: 75 },
  MEAL_GOOD_FISH: { level: 2, satiation: 75 },
  MEAL_MEDIUM_VEG: { level: 2, satiation: 75 },
  MEAL_MEDIUM_MIXED: { level: 2, satiation: 75 },
  MEAL_SPICY: { level: 2, satiation: 75 },
  MEAL_MILK_GOOD: { level: 2, satiation: 75 },
  MEAL_GREAT: { level: 3, satiation: 100 },
  MEAL_GREAT_FISH: { level: 3, satiation: 100 },
  MEAL_GREAT_MIXED: { level: 3, satiation: 100 },
  MEAL_GREAT_MEAT: { level: 3, satiation: 100 },
  MEAL_EGG: { level: 3, satiation: 100 },
  MEAL_SNOW_FRUIT: { level: 3, satiation: 100 },
  MEAL_MILK_GREAT: { level: 4, satiation: 100 },
};

/** 绝对不允许出现在 public 层的字段（源码/解包痕迹） */
const FORBIDDEN_FIELDS = [
  'data_id', 'enum_member', 'enum_value', 'loc_key', 'loc_key_probe', 'loc_key_desc',
  'name_source', 'desc_source', 'so_name', 'derived_from', 'script_class',
  'source_file', 'source_line', 'source_path_id', 'byte_size',
  'prefab_path', 'prefab_path_abs', 'icon_source', 'icon_bundle', 'icon_sprite_path_id',
  'placement_object_guid', 'skeleton_path_id', 'vfx_data_path_id', 'material_path_id',
  'm_Name', 'm_Script', 'm_Enabled', 'm_GameObject', '__bundle__', '__path_id__',
  'fields_raw', '_topicImageRef',
  'ctor_signature', 'ctor_line', 'ctor_arity', 'ctor_mismatch',
  'args_raw', 'args_named', 'enum_refs', 'numeric_args', 'float_args',
  'objective_term', 'description_term', 'group_title_term', 'objectives_index',
  'version', 'variant_index', 'icon_probe', 'graph_anomaly',
];

// ---------------------------------------------------------------- 工具

const readJson = (file) => {
  let text = fs.readFileSync(file, 'utf8');
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  return JSON.parse(text);
};

const hasText = (v) => typeof v === 'string' && v.trim().length > 0;

/**
 * 富文本清洗。
 *  icons = 'token'：把 <sprite name="X"> 换成 [[icon:X]]，页面可渲染成内联图标；
 *  icons = 'strip'：直接删掉（用于名字，名字里不该出现图标占位）。
 *  <br> 保留为换行（doctrine 描述靠它分段）。
 */
function cleanText(value, { icons = 'token' } = {}) {
  if (!hasText(value)) return { text: null, flags: [] };
  let s = value;
  const flags = [];

  if (/<sprite\s+name=/i.test(s)) flags.push('had_sprite_ref');
  if (/<color/i.test(s)) flags.push('had_color');
  if (/<i>|<\/i>/i.test(s)) flags.push('had_italic');
  if (/<br\s*\/?>/i.test(s)) flags.push('had_br');

  const spriteRe = /<sprite\s+name\s*=\s*(?:"([^"]*)"|'([^']*)'|([^>\s]+))\s*\/?>/gi;
  s = s.replace(spriteRe, (_m, a, b, c) => {
    const name = a ?? b ?? c ?? 'unknown';
    return icons === 'token' ? `[[icon:${name}]]` : '';
  });

  s = s.replace(/<color(\s*=\s*("[^"]*"|[^>]*))?>/gi, '');
  s = s.replace(/<\/color>/gi, '');
  s = s.replace(/<br\s*\/?>/gi, '\n');
  s = s.replace(/<\/?i>/gi, '');
  s = s.replace(/<\/?b>/gi, '');
  s = s.replace(/<\/?size(\s*=[^>]*)?>/gi, '');
  s = s.replace(/<[^>]+>/g, ''); // 兜底

  s = s
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter((line) => line.length > 0)
    .join('\n')
    // 图标 token 两侧多余空格：句中出现时删掉一侧
    .replace(/\s+(\[\[icon:[^\]]+\]\])/g, ' $1')
    .trim();

  if (!s) return { text: null, flags };
  return { text: s, flags };
}

function slugify(name) {
  return name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’`]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

/** 最小 RFC4180 CSV 读取（只用于本地化表） */
function readCsv(file) {
  const text = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cell += '"'; i += 1; } else { quoted = false; }
      } else cell += ch;
      continue;
    }
    if (ch === '"') { quoted = true; continue; }
    if (ch === ',') { row.push(cell); cell = ''; continue; }
    if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; continue; }
    if (ch === '\r') continue;
    cell += ch;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

/** 只索引 /Positive 与 /Negative，用于还原 "{0}, {1}" 这类句子模板 */
function loadLocModifiers() {
  const map = new Map();
  if (!fs.existsSync(LOC_FILE)) return map;
  for (const row of readCsv(LOC_FILE)) {
    if (!/\/Positive$|\/Negative$/.test(row.key)) continue;
    map.set(row.key, row.en || '');
  }
  return map;
}

/**
 * "{0}, {1}" 是「正面效果 + 负面效果」的拼接模板。
 * 参数来源优先级：行内 positive_en/negative_en → 本地化表 <loc_key 前缀>/Positive|Negative。
 * 解析不出来就返回 null，绝不猜。
 */
function resolveSentenceTemplate(text, row, locModifiers) {
  const t = (text || '').trim();
  if (!t.includes('{0}')) return null;
  if (!/^[{}0-9\s,.;:!?%+\-/]*$/.test(t)) return null; // 只处理纯占位符模板
  const base = hasText(row.loc_key) ? row.loc_key.replace(/\/(Name|Description|Lore)$/, '') : null;
  const fromLoc = (suffix) => (base ? locModifiers.get(`${base}/${suffix}`) : undefined);
  const pos = cleanText(row.positive_en ?? fromLoc('Positive')).text;
  const neg = cleanText(row.negative_en ?? fromLoc('Negative')).text;
  if (!pos && !neg) return null;
  const out = t.replace('{0}', pos || '').replace('{1}', neg || '').replace(/\s+/g, ' ').replace(/\s+([,.])/g, '$1').trim();
  return out || null;
}

/** `ProjectileAOE` → `Projectile AOE`、`MegaSlash` → `Mega Slash`：只拆词，不改写 */
const humanizeIdent = (value) =>
  String(value || '')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const pickText = (row, fields) => {
  for (const f of fields) {
    if (hasText(row[f])) return row[f];
  }
  return null;
};

/**
 * 只报告「玩家可见字段」的冲突。
 * data_id / source_file / version / *path_id 这类跨表必然不同的内部字段不参与。
 */
const INTERNAL_CONFLICT_KEYS = new Set([
  'data_id', 'enum_member', 'enum_value', 'loc_key', 'loc_key_probe', 'loc_key_desc',
  'source_file', 'source_line', 'source_path_id', 'version', 'note',
  'icon_source', 'icon_bundle', 'icon_sprite_path_id', 'prefab_path', 'so_name',
  'script_class', 'byte_size', 'name_source', 'desc_source', 'derived_from',
  '__bundle__', '__path_id__', 'fields_raw', '_topicImageRef', 'variant_index',
]);
const isInternalConflictKey = (k) =>
  INTERNAL_CONFLICT_KEYS.has(k) || /_reason$|_note$|path_id$|^m_/.test(k) || k.startsWith('__');

/** 合并 aux 行：只补 null 字段，并记录冲突 */
function mergeRow(main, aux, conflicts, ctx) {
  const out = { ...main };
  for (const [k, v] of Object.entries(aux)) {
    if (v === null || v === undefined) continue;
    if (out[k] === null || out[k] === undefined) {
      out[k] = v;
      continue;
    }
    const a = JSON.stringify(out[k]);
    const b = JSON.stringify(v);
    if (a !== b && !isInternalConflictKey(k) && hasText(String(v)) && hasText(String(out[k]))) {
      conflicts.push({ ...ctx, field: k, kept: out[k], dropped: v, keptFrom: 'main', droppedFrom: 'aux' });
    }
  }
  return out;
}

// ---------------------------------------------------------------- 构建

function loadTierMap() {
  const files = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith('.json'));
  const rows = files.map((file) => {
    const name = file.replace(/\.json$/, '');
    const isSo = name.startsWith('so_');
    let tier = 'C';
    let reason;
    if (TIER.A.includes(name)) {
      tier = 'A';
      reason = '作为实体页的主表或附属字段表';
    } else if (TIER.B.includes(name)) {
      tier = 'B';
      reason = '出数值/图表页，不出实体页';
    } else if (isSo) {
      tier = 'C';
      reason = TIER_REASON.rawso;
    } else {
      reason = TIER_REASON_BY_FILE[name] || '未分类，默认内部';
    }
    return { file: `data/${file}`, table: name, tier, reason };
  });
  return rows;
}

/**
 * 去重只做「ID 能证明是同一实体」的：meals 的 data_id 是 items 的子集（106 = MEAL_BERRIES），
 * 所以 items 里这些行不再单独成页。
 * 其它跨板块同名（Wooden Planks 既是资源又是建筑、Molten Heart 既是道具又是塔罗）
 * 名字相同但不是同一个东西，**不去重**，只在报告里列出来给人判断。
 */
/**
 * 明确剔除的行（2026-11-29 依据 report/wiki_gap_batch16 的证据）。
 * 剔除原因写进 internal/removed.json，可追溯。
 */
const REMOVE_ROWS = {
  structures: {
    KITCHEN_II: {
      reason: '与 KITCHEN(10) 英文名同为 "Kitchen"，属于原地升级形态；按要求不单独展示',
      legacySlug: 'kitchen-2',
      redirectTo: 'kitchen',
    },
  },
};

/**
 * 移位规则：这些行不属于原板块，但确实是游戏里的内容，统一收进 others 板块。
 * 4 张卡：TarotCards.TarotCardBlacklist（~72283）成员，是武器/法术选择卡，不是塔罗。
 * Shrine II/III/IV：GetUnlocked 直接 return false、ignore_grid=true，是圣坛的原地升级形态，不是可建造建筑。
 * Feasting Table：无 prefab / 无造价，是盛宴仪式的对象。
 */
const MOVE_TO_OTHERS = [
  { table: 'tarot_cards', member: 'Axe', category: 'Selection card' },
  { table: 'tarot_cards', member: 'Fireball', category: 'Selection card' },
  { table: 'tarot_cards', member: 'Gauntlet', category: 'Selection card' },
  { table: 'tarot_cards', member: 'Vortex', category: 'Selection card' },
  { table: 'structures', member: 'SHRINE_II', category: 'Building upgrade' },
  { table: 'structures', member: 'SHRINE_III', category: 'Building upgrade' },
  { table: 'structures', member: 'SHRINE_IV', category: 'Building upgrade' },
  { table: 'structures', member: 'FEAST_TABLE', category: 'Ritual object' },
];
const MOVE_INDEX = new Map(MOVE_TO_OTHERS.map((item) => [`${item.table}/${item.member}`, item]));

/**
 * 图标覆盖：源数据缺 icon_id、但同一实体的另一个枚举行有图。
 * 只有证据确凿时才加。
 */
const ICON_OVERRIDES = {
  'traits/chionophile': {
    icon_id: 'Icon_Trait_Frigidophile',
    reason: 'Chionophile(84) 与 Frigidophile(89) 共用同一条本地化文本「嗜雪」；只有 89 绑定了图标',
  },
};

/** others 板块：从多张表里挑指定行（选择卡 / 建筑升级形态 / 仪式对象） */
function collectPicks(board) {
  const cache = new Map();
  const loadTable = (table) => {
    if (!cache.has(table)) cache.set(table, readJson(path.join(DATA_DIR, `${table}.json`)));
    return cache.get(table);
  };

  const units = [];
  const usedSlugs = new Map();
  const stats = { sourceRows: MOVE_TO_OTHERS.length, auxRows: 0, entities: 0, unresolved: 0, skipped: 0 };

  for (const pick of MOVE_TO_OTHERS) {
    const row = loadTable(pick.table).find((r) => String(r.enum_member) === pick.member);
    const name = row ? cleanText(pickText(row, board.nameFields), { icons: 'strip' }).text : null;
    if (!row || !name) {
      stats.skipped += 1;
      continue;
    }
    const base = slugify(name);
    const count = (usedSlugs.get(base) ?? 0) + 1;
    usedSlugs.set(base, count);
    units.push({
      slug: count === 1 ? base : `${base}-${count}`,
      name, table: pick.table, row,
      sourceTables: [pick.table],
      dataId: row.data_id ?? row.enum_member ?? null,
      pickCategory: pick.category,
      originKind: pick.table === 'tarot_cards' ? 'tarot' : 'structures',
    });
  }

  return { board, units, stats };
}

/** 收集一个板块的候选实体（主表每行一个，附属表按名合并/新增） */
function collectBoard(board, { conflicts, unresolved, filters, removed }) {
  if (board.pick) return collectPicks(board);

  const mainRows = readJson(path.join(DATA_DIR, `${board.main}.json`));
  const auxTables = board.aux.map((t) => ({ table: t, rows: readJson(path.join(DATA_DIR, `${t}.json`)) }));

  const units = [];
  const usedSlugs = new Map();
  const stats = { sourceRows: mainRows.length, auxRows: 0, entities: 0, unresolved: 0, skipped: 0 };

  const takeSlug = (name) => {
    const base = slugify(name);
    if (!usedSlugs.has(base)) {
      usedSlugs.set(base, 1);
      return base;
    }
    const n = usedSlugs.get(base) + 1;
    usedSlugs.set(base, n);
    return `${base}-${n}`;
  };

  // 1) 主表：每行一个实体（同名不合并，可能是两个不同东西）
  for (const row of mainRows) {
    const name = cleanText(pickText(row, board.nameFields), { icons: 'strip' }).text;
    if (!name) {
      unresolved.push({
        kind: board.kind, table: board.main,
        data_id: row.data_id ?? null, enum_member: row.enum_member ?? null,
        reason: row.name_missing_reason || 'no_name',
      });
      continue;
    }
    if (board.skipMain && board.skipMain(row, filters)) {
      stats.skipped += 1;
      continue;
    }
    const removal = REMOVE_ROWS[board.kind]?.[String(row.enum_member)];
    if (removal) {
      removed.push({
        kind: board.kind, table: board.main, name,
        enum_member: row.enum_member, data_id: row.data_id ?? null,
        reason: removal.reason ?? String(removal),
        legacySlug: removal.legacySlug ?? null,
        redirectTo: removal.redirectTo ?? null,
      });
      stats.skipped += 1;
      continue;
    }
    if (MOVE_INDEX.has(`${board.main}/${row.enum_member}`)) {
      stats.skipped += 1;
      continue;
    }
    units.push({
      slug: takeSlug(name), name, table: board.main, row,
      sourceTables: [board.main],
      dataId: row.data_id ?? row.enum_member ?? null,
    });
  }

  // 2) 附属表：同名补齐主表字段；没有对应的则新增实体
  for (const { table, rows } of auxTables) {
    stats.auxRows += rows.length;
    for (const row of rows) {
      const name = cleanText(pickText(row, board.nameFields), { icons: 'strip' }).text;
      if (!name) continue;
      // 附属表可能是「大杂烩」（equipment 里混着法术），按板块自带的过滤规则筛掉
      if (board.auxFilter && !board.auxFilter(row, table, filters)) {
        stats.skipped += 1;
        continue;
      }
      const hit = units.find((u) => u.name.toLowerCase() === name.toLowerCase());
      if (hit) {
        hit.row = mergeRow(hit.row, row, conflicts, { kind: board.kind, slug: hit.slug, auxTable: table });
        hit.sourceTables.push(table);
        continue;
      }
      units.push({
        slug: takeSlug(name), name, table, row,
        sourceTables: [table],
        dataId: row.data_id ?? row.enum_member ?? null,
      });
    }
  }

  return { board, units, stats };
}

function build({ conflicts, unresolved, iconPlan, duplicateNames, removed, iconOverrides }) {
  const tierMap = loadTierMap();
  const locModifiers = loadLocModifiers();
  const boards = [];

  // 物品枚举名 → { slug, name }，供 recipe / build_cost 建立引用且不泄漏枚举名
  const itemInfo = new Map();
  {
    const rows = readJson(path.join(DATA_DIR, 'items.json'));
    for (const r of rows) {
      const name = cleanText(pickText(r, ['name_en']), { icons: 'strip' }).text;
      if (!name) continue;
      if (r.enum_member) itemInfo.set(String(r.enum_member), { slug: slugify(name), name });
    }
  }

  // 教义分类枚举 → 人话标签
  const doctrineCategoryLabel = new Map();
  {
    const rows = readJson(path.join(DATA_DIR, 'doctrine_categories.json'));
    for (const r of rows) {
      const label = cleanText(r.name_en, { icons: 'strip' }).text;
      if (r.data_id && label) doctrineCategoryLabel.set(String(r.data_id), label);
    }
  }
  // items 的 data_id → 枚举名：meals 表没有枚举名，靠 data_id 反查（106 = MEAL_BERRIES）
  const itemEnumByDataId = new Map();
  for (const r of readJson(path.join(DATA_DIR, 'items.json'))) {
    if (r.data_id !== null && r.data_id !== undefined && hasText(r.enum_member)) {
      itemEnumByDataId.set(String(r.data_id), r.enum_member);
    }
  }

  /**
   * 阶级排名：同一基础品类内按 EquipmentType 枚举值升序。
   * 枚举顺序就是升级顺序（Sword=0/1/2…、Axe=100/101…），品类之间按首个枚举值排序。
   * weapons 与 curses 用同一套规则。
   */
  const rankByFamily = (rows) => {
    const tierByType = new Map();
    const familyOrder = new Map();
    const byFamily = new Map();
    for (const r of rows) {
      const family = hasText(r.primary_equipment_type_name)
        ? humanizeIdent(r.primary_equipment_type_name)
        : null;
      const type = r.equipment_type;
      if (!family || type === null || type === undefined) continue;
      if (!byFamily.has(family)) byFamily.set(family, new Set());
      byFamily.get(family).add(type);
    }
    const families = [...byFamily.entries()]
      .map(([family, types]) => ({ family, types: [...types].sort((a, b) => a - b) }))
      .sort((a, b) => Math.min(...a.types) - Math.min(...b.types));
    families.forEach(({ family, types }, index) => {
      familyOrder.set(family, index);
      types.forEach((type, tier) => tierByType.set(type, tier + 1));
    });
    return { tierByType, familyOrder };
  };

  const weaponRanking = rankByFamily(readJson(path.join(DATA_DIR, 'weapons.json')));
  const curseRanking = rankByFamily(readJson(path.join(DATA_DIR, 'curses.json')));

  const ctx = {
    itemInfo,
    doctrineCategoryLabel,
    itemEnumByDataId,
    weaponTierByType: weaponRanking.tierByType,
    weaponClassOrder: weaponRanking.familyOrder,
    curseTierByType: curseRanking.tierByType,
    curseFamilyOrder: curseRanking.familyOrder,
  };

  // 去重/过滤所需的「可证明」依据：
  //  - meals 的 data_id 是 items 的子集 → 这些行由 meals 板块负责
  //  - 武器的基础品类来自 weapons 表本身（Sword/Axe/...）→ equipment 里不属于这些品类的行不是武器
  const mealsIds = new Set(readJson(path.join(DATA_DIR, 'meals.json')).map((r) => String(r.data_id)));
  const weaponClasses = new Set();
  const weaponMembers = new Set();
  for (const r of readJson(path.join(DATA_DIR, 'weapons.json'))) {
    const cls = r.primary_equipment_type_name;
    if (hasText(cls) && cls !== 'None') weaponClasses.add(cls);
    if (hasText(r.enum_member)) weaponMembers.add(r.enum_member);
  }
  const filters = { mealsIds, weaponClasses, weaponMembers };

  const collected = BOARDS.map((board) => collectBoard(board, { conflicts, unresolved, filters, removed }));

  for (const { board, units, stats } of collected) {
    const entities = [];
    const internalRows = [];
    const boardStatLabels = STAT_LABELS[board.kind] || {};

    for (const unit of units) {
      const { row } = unit;
      if (/\{[0-9]\}/.test(unit.name)) {
        unresolved.push({
          kind: board.kind, table: unit.table, slug: unit.slug,
          data_id: unit.dataId, name: unit.name,
          reason: 'placeholder_in_name',
        });
        stats.unresolved += 1;
        continue;
      }

      const descRaw = pickText(row, board.descFields);
      let desc = cleanText(descRaw).text;
      if (desc && desc.includes('{0}')) {
        const resolved = resolveSentenceTemplate(descRaw, row, locModifiers);
        if (resolved) {
          desc = resolved;
        } else {
          unresolved.push({
            kind: board.kind, table: unit.table, slug: unit.slug,
            data_id: unit.dataId, name: unit.name,
            reason: 'sentence_template_unresolved', raw: descRaw,
          });
          stats.unresolved += 1;
          continue;
        }
      }
      const lore = cleanText(pickText(row, ['lore_en'])).text;

      if (!desc) {
        unresolved.push({
          kind: board.kind, table: unit.table, slug: unit.slug,
          data_id: unit.dataId, name: unit.name,
          reason: row.name_missing_reason ? 'name_ok_desc_missing' : 'missing_description',
        });
        stats.unresolved += 1;
        continue;
      }

      // stats
      const rawStats = board.stats ? board.stats(row, ctx) : {};
      const statsOut = {};
      for (const [k, v] of Object.entries(rawStats)) {
        if (v === null || v === undefined || v === '') continue;
        statsOut[k] = v;
      }

      // 引用：structure cost / meal recipe → items
      const refs = [];
      const refSource = board.costs ? board.costs(row) : board.ingredients ? board.ingredients(row) : null;
      const refList = [];
      if (Array.isArray(refSource)) {
        const flat = refSource.flat(Infinity);
        for (const c of flat) {
          if (!c || typeof c !== 'object') continue;
          const key = c.item ?? c.data_id ?? null;
          const info = key ? itemInfo.get(String(key)) : undefined;
          if (info) {
            refList.push({ name: info.name, slug: info.slug, quantity: c.quantity ?? null });
            refs.push(`${GAME}:items:${info.slug}`);
          }
        }
      }

      const iconOverride = ICON_OVERRIDES[`${board.kind}/${unit.slug}`];
      const iconId = iconOverride?.icon_id ?? row.icon_id ?? null;
      if (iconOverride) {
        iconOverrides.push({ kind: board.kind, slug: unit.slug, ...iconOverride });
      }
      const iconPath = iconId ? `/images/games/${GAME}/${board.kind}/${unit.slug}.webp` : null;
      if (iconId) {
        iconPlan.push({
          kind: board.kind, slug: unit.slug, icon_id: iconId,
          target: `public${iconPath}`, size: board.iconSize, source: `icons/${iconId}.png`,
        });
      }

      const category = unit.pickCategory
        ?? (board.category ? cleanText(board.category(row, ctx), { icons: 'strip' }).text : null);
      const familyLabel = board.family ? cleanText(board.family(row, ctx), { icons: 'strip' }).text : null;
      const family = familyLabel ? { slug: slugify(familyLabel), label: familyLabel } : null;

      const entity = {
        id: `${GAME}:${board.kind}:${unit.slug}`,
        game: GAME,
        kind: board.kind,
        slug: unit.slug,
        name: unit.name,
        description: desc,
        ...(lore ? { lore } : {}),
        ...(iconPath ? { icon: iconPath } : {}),
        ...(category ? { category } : {}),
        ...(family ? { family } : {}),
        ...(Object.keys(statsOut).length ? { stats: statsOut } : {}),
        ...(refList.length ? { [board.costs ? 'costs' : 'ingredients']: refList } : {}),
        ...(refs.length ? { related: [...new Set(refs)] } : {}),
        gameVersion: GAME_VERSION,
        verifiedAt: VERIFIED_AT,
      };

      entities.push(entity);
      internalRows.push({
        slug: unit.slug,
        id: entity.id,
        name: unit.name,
        source_tables: unit.sourceTables,
        data_id: unit.dataId,
        origin_kind: unit.originKind ?? null,
        zh: {
          name: cleanText(row.name_zh, { icons: 'strip' }).text,
          description: cleanText(row.description_zh ?? row.desc_zh).text,
          lore: cleanText(row.lore_zh).text,
        },
        provenance: unit.sourceTables.map((t) => ({
          table: t,
          source_file: row.source_file ?? null,
          source_line: row.source_line ?? null,
          source_path_id: row.source_path_id ?? null,
        })),
        raw: row,
      });
      stats.entities += 1;
    }

    // 武器/法术按「基础类型 → 阶级」排序，让同一把武器/同一系法术的升级链在列表里连续出现
    if (board.family) {
      const familyOrder = board.kind === 'weapons' ? ctx.weaponClassOrder : ctx.curseFamilyOrder;
      const orderOf = (entity) => familyOrder.get(entity.family?.label ?? '') ?? 99;
      entities.sort((a, b) => {
        const byFamily = orderOf(a) - orderOf(b);
        if (byFamily !== 0) return byFamily;
        return (a.stats?.tier ?? 99) - (b.stats?.tier ?? 99);
      });
      const order = new Map(entities.map((entity, index) => [entity.id, index]));
      internalRows.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
    }

    boards.push({
      kind: board.kind,
      label: board.label,
      version: VERSION,
      counts: stats,
      entities,
      internalRows,
      statLabels: boardStatLabels,
      iconSize: board.iconSize,
    });
  }

  /**
   * 合并同名同描述的重复页（用户 2026-11-28 决定）。
   * 保留方规则：
   *   1) 跨板块时，按优先级保留「更具体的板块」——武器 > 法术 > 仪式 > 特质 > 塔罗 > 教义
   *   2) 同板块内，保留不带 `-2` 后缀的那个（后缀是同名冲突时自动加的）
   * 被合并的页面写入 redirects，线上走 301，不产生死链。
   */
  const MERGE_BOARD_ORDER = ['weapons', 'curses', 'rituals', 'traits', 'tarot', 'doctrines', 'structures', 'fleece'];
  const merged = [];
  {
    const groups = new Map();
    for (const b of boards) {
      for (const e of b.entities) {
        const key = e.name.toLowerCase();
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push({ board: b, entity: e });
      }
    }
    const rank = (item) => {
      const index = MERGE_BOARD_ORDER.indexOf(item.board.kind);
      return index === -1 ? MERGE_BOARD_ORDER.length : index;
    };
    const dropped = new Set(); // `${kind}/${slug}`
    for (const [, list] of groups) {
      if (list.length < 2) continue;
      if (new Set(list.map((x) => x.entity.description)).size !== 1) continue;
      const ordered = [...list].sort((a, b) => {
        const byBoard = rank(a) - rank(b);
        if (byBoard !== 0) return byBoard;
        return a.entity.slug.length - b.entity.slug.length || a.entity.slug.localeCompare(b.entity.slug);
      });
      const survivor = ordered[0];
      for (const item of ordered.slice(1)) {
        dropped.add(`${item.board.kind}/${item.entity.slug}`);
        merged.push({
          name: item.entity.name,
          from: `${item.board.kind}/${item.entity.slug}`,
          to: `${survivor.board.kind}/${survivor.entity.slug}`,
        });
      }
    }
    for (const b of boards) {
      if (!dropped.size) break;
      b.entities = b.entities.filter((e) => !dropped.has(`${b.kind}/${e.slug}`));
      b.internalRows = b.internalRows.filter((r) => !dropped.has(`${b.kind}/${r.slug}`));
      b.counts.merged = b.counts.merged ?? 0;
      b.counts.merged = b.entities.length;
    }
  }

  // 跨板块同名（合并后剩下的只报告，不删除）
  const nameIndex = new Map();
  for (const b of boards) {
    for (const e of b.entities) {
      const key = e.name.toLowerCase();
      if (!nameIndex.has(key)) nameIndex.set(key, []);
      nameIndex.get(key).push({ kind: b.kind, slug: e.slug, name: e.name, description: e.description });
    }
  }
  for (const [, list] of nameIndex) {
    if (list.length < 2) continue;
    duplicateNames.push({
      name: list[0].name,
      kinds: list.map((x) => x.kind),
      same_description: new Set(list.map((x) => x.description)).size === 1,
      entries: list.map((x) => `${x.kind}/${x.slug}`),
    });
  }

  // 内联图标 token → 物品实体（只按 id 归一化精确匹配，不做模糊匹配）
  const tokenRe = /\[\[icon:([^\]]+)\]\]/g;
  const tokenNames = new Set();
  for (const b of boards) {
    for (const e of b.entities) {
      for (const text of [e.description, e.lore]) {
        if (!text) continue;
        for (const m of text.matchAll(tokenRe)) tokenNames.add(m[1]);
      }
    }
  }
  const norm = (v) => String(v || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const byEnum = new Map();
  const byIcon = new Map();
  for (const r of readJson(path.join(DATA_DIR, 'items.json'))) {
    const name = cleanText(pickText(r, ['name_en']), { icons: 'strip' }).text;
    if (!name) continue;
    const info = { slug: slugify(name), name };
    if (r.enum_member) byEnum.set(norm(r.enum_member), info);
    if (r.icon_id) byIcon.set(norm(r.icon_id), info);
  }
  // 通用 UI 图标：名字能对上某个物品，但语义是「一份餐」，套用具体菜名会误导
  const TOKEN_NO_ITEM = new Set(['icon_Meal']);
  const inlineIcons = {};
  for (const token of [...tokenNames].sort((a, b) => a.localeCompare(b))) {
    const key = norm(token.replace(/^icon_/i, ''));
    const hit = byEnum.get(key) || byIcon.get(key) || null;
    inlineIcons[token] = TOKEN_NO_ITEM.has(token) ? null : hit;
  }

  return { tierMap, boards, inlineIcons, merged, removed, iconOverrides };
}

// ---------------------------------------------------------------- 输出

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeJson(file, value) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

// ---------------------------------------------------------------- 校验

function validate(boards) {
  const problems = [];
  const MARKUP = /<[a-zA-Z/][^>]*>|\{[0-9]\}/;
  const allIds = new Set(boards.flatMap((b) => b.entities.map((e) => e.id)));

  for (const b of boards) {
    const seenSlug = new Set();
    const seenId = new Set();
    for (const e of b.entities) {
      if (seenSlug.has(e.slug)) problems.push(`[${b.kind}] duplicate slug: ${e.slug}`);
      seenSlug.add(e.slug);
      if (seenId.has(e.id)) problems.push(`[${b.kind}] duplicate id: ${e.id}`);
      seenId.add(e.id);

      if (!hasText(e.name)) problems.push(`[${b.kind}] empty name: ${e.slug}`);
      if (!hasText(e.description)) problems.push(`[${b.kind}] empty description: ${e.slug}`);
      if (MARKUP.test(e.name)) problems.push(`[${b.kind}] markup left in name: ${e.name}`);
      if (MARKUP.test(e.description)) problems.push(`[${b.kind}] markup left in description: ${e.slug}`);
      if (e.lore && MARKUP.test(e.lore)) problems.push(`[${b.kind}] markup left in lore: ${e.slug}`);

      for (const f of FORBIDDEN_FIELDS) {
        if (Object.prototype.hasOwnProperty.call(e, f)) {
          problems.push(`[${b.kind}] forbidden field "${f}" in public entity ${e.slug}`);
        }
      }

      // costs / ingredients 指向的 items 必须真的存在
      for (const ref of e.related || []) {
        if (!allIds.has(ref)) problems.push(`[${b.kind}] dangling related ref: ${e.slug} → ${ref}`);
      }
    }
  }
  return problems;
}

/** 源码里是否有 U+FFFD（真乱码），用于区分“控制台显示问题”与“数据损坏” */
function scanReplacementChars(boards) {
  const hits = [];
  for (const b of boards) {
    for (const r of b.internalRows) {
      const blob = JSON.stringify(r.raw) + JSON.stringify(r.zh);
      if (blob.includes('\uFFFD')) hits.push(`${b.kind}/${r.slug}`);
    }
  }
  return hits;
}

// ---------------------------------------------------------------- main

function main() {
  if (!fs.existsSync(DATA_DIR)) {
    console.error(`找不到数据源：${DATA_DIR}`);
    process.exit(1);
  }

  const conflicts = [];
  const unresolved = [];
  const iconPlan = [];
  const duplicateNames = [];
  const { tierMap, boards, inlineIcons, merged, removed, iconOverrides } = build({
    conflicts, unresolved, iconPlan, duplicateNames, removed: [], iconOverrides: [],
  });

  const problems = validate(boards);
  const badChars = scanReplacementChars(boards);

  // 对外层
  for (const b of boards) {
    writeJson(path.join(REPO, 'public', 'data', `${GAME}-${b.kind}-${VERSION}.json`), {
      game: GAME,
      kind: b.kind,
      label: b.label,
      version: VERSION,
      gameVersion: GAME_VERSION,
      verifiedAt: VERIFIED_AT,
      count: b.entities.length,
      statLabels: b.statLabels,
      entities: b.entities,
    });
  }

  // 板块索引
  writeJson(path.join(REPO, 'public', 'data', `${GAME}-index-${VERSION}.json`), {
    game: GAME,
    version: VERSION,
    gameVersion: GAME_VERSION,
    verifiedAt: VERIFIED_AT,
    total: boards.reduce((n, b) => n + b.entities.length, 0),
    boards: boards.map((b) => ({
      kind: b.kind,
      label: b.label,
      count: b.entities.length,
      href: `/games/${GAME}/${b.kind}`,
      file: `/data/${GAME}-${b.kind}-${VERSION}.json`,
    })),
  });

  // 内部层
  const internalDir = path.join(REPO, 'lib', GAME, 'internal');
  for (const b of boards) {
    writeJson(path.join(internalDir, `${b.kind}.internal.json`), {
      kind: b.kind,
      version: VERSION,
      counts: b.counts,
      rows: b.internalRows,
    });
  }
  writeJson(path.join(internalDir, 'tier-map.json'), { generatedAt: VERIFIED_AT, rows: tierMap });
  // 合并掉的实体不再需要图标：把计划收敛到仍然存在的实体上
  const liveKeys = new Set(boards.flatMap((b) => b.entities.map((e) => `${b.kind}/${e.slug}`)));
  const liveIconPlan = iconPlan.filter((row) => liveKeys.has(`${row.kind}/${row.slug}`));
  writeJson(path.join(internalDir, 'icon-plan.json'), { version: VERSION, count: liveIconPlan.length, rows: liveIconPlan });
  writeJson(path.join(internalDir, 'unresolved.json'), { count: unresolved.length, rows: unresolved });
  writeJson(path.join(internalDir, 'conflicts.json'), { count: conflicts.length, rows: conflicts });
  writeJson(path.join(internalDir, 'duplicate-names.json'), {
    count: duplicateNames.length,
    sameDescription: duplicateNames.filter((d) => d.same_description).length,
    rows: duplicateNames,
  });
  writeJson(path.join(internalDir, 'merged.json'), { count: merged.length, rows: merged });
  writeJson(path.join(internalDir, 'removed.json'), { count: removed.length, rows: removed });
  writeJson(path.join(internalDir, 'icon-overrides.json'), { count: iconOverrides.length, rows: iconOverrides });

  // 合并 / 移位 / 删除的页面全部走 301，交给 next.config 消费
  {
    const otherRows = boards.find((b) => b.kind === 'others')?.internalRows ?? [];
    const rows = [
      ...merged.map((m) => ({ source: `/games/${GAME}/${m.from}`, destination: `/games/${GAME}/${m.to}` })),
      ...otherRows
        .filter((row) => row.origin_kind)
        .map((row) => ({
          source: `/games/${GAME}/${row.origin_kind}/${row.slug}`,
          destination: `/games/${GAME}/others/${row.slug}`,
        })),
      ...removed
        .filter((r) => r.legacySlug)
        .map((r) => ({
          source: `/games/${GAME}/${r.kind}/${r.legacySlug}`,
          destination: `/games/${GAME}/${r.kind}/${r.redirectTo ?? ''}`,
        })),
    ];
    const body = rows
      .map((r) => `  { source: '${r.source}', destination: '${r.destination}', permanent: true },`)
      .join('\n');
    fs.writeFileSync(
      path.join(REPO, 'lib', `${GAME}-redirects.ts`),
      `/**\n * 由 scripts/cotl/build-dataset.mjs 生成，勿手改。\n * 合并 / 移位 / 删除的旧地址永久指向新位置，共 ${rows.length} 条。\n */\nexport const cultOfTheLambRedirects: { source: string; destination: string; permanent: boolean }[] = [\n${body}\n];\n`,
      'utf8',
    );
  }

  // 早期版本写过的文件，避免残留误导
  const stale = path.join(internalDir, 'dropped-duplicates.json');
  if (fs.existsSync(stale)) fs.rmSync(stale);

  // 渲染层用：内联图标 token → 物品实体
  writeJson(path.join(REPO, 'lib', `${GAME}-inline-icons.json`), {
    note: 'token → items 实体（按 enum_member / icon_id 归一化精确匹配；null 表示无对应物品）',
    resolved: Object.values(inlineIcons).filter(Boolean).length,
    tokens: inlineIcons,
  });

  // 控制台摘要
  const lines = [];
  lines.push(`源：${SRC}`);
  lines.push('');
  lines.push('板块                 实体   源行  附属行  未解决   跳过  图标档');
  for (const b of boards) {
    lines.push(
      `${b.kind.padEnd(12)} ${String(b.entities.length).padStart(10)} ${String(b.counts.sourceRows).padStart(6)} ` +
      `${String(b.counts.auxRows).padStart(7)} ${String(b.counts.unresolved).padStart(6)} ` +
      `${String(b.counts.skipped).padStart(6)} ${String(b.iconSize).padStart(6)}`,
    );
  }
  const total = boards.reduce((n, b) => n + b.entities.length, 0);
  lines.push('');
  lines.push(`对外实体合计：${total}`);
  lines.push(`图标计划：${liveIconPlan.length}（其中 256 档 ${liveIconPlan.filter((i) => i.size === 256).length}，128 档 ${liveIconPlan.filter((i) => i.size === 128).length}）`);
  lines.push(`未解决行：${unresolved.length}，合并冲突：${conflicts.length}，合并重复页：${merged.length}`);
  lines.push(`校验问题：${problems.length}`);
  for (const p of problems.slice(0, 20)) lines.push(`  - ${p}`);
  lines.push(`U+FFFD 乱码命中：${badChars.length}`);
  console.log(lines.join('\n'));

  if (problems.length || badChars.length) {
    console.error('\n校验未通过，已写出产物但需要修复。');
    process.exitCode = 1;
  }
}

main();
