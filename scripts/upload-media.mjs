#!/usr/bin/env node
/**
 * 把 public/ 下的媒体增量上传到 Cloudflare R2（S3 API 直传 + SigV4 签名）。
 *
 * 用法：
 *   node scripts/upload-media.mjs                          # 预览（默认 dry-run）
 *   node scripts/upload-media.mjs --target videos --execute
 *   node scripts/upload-media.mjs --target all --execute --concurrency 10
 *   node scripts/upload-media.mjs --execute --force        # 忽略状态，全量重传
 *
 * 凭据文件 .dsh-secrets/r2.env（已被 .git/info/exclude 排除，不进仓库）：
 *   CF_ACCOUNT_ID=...
 *   R2_BUCKET=runback-media
 *   R2_ACCESS_KEY_ID=...
 *   R2_SECRET_ACCESS_KEY=...
 *
 * 增量：记录每个文件的 size+mtime 到 .dsh-secrets/r2-uploaded.json。
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicRoot = path.join(root, 'public');
const envFile = path.join(root, '.dsh-secrets', 'r2.env');
const stateFile = path.join(root, '.dsh-secrets', 'r2-uploaded.json');

const argv = process.argv.slice(2);
const has = (n) => argv.includes(`--${n}`);
const flag = (n, d) => {
  const i = argv.indexOf(`--${n}`);
  return i === -1 ? d : argv[i + 1] ?? true;
};

const target = String(flag('target', 'all'));
const concurrency = Number(flag('concurrency', 8));
const execute = has('execute');
const force = has('force');
const REGION = 'auto';

const CONTENT_TYPES = {
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.vtt': 'text/vtt',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.ico': 'image/x-icon',
  '.zip': 'application/zip',
};
const CACHE_CONTROL = 'public, max-age=3600';

function readEnv(file) {
  const out = {};
  if (!fs.existsSync(file)) return out;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*$/);
    if (m) out[m[1]] = m[2];
  }
  return out;
}
function walk(dir, list = []) {
  if (!fs.existsSync(dir)) return list;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, list);
    else list.push(full);
  }
  return list;
}

const env = readEnv(envFile);
for (const k of ['CF_ACCOUNT_ID', 'R2_BUCKET', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY']) {
  if (!env[k]) {
    console.error(`missing ${k} in ${envFile}`);
    process.exit(2);
  }
}
const BUCKET = env.R2_BUCKET;
const HOST = `${env.CF_ACCOUNT_ID}.r2.cloudflarestorage.com`;

const sha256hex = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const hmac = (key, data) => crypto.createHmac('sha256', key).update(data).digest();

function signedHeaders(key, body, contentType) {
  const payloadHash = sha256hex(body);
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);

  const canonicalUri = `/${BUCKET}/${key.split('/').map(encodeURIComponent).join('/')}`;
  const canonicalHeaders =
    `host:${HOST}\n` +
    `x-amz-content-sha256:${payloadHash}\n` +
    `x-amz-date:${amzDate}\n`;
  const signed = 'host;x-amz-content-sha256;x-amz-date';
  const canonicalRequest = ['PUT', canonicalUri, '', canonicalHeaders, signed, payloadHash].join('\n');

  const scope = `${dateStamp}/${REGION}/s3/aws4_request`;
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256hex(Buffer.from(canonicalRequest))].join('\n');

  let k = hmac(`AWS4${env.R2_SECRET_ACCESS_KEY}`, dateStamp);
  k = hmac(k, REGION);
  k = hmac(k, 's3');
  k = hmac(k, 'aws4_request');
  const signature = crypto.createHmac('sha256', k).update(stringToSign).digest('hex');

  return {
    url: `https://${HOST}${canonicalUri}`,
    headers: {
      Authorization: `AWS4-HMAC-SHA256 Credential=${env.R2_ACCESS_KEY_ID}/${scope}, SignedHeaders=${signed}, Signature=${signature}`,
      'x-amz-content-sha256': payloadHash,
      'x-amz-date': amzDate,
      'Content-Type': contentType,
      'Cache-Control': CACHE_CONTROL,
    },
  };
}

const state = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : {};
const roots = target === 'all' ? ['videos', 'images', 'downloads'] : [target];
const queue = [];
for (const r of roots) {
  for (const file of walk(path.join(publicRoot, r))) {
    const key = path.relative(publicRoot, file).split(path.sep).join('/');
    const type = CONTENT_TYPES[path.extname(file).toLowerCase()];
    if (!type) {
      console.warn(`skip unknown type: ${key}`);
      continue;
    }
    const st = fs.statSync(file);
    const sig = `${st.size}-${Math.round(st.mtimeMs)}`;
    if (!force && state[key] === sig) continue;
    queue.push({ key, file, type, sig });
  }
}

console.log(`target=${target} · queue=${queue.length} · concurrency=${concurrency} · mode=${execute ? 'EXECUTE' : 'DRY RUN'}`);
if (queue.length === 0) {
  console.log('nothing to upload');
  process.exit(0);
}
if (!execute) {
  for (const i of queue.slice(0, 12)) console.log(`  ${i.key}  [${i.type}]`);
  if (queue.length > 12) console.log(`  ... ${queue.length - 12} more`);
  console.log('\nadd --execute to upload');
  process.exit(0);
}

let done = 0;
const failed = [];
const started = Date.now();

async function upload(item) {
  const body = fs.readFileSync(item.file);
  const req = signedHeaders(item.key, body, item.type);
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(req.url, { method: 'PUT', headers: req.headers, body });
      if (res.ok) return { ok: true };
      const text = (await res.text()).slice(0, 200);
      if (res.status === 401 || res.status === 403) {
        return { ok: false, msg: `${res.status} R2 密钥已失效或被撤销：请到 Cloudflare → R2 → Manage R2 API Tokens 新建 Account API Token（Object Read & Write，限 runback-media），把 Access Key ID / Secret 写进 .dsh-secrets/r2.env（见 docs/game-launch-checklist.md §9）` };
      }
      if (attempt === 1) return { ok: false, msg: `${res.status} ${text}` };
    } catch (e) {
      if (attempt === 1) return { ok: false, msg: String(e).slice(0, 160) };
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  return { ok: false, msg: 'unknown' };
}

async function lane(items) {
  for (const item of items) {
    const r = await upload(item);
    done += 1;
    if (r.ok) state[item.key] = item.sig;
    else {
      failed.push({ key: item.key, msg: r.msg });
      console.error(`FAIL ${item.key}: ${r.msg}`);
    }
    if (done % 20 === 0) {
      const rate = done / ((Date.now() - started) / 1000);
      console.log(`  ${done}/${queue.length}  ${rate.toFixed(1)}/s  failed=${failed.length}`);
      fs.writeFileSync(stateFile, JSON.stringify(state));
    }
  }
}

const lanes = Array.from({ length: Math.max(1, concurrency) }, (_, i) => queue.filter((_, idx) => idx % concurrency === i));
await Promise.all(lanes.map(lane));

fs.writeFileSync(stateFile, JSON.stringify(state));
console.log(`\ndone=${done - failed.length} failed=${failed.length} in ${((Date.now() - started) / 1000).toFixed(0)}s`);
if (failed.length) {
  for (const f of failed.slice(0, 20)) console.log(`  ${f.key}  ${f.msg}`);
  process.exit(1);
}
