#!/usr/bin/env node
/**
 * 抽取「系统规则」常量：一天的时长、教徒寿命、布道/仪式冷却。
 * 输入是已反编译的 Assembly-CSharp.decompiled.cs（只读），输出两层：
 *   lib/cult-of-the-lamb/internal/systems.internal.json   带 行号 + 代码片段 证据
 *   public/data/cult-of-the-lamb-systems-1.0.0.json       对外，不含源码痕迹
 *
 * 任何锚点找不到 / 数字对不上 → 直接非零退出，不出半成品。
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
const SOURCE_FILE = path.join(SRC, 'work', 'Assembly-CSharp.decompiled.cs');
const DIFFICULTY_FILE = path.join(SRC, 'data', 'difficulty.json');

const VERSION = '1.0.0';
const GAME = 'cult-of-the-lamb';
const GAME_VERSION = '1.5.26.1059';

if (!fs.existsSync(SOURCE_FILE)) {
  console.error(`找不到反编译源码：${SOURCE_FILE}`);
  process.exit(1);
}

const source = fs.readFileSync(SOURCE_FILE, 'utf8');
const lineOf = (index) => source.slice(0, index).split('\n').length;
const snippetOf = (index, length = 120) => source.slice(index, index + length).split('\n')[0].trim();

const evidence = [];
const record = (field, index, note) => {
  evidence.push({
    field,
    file: 'work/Assembly-CSharp.decompiled.cs',
    line: lineOf(index),
    snippet: snippetOf(index, 160),
    ...(note ? { note } : {}),
  });
};

function sliceBody(startMarker, label, maxLength = 4000) {
  const start = source.indexOf(startMarker);
  if (start === -1) throw new Error(`抽取失败：找不到 ${label}`);
  return { start, body: source.slice(start, start + maxLength) };
}

// ---------------------------------------------------------------- 时间

const dayLen = sliceBody('GetCurrentDayLength()', 'TimeManager.GetCurrentDayLength');
const dayReturns = [...dayLen.body.matchAll(/return (\d+);/g)].map((m) => Number(m[1]));
if (dayReturns.length < 2) throw new Error(`GetCurrentDayLength 应该有两个 return，实际 ${dayReturns.length}`);
const [gameMinutesPerDay, gameMinutesPerLongNight] = dayReturns;
record('time.gameMinutesPerDay', dayLen.start + dayLen.body.indexOf(`return ${gameMinutesPerDay};`));
record(
  'time.gameMinutesPerLongNight',
  dayLen.start + dayLen.body.indexOf(`return ${gameMinutesPerLongNight};`),
);

const phaseBody = sliceBody('TimeRemainingInCurrentPhase()', 'TimeManager.TimeRemainingInCurrentPhase');
const phaseMatch = /\(float\)\((\d+) \* \(int\)\(CurrentPhase \+ 1\)\)/.exec(phaseBody.body);
if (!phaseMatch) throw new Error('抽不到 phase 长度');
const gameMinutesPerPhase = Number(phaseMatch[1]);
record('time.gameMinutesPerPhase', phaseBody.start + phaseBody.body.indexOf(phaseMatch[0]));

// 时间缩放表达式只有一处：Time.deltaTime * SimulationSpeed / 480f * 1200f
const scaleIndex = source.indexOf('Time.deltaTime * SimulationSpeed');
if (scaleIndex === -1) throw new Error('找不到时间缩放表达式（Time.deltaTime * SimulationSpeed ...）');
const simMatch = /SimulationSpeed\s*\/\s*(\d+)f\s*\*\s*(\d+)f/.exec(
  source.slice(scaleIndex, scaleIndex + 120),
);
if (!simMatch) throw new Error('时间缩放表达式的除数/乘数变了，不是 /480f * 1200f 形状');
const simDivisor = Number(simMatch[1]);
const simMultiplier = Number(simMatch[2]);
record('time.gameMinutesPerRealSecond', scaleIndex + simMatch.index, `${simMultiplier}/${simDivisor}`);

const gameMinutesPerRealSecond = simMultiplier / simDivisor;
const phasesPerDay = gameMinutesPerDay / gameMinutesPerPhase;
if (!Number.isInteger(phasesPerDay)) throw new Error(`phasesPerDay 不是整数：${phasesPerDay}`);
if (gameMinutesPerLongNight < gameMinutesPerDay) throw new Error('长夜时长反而比正常日短，锚点可能错了');

const real = (minutes) => Math.round((minutes / gameMinutesPerRealSecond) * 10) / 10;

// ---------------------------------------------------------------- 寿命

const ageJoin = sliceBody('villager_Info.Age = ', '入教年龄随机', 200);
const ageJoinMatch = /Random\.Range\((\d+), (\d+)\)/.exec(ageJoin.body);
if (!ageJoinMatch) throw new Error('抽不到入教年龄 Random.Range');
const ageAtJoinMin = Number(ageJoinMatch[1]);
const ageAtJoinMax = Number(ageJoinMatch[2]);
record('lifespan.ageAtJoin', ageJoin.start + ageJoin.body.indexOf(ageJoinMatch[0]));

const lifeExp = sliceBody('Info.LifeExpectancy = Info.Age + ', '寿命随机', 200);
const lifeExpMatch = /Random\.Range\((\d+), (\d+)\)/.exec(lifeExp.body);
if (!lifeExpMatch) throw new Error('抽不到寿命 Random.Range');
const lifespanDaysMin = Number(lifeExpMatch[1]);
const lifespanDaysMax = Number(lifeExpMatch[2]);
record('lifespan.daysAfterJoin', lifeExp.start + lifeExp.body.indexOf(lifeExpMatch[0]));

const ageTick = sliceBody('if (Info.Age++ >= Info.LifeExpectancy', '每日年龄递增与老死判定', 2000);
if (!ageTick.body.startsWith('if (Info.Age++ ')) throw new Error('年龄递增锚点变了');
record('lifespan.agePerDay', ageTick.start, '+1');

const gateMatch = /< (\d+)f \/ DifficultyManager\.GetTimeBetweenOldAgeMultiplier\(\)/.exec(ageTick.body);
if (!gateMatch) throw new Error('抽不到老死间隔（600f / 难度倍率）');
const oldAgeGateGameMinutes = Number(gateMatch[1]);
record('lifespan.oldAgeGateGameMinutes', ageTick.start + ageTick.body.indexOf(gateMatch[0]));

const immortalBlocksOldAge = /FollowerTrait\.TraitType\.Immortal/.test(ageTick.body);
if (!immortalBlocksOldAge) throw new Error('老死判定里没有 Immortal 特质判断，逻辑可能变了');
record('lifespan.immortalBlocksOldAge', ageTick.start + ageTick.body.indexOf('Immortal'));

const childMatch = /Thought\.Child && Info\.Age < (\d+)\)[\s\S]{0,80}Info\.Age \+= (\d+);/.exec(ageTick.body);
if (!childMatch) throw new Error('抽不到幼年期加速规则');
const childAgeingUntil = Number(childMatch[1]);
const childAgeingStep = Number(childMatch[2]);
record('lifespan.childAgeing', ageTick.start + ageTick.body.indexOf(childMatch[0]));

if (ageAtJoinMin >= ageAtJoinMax) throw new Error('入教年龄区间不合法');
if (lifespanDaysMin >= lifespanDaysMax) throw new Error('寿命区间不合法');

// ---------------------------------------------------------------- 冷却

const cooldownRaw = sliceBody('public static int CooldownDays(SermonRitualType type)', 'SermonsAndRituals.CooldownDays', 2000);
const cooldown = { start: cooldownRaw.start, body: cooldownRaw.body.slice(0, cooldownRaw.body.indexOf('};') + 2) };
const cooldownRows = [...cooldown.body.matchAll(/SermonRitualType\.([A-Z0-9_]+) => (\d+),/g)].map((m) => ({
  type: m[1],
  cooldownDays: Number(m[2]),
  index: cooldown.start + cooldown.body.indexOf(m[0]),
}));
const cooldownDefault = /_ => (\d+),/.exec(cooldown.body);
if (!cooldownDefault) throw new Error('CooldownDays 缺少默认分支（_ => 0）');
if (cooldownRows.length !== 6) throw new Error(`CooldownDays 应有 6 条显式分支，实际 ${cooldownRows.length}`);
for (const row of cooldownRows) record(`cooldowns.${row.type}`, row.index);

const devotionRaw = sliceBody('public static int CostDevotion(SermonRitualType type)', 'SermonsAndRituals.CostDevotion', 2000);
const devotion = { start: devotionRaw.start, body: devotionRaw.body.slice(0, devotionRaw.body.indexOf('};') + 2) };
const devotionRows = [...devotion.body.matchAll(/SermonRitualType\.([A-Z0-9_]+) => (\d+),/g)].map((m) => ({
  type: m[1],
  cost: Number(m[2]),
  index: devotion.start + devotion.body.indexOf(m[0]),
}));
for (const row of devotionRows) record(`costs.${row.type}`, row.index);

const SMALL_WORDS = new Set(['of', 'the', 'thy', 'and', 'to', 'in', 'on', 'for', 'a', 'an']);
const humanity = (enumName) => {
  const words = enumName.toLowerCase().split('_').filter(Boolean);
  return words
    .map((word, index) => {
      if (index > 0 && SMALL_WORDS.has(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
};

const costByType = new Map(devotionRows.map((row) => [row.type, row.cost]));
const cooldownTable = cooldownRows
  .map((row) => ({
    type: row.type,
    name: humanity(row.type),
    nameSource: 'derived',
    cooldownDays: row.cooldownDays,
    devotionCost: costByType.get(row.type) ?? null,
  }))
  .sort((a, b) => b.cooldownDays - a.cooldownDays || a.name.localeCompare(b.name));

// ---------------------------------------------------------------- 难度门槛

let difficultyGates = [];
if (fs.existsSync(DIFFICULTY_FILE)) {
  const rows = JSON.parse(fs.readFileSync(DIFFICULTY_FILE, 'utf8').replace(/^\uFEFF/, ''));
  // 游戏只有 4 个难度（Easy / Medium / Hard / Extra Hard）。
  // difficulty.json 的 16 行是 4 主难度 × 4 副难度的组合表，这里只取「无后缀」的那 4 个默认资产。
  const DEFAULT_IDS = ['Easy_Difficulty', 'Medium_Difficulty', 'Hard_Difficulty', 'Extra_Hard_Difficulty'];
  difficultyGates = rows
    .filter((row) => DEFAULT_IDS.includes(row.data_id))
    .map((row) => ({
      name: row.primary_difficulty_name === 'ExtraHard' ? 'Extra Hard' : row.primary_difficulty_name,
      id: row.data_id,
      multiplier: row.time_between_old_age_multiplier,
      gateGameMinutes: Math.round((oldAgeGateGameMinutes / row.time_between_old_age_multiplier) * 10) / 10,
    }))
    .sort((a, b) => a.multiplier - b.multiplier);
  if (difficultyGates.length !== 4) {
    throw new Error(`难度默认资产应命中 4 条，实际 ${difficultyGates.length}`);
  }
}

// ---------------------------------------------------------------- 输出

const publicData = {
  game: GAME,
  version: VERSION,
  gameVersion: GAME_VERSION,
  time: {
    gameMinutesPerDay,
    gameMinutesPerLongNight,
    phasesPerDay,
    gameMinutesPerPhase,
    gameMinutesPerRealSecond,
    realSecondsPerDay: real(gameMinutesPerDay),
    realSecondsPerLongNight: real(gameMinutesPerLongNight),
    realSecondsPerPhase: real(gameMinutesPerPhase),
  },
  lifespan: {
    ageAtJoinMin,
    ageAtJoinMax,
    daysAfterJoinMin: lifespanDaysMin,
    daysAfterJoinMax: lifespanDaysMax,
    agePerDay: 1,
    oldAgeGateGameMinutes,
    immortalBlocksOldAge,
    childAgeingUntil,
    childAgeingStep,
    realMinutesAfterJoinMin: Math.round((real(lifespanDaysMin * gameMinutesPerDay) / 60) * 10) / 10,
    realMinutesAfterJoinMax: Math.round((real(lifespanDaysMax * gameMinutesPerDay) / 60) * 10) / 10,
    difficultyGates,
  },
};

const internalData = {
  version: VERSION,
  gameVersion: GAME_VERSION,
  source: 'work/Assembly-CSharp.decompiled.cs',
  extractedAt: new Date().toISOString().slice(0, 10),
  evidence,
  devotions: devotionRows.map(({ type, cost }) => ({ type, cost })),
  // 冷却表不完整（只有 6 个 sermon 有值），暂不对外发布，只留证据备查
  cooldowns: {
    defaultCooldownDays: Number(cooldownDefault[1]),
    rows: cooldownTable,
  },
};

const write = (file, value) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
};

write(path.join(REPO, 'public', 'data', `${GAME}-systems-${VERSION}.json`), publicData);
write(path.join(REPO, 'lib', GAME, 'internal', 'systems.internal.json'), internalData);

console.log('时间：');
console.log(`  一天 ${gameMinutesPerDay} 游戏分钟 = ${publicData.time.realSecondsPerDay} 现实秒`);
console.log(`  长夜 ${gameMinutesPerLongNight} = ${publicData.time.realSecondsPerLongNight} 秒；每段 ${gameMinutesPerPhase} 分钟 = ${publicData.time.realSecondsPerPhase} 秒`);
console.log('寿命：');
console.log(`  入教 ${ageAtJoinMin}-${ageAtJoinMax} 岁，之后活 ${lifespanDaysMin}-${lifespanDaysMax} 天（${publicData.lifespan.realMinutesAfterJoinMin}-${publicData.lifespan.realMinutesAfterJoinMax} 现实分钟）`);
console.log(`  老死门槛 ${oldAgeGateGameMinutes} 游戏分钟 / 难度倍率；难度档 ${difficultyGates.length} 条`);
console.log('冷却：');
for (const row of cooldownTable) console.log(`  ${row.name.padEnd(30)} ${row.cooldownDays} 天  奉献 ${row.devotionCost}`);
console.log(`证据 ${evidence.length} 条 → lib/cult-of-the-lamb/internal/systems.internal.json`);
