# RUNBACK 框架 v1 · 信息架构 / 数据契约 / 实施清单

> 状态：草案，待用户确认后进入实现。
> 这份文档的作用是**先把结构定死再写代码**，避免"每做一个游戏就重做一次页面"。
> 语言：正文中文，代码标识符与页面上出现的文案用英文。

---

## 0. 目标与非目标

**目标**
1. 加一个新游戏 = 加数据 + 加一份配置，**不改页面代码**。
2. 每个实体（物品/武器/敌人…）有**独立可索引 URL**，承接长尾搜索。
3. 广告位固定高度、按页面类型预设，加载不抖动。
4. 明暗双主题共用一套语义 token。

**非目标（本轮不做）**
主页改版、计算器公式、账号/收藏、多语言、视频迁移 R2。

---

## 1. 页面类型（7 类）

| # | 类型 | 路径 | 主要来源 | 备注 |
|---|---|---|---|---|
| P1 | 游戏 Hub | `/games/{game}` | catalog + 计数 | 承接 `{game} wiki` 搜索 |
| P2 | 数据库列表 | `/games/{game}/{kind}` | 实体数据 | 承接 `{game} items list` |
| P3 | 实体详情 | `/games/{game}/{kind}/{slug}` | 单条实体 | 长尾主力，必须可独立收录 |
| P4 | 分类聚合 | `/games/{game}/{kind}/category/{slug}` | 实体的 category 字段 | 承接 `{game} rare items` |
| P5 | Build 详情 | `/games/{game}/builds/{slug}` | build 数据 | 现有 sephiria-builds 延续 |
| P6 | 攻略文章 | `/games/{game}/guides/{slug}` | 文章数据 | 与 wiki 页共用外壳 |
| P7 | 工具页 | `/games/{game}/tools/{slug}` | 独立组件 | 公式独有，只复用外壳 |

`{kind}` 首期：`items`、`weapons`、`artifacts`、`bosses`。后续加 `enemies`、`grimoires`、`costumes` 不改结构。

---

## 2. 每类页面的区块

区块编号对应 `wireframe 1–4`（`.dsh-shots/directions/wf-*.html`）。

**P2 列表页**：masthead（含全局游戏切换）→ 面包屑 + 版本戳 → 标题 + meta 行 → 筛选条 → 表格（吸顶表头）→ 分页 → 广告 728×90；右栏：广告 300×250 + 分类内页 + 相关。

**P3 详情页**：面包屑 → 广告 970×90 → 标题区（图标 64 / 名称 / 标签）→ meta 行（验证版本、更新日期、数据来源）→ Effect → "从哪来"表 → "被这些 build 使用" → 相关 3 卡；右栏：infobox → 广告 300×250 → 页内目录（<3 节不显示）。

**P6 攻略页**：面包屑 → 广告 728×90 → 标题 + 作者/更新/版本 → short version 摘要 → 正文（约 68 字符宽）→ 内嵌数据表 → 图/视频位（16:9 预留高度）→ 相关/下一篇；右栏：目录（吸顶 + 滚动高亮）→ 广告 300×250。

**P1 Hub 页**：数据条（各 kind 数量，均带链接）→ 三条主入口（数据库 / builds / 攻略）→ 最近更新 → 常见问题；右栏：广告 300×250 + 版本信息。

---

## 3. 设计 token（语义化 + 双主题）

原则：**组件只引用语义名，不引用具体颜色**。切换主题 = 换一层变量。

| token | Light | Dark | 用途 |
|---|---|---|---|
| `--bg` | `#EDEBE2` | `#15160F` | 页面底色 |
| `--surface` | `#FFFFFF` | `#1D1E16` | 卡片/表头/输入框 |
| `--surface-2` | `#E4E1D4` | `#26271D` | 行悬停、图标底板 |
| `--line` | `#16160F26` | `#F2EFE31F` | 1px 分隔线（弱） |
| `--line-strong` | `#16160F` | `#F2EFE3` | 表头下沿、区块边界 |
| `--text` | `#16160F` | `#F2EFE3` | 正文与标题 |
| `--text-muted` | `#6F6D5F` | `#A8A593` | 次要说明、标签 |
| `--accent` | `#0F655D` | `#3FBFAD` | 唯一强调色：当前项、链接、焦点 |
| `--accent-ink` | `#F7F5EE` | `#0E1512` | 强调色上的文字 |
| `--warn` | `#A13A1E` | `#E0704A` | 过期数据、危险操作 |
| `--rarity-common` | `#6F6D5F` | `#A8A593` | 稀有度：普通 |
| `--rarity-advanced` | `#0F655D` | `#3FBFAD` | 稀有度：进阶（= accent） |
| `--rarity-rare` | `#8A6A1F` | `#E0B45A` | 稀有度：稀有 |
| `--rarity-legendary` | `#A13A1E` | `#E0704A` | 稀有度：传说 |
| `--rarity-eternal` | `#6B2D5B` | `#D08BC4` | 稀有度：永恒 |

> 稀有度是**唯一允许出现第五种色相的地方**——它编码的是游戏内等级，玩家对它高度敏感。其余组件仍只用 `--accent` 一个强调色。
> 1.1.3 实测稀有度为 **5 级：Common / Advanced / Rare / Legendary / Eternal**；Bond 不是稀有度，是独立标记（`isBond`）。

字形与间距（两主题共用，不随模式变化）：

| 角色 | 值 |
|---|---|
| 标题 | Bahnschrift condensed 600 · 38/34/22 |
| 实体名 | Bahnschrift 15 |
| 正文 | 系统无衬线 13.5–16 / 1.5–1.6 |
| 数字 | 等宽（Consolas/Cascadia/JetBrains Mono）· tabular |
| 标签 | 9.5–10px · 600 · 字距 0.13em · 大写 |
| 间距 | 4 基数 / 8 节奏：4 8 12 16 24 32 48 64 |
| 圆角 | 0（广告框与内联标签可用 2） |
| 阴影 | 无；层次靠 `--line` 与 `--surface-2` |
| 表格行高 | 桌面 38 / 移动 52 |

**要求**：暗色不是把亮色反相——`--accent` 在暗底要提亮（`#3FBFAD`），`--rarity-rare` 在亮底要压深（`#8A6A1F`），否则对比度不达标（目标 ≥ 4.5:1）。

---

## 4. 数据契约

### 4.1 Game 配置（扩展现有 `lib/game-catalog.ts`）

```ts
type GameConfig = {
  slug: string;                 // sephiria
  title: string;                // Sephiria
  subtitle: string;             // Grid-based action roguelike
  status: 'live' | 'draft' | 'planned';   // planned = 只占位，不建页
  version: string;              // 1.1.3（当前数据版本）
  updatedAt: string;            // ISO 日期
  accent?: string;              // 可选：该游戏的强调色覆盖（默认用 --accent）
  kinds: Array<{                // 该游戏有哪些数据库
    kind: 'items' | 'weapons' | 'artifacts' | 'bosses';
    label: string;              // Items
    count: number;              // 424（由数据生成，不手写）
  }>;
  sourceHref: string;           // 官方商店/公告页
};
```

`count` 必须**由构建脚本从数据算出来**，不能手填——手填就会和实际不符。

### 4.2 Entity（统一实体）

```ts
type Entity = {
  id: string;                   // sephiria:item:large-restorative-potion（全局唯一）
  game: string;                 // sephiria
  kind: string;                 // items
  slug: string;                 // large-restorative-potion
  name: string;                 // Large Restorative Potion
  icon?: string;                // /images/games/sephiria/items/large-restorative-potion.webp
  rarity?: 'common' | 'advanced' | 'rare' | 'bond';
  category?: string;            // consumable
  tags?: string[];              // ['bond']
  effect?: string;              // 一句话效果（页面显示原文）
  body?: string;                // 可读段落（用于收录与 AdSense；少于 80 词会触发告警）
  stats?: Record<string, number | string>;   // { gold: 350, sapphire: 3 }
  sources?: Array<{ label: string; chance?: string; act?: string }>;  // 从哪来
  related?: string[];           // 相关实体 id（≥3 才显示底部区块）
  version: string;              // 该条数据的游戏版本
  verifiedAt?: string;          // 人工核对日期
  provenance?: { file: string; row?: string | number };  // 解包来源定位
};
```

### 4.3 校验规则（构建期 fail）

1. `id` 全局唯一；`slug` 在同一 `game+kind` 内唯一且只含 `[a-z0-9-]`。
2. `icon` 非空时必须指向存在的文件；为空要计入 "missing icons" 统计。
3. `stats` 的数值必须是 number，禁止字符串数字。
4. `version` 必填；`provenance` 缺失时告警、不阻塞。
5. `body` 少于 80 词 → 告警（用于判断该实体是否达到可收录门槛）。
6. 任一游戏的实体数 < 100 且文章数 < 5 → 该游戏 `status` 不得为 `live`。

---

## 5. URL 与 SEO 规则

**URL 形状**（全部小写、连字符、无 query 作为主链接）

```
/games/{game}                               P1 hub
/games/{game}/{kind}                        P2 列表
/games/{game}/{kind}/{slug}                 P3 详情（canonical = 自身）
/games/{game}/{kind}/category/{category}    P4 聚合
/games/{game}/builds/{slug}                 P5
/games/{game}/guides/{slug}                 P6
/games/{game}/tools/{slug}                  P7
```

筛选参数（`?rarity=rare&sort=gold`）保留在列表页，canonical 指向无参数的列表页。

**Title / Description 模板**

| 页面 | title | description |
|---|---|---|
| P1 | `{Game} Wiki, Builds & Guides | RUNBACK` | `{Game} database with {n} items and {m} guides, updated for build {version}.` |
| P2 | `{Game} {Kind} Database — {n} entries | RUNBACK` | `Browse all {n} {kind} in {Game} {version}: stats, rarity, prices and effects.` |
| P3 | `{Name} — {Game} {Kind} Stats & Where to Find | RUNBACK` | `{effect} Found in {sources}. Stats for {Game} {version}.` |
| P6 | `{Title} — {Game} Guide | RUNBACK` | 文章首段前 155 字符 |

**结构化数据**（每类页面一枚 JSON-LD，禁止全站同一枚）

- P1：`WebSite` + `BreadcrumbList`
- P2/P4：`CollectionPage` + `BreadcrumbList` + `ItemList`
- P3：`ItemPage`（含 `name`/`image`/`description`）+ `BreadcrumbList`
- P6：`Article`（`author`、`dateModified`）+ `BreadcrumbList`

**收录门槛（写进构建）**

- `status !== 'live'` 的页面：`noindex` + 不进 sitemap + 不出现在导航。
- `body` 缺失且实体数 < 100 的 kind：整个 kind 先 noindex。

**sitemap**：按页面类型分文件（`sitemap-games.xml`、`sitemap-items.xml`…），单文件 ≤ 5 万条。

---

## 6. 广告位规则（手动，固定高度）

| 页面 | 槽 1 | 槽 2 |
|---|---|---|
| P1 Hub | 正文下方 970×90 | 右栏 300×250 |
| P2 列表 | 表格下方 728×90 | 右栏 300×250 |
| P3 详情 | 标题上方 970×90 | infobox 下方 300×250 |
| P6 攻略 | 标题上方 728×90 | 目录下方 300×250 |
| P4/P5/P7 | 同 P2/P3 | 同 P2/P3 |

规则：容器高度写死（90 / 250），广告未加载时显示同高度占位，**任何情况下不产生布局位移**。移动端 320×100 与 300×250 换算为流内块。

---

## 7. 新增一个游戏的检查表

1. 那台机器采集 → 产出 `{game}-{kind}-{version}.json` + 图标目录。
2. 放进 `public/data/` 与 `public/images/games/{game}/`。
3. 在 `GameConfig` 里加一条，`status: 'draft'`。
4. 跑校验脚本：字段、唯一性、图标、数量；`count` 自动生成。
5. 本地预览：列表页 / 详情页 / Hub 页三种全过 200。
6. 补首批 `body`（≥ 80 词）与 3 条 `related`。
7. 达到门槛（≥100 实体 或 ≥5 篇攻略）才把 `status` 改成 `live`。
8. 提交 sitemap + 在 GSC 提交索引；旧 URL 若有则登记 301。

---

## 8. 迁移（旧 → 新，必须 301）

| 现在 | 新 | 说明 |
|---|---|---|
| `/games/sephiria/wiki/items?item=large-restorative-potion` | `/games/sephiria/items/large-restorative-potion` | 旧链接已在 GSC 里，必须永久重定向 |
| `/games/sephiria/wiki/items` | `/games/sephiria/items` | |
| `/games/sephiria/wiki` | `/games/sephiria` | 删除 Wiki home |
| `/games/sephiria/wiki/{section}` | `/games/sephiria/{maps}` | 逐段映射 |
| 现有 `/guides/*` 旧链 | 由 `next.config.ts` 已有 redirects 继续承接 | 不要破坏现有 301 |

实现方式：`next.config.ts` 的 `redirects()` 追加，**不做客户端跳转**。

---

## 9. 实施顺序（切片，每片可独立验收）

| 片 | 内容 | 验收 |
|---|---|---|
| S1 | Entity 类型 + 适配器（把现有 424 条 sephiria 数据转成 Entity）+ 校验脚本 | `npm run validate:data` 通过，数量 424 |
| S2 | 列表页 + 详情页 + 独立 URL + 旧链 301 | 3 个真实 URL 200，canonical 指向自身 |
| S3 | 分类聚合 + 筛选进 URL + 搜索落点 | 筛选后 URL 可变、可分享 |
| S4 | Hub 页 + 全局游戏切换 + 导航四组重构 | 12 个游戏都能进，draft 不进导航 |
| S5 | 攻略页模板（迁移 1 篇真实文章） | 旧文章 URL 301，新页有 Article JSON-LD |
| S6 | 广告槽组件 + 结构化数据 + sitemap 分包 | 无 CLS（广告位高度固定），sitemap 可访问 |
| S7 | 其余游戏按检查表铺量 | 每个 live 游戏的 4 类页面全 200 |

---

## 10. 每片的验收门槛（统一）

1. `npm run lint` 通过
2. `npm run build` 通过（含数据校验）
3. 受影响页面 200、无控制台错误、无断图
4. 桌面 1440 + 移动 390 两档截图人工过一遍
5. 明暗两主题都检查对比度
6. 报告：改了什么 / 怎么验证 / 已知风险
