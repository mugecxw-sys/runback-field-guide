#!/usr/bin/env node
/**
 * 数据校验：把 public/data 下的原始数据转成 Entity，并检查它们能不能安全地变成页面。
 *
 * 用法：npm run validate:data
 * 退出码：有 error → 1；只有 warning → 0。
 *
 * 规则来源：docs/framework-v1.md §4.3
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { adaptSephiriaItems, KNOWN_RARITIES } from '../lib/entities/adapters/sephiria-items.ts';
import { sephiriaCurrentGameVersion } from '../lib/sephiria-current-version.ts';
import {
  evaluateEntityIndexability,
  evaluateGameHubIndexability,
  evaluateKindIndexability,
  MIN_INDEXABLE_BODY_WORDS,
} from '../lib/seo-thresholds.ts';

/** 只有"当前版本"的数据文件会变成页面；更早的文件只留作对比，不参与发布。 */
const CURRENT_VERSION = { sephiria: sephiriaCurrentGameVersion };

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'public', 'data');
const publicDir = path.join(root, 'public');

const errors = [];
const warnings = [];
const fail = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

const lines = [];
const log = (s = '') => lines.push(s);

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** 目前只有 sephiria 物品有适配器；其他数据文件先跳过并提示。 */
const ADAPTERS = [
  { pattern: /^sephiria-items-([\d.]+)\.json$/, adapt: adaptSephiriaItems, label: 'Sephiria items' },
];

const files = fs
  .readdirSync(dataDir)
  .filter((f) => f.endsWith('.json'))
  .sort();

log('RUNBACK · data validation');
log('='.repeat(52));

let totalEntities = 0;
let publishedEntities = 0;
let handled = 0;

for (const fileName of files) {
  if (/^9-kings-.*\.json$/.test(fileName)) {
    continue;
  }
  const adapter = ADAPTERS.find((a) => a.pattern.test(fileName));
  if (!adapter) {
    log(`${fileName}  — skipped (no adapter yet)`);
    continue;
  }

  handled += 1;
  const raw = JSON.parse(fs.readFileSync(path.join(dataDir, fileName), 'utf8'));
  const entities = adapter.adapt(raw, fileName);
  totalEntities += entities.length;

  const fileVersion = adapter.pattern.exec(fileName)?.[1] ?? raw.version;
  const isCurrent = fileVersion === CURRENT_VERSION.sephiria;
  if (isCurrent) publishedEntities += entities.length;

  const rarity = new Map();
  const subtype = new Map();
  const ids = new Set();
  const slugs = new Set();
  let bond = 0;
  let iconOk = 0;
  let withDescription = 0;
  let withPrice = 0;
  let withSapphire = 0;
  let withCategories = 0;
  let withBody = 0;
  let withSources = 0;
  const categorySet = new Set();

  for (const e of entities) {
    if (!e.name || !e.name.trim()) fail(fileName, `empty name for slug "${e.slug}"`);
    if (!SLUG_RE.test(e.slug)) fail(fileName, `bad slug "${e.slug}" (must be lowercase words joined by hyphens)`);
    if (ids.has(e.id)) fail(fileName, `duplicate id ${e.id}`);
    ids.add(e.id);
    if (slugs.has(e.slug)) fail(fileName, `duplicate slug "${e.slug}"`);
    slugs.add(e.slug);

    rarity.set(e.rarity ?? '(none)', (rarity.get(e.rarity ?? '(none)') ?? 0) + 1);
    if (e.rarity && !KNOWN_RARITIES.includes(e.rarity)) {
      fail(fileName, `unknown rarity "${e.rarity}" on "${e.slug}"`);
    }

    subtype.set(e.subtype ?? '(none)', (subtype.get(e.subtype ?? '(none)') ?? 0) + 1);
    if (e.isBond) bond += 1;

    if (e.icon) {
      if (fs.existsSync(path.join(publicDir, e.icon.replace(/^\//, '')))) iconOk += 1;
      else fail(fileName, `icon missing on disk: ${e.icon} (${e.slug})`);
    } else {
      warn(fileName, `no icon: ${e.slug}`);
    }

    if (e.description && e.description.trim()) withDescription += 1;
    if (typeof e.stats.gold === 'number') withPrice += 1;
    else if (e.stats.gold != null) fail(fileName, `gold must be number|null on "${e.slug}"`);
    if (typeof e.stats.sapphire === 'number') withSapphire += 1;
    else if (e.stats.sapphire != null) fail(fileName, `sapphire must be number|null on "${e.slug}"`);

    if (e.categories && e.categories.length > 0) {
      withCategories += 1;
      for (const c of e.categories) categorySet.add(c);
    }
    if (e.body && e.body.trim()) withBody += 1;
    if (e.sources && e.sources.length > 0) withSources += 1;
  }

  const n = entities.length;
  const pct = (k) => `${k}/${n} (${n === 0 ? 0 : Math.round((k / n) * 100)}%)`;

  log(`${fileName}  — ${adapter.label}${isCurrent ? "" : "  (historical, not published)"}`);
  log(`  entities        ${n}`);
  log(`  rarity          ${[...rarity.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
  log(`  subtype         ${[...subtype.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
  log(`  bond items      ${bond}`);
  log(`  icons           ${pct(iconOk)}`);
  log(`  description     ${pct(withDescription)}`);
  log(`  gold price      ${pct(withPrice)}`);
  log(`  sapphire price  ${pct(withSapphire)}`);
  log(`  categories      ${categorySet.size} distinct · ${pct(withCategories)} tagged`);
  log(`  authored body   ${pct(withBody)}`);
  log(`  sources         ${pct(withSources)}`);

  if (!isCurrent) {
    log('');
    continue;
  }

  if (withDescription < n) warn(fileName, `${n - withDescription} entities have no description (thin-content risk)`);
  if (withBody === 0) warn(fileName, 'no authored body text yet — pages built from this file cannot be indexed yet (§5 threshold)');
  if (withSources === 0) warn(fileName, 'no "where it comes from" data yet — the highest-value section is empty');
  if (categorySet.size > 0 && withCategories < n) warn(fileName, `${n - withCategories} entities are uncategorised`);
  log('');
}

// Validate 9 Kings Strategy-A public boards per docs/framework-v1.md §4.3 & §5
const nineKingsIndexPath = path.join(dataDir, '9-kings-index-1.0.0.json');
if (fs.existsSync(nineKingsIndexPath)) {
  const nkIndex = JSON.parse(fs.readFileSync(nineKingsIndexPath, 'utf8'));
  const nkGlobalIds = new Set();
  let nkEntityCount = 0;
  let nkIndexableKinds = 0;
  let nkIndexableEntities = 0;

  for (const boardMeta of nkIndex.boards ?? []) {
    const fileName = boardMeta.file;
    const boardPath = path.join(dataDir, fileName);
    if (!fs.existsSync(boardPath)) {
      fail('9-kings-index-1.0.0.json', `missing board file ${fileName}`);
      continue;
    }
    handled += 1;
    const board = JSON.parse(fs.readFileSync(boardPath, 'utf8'));
    const entities = board.entities ?? [];
    totalEntities += entities.length;
    publishedEntities += entities.length;
    nkEntityCount += entities.length;

    if (board.count !== entities.length) {
      fail(fileName, `board.count (${board.count}) !== entities.length (${entities.length})`);
    }
    if (!board.gameVersion) {
      fail(fileName, 'missing required gameVersion field (§4.3 #4)');
    } else if (board.gameVersion === 'pending') {
      warn(fileName, 'gameVersion is "pending" (deferred official patch number)');
    }

    const localSlugs = new Set();
    let withDesc = 0;
    let withBodyCount = 0;
    let iconOk = 0;
    let iconExpected = 0;

    for (const entity of entities) {
      if (!entity.name || !String(entity.name).trim()) fail(fileName, `empty name for slug "${entity.slug}"`);
      if (!SLUG_RE.test(entity.slug)) fail(fileName, `bad slug "${entity.slug}"`);
      if (nkGlobalIds.has(entity.id)) fail(fileName, `duplicate global id ${entity.id}`);
      nkGlobalIds.add(entity.id);
      if (localSlugs.has(entity.slug)) fail(fileName, `duplicate slug "${entity.slug}"`);
      localSlugs.add(entity.slug);

      for (const [sk, sv] of Object.entries(entity.stats ?? {})) {
        if (typeof sv !== 'number' || !Number.isFinite(sv)) {
          fail(fileName, `stat "${sk}" must be a finite number on "${entity.slug}"`);
        }
      }

      for (const assetField of ['icon', 'previewCard']) {
        if (entity[assetField]) {
          iconExpected += 1;
          if (fs.existsSync(path.join(publicDir, String(entity[assetField]).replace(/^\//, '')))) {
            iconOk += 1;
          } else {
            fail(fileName, `missing ${assetField} on disk: ${entity[assetField]} (${entity.slug})`);
          }
        }
      }

      if (entity.description && String(entity.description).trim()) withDesc += 1;
      const entitySeo = evaluateEntityIndexability({ body: entity.body, kindCount: entities.length });
      if (entitySeo.indexable) {
        withBodyCount += 1;
        nkIndexableEntities += 1;
      }
    }

    const kindSeo = evaluateKindIndexability({ count: entities.length, entities });
    if (kindSeo.indexable) nkIndexableKinds += 1;
    else warn(fileName, `gated as noindex,follow (§5: ${kindSeo.reason})`);

    if (withDesc < entities.length) warn(fileName, `${entities.length - withDesc} entities lack description`);
    if (withBodyCount < entities.length) {
      warn(fileName, `${entities.length - withBodyCount}/${entities.length} entities lack >=${MIN_INDEXABLE_BODY_WORDS}-word authored body (§4.3 #5 — gated noindex)`);
    }

    log(`${fileName}  — 9 Kings (${board.label})`);
    log(`  entities        ${entities.length}`);
    log(`  icons           ${iconExpected === 0 ? 'n/a (text/crest board)' : `${iconOk}/${iconExpected}`}`);
    log(`  seo indexable   kind=${kindSeo.indexable ? 'YES' : 'noindex,follow'} · entities=${withBodyCount}/${entities.length}`);
    log('');
  }

  const hubSeo = evaluateGameHubIndexability({ status: 'LIVE', entityCount: nkEntityCount, guideCount: 0 });
  if (!hubSeo.indexable) {
    fail('9-kings-index-1.0.0.json', `LIVE game hub fails §4.3 #6 threshold: ${hubSeo.reason}`);
  }
  if (nkEntityCount !== nkIndex.total) {
    fail('9-kings-index-1.0.0.json', `index.total (${nkIndex.total}) !== summed board count (${nkEntityCount})`);
  }
  log(`9-kings-index-1.0.0.json  — Hub live-eligible (${nkEntityCount} entities >= 100); indexable kinds=${nkIndexableKinds}/${(nkIndex.boards ?? []).length}, indexable entities=${nkIndexableEntities}`);
  log('');
}

log('='.repeat(52));
log(`files handled: ${handled} · entities: ${totalEntities} · published (current version): ${publishedEntities}`);
log(`errors: ${errors.length} · warnings: ${warnings.length}`);

if (errors.length) {
  log('');
  for (const e of errors.slice(0, 40)) log(`  ERROR ${e}`);
  if (errors.length > 40) log(`  … ${errors.length - 40} more errors`);
}
if (warnings.length) {
  log('');
  for (const w of warnings.slice(0, 20)) log(`  WARN ${w}`);
  if (warnings.length > 20) log(`  … ${warnings.length - 20} more warnings`);
}

console.log(lines.join('\n'));
process.exit(errors.length > 0 ? 1 : 0);
