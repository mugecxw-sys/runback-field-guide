#!/usr/bin/env node
/**
 * Builds clean public Runback wiki datasets, internal provenance/classification manifests,
 * and an audit build report for 9 Kings from the read-only source package.
 *
 * Usage:
 *   node scripts/9-kings/build-dataset.mjs [--source <dir>]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..', '..');

const DEFAULT_SOURCE_ROOT = 'C:/Users/46067/Desktop/9kings 数据包';
const PUBLIC_OUT_DIR = path.join(REPO_ROOT, 'public', 'data');
const INTERNAL_OUT_DIR = path.join(REPO_ROOT, 'lib', '9-kings', 'internal');
const REPORT_PATH = path.join(REPO_ROOT, 'docs', '9-kings-build-report.md');

const GAME_ID = '9-kings';
const DATASET_VERSION = '1.0.0';
const GAME_VERSION = '0.7.22';
const VERIFIED_AT = new Date().toISOString().slice(0, 10);

const KING_DISPLAY_MAP = {
  KingOfNothing: 'King of Nothing',
  KingOfSpells: 'King of Spells',
  KingOfBlood: 'King of Blood',
  KingOfGreed: 'King of Greed',
  KingOfProgress: 'King of Progress',
  KingOfStone: 'King of Stone',
  KingOfNature: 'King of Nature',
  KingOfNomads: 'King of Nomads',
  KingOfKings: 'King of Time',
  All_Kings: 'All Kings',
  No_King: 'General',
  Special_Card: 'Special',
  SpecialCard: 'Special',
  None: 'None',
};

const ENTITY_RANGE_DISPLAY = {
  Melee: 'Melee',
  Range: 'Ranged',
  NotPriority: 'Support / Special',
};

/**
 * Known Unity MonoBehaviour UI overrides verified in work/il2cpp_dump.cs (`0x1ef9b0` = true, `0x1edfb0` = false).
 * Used to suppress Unity cloned template stats that never render or take effect in-game.
 */
const BUILDING_STAT_VISIBILITY = {
  // Pure passive / economy / support buildings: ShowHP/ShowAttack/ShowAttackSpeed/ShowCritChance = false
  Beacon: { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'support-passive' },
  Blacksmith: { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'support-passive' },
  Cauldron: { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'support-passive' },
  Concabulator: { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'support-passive' },
  Farm: { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'support-passive' },
  Forest: { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'support-passive' },
  Library: { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'support-passive' },
  Quarry: { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'support-passive' },
  Shrine: { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'support-passive' },
  Vault: { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'support-passive' },
  // Summoner / wall spawner buildings: combat entity stats come from summoned unit (Cemetery/Altar/Mycelium) or wall HP (Wallmaker)
  Cemetery: { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'summoner-reference', summonCardId: 'Imp', summonTrigger: 'On adjacent allied unit death' },
  "Demon's Altar": { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'summoner-reference', summonCardId: 'Demon', summonTrigger: 'Start of wave (1 per level; +0.5% per allied death)' },
  Spore: { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'summoner-reference', summonCardId: 'Sporeling', summonTrigger: 'Every 5s in battle (cumulative across waves)' },
  WallMaker: { hp: true, attack: false, attackSpeed: false, crit: false, mode: 'wall-spawner' },
  // Offensive / healing towers: ShowHP = false on all pure turrets; Converter shows lab-rat stats (HP=5, Atk=10, Delay=4s)
  Converter: { hp: true, attack: true, attackSpeed: true, crit: false, mode: 'tower-combat' },
  Dispenser: { hp: false, attack: true, attackSpeed: true, crit: true, mode: 'tower-combat' },
  Flametower: { hp: false, attack: true, attackSpeed: true, crit: true, mode: 'tower-combat' },
  Mangler: { hp: false, attack: true, attackSpeed: true, crit: true, mode: 'tower-combat' },
  Orchard: { hp: false, attack: true, attackSpeed: true, crit: false, mode: 'tower-combat' },
  'Scout Tower': { hp: false, attack: true, attackSpeed: true, crit: true, mode: 'tower-combat' },
  Spire: { hp: false, attack: true, attackSpeed: true, crit: false, mode: 'tower-heal' },
  Trebuchet: { hp: false, attack: true, attackSpeed: true, crit: true, mode: 'tower-combat' },
  'Stronghold Tower': { hp: false, attack: true, attackSpeed: true, crit: false, mode: 'summoned-tower' },
  'Stronghold Tower Enemy': { hp: false, attack: true, attackSpeed: true, crit: false, mode: 'enemy-tower' },
};

const STORE_DISPLAY_META = {
  BuildStore: { name: 'Architect', description: 'Sells Buildings and Towers.' },
  SpellStore: { name: 'Sage', description: 'Sells Spells and Tomes.' },
  TroopStore: { name: 'Warmonger', description: 'Sells Troops.' },
};

const ENEMY_DISPLAY_OVERRIDES = {
  Demon_Enemy: {
    name: 'Demon (Enemy)',
    description: 'Enemy Demon variant encountered in King of Blood waves. (Source asset mistakenly shares the Paladin localization key.)',
    note: 'Fixed misleading Paladin localization key reused on Demon_Enemy ScriptableObject.',
  },
  Boar_Enemy: {
    name: 'Boar (Enemy)',
    description: 'Enemy Boar variant encountered in King of Nature waves.',
  },
  Defender_Enemy: {
    name: 'Defender (Enemy)',
    description: 'Enemy Defender variant encountered in King of Progress waves.',
  },
  Exploder_Enemy: {
    name: 'Bomber (Enemy)',
    description: 'Enemy Bomber variant encountered in King of Blood waves.',
  },
  Sporeling_Enemy: {
    name: 'Sporeling (Enemy)',
    description: 'Enemy Sporeling variant encountered in King of Nature waves.',
  },
  Trapper_Enemy: {
    name: 'Trapper (Enemy)',
    description: 'Enemy Trapper variant encountered in King of Stone waves.',
  },
  'Stronghold Tower Enemy': {
    name: 'Stronghold Tower (Enemy)',
    description: 'Enemy defensive turret deployed by opposing King of Stone castles.',
  },
};

const SUMMON_DISPLAY_OVERRIDES = {
  Demon: {
    name: 'Demon',
    category: 'Summoned Unit',
    family: 'King of Blood',
    description: "Heavy demon summoned onto the battlefield by Demon's Altar.",
    sources: [{ name: "Demon's Altar", board: 'cards', slug: 'demons-altar' }],
  },
  Frog: {
    name: 'Frog',
    category: 'Transformed Unit',
    family: 'King of Spells',
    description: 'Amphibian unit spawned when enemies are transformed by the Abracadabra decree.',
    sources: [{ name: 'Abracadabra', board: 'decrees', slug: 'abracadabra' }],
  },
  Sporeling: {
    name: 'Sporeling',
    category: 'Summoned Unit',
    family: 'King of Nature',
    description: 'Swarm fighter spawned every 5 seconds in battle by Mycelium.',
    sources: [{ name: 'Mycelium', board: 'cards', slug: 'mycelium' }],
  },
  'Stronghold Tower': {
    name: 'Stronghold Tower',
    category: 'Summoned Tower',
    family: 'King of Stone',
    description: 'Automated defensive turret constructed around Stronghold.',
    sources: [{ name: 'Stronghold', board: 'cards', slug: 'stronghold' }],
  },
  Walls: {
    name: 'Wall Segment',
    category: 'Summoned Defense',
    family: 'King of Stone',
    description: 'Protective wall segment deployed by Wallmaker.',
    sources: [{ name: 'Wallmaker', board: 'cards', slug: 'wallmaker' }],
  },
};

const UNUSED_SUMMON_TOKENS = new Set(['Bear', 'Garrison']);

const FORBIDDEN_PUBLIC_KEYS = new Set([
  'asset_key',
  'card_asset_key',
  'entity_config_asset_key',
  'script_class',
  'prefab_behavior_class',
  'name_key',
  'desc_key',
  'desc2_key',
  'unlock_key',
  'lore_key',
  'name_source',
  'name_missing_reason',
  'name_note',
  'desc_missing_reason',
  'desc_note',
  'icon_id',
  'icon_source',
  'icon_missing_reason',
  'icon_note',
  'miniature_icon_id',
  'unit_level1_icon_id',
  'unit_level2_icon_id',
  'unit_level3_icon_id',
  'building_level1_icon_id',
  'proj_sprite_icon_id',
  'preview_card_icon_id',
  'gray_preview_card_icon_id',
  'rebellion_card_icon_id',
  'card_base_icon_id',
  'king_life_icon_id',
  'owner_mask',
  'rarity_id',
  'extra_params',
  'serialized_params',
  'il2cpp_source',
  'trigger_method',
  'trigger_call_rva',
  'trigger_il2cpp_line',
  'colors_rgba',
  'unlock_mechanism_script',
  'unlock_mechanism_params',
  'card_id',
  'entity_config_id',
  'perk_id',
  'policy_id',
  'cataclysm_id',
  'difficulty_id',
  'steam_achievement_id',
]);

function parseArgs(argv) {
  let sourceRoot = DEFAULT_SOURCE_ROOT;
  for (let i = 2; i < argv.length; i += 1) {
    if (argv[i] === '--source' && argv[i + 1]) {
      sourceRoot = argv[i + 1];
      i += 1;
    }
  }
  return { sourceRoot: path.resolve(sourceRoot) };
}

function parseCsv(text) {
  const clean = text.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let cur = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"' && clean[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cur);
      cur = '';
    } else if (ch === '\r') {
      // skip CR
    } else if (ch === '\n') {
      row.push(cur);
      rows.push(row);
      row = [];
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.length > 0 || row.length > 0) {
    row.push(cur);
    rows.push(row);
  }
  if (rows.length === 0) return [];
  const headers = rows[0];
  return rows
    .slice(1)
    .filter((r) => r.some((cell) => cell !== ''))
    .map((r) => {
      const obj = {};
      for (let i = 0; i < headers.length; i += 1) {
        obj[headers[i]] = r[i] ?? '';
      }
      return obj;
    });
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function slugify(value) {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function stripUnityTags(text) {
  if (!text) return '';
  return String(text)
    .replace(/<\/?color(?:=[^>]*)?>/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanMultilineText(text, vars = {}) {
  if (!text) return '';
  let out = stripUnityTags(String(text).replace(/\r\n/g, '\n'));
  for (const [k, v] of Object.entries(vars)) {
    out = out.replaceAll(`{${k}}`, String(v));
  }
  return out.replace(/\s*\n\s*/g, ' ').replace(/\s+/g, ' ').trim();
}

function roundFloat(val, digits = 3) {
  const num = Number(val);
  if (!Number.isFinite(num)) return null;
  const rounded = Number(num.toFixed(digits));
  return Object.is(rounded, -0) ? 0 : rounded;
}

function intOrNull(val) {
  if (val === '' || val === null || val === undefined) return null;
  const n = Number.parseInt(String(val), 10);
  return Number.isFinite(n) ? n : null;
}

function toBool(val) {
  if (typeof val === 'boolean') return val;
  return String(val).toLowerCase() === 'true' || String(val) === '1';
}

function decodeOwnerList(ownerStr) {
  if (!ownerStr) return [];
  return String(ownerStr)
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((key) => KING_DISPLAY_MAP[key] || key);
}

function cleanHexColor(hex) {
  if (!hex || typeof hex !== 'string') return null;
  const m = hex.trim().match(/^#([0-9a-fA-F]{6})([0-9a-fA-F]{2})?$/);
  if (!m) return null;
  if (m[2] && m[2].toUpperCase() === '00') return null;
  return `#${m[1].toUpperCase()}`;
}

function pickPrimaryFamily(owners) {
  if (!owners || owners.length === 0) return 'Neutral';
  if (owners.length === 1) return owners[0];
  return 'Multi-King';
}

function allocateUniqueSlug(baseSlug, usedSlugs) {
  const cleanBase = slugify(baseSlug) || 'item';
  let candidate = cleanBase;
  let idx = 2;
  while (usedSlugs.has(candidate)) {
    candidate = `${cleanBase}-${idx}`;
    idx += 1;
  }
  usedSlugs.add(candidate);
  return candidate;
}

function buildCompactLevelEntry(rawLevel, opts) {
  const {
    includeHp = true,
    includeAttack = true,
    includeAttackSpeed = true,
    includeCrit = true,
    includeSquad = false,
  } = opts;

  const entry = {
    level: intOrNull(rawLevel.level),
  };
  if (includeHp) {
    entry.hp = roundFloat(rawLevel.derived_hp, 2);
  }
  if (includeAttack) {
    entry.damage = roundFloat(rawLevel.derived_attack_strength, 2);
  }
  if (includeAttackSpeed) {
    const delay = roundFloat(rawLevel.derived_attack_delay, 3);
    const hps = delay > 0 ? roundFloat(1 / delay, 2) : roundFloat(rawLevel.derived_attacks_per_second, 2);
    entry.attackDelay = delay;
    entry.hitsPerSecond = hps;
    if (includeAttack && hps !== null && entry.damage !== null) {
      entry.dps = roundFloat(entry.damage * hps, 2);
    }
  }
  if (includeCrit) {
    const critPct = roundFloat(Number(rawLevel.derived_crit_chance) * 100, 2);
    if (critPct > 0 || opts.alwaysEmitCrit) {
      entry.critChancePercent = critPct;
      entry.critMultiplier = roundFloat(rawLevel.derived_crit_multiplier, 2);
    }
  }
  if (includeSquad) {
    const cnt = intOrNull(rawLevel.derived_troop_count);
    if (cnt && cnt > 0) {
      entry.unitCount = cnt;
      if (includeHp && entry.hp !== null) {
        entry.squadHp = roundFloat(entry.hp * cnt, 2);
      }
      if (entry.dps !== undefined && entry.dps !== null) {
        entry.squadDps = roundFloat(entry.dps * cnt, 2);
      }
    }
  }
  return entry;
}

function makeBoard(kind, label, statLabels, entities) {
  return {
    game: GAME_ID,
    kind,
    label,
    version: DATASET_VERSION,
    gameVersion: GAME_VERSION,
    verifiedAt: VERIFIED_AT,
    count: entities.length,
    statLabels,
    entities,
  };
}

function makeEntityBase(kind, slug, name, opts = {}) {
  return {
    id: `${GAME_ID}:${kind}:${slug}`,
    game: GAME_ID,
    kind,
    slug,
    name,
    description: opts.description || '',
    ...(opts.lore ? { lore: opts.lore } : {}),
    ...(opts.category ? { category: opts.category } : {}),
    ...(opts.family ? { family: opts.family } : {}),
    ...(opts.stats ? { stats: opts.stats } : {}),
    gameVersion: GAME_VERSION,
    verifiedAt: VERIFIED_AT,
  };
}

function buildDataset({ sourceRoot }) {
  const dataDir = path.join(sourceRoot, 'data');
  const mappingDir = path.join(sourceRoot, 'mapping');
  const reportDir = path.join(sourceRoot, 'report');

  const cards = parseCsv(fs.readFileSync(path.join(dataDir, 'cards.csv'), 'utf8'));
  const entityConfigs = parseCsv(fs.readFileSync(path.join(dataDir, 'entity_configs.csv'), 'utf8'));
  const perks = parseCsv(fs.readFileSync(path.join(dataDir, 'perks.csv'), 'utf8'));
  const policies = parseCsv(fs.readFileSync(path.join(dataDir, 'policies.csv'), 'utf8'));
  const i2Terms = parseCsv(fs.readFileSync(path.join(dataDir, 'localization_i2.csv'), 'utf8'));
  const kings = readJson(path.join(dataDir, 'kings.json'));
  const kingStyles = readJson(path.join(dataDir, 'king_styles.json'));
  const cataclysms = readJson(path.join(dataDir, 'cataclysms.json'));
  const difficulties = readJson(path.join(dataDir, 'difficulties.json'));
  const merchantStores = readJson(path.join(dataDir, 'merchant_stores.json'));
  const achievements = readJson(path.join(dataDir, 'achievements.json'));
  const waveOptions = readJson(path.join(dataDir, 'wave_options.json'));
  const calendarOptions = readJson(path.join(dataDir, 'calendar_options.json'));
  const xpLevels = readJson(path.join(dataDir, 'xp_levels.json'));
  const cardLevelStats = readJson(path.join(dataDir, 'card_level_stats.json'));

  const deckMappings = parseCsv(fs.readFileSync(path.join(mappingDir, 'king_deck_cards.csv'), 'utf8'));
  const storeMappings = readJson(path.join(mappingDir, 'merchant_store_cards.json'));
  const iconManifestRows = parseCsv(fs.readFileSync(path.join(sourceRoot, 'icons', 'manifest.csv'), 'utf8'));
  const gapsReport = fs.existsSync(path.join(reportDir, 'gaps.json')) ? readJson(path.join(reportDir, 'gaps.json')) : null;
  const validationReport = fs.existsSync(path.join(reportDir, 'validation_result.json'))
    ? readJson(path.join(reportDir, 'validation_result.json'))
    : null;

  const entityConfigById = new Map(entityConfigs.map((e) => [e.entity_config_id, e]));
  const kingStyleById = new Map(kingStyles.map((s) => [s.king_id, s]));
  const iconById = new Map(iconManifestRows.map((r) => [r.icon_id, r]));

  const iconPlan = [];
  function registerIcon(kind, targetSlug, iconId, label) {
    if (!iconId) return undefined;
    const meta = iconById.get(iconId);
    if (!meta || !meta.file_name) return undefined;
    const publicPath = `/images/games/${GAME_ID}/${kind}/${targetSlug}.webp`;
    iconPlan.push({
      kind,
      slug: targetSlug,
      label,
      sourceFile: meta.file_name,
      width: intOrNull(meta.width) ?? 0,
      height: intOrNull(meta.height) ?? 0,
      targetRelPath: `public${publicPath}`,
    });
    return publicPath;
  }

  const levelStatsByCardId = new Map();
  for (const row of cardLevelStats) {
    if (!levelStatsByCardId.has(row.card_id)) levelStatsByCardId.set(row.card_id, []);
    levelStatsByCardId.get(row.card_id).push(row);
  }
  for (const list of levelStatsByCardId.values()) {
    list.sort((a, b) => Number(a.level) - Number(b.level));
  }

  const standardWaveOptions = waveOptions.find((w) => w.wave_options_id === 'WaveOptions') || waveOptions[0];
  const prophecyYear = intOrNull(standardWaveOptions.cataclysm_wave) ?? 17;

  // Map merchant acquisition sources for cards
  const cardMerchantSources = new Map();
  for (const row of storeMappings) {
    const storeMeta = STORE_DISPLAY_META[row.store_id];
    if (!storeMeta) continue;
    if (!cardMerchantSources.has(row.card_id)) cardMerchantSources.set(row.card_id, []);
    cardMerchantSources.get(row.card_id).push({
      merchant: storeMeta.name,
      merchantSlug: slugify(storeMeta.name),
      isSpecialSlot: Boolean(row.is_special),
    });
  }

  // Classify all 96 card rows deterministically (exhaustive partition)
  const classificationRecords = [];
  const deferredBuckets = {
    unimplementedKings: [],
    legacyAndDuplicateCards: [],
    unusedTokens: [],
    deprecatedPerks: [],
    unusedOrUnlocalizedDecrees: [],
    legacyCataclysms: [],
    inactiveStores: [],
    demoConfigs: [],
    unreferencedI2Terms: [],
  };
  const statOverrideAudits = [];

  // First pass: assign public board & clean slugs for playable cards, summons, enemies
  const usedCardSlugs = new Set();
  const usedSummonSlugs = new Set();
  const usedEnemySlugs = new Set();
  const cardSlugById = new Map();
  const cardDisplayById = new Map();

  const playableCardRows = [];
  const npcCardRows = [];
  const summonCardRows = [];
  const enemyCardRows = [];

  for (const row of cards) {
    const id = row.card_id;
    const isLegacyOld = toBool(row.is_legacy_old) || /^OLD/i.test(id) || id === 'Shrine 1';
    const isDuplicateEnemy = id === 'Boar Enemy';
    const isNpc = id === 'Merchant' || id === 'Diplomat';
    const isBoss = /^Boss_/i.test(id);
    const isEnemyVariant = /_Enemy$/i.test(id) || id === 'Stronghold Tower Enemy';
    const isSummon = id in SUMMON_DISPLAY_OVERRIDES;
    const isUnusedToken = UNUSED_SUMMON_TOKENS.has(id);

    if (isLegacyOld) {
      deferredBuckets.legacyAndDuplicateCards.push({
        sourceId: id,
        cardCategory: row.card_category,
        nameEn: row.name_en || null,
        reason: id === 'Shrine 1' ? 'duplicate_card_asset' : 'deprecated_old_card',
      });
      classificationRecords.push({ domain: 'cards', sourceId: id, disposition: 'deferred', bucket: 'legacyAndDuplicateCards' });
    } else if (isDuplicateEnemy) {
      deferredBuckets.legacyAndDuplicateCards.push({
        sourceId: id,
        cardCategory: row.card_category,
        nameEn: row.name_en || null,
        reason: 'duplicate_unused_enemy_asset_of_Boar_Enemy',
      });
      classificationRecords.push({ domain: 'cards', sourceId: id, disposition: 'deferred', bucket: 'legacyAndDuplicateCards' });
    } else if (isUnusedToken) {
      deferredBuckets.unusedTokens.push({
        sourceId: id,
        cardCategory: row.card_category,
        ownerKings: decodeOwnerList(row.owner_kings),
        reason: 'unlocalized_non_deck_token',
      });
      classificationRecords.push({ domain: 'cards', sourceId: id, disposition: 'deferred', bucket: 'unusedTokens' });
    } else if (isNpc) {
      npcCardRows.push(row);
      classificationRecords.push({ domain: 'cards', sourceId: id, disposition: 'system-encounter', bucket: 'encounter-npc' });
    } else if (isBoss || isEnemyVariant) {
      enemyCardRows.push(row);
      const slug = allocateUniqueSlug(id, usedEnemySlugs);
      cardSlugById.set(id, { board: 'internal-enemies', slug });
      classificationRecords.push({ domain: 'cards', sourceId: id, disposition: 'strategy-a-internal', board: 'enemies', slug });
    } else if (isSummon) {
      summonCardRows.push(row);
      const disp = SUMMON_DISPLAY_OVERRIDES[id];
      const slug = allocateUniqueSlug(disp.name, usedSummonSlugs);
      cardSlugById.set(id, { board: 'internal-summons', slug });
      cardDisplayById.set(id, disp.name);
      classificationRecords.push({ domain: 'cards', sourceId: id, disposition: 'strategy-a-internal', board: 'summons', slug });
    } else {
      playableCardRows.push(row);
      const displayName = row.name_en || id;
      const slug = allocateUniqueSlug(displayName, usedCardSlugs);
      cardSlugById.set(id, { board: 'cards', slug });
      cardDisplayById.set(id, displayName);
      classificationRecords.push({ domain: 'cards', sourceId: id, disposition: 'public', board: 'cards', slug });
    }
  }

  // Pre-build internal Summons & Enemies battle references so Strategy A embeds their stats directly on Cards / Decrees / Kings
  const summonEntities = summonCardRows.map((row) => {
    const id = row.card_id;
    const { slug } = cardSlugById.get(id);
    const meta = SUMMON_DISPLAY_OVERRIDES[id];
    const ec = row.entity_config_id ? entityConfigById.get(row.entity_config_id) : null;
    const stats = {};
    let levelStats;
    let wallMakerLevelsHpText = '';

    if (id === 'Walls') {
      const wallMakerEc = entityConfigById.get('WallMaker');
      const wallMakerLevels = levelStatsByCardId.get('WallMaker') || [];
      stats.hp = roundFloat(wallMakerEc?.max_hp, 2);
      levelStats = wallMakerLevels.map((lvl) =>
        buildCompactLevelEntry(lvl, {
          includeHp: true,
          includeAttack: false,
          includeAttackSpeed: false,
          includeCrit: false,
          includeSquad: false,
        }),
      );
      wallMakerLevelsHpText = levelStats.map((l) => l.hp).filter((x) => x !== null).join(' / ');
      statOverrideAudits.push({
        cardId: id,
        category: 'Summon',
        omittedField: 'hp/damage (Walls dummy EntitySo)',
        suppressedRawValue: { hp: roundFloat(ec?.max_hp, 2), atk: roundFloat(ec?.attack_strength, 2) },
        reason: 'Walls uses WallMaker configured HP (500 base) in combat',
      });
    } else if (ec) {
      const hp = roundFloat(ec.max_hp, 2);
      const dmg = roundFloat(ec.attack_strength, 2);
      const delay = roundFloat(ec.attack_delay, 3);
      const hps = delay > 0 ? roundFloat(1 / delay, 2) : roundFloat(ec.derived_attacks_per_second, 2);
      const dps = dmg !== null && hps !== null ? roundFloat(dmg * hps, 2) : null;
      const vis = BUILDING_STAT_VISIBILITY[id] || { hp: true, attack: true, attackSpeed: true, crit: true };
      if (vis.hp) stats.hp = hp;
      stats.damage = dmg;
      stats.hitsPerSecond = hps;
      stats.dps = dps;
      if (ec.walk_speed && roundFloat(ec.walk_speed, 2) > 0 && row.card_category === 'Troop') {
        stats.moveSpeed = roundFloat(ec.walk_speed, 2);
      }
      if (ec.attack_range && roundFloat(ec.attack_range, 2) > 0) {
        stats.attackRange = roundFloat(ec.attack_range, 2);
      }
      levelStats = (levelStatsByCardId.get(id) || []).map((lvl) =>
        buildCompactLevelEntry(lvl, {
          includeHp: vis.hp,
          includeAttack: true,
          includeAttackSpeed: true,
          includeCrit: vis.crit,
          includeSquad: false,
        }),
      );
    }

    let desc = meta.description;
    if (id === 'Walls' && wallMakerLevelsHpText) {
      desc = `${meta.description} In-game HP scales by Wallmaker level (${wallMakerLevelsHpText}).`;
    }

    return {
      sourceId: id,
      slug,
      name: meta.name,
      description: desc,
      category: meta.category,
      family: meta.family,
      stats,
      summonedBy: meta.sources.map((src) => ({
        name: src.name,
        board: src.board,
        slug: src.slug,
      })),
      ...(levelStats && levelStats.length > 0 ? { levelStats } : {}),
    };
  });
  const summonBySourceId = new Map(summonEntities.map((s) => [s.sourceId, s]));

  const kingByBossId = new Map(kings.filter((k) => k.playable).map((k) => [k.boss_card_id, k]));
  const enemyEntities = enemyCardRows.map((row) => {
    const id = row.card_id;
    const { slug } = cardSlugById.get(id);
    const ec = row.entity_config_id ? entityConfigById.get(row.entity_config_id) : null;
    const bossKing = kingByBossId.get(id);
    const owners = decodeOwnerList(row.owner_kings);
    const family = pickPrimaryFamily(owners);

    let name;
    let description;
    let category;
    if (bossKing) {
      name = `${bossKing.name_en} (Boss)`;
      description = `Final wave boss representing ${bossKing.name_en}.`;
      category = 'Boss';
    } else if (ENEMY_DISPLAY_OVERRIDES[id]) {
      name = ENEMY_DISPLAY_OVERRIDES[id].name;
      description = ENEMY_DISPLAY_OVERRIDES[id].description;
      category = row.card_category === 'Tower' ? 'Enemy Tower' : 'Enemy Unit';
      if (ENEMY_DISPLAY_OVERRIDES[id].note) {
        statOverrideAudits.push({
          cardId: id,
          category: 'Enemy Unit',
          correctedField: 'name',
          suppressedRawValue: row.name_en,
          mappedToValue: name,
          reason: ENEMY_DISPLAY_OVERRIDES[id].note,
        });
      }
    } else {
      name = row.name_en || id;
      description = cleanMultilineText(row.desc_en) || 'Enemy combat unit.';
      category = 'Enemy Unit';
    }

    const stats = {};
    if (ec) {
      const isTower = row.card_category === 'Tower';
      if (!isTower) stats.hp = roundFloat(ec.max_hp, 2);
      stats.damage = roundFloat(ec.attack_strength, 2);
      const delay = roundFloat(ec.attack_delay, 3);
      const hps = delay > 0 ? roundFloat(1 / delay, 2) : roundFloat(ec.derived_attacks_per_second, 2);
      stats.hitsPerSecond = hps;
      if (stats.damage !== null && hps !== null) {
        stats.dps = roundFloat(stats.damage * hps, 2);
      }
      if (!isTower && ec.walk_speed && roundFloat(ec.walk_speed, 2) > 0) {
        stats.moveSpeed = roundFloat(ec.walk_speed, 2);
      }
      const critPct = roundFloat(Number(ec.critical_chance) * 100, 2);
      if (critPct > 0) {
        stats.critChancePercent = critPct;
        stats.critMultiplier = roundFloat(ec.critical_multiplier, 2);
      }
    }

    return {
      sourceId: id,
      slug,
      name,
      description,
      category,
      family,
      stats,
      rangeType: ENTITY_RANGE_DISPLAY[row.entity_range] || 'Melee',
      difficultyTier: row.difficulty_level || null,
    };
  });
  const enemyBySlug = new Map(enemyEntities.map((e) => [e.slug, e]));

  // Build Playable Cards board (67 cards; uses 63x49 card art + Strategy A embedded summons)
  const cardEntitiesRaw = playableCardRows.map((row) => {
    const id = row.card_id;
    const { slug } = cardSlugById.get(id);
    const icon = registerIcon('cards', slug, row.icon_id, row.name_en || id);
    const name = row.name_en || id;
    const category = row.card_category;
    const owners = decodeOwnerList(row.owner_kings);
    const family = pickPrimaryFamily(owners);
    const ec = row.entity_config_id ? entityConfigById.get(row.entity_config_id) : null;
    const rawLevels = levelStatsByCardId.get(id) || [];

    const stats = {};
    let levelStats;
    let combatProfile;
    let summonRef = null;

    if (category === 'Troop' && ec) {
      const hp = roundFloat(ec.max_hp, 2);
      const dmg = roundFloat(ec.attack_strength, 2);
      const delay = roundFloat(ec.attack_delay, 3);
      const hps = delay > 0 ? roundFloat(1 / delay, 2) : roundFloat(ec.derived_attacks_per_second, 2);
      const dps = dmg !== null && hps !== null ? roundFloat(dmg * hps, 2) : null;
      const critChancePct = roundFloat(Number(ec.critical_chance) * 100, 2);
      const critMult = roundFloat(ec.critical_multiplier, 2);
      const moveSpeed = roundFloat(ec.walk_speed, 2);
      const unitCount = intOrNull(row.first_troop_count);
      const maxLevel = intOrNull(row.max_level) ?? 3;

      stats.hp = hp;
      stats.damage = dmg;
      stats.hitsPerSecond = hps;
      stats.dps = dps;
      if (moveSpeed !== null) stats.moveSpeed = moveSpeed;
      if (unitCount !== null) stats.unitCount = unitCount;
      if (critChancePct > 0) stats.critChancePercent = critChancePct;
      if (critChancePct > 0 && critMult !== null) stats.critMultiplier = critMult;
      if (toBool(ec.is_ranged) && ec.attack_range) {
        stats.attackRange = roundFloat(ec.attack_range, 2);
      }
      stats.maxLevel = maxLevel;

      levelStats = rawLevels.map((lvl) =>
        buildCompactLevelEntry(lvl, {
          includeHp: true,
          includeAttack: true,
          includeAttackSpeed: true,
          includeCrit: true,
          includeSquad: true,
        }),
      );

      combatProfile = {
        rangeType: ENTITY_RANGE_DISPLAY[row.entity_range] || 'Melee',
        attackDelaySeconds: delay,
        ...(ec.life_steal && Number(ec.life_steal) > 0 ? { lifeStealPercent: roundFloat(Number(ec.life_steal) * 100, 2) } : {}),
        ...(intOrNull(ec.freeze_power) > 0 ? { freezeStacks: intOrNull(ec.freeze_power) } : {}),
        ...(intOrNull(ec.thunder_power) > 0 ? { staticStacks: intOrNull(ec.thunder_power) } : {}),
        ...(intOrNull(ec.combustion_power) > 0 ? { combustionStacks: intOrNull(ec.combustion_power) } : {}),
        ...(intOrNull(ec.explosion_power) > 0 ? { explosionStacks: intOrNull(ec.explosion_power) } : {}),
        ...(intOrNull(ec.steel_coat_power) > 0 ? { steelCoatStacks: intOrNull(ec.steel_coat_power) } : {}),
        ...(intOrNull(ec.venom_power) > 0 ? { venomStacks: intOrNull(ec.venom_power) } : {}),
      };
    } else if (category === 'Tower' && ec) {
      const vis = BUILDING_STAT_VISIBILITY[id] || { hp: false, attack: true, attackSpeed: true, crit: true };
      const dmg = roundFloat(ec.attack_strength, 2);
      const delay = roundFloat(ec.attack_delay, 3);
      const hps = delay > 0 ? roundFloat(1 / delay, 2) : roundFloat(ec.derived_attacks_per_second, 2);
      const dps = dmg !== null && hps !== null ? roundFloat(dmg * hps, 2) : null;
      const critChancePct = roundFloat(Number(ec.critical_chance) * 100, 2);
      const critMult = roundFloat(ec.critical_multiplier, 2);

      if (vis.hp) {
        stats.hp = roundFloat(ec.max_hp, 2);
      } else {
        statOverrideAudits.push({
          cardId: id,
          category,
          omittedField: 'hp',
          suppressedRawValue: roundFloat(ec.max_hp, 2),
          reason: 'Tower hides HP in-game (Building.ShowHP=false)',
        });
      }
      stats.damage = dmg;
      stats.hitsPerSecond = hps;
      stats.dps = dps;
      if (ec.attack_range && roundFloat(ec.attack_range, 2) > 0) {
        stats.attackRange = roundFloat(ec.attack_range, 2);
      }
      if (vis.crit && critChancePct > 0) {
        stats.critChancePercent = critChancePct;
        stats.critMultiplier = critMult;
      }
      stats.maxLevel = intOrNull(row.max_level) ?? 3;

      levelStats = rawLevels.map((lvl) =>
        buildCompactLevelEntry(lvl, {
          includeHp: vis.hp,
          includeAttack: true,
          includeAttackSpeed: true,
          includeCrit: vis.crit,
          includeSquad: false,
        }),
      );

      combatProfile = {
        rangeType: id === 'Flametower' ? 'Mobile Ranged' : 'Turret',
        attackDelaySeconds: delay,
        targetMode: id === 'Spire' ? 'Heals lowest-HP allied unit' : 'Targets enemies',
      };
    } else if (category === 'Castle' && ec) {
      const dmg = roundFloat(ec.attack_strength, 2);
      const delay = roundFloat(ec.attack_delay, 3);
      const hps = delay > 0 ? roundFloat(1 / delay, 2) : roundFloat(ec.derived_attacks_per_second, 2);
      const dps = dmg !== null && hps !== null ? roundFloat(dmg * hps, 2) : null;
      const critChancePct = roundFloat(Number(ec.critical_chance) * 100, 2);
      const critMult = roundFloat(ec.critical_multiplier, 2);
      const kingdomLives = intOrNull(ec.max_hp) ?? 3;

      // Castles store kingdom hearts (3) in max_hp, while CastleBase.ShowHP returns false
      statOverrideAudits.push({
        cardId: id,
        category,
        omittedField: 'hp (as unit HP)',
        suppressedRawValue: kingdomLives,
        mappedToField: 'kingdomLives',
        reason: 'CastleBase.ShowHP=false; max_hp=3 represents starting Kingdom Hearts/Lives',
      });

      stats.kingdomLives = kingdomLives;
      stats.damage = dmg;
      stats.hitsPerSecond = hps;
      stats.dps = dps;
      if (critChancePct > 0) {
        stats.critChancePercent = critChancePct;
        stats.critMultiplier = critMult;
      }
      stats.maxLevel = intOrNull(row.max_level) ?? 3;

      levelStats = rawLevels.map((lvl) =>
        buildCompactLevelEntry(lvl, {
          includeHp: false,
          includeAttack: true,
          includeAttackSpeed: true,
          includeCrit: true,
          includeSquad: false,
        }),
      );

      combatProfile = {
        rangeType: 'Base Attack',
        attackDelaySeconds: delay,
      };
      if (id === 'Pagoda') {
        summonRef = { sourceId: 'Imp', linkedCardSlug: cardSlugById.get('Imp')?.slug || 'imp', name: 'Imp', initialCount: 9 };
      } else if (id === 'Stronghold') {
        const towerSummon = summonBySourceId.get('Stronghold Tower');
        summonRef = towerSummon
          ? {
              name: towerSummon.name,
              description: towerSummon.description,
              stats: towerSummon.stats,
              ...(towerSummon.levelStats ? { levelStats: towerSummon.levelStats } : {}),
            }
          : { name: 'Stronghold Tower' };
      }
    } else if (category === 'Building') {
      const vis = BUILDING_STAT_VISIBILITY[id] || { hp: false, attack: false, attackSpeed: false, crit: false, mode: 'support-passive' };
      stats.maxLevel = intOrNull(row.max_level) ?? 3;

      if (vis.mode === 'wall-spawner' && ec) {
        stats.hp = roundFloat(ec.max_hp, 2);
        levelStats = rawLevels.map((lvl) =>
          buildCompactLevelEntry(lvl, {
            includeHp: true,
            includeAttack: false,
            includeAttackSpeed: false,
            includeCrit: false,
            includeSquad: false,
          }),
        );
        statOverrideAudits.push({
          cardId: id,
          category,
          omittedField: 'damage/attackDelay/crit',
          suppressedRawValue: { attack: roundFloat(ec.attack_strength, 2), delay: roundFloat(ec.attack_delay, 2) },
          reason: 'WallMaker overrides ShowHP=true only; attack_strength=20 & attack_delay=2 are ScoutTower clone defaults',
        });
        const wallSummon = summonBySourceId.get('Walls');
        summonRef = wallSummon
          ? {
              name: wallSummon.name,
              description: wallSummon.description,
              stats: wallSummon.stats,
              ...(wallSummon.levelStats ? { levelStats: wallSummon.levelStats } : {}),
            }
          : { name: 'Wall Segment' };
      } else if (vis.mode === 'summoner-reference') {
        const summonData = summonBySourceId.get(vis.summonCardId);
        const summonName = summonData?.name || cardDisplayById.get(vis.summonCardId) || vis.summonCardId;
        if (summonData) {
          const summonIcon =
            vis.summonCardId === 'Sporeling'
              ? registerIcon('cards', 'sporeling', 'Spore__1000', 'Sporeling')
              : undefined;
          summonRef = {
            name: summonData.name,
            trigger: vis.summonTrigger,
            ...(summonIcon ? { icon: summonIcon } : {}),
            description: summonData.description,
            stats: summonData.stats,
            ...(summonData.levelStats ? { levelStats: summonData.levelStats } : {}),
          };
        } else {
          const summonSlugInfo = cardSlugById.get(vis.summonCardId);
          summonRef = {
            sourceId: vis.summonCardId,
            linkedCardSlug: summonSlugInfo?.slug || slugify(summonName),
            name: summonName,
            trigger: vis.summonTrigger,
          };
        }
        if (ec) {
          statOverrideAudits.push({
            cardId: id,
            category,
            omittedField: 'hp/damage/attackDelay (building template)',
            suppressedRawValue: { hp: roundFloat(ec.max_hp, 2), attack: roundFloat(ec.attack_strength, 2), delay: roundFloat(ec.attack_delay, 2) },
            reason: `${id} hover tooltip renders summoned ${summonName} stats via C# getter overrides rather than template EntitySo stats`,
          });
        }
      } else if (ec) {
        statOverrideAudits.push({
          cardId: id,
          category,
          omittedField: 'hp/damage/attackDelay/crit (all)',
          suppressedRawValue: { hp: roundFloat(ec.max_hp, 2), attack: roundFloat(ec.attack_strength, 2), delay: roundFloat(ec.attack_delay, 2) },
          reason: 'Non-combat support Building has Building.ShowStats/ShowHP/ShowAttack=false; EntitySo carries cloned template defaults',
        });
      }
    }

    const acquisitionSources = [];
    if (toBool(row.in_any_deck)) acquisitionSources.push('King Deck Pool');
    const shopSources = cardMerchantSources.get(id) || [];
    for (const s of shopSources) {
      acquisitionSources.push(s.isSpecialSlot ? `${s.merchant} (Special)` : s.merchant);
    }

    return {
      ...makeEntityBase('cards', slug, name, {
        description: cleanMultilineText(row.desc_en),
        category,
        family,
        stats: Object.keys(stats).length > 0 ? stats : undefined,
      }),
      ...(icon ? { icon } : {}),
      cardType: category,
      rarity: row.rarity_name || 'Common',
      kingOwners: owners,
      limitlessLevels: toBool(row.limitless_levels),
      ...(combatProfile ? { combatProfile } : {}),
      ...(levelStats && levelStats.length > 0 ? { levelStats } : {}),
      ...(summonRef ? { summons: summonRef } : {}),
      ...(acquisitionSources.length > 0 ? { acquisition: acquisitionSources } : {}),
    };
  });

  // Resolve card-backed summons (e.g. Imp on Pagoda / Cemetery) after all 67 playable cards are built
  const cardBySlug = new Map(cardEntitiesRaw.map((c) => [c.slug, c]));
  const cardEntities = cardEntitiesRaw.map((card) => {
    if (!card.summons || !card.summons.linkedCardSlug) return card;
    const targetCard = cardBySlug.get(card.summons.linkedCardSlug);
    if (!targetCard) return card;
    return {
      ...card,
      summons: {
        name: targetCard.name,
        linkedCardSlug: targetCard.slug,
        ...(card.summons.initialCount !== undefined ? { initialCount: card.summons.initialCount } : {}),
        ...(card.summons.trigger ? { trigger: card.summons.trigger } : {}),
        ...(targetCard.icon ? { icon: targetCard.icon } : {}),
        description: targetCard.description,
        ...(targetCard.stats ? { stats: targetCard.stats } : {}),
        ...(targetCard.levelStats ? { levelStats: targetCard.levelStats } : {}),
      },
    };
  });

  // Build Kings board (7 playable) + defer unimplemented (Nomads, Time); Strategy A embeds Boss combat stats directly on Kings
  const kingEntities = [];
  for (const k of kings) {
    if (!k.playable) {
      deferredBuckets.unimplementedKings.push({
        sourceId: k.king_id,
        nameEn: k.name_en,
        loreEn: k.lore_en || null,
        deckCardCount: intOrNull(k.deck_card_count) ?? 0,
        reason: 'not_playable_unimplemented_stub',
      });
      classificationRecords.push({ domain: 'kings', sourceId: k.king_id, disposition: 'deferred', bucket: 'unimplementedKings' });
      continue;
    }

    const slug = slugify(k.name_en);
    const style = kingStyleById.get(k.king_id) || {};
    const rowsForKing = deckMappings.filter((m) => m.king_id === k.king_id);

    const mapSlot = (roleName) =>
      rowsForKing
        .filter((m) => m.role === roleName)
        .sort((a, b) => Number(a.slot_order) - Number(b.slot_order))
        .map((m) => {
          const info = cardSlugById.get(m.card_id);
          return {
            name: cardDisplayById.get(m.card_id) || m.card_id,
            slug: info?.slug || slugify(m.card_id),
          };
        });

    const startingCardSlots = {
      slot1: mapSlot('StartCards_Slot01'),
      slot2: mapSlot('StartCards_Slot02'),
      slot3: mapSlot('StartCards_Slot03'),
    };

    const deckPool = rowsForKing
      .filter((m) => m.role === 'deck_pool')
      .map((m) => {
        const info = cardSlugById.get(m.card_id);
        if (!info || info.board !== 'cards') return null;
        return {
          name: cardDisplayById.get(m.card_id) || m.card_id,
          slug: info.slug,
        };
      })
      .filter(Boolean);

    const enemyEncounterUnits = rowsForKing
      .filter((m) => m.role === 'deck_pool')
      .map((m) => {
        const info = cardSlugById.get(m.card_id);
        if (!info || info.board !== 'internal-enemies') return null;
        const eObj = enemyBySlug.get(info.slug);
        return eObj ? { name: eObj.name, rangeType: eObj.rangeType, stats: eObj.stats } : null;
      })
      .filter(Boolean);

    const castleInfo = k.castle_card_id ? cardSlugById.get(k.castle_card_id) : null;
    const bossInfo = k.boss_card_id ? cardSlugById.get(k.boss_card_id) : null;
    const bossObj = bossInfo ? enemyBySlug.get(bossInfo.slug) : null;
    const icon = registerIcon('kings', slug, k.icon_id, k.name_en);
    const previewCard = registerIcon('kings', `${slug}-card`, k.preview_card_icon_id, `${k.name_en} Card`);

    const themeColors = {};
    const primaryHex = cleanHexColor(style.king_color_hex);
    const troopHex = cleanHexColor(style.troop_color_hex);
    const highlightHex = cleanHexColor(style.highlight_color_hex);
    const typeHex = cleanHexColor(style.type_color_hex);
    if (primaryHex) themeColors.primary = primaryHex;
    if (troopHex) themeColors.troop = troopHex;
    if (highlightHex) themeColors.highlight = highlightHex;
    if (typeHex) themeColors.accent = typeHex;

    kingEntities.push({
      ...makeEntityBase('kings', slug, k.name_en, {
        description: cleanMultilineText(k.lore_en),
        lore: cleanMultilineText(k.lore_en),
        category: 'Playable King',
        family: k.name_en,
        stats: {
          deckCardCount: deckPool.length,
          startingCardsCount: Object.values(startingCardSlots).filter((arr) => arr.length > 0).length,
          ...(bossObj?.stats?.hp !== undefined ? { bossHp: bossObj.stats.hp } : {}),
          ...(bossObj?.stats?.damage !== undefined ? { bossDamage: bossObj.stats.damage } : {}),
        },
      }),
      selectionTitle: stripUnityTags(k.selection_name_en),
      championTitle: stripUnityTags(k.champion_name_en),
      rebellionTitle: stripUnityTags(k.rebellion_name_en),
      unlockCondition: cleanMultilineText(k.unlock_en) || 'Unlocked by default',
      ...(icon ? { icon } : {}),
      ...(previewCard ? { previewCard } : {}),
      castle: castleInfo
        ? {
            name: cardDisplayById.get(k.castle_card_id) || k.castle_card_id,
            slug: castleInfo.slug,
          }
        : null,
      boss: bossObj
        ? {
            name: bossObj.name,
            description: bossObj.description,
            rangeType: bossObj.rangeType,
            stats: bossObj.stats,
          }
        : null,
      startingCardSlots,
      deckPool,
      enemyWaveUnits: enemyEncounterUnits,
      themeColors,
    });
    classificationRecords.push({ domain: 'kings', sourceId: k.king_id, disposition: 'public', board: 'kings', slug });
  }

  // Build Perks board (27 active) + defer zOLD*
  const usedPerkSlugs = new Set();
  const perkEntities = [];
  for (const row of perks) {
    const id = row.perk_id;
    const isOld = toBool(row.is_deprecated_old) || /^zOLD/i.test(id) || !row.name_en;
    if (isOld) {
      deferredBuckets.deprecatedPerks.push({
        sourceId: id,
        nameEn: row.name_en || null,
        descEn: row.desc_en || null,
        maxLevel: intOrNull(row.max_level),
        reason: 'deprecated_zOLD_perk',
      });
      classificationRecords.push({ domain: 'perks', sourceId: id, disposition: 'deferred', bucket: 'deprecatedPerks' });
      continue;
    }

    const name = row.name_en;
    const slug = allocateUniqueSlug(name, usedPerkSlugs);
    const owners = decodeOwnerList(row.owner_kings);
    const maxRank = intOrNull(row.max_level) ?? 1;
    const icon = registerIcon('perks', slug, row.icon_id, name);

    perkEntities.push({
      ...makeEntityBase('perks', slug, name, {
        description: cleanMultilineText(row.desc_en),
        category: owners.length === 1 && owners[0] !== 'Neutral / Unassigned' ? 'King Perk' : 'Universal Perk',
        family: pickPrimaryFamily(owners),
        stats: { maxRank },
      }),
      ...(icon ? { icon } : {}),
      kingOwners: owners,
    });
    classificationRecords.push({ domain: 'perks', sourceId: id, disposition: 'public', board: 'perks', slug });
  }

  // Build Decrees (Policies) board (46 active) + defer zNOUSE* / unlocalized
  const usedDecreeSlugs = new Set();
  const decreeEntities = [];
  for (const row of policies) {
    const id = row.policy_id;
    const isUnused = toBool(row.is_unused_flag) || /^zNOUSE/i.test(id) || !row.name_en || !row.desc_en;
    if (isUnused) {
      deferredBuckets.unusedOrUnlocalizedDecrees.push({
        sourceId: id,
        nameEn: row.name_en || null,
        descEn: row.desc_en || null,
        inPolicyCollection: toBool(row.in_policy_collection),
        reason: /^zNOUSE/i.test(id) ? 'unused_zNOUSE_policy' : 'unlocalized_policy_stub',
      });
      classificationRecords.push({ domain: 'policies', sourceId: id, disposition: 'deferred', bucket: 'unusedOrUnlocalizedDecrees' });
      continue;
    }

    const name = row.name_en;
    const slug = allocateUniqueSlug(name, usedDecreeSlugs);
    const owners = decodeOwnerList(row.owner_kings);
    const repeatable = toBool(row.repeatable);
    const maxRepeats = repeatable ? intOrNull(row.repeatable_times) : 1;
    const icon = registerIcon('decrees', slug, row.icon_id, name);
    const frogSummon = id === 'Abrakadabra' ? summonBySourceId.get('Frog') : null;

    decreeEntities.push({
      ...makeEntityBase('decrees', slug, name, {
        description: cleanMultilineText(row.desc_en),
        category: repeatable ? 'Repeatable Decree' : 'Unique Decree',
        family: pickPrimaryFamily(owners),
        stats: maxRepeats && maxRepeats > 0 ? { maxTakes: maxRepeats } : undefined,
      }),
      ...(icon ? { icon } : {}),
      repeatable,
      kingOwners: owners,
      ...(frogSummon
        ? {
            transformsInto: {
              name: frogSummon.name,
              category: frogSummon.category,
              description: frogSummon.description,
              stats: frogSummon.stats,
            },
          }
        : {}),
    });
    classificationRecords.push({ domain: 'policies', sourceId: id, disposition: 'public', board: 'decrees', slug });
  }

  // Build Prophecies / Blessings board (5 active) + defer 4 legacy cataclysms
  const usedProphecySlugs = new Set();
  const prophecyEntities = [];
  for (const row of cataclysms) {
    const id = row.cataclysm_id;
    if (!row.is_blessing || !row.name_en) {
      deferredBuckets.legacyCataclysms.push({
        sourceId: id,
        isBlessing: Boolean(row.is_blessing),
        nameEn: row.name_en || null,
        reason: 'unlocalized_legacy_cataclysm_replaced_by_blessings',
      });
      classificationRecords.push({ domain: 'cataclysms', sourceId: id, disposition: 'deferred', bucket: 'legacyCataclysms' });
      continue;
    }

    const name = row.name_en;
    const slug = allocateUniqueSlug(name, usedProphecySlugs);
    const targetPlotCount = intOrNull(row.max_effect_count) ?? 0;
    const icon = registerIcon('prophecies', slug, row.icon_id, name);

    prophecyEntities.push({
      ...makeEntityBase('prophecies', slug, name, {
        description: cleanMultilineText(row.desc_en),
        category: targetPlotCount > 0 ? 'Plot Blessing' : 'Kingdom Blessing',
        family: 'Prophet',
        stats: {
          triggerYear: prophecyYear,
          targetPlots: targetPlotCount,
        },
      }),
      ...(icon ? { icon } : {}),
      plotTooltip: cleanMultilineText(row.desc2_en, { VAR1: prophecyYear }),
    });
    classificationRecords.push({ domain: 'cataclysms', sourceId: id, disposition: 'public', board: 'prophecies', slug });
  }

  // Build Merchant Stores board (3 active) + defer inactive SpecialStore
  const merchantEntities = [];
  for (const st of merchantStores) {
    const meta = STORE_DISPLAY_META[st.store_id];
    if (!st.in_active_merchant_rotation || !meta) {
      deferredBuckets.inactiveStores.push({
        sourceId: st.store_id,
        nameEn: st.name_en || null,
        inActiveRotation: Boolean(st.in_active_merchant_rotation),
        reason: 'inactive_unlocalized_special_store_stub',
      });
      classificationRecords.push({ domain: 'merchant_stores', sourceId: st.store_id, disposition: 'deferred', bucket: 'inactiveStores' });
      continue;
    }

    const slug = slugify(meta.name);
    const items = storeMappings.filter((m) => m.store_id === st.store_id);
    const resolvePool = (isSpec) =>
      items
        .filter((m) => Boolean(m.is_special) === isSpec)
        .sort((a, b) => Number(a.slot_order) - Number(b.slot_order))
        .map((m) => {
          const info = cardSlugById.get(m.card_id);
          return {
            name: cardDisplayById.get(m.card_id) || m.card_id,
            slug: info?.slug || slugify(m.card_id),
          };
        });

    const normalCards = resolvePool(false);
    const specialCards = resolvePool(true);
    const icon = registerIcon('merchants', slug, st.icon_id, meta.name);

    merchantEntities.push({
      ...makeEntityBase('merchants', slug, meta.name, {
        description: meta.description,
        category: 'Merchant Shop',
        family: 'Merchant',
        stats: {
          cardsOffered: intOrNull(st.cards_per_store) ?? 6,
          baseCardCost: intOrNull(st.initial_card_cost) ?? 30,
          costStepPerBuy: intOrNull(st.cost_increase_per_card) ?? 15,
          baseRerollCost: intOrNull(st.initial_roll_cost) ?? 10,
          rerollCostStep: intOrNull(st.cost_increase_per_roll) ?? 10,
          specialChancePercent: roundFloat(Number(st.default_special_chance) * 100, 2),
          poolSize: normalCards.length + specialCards.length,
        },
      }),
      ...(icon ? { icon } : {}),
      normalCards,
      specialCards,
    });
    classificationRecords.push({ domain: 'merchant_stores', sourceId: st.store_id, disposition: 'public', board: 'merchants', slug });
  }

  // Build Difficulties board (all 25 tiers with verified in-game rank titles)
  const usedDiffSlugs = new Set();
  const difficultyEntities = [...difficulties]
    .sort((a, b) => Number(a.difficulty_rank) - Number(b.difficulty_rank))
    .map((d) => {
      const rank = intOrNull(d.difficulty_rank);
      const name = d.name_en || `Difficulty ${rank}`;
      const slug = allocateUniqueSlug(name, usedDiffSlugs);

      const waveHpPct = d.wave_hp_boost ? roundFloat((Number(d.wave_hp_boost) - 1) * 100, 2) : 0;
      const waveDmgPct = d.wave_attack_strength_boost ? roundFloat((Number(d.wave_attack_strength_boost) - 1) * 100, 2) : 0;
      const waveDelayDeltaPct = d.wave_attack_delay_boost ? roundFloat((Number(d.wave_attack_delay_boost) - 1) * 100, 2) : 0;
      const waveSpeedPct = d.wave_walk_speed_boost ? roundFloat((Number(d.wave_walk_speed_boost) - 1) * 100, 2) : 0;

      const expMult = roundFloat(d.exp_multiplier, 2);
      const enemyTroopMult = roundFloat(d.enemy_troop_multiplier, 2);

      const tier = rank <= 8 ? 'Standard Difficulty' : rank === 9 ? 'King Difficulty' : rank <= 17 ? 'King Ascensions' : 'King IX Ascensions';
      const desc = `Difficulty rank ${rank}: ${expMult}x XP gain, ${enemyTroopMult === 0 ? 'baseline' : `${enemyTroopMult}x extra`} enemy squad scaling, +${waveHpPct}% enemy HP & +${waveDmgPct}% enemy damage per wave.`;

      classificationRecords.push({ domain: 'difficulties', sourceId: d.difficulty_id, disposition: 'public', board: 'difficulties', slug });

      return {
        ...makeEntityBase('difficulties', slug, name, {
          description: desc,
          category: tier,
          family: 'Difficulty',
          stats: {
            rank,
            xpMultiplier: expMult,
            enemyTroopMultiplier: enemyTroopMult,
            waveHpPercent: waveHpPct,
            waveDamagePercent: waveDmgPct,
            waveAttackDelayPercent: waveDelayDeltaPct,
            waveMoveSpeedPercent: waveSpeedPct,
          },
        }),
        blessingsDisabled: Boolean(d.disable_cataclysm),
      };
    });

  // Build Achievements board (13)
  const usedAchSlugs = new Set();
  const achievementEntities = [...achievements]
    .sort((a, b) => Number(a.achievement_order) - Number(b.achievement_order))
    .map((a) => {
      const slug = allocateUniqueSlug(a.name_en, usedAchSlugs);
      classificationRecords.push({ domain: 'achievements', sourceId: a.steam_achievement_id, disposition: 'public', board: 'achievements', slug });
      return {
        ...makeEntityBase('achievements', slug, a.name_en, {
          description: cleanMultilineText(a.desc_en),
          category: 'Achievement',
          family: 'Progression',
          stats: {
            order: intOrNull(a.achievement_order),
          },
        }),
      };
    });

  // Defer DEMO wave options, track Standard WaveOptions + Calendar + XP in systems board
  for (const w of waveOptions) {
    if (w.wave_options_id !== 'WaveOptions') {
      deferredBuckets.demoConfigs.push({
        sourceId: w.wave_options_id,
        victoryWave: intOrNull(w.victory_wave),
        canBuyPerks: Boolean(w.can_buy_perks),
        reason: 'demo_build_configuration',
      });
      classificationRecords.push({ domain: 'wave_options', sourceId: w.wave_options_id, disposition: 'deferred', bucket: 'demoConfigs' });
    } else {
      classificationRecords.push({ domain: 'wave_options', sourceId: w.wave_options_id, disposition: 'public', board: 'systems' });
    }
  }

  // Scan I2 unreferenced entity-like terms (future/cut content clues) for deferred review
  const referencedKeys = new Set();
  for (const r of [...cards, ...perks, ...policies, ...kings, ...cataclysms, ...merchantStores, ...difficulties, ...achievements]) {
    for (const field of ['name_key', 'desc_key', 'desc2_key', 'unlock_key', 'lore_key']) {
      if (r[field]) referencedKeys.add(r[field]);
    }
  }
  const i2ByTerm = new Map(i2Terms.map((x) => [x.term, x]));
  for (const row of i2Terms) {
    const key = row.term;
    if (!key || referencedKeys.has(key)) continue;
    if (/^(Troop_|Building_|Spell_|Policy_|Blessing_)/.test(key) && !/_(?:Desc2?|AfterUse)$|^Blessing_(Title|Continue)$/i.test(key)) {
      const descRow = i2ByTerm.get(`${key}_Desc`) || i2ByTerm.get(`${key}_desc`);
      deferredBuckets.unreferencedI2Terms.push({
        termKey: key,
        nameEn: row.en || null,
        descEn: descRow?.en ? cleanMultilineText(descRow.en) : null,
        reason: 'i2_localization_without_scriptable_asset',
      });
    }
  }

  // Build Systems board (Calendar events, Stat Caps, Speeds, Economy, Endless Mode, Kingdom XP)
  const calNameMap = {
    Normal: 'Battle Year',
    Store: 'Merchant Visit',
    Policy: 'Royal Council',
    Diplomat: 'Diplomat',
    Disaster: 'Prophet / Blessing',
    Construction: 'Land Expansion',
    Victory: 'Final Boss (Victory Year)',
    Caos: 'Chaos / Endless Mode',
  };

  const systemEntities = [
    makeEntityBase('systems', 'combat-and-stat-caps', 'Combat & Stat Caps', {
      description: 'Global runtime ceilings enforced during battles and Endless runs.',
      category: 'Combat Rules',
      family: 'Core Rules',
      stats: {
        maxAlliedUnits: intOrNull(standardWaveOptions.max_units),
        allyHpCap: roundFloat(standardWaveOptions.hp_cap, 0),
        allyDamageCap: roundFloat(standardWaveOptions.strength_cap, 0),
        troopHitsPerSecondCap: roundFloat(standardWaveOptions.hits_per_second_cap, 1),
        towerHitsPerSecondCap: roundFloat(standardWaveOptions.towers_hits_per_second_cap, 1),
        walkSpeedCap: roundFloat(standardWaveOptions.walk_speed_cap, 1),
        critChanceCapPercent: roundFloat(Number(standardWaveOptions.crit_chance_cap) * 100, 1),
        critMultiplierCap: roundFloat(standardWaveOptions.crit_multiplier_cap, 1),
      },
    }),
    makeEntityBase('systems', 'status-and-plot-caps', 'Status & Plot Limits', {
      description: 'Maximum stack and deployable counts across spells, traits, and battlefield entities.',
      category: 'Combat Rules',
      family: 'Core Rules',
      stats: {
        staticCap: intOrNull(standardWaveOptions.static_cap),
        steelCoatCap: intOrNull(standardWaveOptions.steel_coat_cap),
        carnageCap: intOrNull(standardWaveOptions.explosion_cap),
        combustionCap: intOrNull(standardWaveOptions.combustion_cap),
        venomCap: intOrNull(standardWaveOptions.venom_cap),
        midasTouchCap: intOrNull(standardWaveOptions.midas_touch_cap),
        trapsCap: intOrNull(standardWaveOptions.traps_cap),
        sporelingsCap: intOrNull(standardWaveOptions.sporelings_cap),
        libraryCopyCap: intOrNull(standardWaveOptions.library_count_cap),
      },
    }),
    makeEntityBase('systems', 'kingdom-economy-and-speeds', 'Economy, Rarity Weights & Speeds', {
      description: 'Baseline yearly income, discard pit value, shop reroll rates, card rarity weights, and battle speed multipliers.',
      category: 'Economy & Pacing',
      family: 'Core Rules',
      stats: {
        goldPerYear: intOrNull(standardWaveOptions.currency_per_wave),
        pitDiscardGold: intOrNull(standardWaveOptions.pit_currency),
        diplomatGold: intOrNull(standardWaveOptions.diplomat_price),
        normalSpeedMultiplier: roundFloat(standardWaveOptions.normal_speed, 2),
        fastSpeedMultiplier: roundFloat(standardWaveOptions.fast_speed, 2),
        superFastSpeedMultiplier: roundFloat(standardWaveOptions.super_fast_speed, 2),
      },
    }),
    makeEntityBase('systems', 'campaign-calendar-timeline', 'Campaign Calendar & Year Schedule', {
      description: 'Fixed year timeline from Year 1 through Year 33 Victory, plus the repeating 11-year Endless Chaos cycle.',
      category: 'Progression Timeline',
      family: 'Core Rules',
      stats: {
        victoryYear: intOrNull(standardWaveOptions.victory_wave),
        prophetYear: intOrNull(standardWaveOptions.prophet_wave),
        blessingYear: intOrNull(standardWaveOptions.cataclysm_wave),
        warDiplomatYear: intOrNull(standardWaveOptions.war_diplomat_wave),
        peaceDiplomatYear: intOrNull(standardWaveOptions.peace_diplomat_wave),
        endlessCycleYears: intOrNull(standardWaveOptions.endless_cycle),
      },
    }),
    makeEntityBase('systems', 'endless-chaos-scaling', 'Endless Chaos Scaling', {
      description: `Every year in Endless Mode (beyond Year ${standardWaveOptions.victory_wave}), enemies gain compounded HP, attack damage, and attack speed.`,
      category: 'Endless Mode',
      family: 'Core Rules',
      stats: {
        enemyHpMultiplierPerYear: roundFloat(standardWaveOptions.endless_gain.HPBoost, 2),
        enemyDamageMultiplierPerYear: roundFloat(standardWaveOptions.endless_gain.AttackStrengthBoost, 2),
        enemyAttackDelayMultiplierPerYear: roundFloat(standardWaveOptions.endless_gain.AttackDelayBoost, 2),
        enemyMoveSpeedPercentPerYear: roundFloat((Number(standardWaveOptions.endless_gain.WalkSpeedBoost) - 1) * 100, 3),
        endlessWarDiplomatOffset: intOrNull(standardWaveOptions.endless_war_diplomacy_wave),
        endlessPolicyOffset: intOrNull(standardWaveOptions.endless_policy_wave),
        endlessMerchantOffset: intOrNull(standardWaveOptions.endless_merchant_wave),
        endlessPeaceDiplomatOffset: intOrNull(standardWaveOptions.endless_peace_diplomacy_wave),
      },
    }),
    makeEntityBase('systems', 'king-xp-progression', 'King XP Progression (Levels 1–9)', {
      description: 'Meta-progression experience thresholds required per King level to unlock Perk points.',
      category: 'Meta Progression',
      family: 'Core Rules',
      stats: {
        maxTrackedLevel: xpLevels.length,
        totalCumulativeXp: intOrNull(xpLevels[xpLevels.length - 1]?.derived_cumulative_xp),
      },
    }),
  ];

  // Attach clean schedule / table breakdowns onto relevant system entities
  systemEntities[2].rarityWeights = (standardWaveOptions.rarity_chances || []).map((rc) => ({
    rarity: rc.rarity,
    weight: rc.chance,
  }));
  systemEntities[3].calendarEvents = calendarOptions.map((ce) => ({
    event: calNameMap[ce.calendar_event_id] || ce.calendar_event_id,
    years: ce.scheduled_waves || [],
    note: ce.schedule_note,
  }));
  systemEntities[3].eventYears = {
    royalCouncil: standardWaveOptions.policy_choosing_waves,
    merchant: standardWaveOptions.merchant_waves,
    landExpansion: standardWaveOptions.construction_waves,
    prophet: standardWaveOptions.prophet_wave,
    blessing: standardWaveOptions.cataclysm_wave,
    warDiplomat: standardWaveOptions.war_diplomat_wave,
    peaceDiplomat: standardWaveOptions.peace_diplomat_wave,
    victory: standardWaveOptions.victory_wave,
  };
  systemEntities[5].xpTable = xpLevels.map((x) => ({
    level: intOrNull(x.level),
    xpToComplete: intOrNull(x.xp_to_complete),
    cumulativeXp: intOrNull(x.derived_cumulative_xp),
  }));

  // Assemble Boards
  const boardsData = {
    cards: makeBoard('cards', 'Cards', {
      hp: 'HP',
      kingdomLives: 'Kingdom Lives',
      damage: 'Damage',
      hitsPerSecond: 'Hits / Sec',
      dps: 'DPS',
      moveSpeed: 'Move Speed',
      unitCount: 'Squad Size',
      critChancePercent: 'Crit Chance %',
      critMultiplier: 'Crit Multiplier',
      attackRange: 'Attack Range',
      maxLevel: 'Max Level',
    }, cardEntities),
    kings: makeBoard('kings', 'Kings', {
      deckCardCount: 'Deck Cards',
      startingCardsCount: 'Starting Cards',
      bossHp: 'Boss HP',
      bossDamage: 'Boss Damage',
    }, kingEntities),
    perks: makeBoard('perks', 'Perks', {
      maxRank: 'Max Rank',
    }, perkEntities),
    decrees: makeBoard('decrees', 'Royal Decrees', {
      maxTakes: 'Max Picks',
    }, decreeEntities),
    prophecies: makeBoard('prophecies', 'Prophecies & Blessings', {
      triggerYear: 'Prophecy Year',
      targetPlots: 'Target Plots',
    }, prophecyEntities),
    merchants: makeBoard('merchants', 'Merchant Shops', {
      cardsOffered: 'Cards Offered',
      baseCardCost: 'Initial Card Cost',
      costStepPerBuy: 'Cost Step / Buy',
      baseRerollCost: 'Initial Reroll Cost',
      rerollCostStep: 'Reroll Step',
      specialChancePercent: 'Special Chance %',
      poolSize: 'Pool Size',
    }, merchantEntities),
    difficulties: makeBoard('difficulties', 'Difficulty Ranks', {
      rank: 'Rank',
      xpMultiplier: 'XP Multiplier',
      enemyTroopMultiplier: 'Enemy Squad Scale',
      waveHpPercent: 'Wave Enemy HP %',
      waveDamagePercent: 'Wave Enemy Damage %',
      waveAttackDelayPercent: 'Wave Attack Delay Δ%',
      waveMoveSpeedPercent: 'Wave Move Speed %',
    }, difficultyEntities),
    achievements: makeBoard('achievements', 'Achievements', {
      order: 'Order',
    }, achievementEntities),
    systems: makeBoard('systems', 'Core Game Systems', {
      maxAlliedUnits: 'Max Allied Units',
      allyHpCap: 'Ally HP Cap',
      allyDamageCap: 'Ally Damage Cap',
      troopHitsPerSecondCap: 'Troop Hits/Sec Cap',
      towerHitsPerSecondCap: 'Tower Hits/Sec Cap',
      walkSpeedCap: 'Move Speed Cap',
      critChanceCapPercent: 'Crit Chance Cap %',
      critMultiplierCap: 'Crit Multiplier Cap',
      staticCap: 'Static Cap',
      steelCoatCap: 'Steel Coat Cap',
      carnageCap: 'Carnage Cap',
      combustionCap: 'Combustion Cap',
      venomCap: 'Venom Cap',
      midasTouchCap: 'Midas Touch Cap',
      trapsCap: 'Traps Cap',
      sporelingsCap: 'Sporelings Cap',
      libraryCopyCap: 'Library Copy Cap',
      goldPerYear: 'Gold / Year',
      pitDiscardGold: 'Discard Pit Gold',
      diplomatGold: 'Diplomat Tribute Gold',
      normalSpeedMultiplier: '1x Speed',
      fastSpeedMultiplier: 'Fast Speed',
      superFastSpeedMultiplier: 'Super Fast Speed',
      victoryYear: 'Victory Year',
      prophetYear: 'Prophet Year',
      blessingYear: 'Blessing Year',
      warDiplomatYear: 'War Diplomat Year',
      peaceDiplomatYear: 'Peace Diplomat Year',
      endlessCycleYears: 'Endless Cycle (Years)',
      enemyHpMultiplierPerYear: 'Endless HP Mult/Year',
      enemyDamageMultiplierPerYear: 'Endless Dmg Mult/Year',
      enemyAttackDelayMultiplierPerYear: 'Endless Delay Mult/Year',
      enemyMoveSpeedPercentPerYear: 'Endless Speed +%/Year',
      endlessWarDiplomatOffset: 'Endless War Year Offset',
      endlessPolicyOffset: 'Endless Council Offset',
      endlessMerchantOffset: 'Endless Merchant Offset',
      endlessPeaceDiplomatOffset: 'Endless Peace Offset',
      maxTrackedLevel: 'Tracked Levels',
      totalCumulativeXp: 'Total Cumulative XP',
    }, systemEntities),
  };

  const boardOrder = [
    'cards',
    'kings',
    'perks',
    'decrees',
    'prophecies',
    'merchants',
    'difficulties',
    'achievements',
    'systems',
  ];

  const indexPayload = {
    game: GAME_ID,
    version: DATASET_VERSION,
    gameVersion: GAME_VERSION,
    verifiedAt: VERIFIED_AT,
    total: boardOrder.reduce((acc, kind) => acc + boardsData[kind].count, 0),
    boards: boardOrder.map((kind) => ({
      kind,
      label: boardsData[kind].label,
      count: boardsData[kind].count,
      href: `/games/${GAME_ID}/${kind}`,
      file: `${GAME_ID}-${kind}-${DATASET_VERSION}.json`,
    })),
  };

  // Validate strict public cleanliness invariants before writing
  const issues = validatePublicOutputs(indexPayload, boardsData);
  if (issues.length > 0) {
    throw new Error(`Public output validation failed (${issues.length}):\n${issues.slice(0, 20).join('\n')}`);
  }

  // Write public outputs (and remove deprecated standalone enemies/summons JSON under Strategy A)
  writeJson(path.join(PUBLIC_OUT_DIR, `${GAME_ID}-index-${DATASET_VERSION}.json`), indexPayload);
  for (const kind of boardOrder) {
    writeJson(path.join(PUBLIC_OUT_DIR, `${GAME_ID}-${kind}-${DATASET_VERSION}.json`), boardsData[kind]);
  }
  for (const retiredKind of ['summons', 'enemies']) {
    const retiredPath = path.join(PUBLIC_OUT_DIR, `${GAME_ID}-${retiredKind}-${DATASET_VERSION}.json`);
    if (fs.existsSync(retiredPath)) {
      fs.unlinkSync(retiredPath);
    }
  }

  // Write internal provenance & classification manifests
  const tierMap = {
    game: GAME_ID,
    version: DATASET_VERSION,
    gameVersion: GAME_VERSION,
    verifiedAt: VERIFIED_AT,
    policy: 'Strategy A: playable wiki boards public (9 boards); summons embedded inline in cards/decrees; bosses embedded inline in kings; standalone enemy/summon lists and unimplemented items archived internally.',
    tiers: {
      tierA_playerWikiBoards: ['cards', 'kings', 'perks', 'decrees', 'prophecies', 'merchants', 'difficulties', 'achievements', 'systems'],
      tierB_embeddedInPublicCardsAndKings: {
        summonsEmbeddedCount: summonEntities.length,
        enemiesArchivedCount: enemyEntities.length,
      },
      tierC_deferredArchived: Object.fromEntries(
        Object.entries(deferredBuckets).map(([k, v]) => [k, v.length]),
      ),
    },
  };

  const unresolved = {
    game: GAME_ID,
    verifiedAt: VERIFIED_AT,
    gameVersionStatus: {
      value: GAME_VERSION,
      unityVersion: '6000.0.40f1',
      reason: 'Confirmed game version 0.7.22 supplied by user; source package metadata records Unity 6000.0.40f1.',
    },
    iconsStatus: {
      exportedSourceSprites: iconManifestRows.length,
      plannedWebIcons: iconPlan.length,
      cardIconSpec: '63x49 (63x48 Blacksmith) lossless crisp pixel WebP',
    },
    deferredDisplayPolicy: {
      strategy: 'Strategy A (no public /enemies or /summons list pages; summon stats embedded in cards/decrees, boss stats embedded in kings)',
      unimplementedKings: deferredBuckets.unimplementedKings.map((x) => x.sourceId),
      legacyAndDuplicateCards: deferredBuckets.legacyAndDuplicateCards.map((x) => x.sourceId),
      unusedTokens: deferredBuckets.unusedTokens.map((x) => x.sourceId),
      deprecatedPerks: deferredBuckets.deprecatedPerks.map((x) => x.sourceId),
      unusedOrUnlocalizedDecrees: deferredBuckets.unusedOrUnlocalizedDecrees.map((x) => x.sourceId),
      legacyCataclysms: deferredBuckets.legacyCataclysms.map((x) => x.sourceId),
      inactiveStores: deferredBuckets.inactiveStores.map((x) => x.sourceId),
      demoWaveOptions: deferredBuckets.demoConfigs.map((x) => x.sourceId),
      unreferencedI2TermsCount: deferredBuckets.unreferencedI2Terms.length,
    },
    gapsSummary: gapsReport?.summary || null,
    sourceValidation: validationReport || null,
  };

  writeJson(path.join(INTERNAL_OUT_DIR, 'tier-map.json'), tierMap);
  writeJson(path.join(INTERNAL_OUT_DIR, 'unresolved.json'), unresolved);
  writeJson(path.join(INTERNAL_OUT_DIR, 'deferred-items.internal.json'), deferredBuckets);
  writeJson(path.join(INTERNAL_OUT_DIR, 'stat-overrides-audit.internal.json'), statOverrideAudits);
  writeJson(path.join(INTERNAL_OUT_DIR, 'strategy-a-battle-refs.internal.json'), {
    game: GAME_ID,
    version: DATASET_VERSION,
    verifiedAt: VERIFIED_AT,
    summons: summonEntities,
    enemies: enemyEntities,
  });
  writeJson(path.join(INTERNAL_OUT_DIR, 'icon-plan.internal.json'), {
    game: GAME_ID,
    verifiedAt: VERIFIED_AT,
    count: iconPlan.length,
    items: iconPlan,
  });
  writeJson(path.join(INTERNAL_OUT_DIR, 'classification-manifest.internal.json'), {
    game: GAME_ID,
    version: DATASET_VERSION,
    verifiedAt: VERIFIED_AT,
    sourceRoot,
    counts: {
      cardsTotal: cards.length,
      cardsPublicPlayable: cardEntities.length,
      cardsPublicSummons: summonEntities.length,
      cardsPublicEnemies: enemyEntities.length,
      cardsEncounterNpc: npcCardRows.length,
      cardsDeferred: deferredBuckets.legacyAndDuplicateCards.length + deferredBuckets.unusedTokens.length,
      kingsTotal: kings.length,
      kingsPlayable: kingEntities.length,
      kingsDeferred: deferredBuckets.unimplementedKings.length,
      perksTotal: perks.length,
      perksActive: perkEntities.length,
      perksDeferred: deferredBuckets.deprecatedPerks.length,
      decreesTotal: policies.length,
      decreesActive: decreeEntities.length,
      decreesDeferred: deferredBuckets.unusedOrUnlocalizedDecrees.length,
      propheciesTotal: cataclysms.length,
      propheciesActive: prophecyEntities.length,
      propheciesDeferred: deferredBuckets.legacyCataclysms.length,
      storesTotal: merchantStores.length,
      storesActive: merchantEntities.length,
      storesDeferred: deferredBuckets.inactiveStores.length,
      difficultiesTotal: difficultyEntities.length,
      achievementsTotal: achievementEntities.length,
      waveOptionsTotal: waveOptions.length,
    },
    records: classificationRecords,
  });

  // Write human-readable audit report
  const reportMd = buildMarkdownReport({
    indexPayload,
    cardEntities,
    summonEntities,
    enemyEntities,
    cards,
    npcCardRows,
    statOverrideAudits,
    deferredBuckets,
    iconPlan,
  });
  fs.mkdirSync(path.dirname(REPORT_PATH), { recursive: true });
  fs.writeFileSync(REPORT_PATH, reportMd, 'utf8');

  return { indexPayload, boardsData, deferredBuckets, statOverrideAudits };
}

function validatePublicOutputs(indexPayload, boardsData) {
  const issues = [];
  const allIds = new Set();

  function walkValue(val, keyPath, insideStatLabels = false) {
    if (val === null || val === undefined) return;
    if (typeof val === 'string') {
      if (/<color|<\/color>/i.test(val)) {
        issues.push(`Unity rich-text tag leaked at ${keyPath}: ${val}`);
      }
      if (/\{VAR\d+\}|\{KING|\{DIFFICULTY\}/i.test(val)) {
        issues.push(`Unresolved placeholder leaked at ${keyPath}: ${val}`);
      }
      if (/\d\.(?:\d*0{5,}\d+|\d*9{5,}\d+)/.test(val)) {
        issues.push(`Float32 noise string at ${keyPath}: ${val}`);
      }
      if (!insideStatLabels && /\b(?:asset_key|il2cpp_dump|0x[0-9a-f]{5,}|_Enemy|KingOf[A-Z]|No_King|All_Kings|Special_Card)\b/.test(val)) {
        issues.push(`Internal C# token leaked at ${keyPath}: ${val}`);
      }
      return;
    }
    if (typeof val === 'number') {
      if (!Number.isFinite(val)) {
        issues.push(`Non-finite number at ${keyPath}`);
      }
      const s = String(val);
      if (/\.(?:\d*0{5,}\d+|\d*9{5,}\d+)$/.test(s)) {
        issues.push(`Float32 precision drift number at ${keyPath}: ${s}`);
      }
      return;
    }
    if (Array.isArray(val)) {
      val.forEach((item, idx) => walkValue(item, `${keyPath}[${idx}]`, insideStatLabels));
      return;
    }
    if (typeof val === 'object') {
      for (const [k, v] of Object.entries(val)) {
        if (!insideStatLabels && (FORBIDDEN_PUBLIC_KEYS.has(k) || /^m_[A-Z]/.test(k))) {
          issues.push(`Forbidden internal JSON key '${k}' at ${keyPath}`);
        }
        walkValue(v, `${keyPath}.${k}`, insideStatLabels || k === 'statLabels');
      }
    }
  }

  for (const boardMeta of indexPayload.boards) {
    const board = boardsData[boardMeta.kind];
    if (!board) {
      issues.push(`Missing board data for ${boardMeta.kind}`);
      continue;
    }
    if (board.count !== board.entities.length) {
      issues.push(`Count mismatch in ${boardMeta.kind}: count=${board.count}, len=${board.entities.length}`);
    }
    const localSlugs = new Set();
    for (const entity of board.entities) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entity.slug)) {
        issues.push(`Invalid slug format '${entity.slug}' in ${boardMeta.kind}`);
      }
      if (localSlugs.has(entity.slug)) {
        issues.push(`Duplicate slug '${entity.slug}' in ${boardMeta.kind}`);
      }
      localSlugs.add(entity.slug);
      if (allIds.has(entity.id)) {
        issues.push(`Duplicate global entity id '${entity.id}'`);
      }
      allIds.add(entity.id);
      if (entity.id !== `${GAME_ID}:${boardMeta.kind}:${entity.slug}`) {
        issues.push(`Unexpected entity id format '${entity.id}'`);
      }
      if (entity.stats) {
        for (const [sk, sv] of Object.entries(entity.stats)) {
          if (typeof sv !== 'number' || !Number.isFinite(sv)) {
            issues.push(`Non-numeric stat '${sk}' in ${entity.id}: ${typeof sv} ${sv}`);
          }
          if (!(sk in board.statLabels)) {
            issues.push(`Stat key '${sk}' missing from statLabels in ${boardMeta.kind}`);
          }
        }
      }
    }
    walkValue(board, boardMeta.kind, false);
  }
  walkValue(indexPayload, 'index', false);
  return issues;
}

function buildMarkdownReport({
  indexPayload,
  cardEntities,
  summonEntities,
  enemyEntities,
  cards,
  npcCardRows,
  statOverrideAudits,
  deferredBuckets,
  iconPlan,
}) {
  const cardByCat = new Map();
  for (const c of cardEntities) {
    cardByCat.set(c.category, (cardByCat.get(c.category) || 0) + 1);
  }

  const lines = [
    '# 9 Kings 数据整理与分类构建报告',
    '',
    `> 生成时间：\`${VERIFIED_AT}\` ｜ 公共数据集 schema 版本：\`${DATASET_VERSION}\` ｜ 游戏版本号：\`${GAME_VERSION}\``,
    '',
    '## 1. 整理原则（零 raw JSON 泄漏 & 仅游戏实际数值 & 策略 A）',
    '',
    '1. **执行策略 A**：公共百科只开放 9 个核心板块（共 199 条实体），不单独开设 `/enemies` 与 `/summons` 列表页。召唤物（`Imp`、`Demon`、`Sporeling`、`Walls`、`Stronghold Tower`、`Frog`）实际战斗数值已内嵌至对应卡牌（`Cemetery`、`Demon\'s Altar`、`Mycelium`、`Wallmaker`、`Pagoda`、`Stronghold`）与法令（`Abracadabra`）；7 位可玩国王的最终 Boss 战斗数值已内嵌至对应 `Kings` 条目；其余敌方单位与未实装存根收归 `lib/9-kings/internal/` 内部归档。',
    '2. **主图标规范**：可玩卡牌主图采用 `63×49`（`Blacksmith` 为 `63×48`）卡面原图无损导出；国王同时配备 `50×50` 头像与 `115×171` 解锁卡图，特权（`29×36`）、法令（`29×30`）、预言（`36×36`）、商人（`115×171`）共规划 **' + iconPlan.length + '** 张 WebP 精灵图标，网页端按像素风 `image-rendering: pixelated` 渲染。',
    '3. **屏蔽未使用的模板数值与尾差**：基于 `il2cpp_dump.cs` 审计并剔除非战斗建筑克隆默认数值与 Unity `float32` 尾差，统一换算 `hitsPerSecond`、`%` 暴击与难度每波倍率。',
    '4. **分类分层保留**：未实装国王（`Nomads`、`Time`）、旧版废弃资源（`OLD*`/`zOLD*`/`zNOUSE*`）、Demo 配置及孤立本地化词条保留在 `lib/9-kings/internal/deferred-items.internal.json`，不污染前台页面。',
    '',
    '## 2. 公共数据集清单（`public/data/9-kings-*.json`）',
    '',
    '| 分类板块 | 文件名 | 条目数 | 说明 |',
    '| :--- | :--- | ---: | :--- |',
    ...indexPayload.boards.map((b) => `| **${b.label}** (\`${b.kind}\`) | \`${b.file}\` | ${b.count} | — |`),
    `| **合计** | \`9-kings-index-${DATASET_VERSION}.json\` | **${indexPayload.total}** | **${indexPayload.boards.length} 个独立分类文件** |`,
    '',
    '### 可玩卡牌细分（`cards` 共 67 张）',
    '',
    ...[...cardByCat.entries()].map(([cat, count]) => `- **${cat}**：${count} 张`),
    '',
    `> 注：原始 \`cards.csv\` 共 ${cards.length} 行 = 67 张可玩卡牌 + ${summonEntities.length} 个召唤实体（策略 A 已内嵌至卡牌/法令，原数据归档于 \`strategy-a-battle-refs.internal.json\`） + ${enemyEntities.length} 个敌方单位/Boss（Boss 数值已内嵌至 \`kings\`，完整敌方清单归档于 \`strategy-a-battle-refs.internal.json\`） + ${npcCardRows.length} 个遭遇 NPC（\`Merchant\` / \`Diplomat\`） + ${deferredBuckets.legacyAndDuplicateCards.length + deferredBuckets.unusedTokens.length} 个废弃/重复/未启用 token。`,
    '',
    '## 3. 内部模板值屏蔽与修正审计',
    '',
    `- 已执行并记录数值屏蔽 / 口径修正共 **${statOverrideAudits.length}** 项（详单见 \`lib/9-kings/internal/stat-overrides-audit.internal.json\`）。`,
    `- \`Quarry\` 序列化残留参数 \`m_CostPerLevel: 9\`、\`Policy.Bounty\` 误命名字段 \`m_GoldPerEnemyDeath\` 等内部参数均已拦截，仅保留游戏真实生效文本与数值。`,
    '',
    '## 4. 暂缓 / 待后续决定的归档项（`lib/9-kings/internal/deferred-items.internal.json`）',
    '',
    '| 归档类别 | 数量 | 内容摘要 |',
    '| :--- | ---: | :--- |',
    `| 未实装国王存根 | ${deferredBuckets.unimplementedKings.length} | ${deferredBuckets.unimplementedKings.map((x) => `\`${x.sourceId}\``).join(' · ')} |`,
    `| 旧版 / 重复卡牌 | ${deferredBuckets.legacyAndDuplicateCards.length} | ${deferredBuckets.legacyAndDuplicateCards.map((x) => `\`${x.sourceId}\``).join(' · ')} |`,
    `| 未启用 / 无文本 Token | ${deferredBuckets.unusedTokens.length} | ${deferredBuckets.unusedTokens.map((x) => `\`${x.sourceId}\``).join(' · ')} |`,
    `| 废弃特权 (\`zOLD*\`) | ${deferredBuckets.deprecatedPerks.length} | ${deferredBuckets.deprecatedPerks.map((x) => `\`${x.sourceId}\``).join(' · ')} |`,
    `| 废弃 / 无文本法令 | ${deferredBuckets.unusedOrUnlocalizedDecrees.length} | ${deferredBuckets.unusedOrUnlocalizedDecrees.map((x) => `\`${x.sourceId}\``).join(' · ')} |`,
    `| 旧版灾祸存根 | ${deferredBuckets.legacyCataclysms.length} | ${deferredBuckets.legacyCataclysms.map((x) => `\`${x.sourceId}\``).join(' · ')} |`,
    `| 未启用商店存根 | ${deferredBuckets.inactiveStores.length} | ${deferredBuckets.inactiveStores.map((x) => `\`${x.sourceId}\``).join(' · ')} |`,
    `| Demo 波次配置 | ${deferredBuckets.demoConfigs.length} | ${deferredBuckets.demoConfigs.map((x) => `\`${x.sourceId}\``).join(' · ')} |`,
    `| 孤立 I2 未实装词条 | ${deferredBuckets.unreferencedI2Terms.length} | ${deferredBuckets.unreferencedI2Terms.slice(0, 6).map((x) => `\`${x.nameEn || x.termKey}\``).join(' · ')}${deferredBuckets.unreferencedI2Terms.length > 6 ? ' 等' : ''} |`,
    '',
    '## 5. 已确认决策记录',
    '',
    `1. **游戏版本号**：已确认并写入 \`${GAME_VERSION}\`。`,
    '2. **图标切图与资源规范**：立绘卡图按 `63×49`（`Blacksmith` `63×48`）无损 WebP 导出，网页按像素风格 `image-rendering: pixelated` 展示。',
    '3. **敌方/未实装条目展示策略**：已按策略 A 收口为 9 个公共板块（199 条实体），召唤物与 Boss 数值内嵌至卡牌/国王详情页。',
    '',
  ];
  return lines.join('\n');
}

const args = parseArgs(process.argv);
const summary = buildDataset(args);
console.log(
  `Built 9-kings dataset (${summary.indexPayload.total} public entities across ${summary.indexPayload.boards.length} boards, ${summary.statOverrideAudits.length} template/UI overrides audited).`,
);
