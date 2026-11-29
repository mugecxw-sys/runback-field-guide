#!/usr/bin/env node
/**
 * 扫描已生成的图标文件，产出 lib/cult-of-the-lamb-image-manifest.ts。
 * 页面用它在渲染前判断「这个实体到底有没有图」，避免引用 404 路径。
 *
 * 用法：node scripts/cotl/build-image-manifest.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(__dirname, '..', '..');
const ROOT = path.join(REPO, 'public', 'images', 'games', 'cult-of-the-lamb');
const DATA_DIR = path.join(REPO, 'public', 'data');
const OUT = path.join(REPO, 'lib', 'cult-of-the-lamb-image-manifest.ts');

if (!fs.existsSync(ROOT)) {
  console.error(`找不到图标目录：${ROOT}`);
  process.exit(1);
}

// 只认有对应数据文件的目录；hub/ 里是 Hub 页插图，不是板块
const boardKinds = new Set(
  fs
    .readdirSync(DATA_DIR)
    .map((file) => /^cult-of-the-lamb-(.+)-\d+\.\d+\.\d+\.json$/.exec(file)?.[1])
    .filter((kind) => kind && kind !== 'index'),
);

const kinds = fs
  .readdirSync(ROOT, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && boardKinds.has(entry.name))
  .map((entry) => entry.name)
  .sort();

const lines = [];
let total = 0;
for (const kind of kinds) {
  const dir = path.join(ROOT, kind);
  const slugs = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.webp'))
    .map((file) => file.replace(/\.webp$/, ''))
    .sort();
  total += slugs.length;
  lines.push(`  ${kind}: [`);
  for (let i = 0; i < slugs.length; i += 6) {
    lines.push(`    ${slugs.slice(i, i + 6).map((slug) => `'${slug}'`).join(', ')},`);
  }
  lines.push('  ],');
}

const content = `/**
 * 已生成的图标清单（由 scripts/cotl/build-image-manifest.mjs 生成，勿手改）。
 * 生成 ${total} 个 webp；页面据此判断实体有没有可用图标。
 */
export const cultOfTheLambIconSlugs: Record<string, string[]> = {
${lines.join('\n')}
};
`;

fs.writeFileSync(OUT, content, 'utf8');
console.log(`写出 ${path.relative(REPO, OUT)}：${kinds.length} 个板块 / ${total} 个图标`);
