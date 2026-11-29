# Cult of the Lamb 数据库 · P0 构建报告

> 生成命令：`node scripts/cotl/build-dataset.mjs`（只读 `cotl` 数据包，不改它）
> 数据源：Steam build `25223484`，导出日 2026-11-22
> 状态：P0（分层 → 去重 → 分类 → 洗文本）**已完成**；页面与图片尚未生成。

---

## 1. 结果总览

| 项 | 值 |
|---|---|
| 源文件分层 | 46 个数据文件 → **A 档 21** / **B 档 3** / **C 档 22** |
| 对外实体 | **1118** 条，分布在 13 个板块 |
| 图标计划 | **1044** 个（256 档 725 / 128 档 319） |
| 未解决行 | 288 条，全部带机器可读 reason |
| 跨板块同名 | 59 组（30 组描述完全相同），**只报告未删除** |
| 合并冲突 | 66 条，全部落在玩家可见字段（主要是武器图标二选一） |
| 校验 | 问题 **0**、乱码 **0**、public 层泄漏 **0**、`oxlint scripts/cotl/build-dataset.mjs` **0 error** |
| 产物体积 | public 628 KB / 14 文件；internal 3.2 MB / 19 文件 |

> 仓库级 `npm run lint` 当前有 **30 个 error，全部落在既有文件**（`components/ui/*`、`app/games/brotato/mage`、`app/guides/*`），与本批改动无关，本次未触碰。

### 逐板块

| 板块 | 实体 | 源行 | 附属行 | 未解决 | 跳过 | 图标档 |
|---|---|---|---|---|---|---|
| items | 145 | 237 | 0 | 11 | 25 | 128 |
| meals | 25 | 25 | 0 | 0 | 0 | 128 |
| structures | 334 | 517 | 321 | 3 | 0 | 256 |
| weapons | 65 | 69 | 178 | 0 | 36 | 256 |
| curses | 31 | 33 | 33 | 0 | 0 | 256 |
| tarot | 98 | 105 | 0 | 0 | 0 | 256 |
| relics | 72 | 72 | 0 | 0 | 0 | 256 |
| fleece | 31 | 34 | 0 | 0 | 0 | 128 |
| clothing | 48 | 48 | 0 | 0 | 0 | 128 |
| flockade | 36 | 36 | 0 | 0 | 0 | 256 |
| doctrines | 72 | 81 | 79 | 0 | 0 | 256 |
| rituals | 40 | 48 | 0 | 1 | 0 | 256 |
| traits | 121 | 126 | 0 | 1 | 0 | 128 |
| **合计** | **1118** | | | **288** | **61** | |

`跳过` 的 61 行是**有证据**的重复或非本类数据（见 §3.1、§3.2），不是随手丢的。

---

## 2. 产物

```
public/data/cult-of-the-lamb-<kind>-1.0.0.json     对外层，只含白名单字段，英文
public/data/cult-of-the-lamb-index-1.0.0.json      板块索引（给 hub 用）
lib/cult-of-the-lamb/internal/<kind>.internal.json 内部层：全字段 + 中文 + 溯源
lib/cult-of-the-lamb/internal/tier-map.json        分层结果（每个数据文件 → A/B/C + 理由）
lib/cult-of-the-lamb/internal/icon-plan.json       图标产出计划（icon_id → 目标路径 + 尺寸档）
lib/cult-of-the-lamb/internal/unresolved.json      288 条未解决行及原因
lib/cult-of-the-lamb/internal/conflicts.json       66 条字段冲突
lib/cult-of-the-lamb/internal/duplicate-names.json 59 组跨板块同名
```

对外实体形状：

```json
{
  "id": "cult-of-the-lamb:structures:farm-plot",
  "game": "cult-of-the-lamb", "kind": "structures", "slug": "farm-plot",
  "name": "Farm Plot", "description": "Grow a seed into a crop.",
  "icon": "/images/games/cult-of-the-lamb/structures/farm-plot.webp",
  "stats": { "build_cost_total": 6 },
  "costs": [{ "name": "Grass", "slug": "grass", "quantity": 5 }],
  "related": ["cult-of-the-lamb:items:grass"],
  "gameVersion": "25223484", "verifiedAt": "2026-11-22"
}
```

`version` / `source_file` / `data_id` / `loc_key` 这类字段**一条都不在 public 里**，全在 internal，溯源链不断但不外泄。

---

## 3. 整理过程中踩到的六个坑（都已处理）

### 3.1 `equipment` 不是武器表

109 行里 36 行是法术（`Tentacles_*`、`EnemyBlast_*`）和其它杂项。如果整个并进武器板块，武器页会冒出 31 条法术，且和 curses 页重复。
处理：用 `equipment.enum_member` 的基名去比对武器表自己推出的品类集合（Sword / Axe / Hammer / Dagger / Gauntlet / Blunderbuss / Chain / Shield），不在集合里的不收。跳过 36 行。

### 3.2 同名不等于同一个东西

第一版用「名字优先归一个板块」去重，结果把 `Wooden Planks`（资源）当成建筑吞掉、把 `Molten Heart`（生命道具）当成塔罗吞掉，`doctrines` 也从 72 掉到 36。
处理：只在 **data_id 能证明是同一实体**时去重——`meals` 的 data_id 是 `items` 的子集（106 = `MEAL_BERRIES`），所以 items 跳过这 25 行。其余跨板块同名（`Wooden Planks`、`Lambs' Slaughter`、`Illegible Letter`…）保留两侧，只进 `duplicate-names.json` 供人判断。

### 3.3 `*_name` 字段多半是枚举名，不是人话

| 字段 | 实际值 | 能用的替代 |
|---|---|---|
| `weapons.equipment_type_name` | `Sword_Healing` | `primary_equipment_type_name` → `Sword` |
| `relics.relic_type_name` | `CashForHearts_Corrupted` | `relic_sub_type_name` → `Corrupted`（`Any` 视为无） |
| `clothing.clothing_type_name` | `Cultist_DLC` | 无 → 不设 category |
| `doctrines.sermon_category` | `WorkAndWorship` | 关联 `doctrine_categories.name_en` → `Work & Worship` |

若照抄，页面上会直接出现 `CashForHearts_Corrupted` 这种字段——正是用户要求「不能出现」的那类东西。

### 3.4 `<sprite>` 直接删会把句子删坏

216 个字段含内联图标。删掉后变成：

> When hit **down to , all** enemies will be dealt 2 damage.

处理：`<sprite name="icon_HalfRedHeart">` → `[[icon:icon_HalfRedHeart]]` token，页面渲染成内联小图标；**名字里的**图标直接去掉（名字不该带占位）。`<br>` 保留为换行（教义描述靠它分段，34 条是多行）。

### 3.5 `{0}, {1}` 是「正面效果 + 负面效果」拼接模板

relics 自带 `positive_en` / `negative_en`，直接拼；tarot 没有这两个字段，从 `mapping/loc_zh_en.csv` 的 `<loc_key>/Positive|Negative` 取。
产出：`"Gain half a Blue Heart, lose 50 Coins."`、`"Gain a Spirit Heart, enemy bombs spawn at your feet when hit."`
只有模板但取不到参数的（`Bishop of {0}` 这类名字）→ 进 unresolved，不猜。

### 3.6 武器伤害是「裸伤害」

`weapon_damage.note` 写明：实际伤害 = 裸值 × 难度倍率。所以标签写成 **Base damage**，不写「伤害」，避免读者当成最终伤害。

---

## 4. 已知遗留

| 项 | 规模 | 说明 |
|---|---|---|
| 无名字的结构 | 180 行 | 本地化表里就没有对应词条（`no_localization_term`），不推断 |
| 无名物品 | 56 行 | 同上（`ROCK2`、`GRASS3` 这类） |
| 有名字无描述 | 20 行 | items 11 / structures 3 / rituals 1 / traits 1 等，做页面缺正文 |
| tarot 疑似错挂 | 10 行 | tarot 表里有 `Crusader's Blade`、`Divine Blast` 这些武器/法术名，描述与武器页几乎一致，疑为解包时本地化 key 撞车；**未删除**，等你定 |
| 教义 ↔ 仪式同名 | 27 组（10 组同文） | 同一件事的两种页面视角，保留双方，索引里互链即可 |
| 武器图标二选一 | 58 条 | `Weapon_Sword`(154×154) 与 `Icon_Weapon_Sword`(142×168) 是两张不同的图，暂用武器表的那张，冲突已记录 |
| internal 体积 | 3.2 MB | `clothing` 单文件 1.2 MB（`slot_and_colours` 是嵌套颜色数组）。进 git 前可考虑剔掉大嵌套字段 |

---

## 5. 图标尺寸结论（回答「128 差多少」）

按源图短边中位数分档，不是拍脑袋：

| 档位 | 板块 | 数量 | 依据 |
|---|---|---|---|
| **128** | items(100) / meals(93) / fleece(99) / traits(**58**) | 319 | 源图本身 ≤128，做 256 只是放大 |
| **256** | structures(358) / tarot(312) / doctrines(512) / rituals(512) / weapons(159) / curses(174) / flockade(179) / relics(225) | 725 | 源图 1.4~4 倍于 128，128 会明显糊 |

`traits` 的源图只有 58px——这是唯一一个 128 也在放大的板块，页面显示尺寸要压到 ≤32 CSS px。总量约 12 MB / 1044 文件。

---

## 6. Phase 1 试跑（items + structures）— 已上线到本地预览

### 6.1 图标

| 板块 | 实体 | 生成图标 | 占位（无 2D 资源） | 尺寸档 | 体积 |
|---|---|---|---|---|---|
| items | 145 | 145 | 0 | 128 | 0.7 MB |
| structures | 334 | 321 | 13 | 256 | 3.4 MB |
| **合计** | 479 | **466** | 13 | — | **4.9 MB** |

处理方式：先按 Alpha 通道裁掉透明边，再等比缩放进 `size×size` 画布并居中留 4% 边距。
不裁边的话，`Icon_FarmPlot` 这种 508×508 里只有 406×332 内容的图会显得明显偏小。

生成脚本：`python scripts/cotl/export-icons.py`；清单：`node scripts/cotl/build-image-manifest.mjs`。

### 6.2 页面

| 路由 | 类型 | 内容 |
|---|---|---|
| `/games/cult-of-the-lamb/items` | 索引 | 145 行表格：图标 / 名称 / 说明 / — |
| `/games/cult-of-the-lamb/structures` | 索引 | 334 行表格：图标 / 名称 / 说明 / 建造总成本 |
| `/games/cult-of-the-lamb/<kind>/<slug>` | 详情 ×479 | 标题、图标、游戏原文说明、lore、At a glance、Build cost（可点回物品页）、Related items |

复用现有 `GameShell` / `GameWikiShell` 三栏骨架与既有 CSS 变量，未引入 `--rb-*` 新 token 层（该层仍在迁移中，`app/tokens.css` 尚无页面引用）。

### 6.3 `[[icon:...]]` token 的渲染

structures 板块 27 条说明里有 31 个内联图标位（`icon_spirits`、`icon_wood`…）。
按 `enum_member` / `icon_id` **归一化后精确匹配**物品表：28 个 token 里 16 个能对上（`icon_wood` → Lumber、`icon_LogRefined` → Wooden Planks），渲染成行内小图标；对不上的 12 个退化成浅色小字（如 `Faith Up`），**不编造图标**。
`icon_Meal` 是通用餐盘图标，被排除（对到「Paltry Pumpkin Soup」会误导）。

### 6.4 验证

| 项 | 结果 |
|---|---|
| `npm run build` | ✅ 通过，路由表出现 `/games/cult-of-the-lamb/:kind` 与 `:kind/:slug` |
| `/items`、`/structures`、`/structures/farm-plot`、`/items/lumber` | ✅ 200 |
| `/games/cult-of-the-lamb/items/nope-nope`、`/enemies`（未上线板块） | ✅ 404 |
| 页面内容抽查 | ✅ 标题/说明/造价表/Related 均在 |
| `oxlint components/game-wiki/cult-of-the-lamb-*.tsx` | ✅ 0 error |

**环境限制（与本次改动无关）**：`verify-navigation.mjs` 需要 `playwright`（未安装）；`verify-site-structure.mjs` 在首页文案断言处失败（脚本期望 `Roguelike Game Guides & Walkthroughs`，当前首页是 `Roguelike game guides and walkthroughs`），属既有脚本与文案不同步。

### 6.5 未做（等你决定）

- **sitemap 未加这 481 个 URL** —— 试跑阶段不想让搜索引擎提前抓，正式上线时再加
- **Hub 页（`/games/cult-of-the-lamb`）未加入口** —— 仍只展示原来 10 篇攻略
- **未跑 `verify-navigation` / 移动端折叠检查** —— 需要 playwright 与截图环境
- 索引页是**不分页整表**，structures 一页 334 行；若要分页/筛选，属于 P2 的决定

---

## 6.6 Hub 页视觉方向（2026-11-27 锁定）

按参考稿重做 `/games/cult-of-the-lamb`：暗红祭祀基调 + 仪式圆环 + 底部松林剪影，作为**该游戏专属氛围层**。

- 实现：`components/game-wiki/cult-of-the-lamb-hub.module.css`（组件级 CSS module），三栏骨架、左栏、右栏广告位全部沿用 `GameWikiShell`
- 明暗两套都在 module 内定义（`:global([data-theme='day'])` 覆盖），不动全局 token
- 区块：Hero（标题/副标题/4 个状态 chip）→ 5 站路线（全部指向真实攻略）→ 12 格数据库（`items`/`structures` 可点，其余标 `In progress` 且不可点）→ 右侧 Featured + About the data → 底部「All guides」全量 10 篇
- 图标：10 个板块头图取自游戏本体资源（`Icon_FarmPlot`、`Weapon_Sword`、`Tarot_Card_*` 等），导出到 `public/images/games/cult-of-the-lamb/hub/`
- 修了一个回归：首版路线 5 篇 + 精选 5 篇有 3 篇重叠，导致 3 篇攻略不可达 → 补「All guides」全量列表

---

## 7. 全部 13 个板块已上线

| 板块 | 实体 | 图标 | 占位 | 图标档 |
|---|---|---|---|---|
| structures | 334 | 321 | 13 | 256 |
| items | 145 | 145 | 0 | 128 |
| traits | 121 | 119 | 2 | 128 |
| tarot | 98 | 89 | 9 | 256 |
| doctrines | 72 | 71 | 1 | 256 |
| relics | 72 | 72 | 0 | 256 |
| weapons | 65 | 65 | 0 | 256 |
| rituals | 40 | 40 | 0 | 256 |
| flockade | 36 | 36 | 0 | 256 |
| curses | 31 | 31 | 0 | 256 |
| fleece | 31 | 31 | 0 | 128 |
| meals | 25 | 24 | 1 | 128 |
| clothing | 48 | **0** | 48 | 128 |
| **合计** | **1118** | **1044** | 74 | |

- 图标总计 11 MB 左右；`clothing` 48 条在 build 里没有任何 2D 图标，全部走占位框。
- 索引页是客户端组件（搜索 + A–Z 筛选 + 每页 36 条「Show more」），13 个板块共用同一套；
  建筑显示 Build cost、料理显示 Recipe，其余板块只显示说明与分类。
- 详情页 1118 个：说明、lore、At a glance 数值、造价/配方（可点回物品页）、Related items。

### 7.1 修掉的一个回归

`app/games/cult-of-the-lamb/[kind]/page.tsx` 是单段动态路由，会把
`/games/cult-of-the-lamb/<攻略 slug>` 也吞进来。中间有一版把它写成「不是板块就 404」，
结果本站原有的 10 篇 CotL 攻略全部 404。现在这个路由按顺序判断：

1. 是板块 → 数据库索引
2. 是攻略 slug → 渲染 `ArticleView`（与 `/games/[game]/[slug]` 同一套数据与相关推荐逻辑）
3. 都不是 → 404

`generateStaticParams` 同时产出板块和攻略 slug。

### 7.2 图标清单脚本的一个坑

`build-image-manifest.mjs` 原来扫 `public/images/games/cult-of-the-lamb/` 下所有子目录，
把 Hub 页插图目录 `hub/`（16 张）也当成了板块，清单多出 16 条且对不上数据文件。
现在只认「存在 `public/data/cult-of-the-lamb-<kind>-<version>.json`」的目录。

---

## 8. 界面修正（第二轮反馈）

| 反馈 | 处理 | 依据 |
|---|---|---|
| traits 图标白天看不清 | 浅色主题下加 `filter: invert(1)`（`html:not(.dark) .…`），深色保持原样 | 实测 traits 图标像素：中位亮度 235、最大饱和度 ~35，是白色线稿，反相安全 |
| 料理要有等级/星级 | 新增 `meal_quality`(0–4) + `satiation` 两个数值，列表卡片与详情页都显示 ★★★☆ | `CookingData.GetSatationLevel()`（源码 53395–53445）与 `GetSatationAmount()`（53273–53315）；表里没有这两列，按枚举名逐条对照，写在脚本 `MEAL_QUALITY` 常量里 |
| 武器没那么多把，是同一把的等级 | 新增 `tier`，按 `EquipmentType` 枚举值在同类内排名（Sword T1–T9、Axe T1–T8…）；列表按「品类 → 阶级」排序；详情页加 **Upgrade path**，同品类全阶级串联、当前高亮 | `EquipmentType` 枚举（Sword=0…Sword_Legendary=7、Axe=100…、Hammer=200…），枚举顺序即升级顺序 |
| 塔罗说明里出现 `[[icon:icon_…]]` 原文 | 列表卡片与 meta description 一律转纯文本；详情页能对上物品的渲染成行内小图标，对不上的用可读词 | 新增 `lib/cult-of-the-lamb-text.ts` 统一处理 |

### 8.1 token 的处理细节

- **能对上物品**（15/28）：`icon_wood` → Lumber、`icon_LogRefined` → Wooden Planks，渲染成行内小图标。
- **对不上但有语境的**（枚举里没有对应物品）：用句子本身已写明的词代替，例如
  `Gain a Spirit Heart<icon_UIHeartSpirit>` → Spirit Heart、`Fervour <icon_blackSoul>` → Fervour。
- **纯装饰的**：句子已经写了名字（`Gain 2 Diseased Hearts<icon_UIHeartBlack>`），token 直接丢弃，
  否则会变成 "Diseased HeartsDiseased Heart"。
- `icon_Meal` 是通用餐盘图标，对到具体菜名会误导 → 强制不匹配。

验证：tarot / doctrines / traits / weapons 四个板块的可见文本里 `[[icon:` 计数为 **0**；
detail 页的 `meta description` 也不含 token。

---

## 9. 武器 / 法术改成「类型 → 阶级」结构（第二轮）

用户的判断是对的：65 把武器其实是 **8 种基础武器 × 8~9 个阶级**，31 个法术是 **7 系 × 4~5 阶**。

| 项 | 做法 | 依据 |
|---|---|---|
| 分组 | 数据层新增 `family: { slug, label }`；武器按基础品类（Sword/Axe/…），法术按基础法术类型（Tentacles/Enemy Blast/…） | `primary_equipment_type_name` |
| 阶级 | 同一 family 内按 `EquipmentType` 枚举值升序给 `tier` | `EquipmentType`（Sword=0…、Axe=100…、Tentacles=500…、Barrier=1100…） |
| 入口 | 索引页顶部一排类型标签（8 种武器 / 7 系法术），**点标签就地切换内容，不跳页** | 客户端组件 `cult-of-the-lamb-family-tabs.tsx`；支持左右方向键 |
| 阶级展示 | 每阶**一列**横向排开，列间有 → 表示升级方向；每列含阶级徽章、图标、名字（链到单阶页）、Effect、数值 | 武器列：Base damage per hit / Combo hits / Base combo total；法术列：Base damage / Delay between casts / Cast time |
| 深链 | 标签面板右上角保留 `Open as page`，指向 `/weapons/<type>` 的整页版本（表格形态，便于分享与收录） | — |
| 详情页 | 单个阶级页保留，并带 Upgrade path 串联同系全阶 | — |

冲突检查：8 个武器类型 slug 与 7 个法术系 slug 都不与任何实体 slug 重名，所以 `/weapons/sword` 与 `/weapons/vampiric-sword` 可以共存。

---

## 11. 同名同描述合并（2026-11-28 执行）

用户决定：**同名同描述的 30 组合并；同名但描述不同的 29 组保留。**

保留方规则（写进 `build-dataset.mjs` 的 `MERGE_BOARD_ORDER`）：

1. 跨板块时保留「更具体的板块」：武器 > 法术 > 仪式 > 特质 > 塔罗 > 教义
2. 同板块内保留不带 `-2` 后缀的那个

结果：实体 **1118 → 1088**，被合并的 30 个地址全部 301（`permanent: true`，Next 返回 308）到保留页。

| 板块 | 合并前 | 合并后 |
|---|---|---|
| doctrines | 72 | 54 |
| rituals | 40 | 40（作为保留方） |
| traits | 121 | 120 |
| tarot | 98 | 92 |
| structures | 334 | 331 |
| fleece | 31 | 30 |
| weapons | 65 | 64 |

产物：
- `lib/cult-of-the-lamb-redirects.ts`（脚本生成，`next.config.ts` 已接入）
- `lib/cult-of-the-lamb/internal/merged.json`（合并明细）
- 合并掉的 25 个孤儿图标文件已删除，清单重建为 1019

## 12. 关于「游戏里找不到」的 69 条

不是废代码。证据：

- **clothing 48 条**：全部 `can_be_crafted = true`、`hide_on_tailor_menu = false`，并带真实材料成本（Spring Tunic = 20 Grass + 4 Camellia）。它们出现在**裁缝台**，需要解锁。
- **structures 13 条**：Fire Pit、Food Storage、Shrine II/III/IV、Kitchen、Sin Totem 等核心建筑，出现在**建造菜单**，其中 Shrine/Food Storage 的 II–IV 是升级后才有。
- **tarot 3 条**（合并后剩 3）：地牢内抽到的武器类塔罗牌。
- **traits 2 / doctrines 1 / meals 1**：Chionophile 是冬季特质、Bonfire Ritual II 需先升级、Burnt Meal 是烹饪失败产物。

图标缺的原因：这些资源挂在 prefab 的 SpriteRenderer 上，不在 `*IconMapping` 资产里，解包拿不到 2D 图。
补图清单与拍摄位置见 [`cult-of-the-lamb-gaps.md`](cult-of-the-lamb-gaps.md)。

---

## 14. 新增 Others 板块 + 三处数据修正（2026-11-29）

**Others 板块**（`/games/cult-of-the-lamb/others`，8 条）收纳「不属于原板块但确实是游戏内容」的条目，带分类：

| 分类 | 条数 | 内容 | 依据 |
|---|---|---|---|
| Selection card | 4 | Apostate's Cleaver、Flaming Shot、Tempest's Gauntlets、The Gates | 在 `TarotCards.TarotCardBlacklist`（~72283）里，永不进塔罗池；是武器/法术选择卡 |
| Building upgrade | 3 | Shrine II / III / IV | `GetUnlocked` 直接 return false、`ignore_grid=true`，是圣坛的原地升级形态 |
| Ritual object | 1 | Feasting Table | 无 prefab、无造价，是盛宴仪式的对象 |

**其它修正**：

- **Kitchen 去重**：structures 里只保留 `KITCHEN`(10)；`KITCHEN_II`(265) 英文名同为 "Kitchen"，按要求移除，旧地址 `/structures/kitchen-2` 301 到 `/structures/kitchen`。
- **Shrine II–IV 移出建筑**：不再出现在 structures，改由 Others 承载。
- **Sin Totem**：保持英文名（`Structures/SHRINE_PLEASURE` 的简中为空），不造译名。
- **structures 剩余 12 条缺图标**：按用户要求暂不处理。

**301 重定向**：`lib/cult-of-the-lamb-redirects.ts` 现由 39 条组成（30 合并 + 8 移位 + 1 删除），全部 `permanent: true`（Next 返回 308）。

---

## 15. 下一步

当前状态（2026-11-29）：

- **14 个板块全部上线**（13 个数据库板块 + Others），**1087 条实体**、**1068 个图标**
- sitemap：每个板块全收 + 每板块 3 个代表作（65 条 CotL URL）
- 站内搜索：全部实体可搜；实体页带 JSON-LD
- 301：39 条（合并 30 + 移位 8 + 删除 1）

上线前还需要人工决定的事项：

1. **收录策略**：1118→1087 条里仍有大量描述不足 80 字符的页面（薄内容），sitemap 目前只提交板块页 + 39 个代表实体，是否扩量待定
2. **同名不同描述 28 组**（如 Wooden Planks 既是资源又是建筑）保留未合并，需要内容上做区分
3. **缺图标 67 条**（structures 12 / clothing 0 / others 8 / 其余为已合并或无法获得的条目）
4. **部署**：本仓库只做本地验证，未提交、未部署
