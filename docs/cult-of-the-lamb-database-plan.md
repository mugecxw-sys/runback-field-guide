# Cult of the Lamb 数据库接入方案（数据整理规范）

> **状态**：**P0 已执行**（分层 / 去重 / 分类 / 洗文本）。
> 执行结果与实测差异见 [`cult-of-the-lamb-build-report.md`](cult-of-the-lamb-build-report.md)；本文保留规则口径。
> **数据源**：`C:\Users\46067\Desktop\cotl`（Steam build `25223484`，导出日期 2026-11-22）
> **已确认决策**：① 站点展示**英文**为主（中文字段留在内部层备用）；② 页面显示**名字 + 说明 + 关键数值**；③ 页面**不出现任何源码/解包痕迹**；④ 图标 128/256 按板块分档。
> **上游事实基准**：`cotl\HANDOFF.md`、`cotl\report\completeness.md`、`cotl\schema\<table>.md`。

---

## 1. 数据源事实（实测）

| 项 | 值 |
|---|---|
| 整理表 | 38 张 / 4520 行；另有 7 份 `so_*` 原始 SO 转储 / 252 行 |
| 有 `data_id` 的行 | 4143（其中 2391 行是字符串、1752 行是 int） |
| 有 `name_en` 的行 | 1909；名字 + 说明齐全 | 1593 |
| 「一物一页」实体（21 张实体表去重后） | 2145 行 → **1226 个不同名字** → **1198 个有说明** |
| 跨表重复行 | 416 行（武器 ≡ equipment ≡ weapon_damage；curses ≡ curse_damage；items ≡ meals；doctrines ≡ doctrine_system ≡ upgrade_types） |
| 文本含 Unity 富文本 | **872 处**（`<color=#FFD201>`、`<sprite name="icon_RedHeart">`、`<i>`） |
| 图标 | 1714 个 PNG / 52.9 MB，最大 1024px；`icons\manifest.csv` 1714/1714 已锚定 |
| 对外实体（本方案口径） | 估算 1172 → **实际 1118**（差额来自 equipment 纯度过滤 36 行 + 去重口径修正） |

两个关键结论：

1. **`data_id` 不能当全局主键**——跨表撞值严重（`doctrines` 与 `items` 撞 81 个）。必须另造 `slug`。
2. **38 张表 ≠ 38 个板块**——真实结构是「13 个板块 + 附属字段表 + 内部表」。

---

## 2. 三档分层（先分层，再分类）

| 档位 | 定义 | 处理 |
|---|---|---|
| **A. 对外实体页** | 一个东西一页，必须有 name + description | 进 `public/data/`，渲染页面 |
| **B. 对外数值页** | 不是「东西」，是表格/图表 | 单独页面，不进实体索引 |
| **C. 内部** | 纯枚举、原始 SO、图标映射、溯源、审计 | 只留 `*.internal.json`，不上站 |

**B 档（3 张）**：`difficulty`(16)、`progression_curves`(58)、`structure_research_cost`（嵌套 dict）。
**C 档（明确不上站）**：`ingredient_types`(24，纯枚举)、`structure_icons`(377，图标映射)、`structures_config`(495，prefab 配置)、`weapon_combos`(196，作为武器页字段)、`recipes`(35，作为料理页字段)、`structure_cost`(321，作为建筑页字段)、7 张 `so_*`，以及 `mapping\`、`report\`、`work\`、`scripts\`、`tools\` 全部。

---

## 3. 实体与去重规则

每板块**只认一张主表**，其余表降级为字段来源：

| 板块 | 主表 | 字段来源（同实体合并） | 去重口径 |
|---|---|---|---|
| items | `items` | — | 按 `name_en` |
| meals | `meals` | `recipes`（配料）、`items`（同名条目） | 按 `name_en`，25 条从 `items` 中剔除 |
| structures | `structures` | `structure_cost`（花销） | 按 `name_en` |
| weapons | `weapons` | `equipment`（变体/词缀）、`weapon_damage`（伤害）、`weapon_combos`（连段） | 按 `name_en`，**`equipment` 与 `weapons` 重名 64 条，合并为一条** |
| curses | `curses` | `curse_damage`（伤害/冷却） | 主键同名，1:1 |
| doctrines | `doctrines` | `doctrine_system`（层级/解锁）、`doctrine_categories`（分类） | 按 `name_en`，72 条重复 |
| rituals | `rituals` | — | 按 `name_en` |
| 其余 | 同名表 | — | 按 `name_en` |

**合并优先级**：主表字段 > 附属表字段；主表为 `null` 而附属表有值时，用附属表补，并在内部文件记 `field_origin`。
**冲突处理**：两表同名字段值不一致时**不自动取一个**，写入 `internal/conflicts.json`（现 66 条，主要是武器两张同义图标）。

**去重铁律（P0 修正）**：只在 **ID 能证明是同一实体**时去重。
`meals.data_id` 是 `items.data_id` 的子集（106 = `MEAL_BERRIES`）→ items 跳过这 25 行。
其它跨板块同名（`Wooden Planks` 既是资源又是建筑、`Molten Heart` 既是道具又是塔罗、教义↔仪式 27 组）**不去重**，只写进 `duplicate-names.json`。按名字强行归并会吞掉真实内容。

---

## 4. 板块分类与规模

| # | 板块（slug） | 实体数（实测） | 有图标 | 优先级 |
|---|---|---|---|---|
| 1 | items | 145 | 143 | **P0 ✅** |
| 2 | structures | 334 | 318 | **P0 ✅** |
| 3 | weapons | 65 | 65 | P0 ✅ |
| 4 | curses | 31 | 31 | P0 ✅ |
| 5 | tarot | 98 | 89 | P0 ✅ |
| 6 | relics | 72 | 72 | P0 ✅ |
| 7 | fleece | 31 | 30 | P0 ✅ |
| 8 | clothing | 48 | **0** | P0 ✅（全占位图） |
| 9 | flockade | 36 | 36 | P0 ✅ |
| 10 | rituals | 40 | 40 | P0 ✅ |
| 11 | doctrines | 72 | 71 | P0 ✅ |
| 12 | traits（教徒特质） | 121 | 120 | P0 ✅ |
| 13 | meals | 25 | 24 | P0 ✅ |
| — | **合计** | **1118** | **1044 计划** | |

**不做**：`enemies`（123 行只有 2 个名字、0 描述、0 图标）；`follower_looks`（56 行 4 个名字）；`follower_names`（51 条是名字池，无实体）；`quests` / `quest_objectives`（见 §10）。

---

## 5. 字段边界（「不含源码」的落地方式）

### 5.1 对外白名单（唯一允许进 `public/data/` 的字段）

`id`、`slug`、`name`、`description`、`lore`（可选）、`icon`、`category`、`stats`、`costs` / `ingredients`（引用数组）、`related`、`gameVersion`、`verifiedAt`。

- `name` ← `name_en`；`description` ← `desc_en` / `description_en`；`lore` ← `lore_en`
- `icon` ← `icon_id` 转换成 `/images/games/cult-of-the-lamb/<kind>/<slug>.webp`
- `category` ← 只用**已经是人话**的字段（见 build report §3.3）；枚举名一律不设 category
- `stats` ← §6 的白名单数值，配合文件级 `statLabels` 一起输出
- `costs` / `ingredients` ← `[{name, slug, quantity}]`，`name` 是物品显示名而不是枚举名
- **内联图标约定**：文本里的 `<sprite name="icon_X">` 已转成 `[[icon:icon_X]]` token，页面负责渲染成小图标；token 不是源码痕迹，是渲染指令
- `gameVersion` = `"25223484"`；`verifiedAt` = 数据导出日期

### 5.2 必须挡掉的字段（40+ 个，按类）

- **内部标识**：`data_id`、`enum_member`、`enum_value`、`loc_key`、`loc_key_probe`、`loc_key_desc`、`name_source`、`desc_source`、`so_name`、`derived_from`、`script_class`
- **解包证据**：`source_file`、`source_line`、`source_path_id`、`byte_size`、`prefab_path`、`prefab_path_abs`、`icon_source`、`icon_bundle`、`icon_sprite_path_id`、`placement_object_guid`、`skeleton_path_id`、`vfx_data_path_id`、`material_path_id`
- **Unity 原始**：`m_Name`、`m_Script`、`m_Enabled`、`m_GameObject`、`__bundle__`、`__path_id__`、`fields_raw`、`_topicImageRef`
- **代码结构**：`ctor_signature`、`ctor_line`、`ctor_arity`、`ctor_mismatch`、`args_raw`、`args_named`、`enum_refs`、`numeric_args`、`float_args`、`objective_term`、`description_term`、`group_title_term`、`objectives_index`
- **审计痕迹**：所有 `*_note`、所有 `*_missing_reason`、`icon_probe`、`graph_anomaly`、`version`、`variant_index`

### 5.3 溯源怎么保留（两条线，互不污染）

`AGENTS.md` §4 要求「每条数值可追溯到来源 + 版本」。做法：

```
public/data/cult-of-the-lamb-<kind>-<ver>.json     ← 只有 §5.1 白名单，公开可取
lib/cult-of-the-lamb-<kind>.internal.json          ← 全字段 + data_id + source_file:line + 字段来源
```

构建脚本从 internal 生成 public；`provenance` **不进 public**（公开 JSON 可被直接抓取，等于变相泄漏）。页面渲染层永远只读 public。

---

## 6. 关键数值白名单（每页 3~6 个，带英文 label）

| 板块 | 上站数值 | 显示 label | 备注 |
|---|---|---|---|
| items | `fuel_weight`、`food_satiation` | Fuel value / Food value | 多数为 null，有值才显示 |
| meals | `food_satiation`、`recipe` | Food value / Recipe | recipe 渲染成「6× Berry」并链到 items |
| structures | `build_cost`、`build_cost_total` | Build cost / Total | cost 里的 item 转成实体链接 |
| weapons | `damage_min`、`damage_max`、`damage_avg`、`combo_count`、`damage_total` | **Base** damage (min/max) / Base damage per hit / Combo hits / Base combo total | 是裸伤害，实际伤害 = 裸值 × 难度倍率，标签必须带 Base |
| curses | `damage`、`delay`、`casting_duration` | Damage / Cooldown / Cast time | 来自 `curse_damage` |
| tarot | 无 | — | 只有说明 |
| relics | `damage_required_to_charge`、`relic_type_name` | Charge / Type | `weight` 判为内部掉落权重，不上站 |
| fleece | 无 | — | 只有说明 |
| clothing | `cost`、`cost_count`、`protection_type_name` | Cost / Protection | `effects` 归入说明 |
| flockade | `piece_type_name` | Type | — |
| doctrines | `sermon_category`、层级 | Category / Tier | 需要 label 映射 |
| rituals | 无 | — | 只有说明 |
| traits | 无 | — | 只有说明 |

**待核实后再定**：`weapons.speed` 的语义（倍率还是时长）目前无法从数据自证，**暂不上站**，等源码/实测确认。同理 `weapon_combos` 的逐段伤害默认折叠，不逐行铺表。

---

## 7. 文本清洗规则（872 处富文本）

| 模式 | 处理 |
|---|---|
| `<color=...>` / `</color>` / `<color="grey">` | 删标签保文字（颜色信息丢弃；需要强调的由页面样式决定） |
| `<sprite name="icon_X">`（正文） | → `[[icon:icon_X]]` token，页面渲染成内联图标（**不能直接删**：删了会变成 “down to , all enemies…”） |
| `<sprite name="icon_X">`（名字里） | 直接删（名字不该带图标占位） |
| `<i>` / `</i>` | 删除标签，保留文字 |
| `<br>` / `<br/>` | → 换行（教义描述靠它分段，34 条是多行文本） |
| 连续空格 / 首尾空白 | 按行合并、逐行 trim、删空行 |
| `{0}` `{1}` | 句子模板：relics 用 `positive_en`/`negative_en` 拼，tarot 走本地化表 Positive/Negative；取不到参数 → unresolved，不猜 |

清洗后必须做一次**残留扫描**：`<`、`>`、`{0}` 命中数必须为 0，否则构建失败（当前 0）。`[[icon:...]]` 是允许的渲染指令，不算残留。

---

## 8. slug 与 id 规则

```
slug = 小写(去富文本后 name_en)，空白与符号 → "-"，去掉重音，压缩连续 "-"，去首尾 "-"
id   = "cult-of-the-lamb:" + kind + ":" + slug
```

- 例：`Crusader's Blade` → `weapons/crusaders-blade`（撇号先删再转连字符）；`Fleece of the Lamb` → `fleece/fleece-of-the-lamb`
- **重名**：跨板块同名（如 `Warmaker's Hammer` 同时出现在武器与塔罗）不冲突，因为 kind 不同；同板块内同名则加 `-2` 后缀，并在内部文件记 `slug_collision`
- **稳定性**：slug 一旦上线**不再改**；改名走 `next.config.ts` redirect（仓库铁律）
- `data_id → slug`、`icon_id → 图片路径` 的映射放内部文件

---

## 9. 产物布局与命名

```powershell
# P0（已执行）：只读 cotl 数据包，产出 public + internal 两层
node scripts/cotl/build-dataset.mjs
# 数据源不在默认位置时
node scripts/cotl/build-dataset.mjs --src "D:\cotl"
```

```
public/data/cult-of-the-lamb-<kind>-1.0.0.json          # 每板块一个文件
public/data/cult-of-the-lamb-index-1.0.0.json           # 板块索引
public/images/games/cult-of-the-lamb/<kind>/<slug>.webp # P1 生成，128/256 分档
lib/cult-of-the-lamb/internal/<kind>.internal.json      # 全字段 + 溯源（不进 public）
lib/cult-of-the-lamb/internal/{tier-map,icon-plan,unresolved,conflicts,duplicate-names}.json
lib/cult-of-the-lamb-image-manifest.ts                  # 图标清单（P1）
components/game-wiki/cult-of-the-lamb-config.ts         # navigationSections（P1）
components/game-wiki/cult-of-the-lamb-hub.tsx           # GameHubConfig（P1）
```

**图标分档（实测源图短边中位数决定，不按统一尺寸）**：

| 128 档（319 个） | 256 档（725 个） |
|---|---|
| items(100px)、meals(93)、fleece(99)、traits(**58**) | structures(358)、tarot(312)、doctrines(512)、rituals(512)、weapons(159)、curses(174)、flockade(179)、relics(225) |

`traits` 源图只有 58px，页面里显示尺寸必须 ≤32 CSS px，否则放大发虚。

- 版本号进文件名：首版 `1.0.0`，游戏 build 号写在文件内 `gameVersion`，**不写进文件名**（build 号会变，文件名不宜频繁改）
- 图标：1044 个 webp，约 12 MB。Cloudflare 上限是单文件 25 MiB / 总数 20,000 文件，**占掉约 5% 的文件配额**
- 现有 `lib/game-articles.json` 里 cult-of-the-lamb 已有 10 篇攻略，**本方案新增的是数据库板块，不动那 10 篇**

---

## 10. 缺口与降级策略

| 缺口 | 处理 |
|---|---|
| `clothing` 48 条 0 图标 | 统一占位图 + 页面标注「Icon unavailable」，不编造 |
| `structures` 12 条缺图、`tarot` 9 条缺图、`weapons` 23 条缺图 | 同上 |
| `meals` 1 条缺图 | 同上 |
| `quests` / `quest_objectives` | **暂缓**。原名是目标模板（`Send <color=#FFD201>{0}</color> to the Mating Tent.`），不是可展示标题；55 列里 40+ 列是内部结构。要做得先人工定「章节 → 任务 → 目标」的叙事层，属于内容写作，不是数据整理 |
| `enemies` | **不做**。无名字无描述无图标，需要另找来源（官方 wiki / 游戏内实测） |
| `upgrade_types` 126 条有名字无描述 | 不进实体集；如后续要覆盖「升级/技能」板块，需先补描述 |
| `follower_looks` / `follower_names` | 不做实体，最多做附录列表 |
| `difficulty` / `progression_curves`（B 档） | `progression_curves` 只有中文工作标签（`curve_label_zh`）和中文单位，**英文站不能直接用**；要做需人工写英文 label + 单位，列为 Phase 4 可选 |

---

## 11. 执行顺序与验收

| 阶段 | 内容 | 状态 | 验收 |
|---|---|---|---|
| **P0 数据层** | 分层 / 去重合并 / 分类 / 洗文本 / 双文件输出 / 校验 | ✅ **已完成**（1118 实体） | 残留标签 0、slug 唯一、id 唯一、related 无悬空、public 无禁用字段 |
| **P1 图标** | 按 `icon-plan.json` 生成 webp（128/256 分档）+ image manifest | ✅ items+structures 已出 466 个 | 裁透明边后缩放进正方形画布 |
| **P2 页面** | 板块索引 + 实体详情（`GameShell` 三栏）+ `[[icon:]]` 行内组件 | ✅ items / structures 两个板块（481 页） | `npm run build` 通过；新路由 200、未上线板块 404 |
| **P3 数值页** | 难度对比表、成长曲线（需人工写英文 label） | ⏸ 可选 | — |
| **不做** | enemies、quests、upgrade_types、follower_looks/names | — | — |

每阶段结束都要报：**改了什么 / 怎么验证的 / 已知风险**（`AGENTS.md` §8）。

---

## 12. 明确不做

- 不把 `cotl\work\`（反编译源码、bundle 索引，含 199 MB 中间产物）纳入仓库
- 不把原始 1714 个 PNG 原样提交（只提被引用的 1044 个 webp）
- 不用枚举名、文件名、缩写去「翻译」缺失的名字或图标（上游铁律：缺什么留 null，不推断）
- 不在正文写「最大伤害」「最优 build」这类结论，除非有公式和实测样本
- 不为凑数把 `enemies` 之类的空表做成页面
- 不按名字跨板块去重（会吞掉同名但不同的实体，见 build report §3.2）

---

## 13. 已确认 & 仍待定

**已确认**：① 图标 128/256 按板块分档（见 §9）；② 中文字段只留 `*.internal.json`，不上站；③ 跳过「试跑板块」，直接全量 P0。

**仍待定**（P1 前需要）：
1. **tarot 里 10 条疑似错挂**（`Crusader's Blade`、`Divine Blast` 等武器/法术名出现在塔罗表）——删掉还是保留？
2. **教义 ↔ 仪式 27 组同名**（10 组描述完全相同）——两套页面都保留、还是仪式页吸收教义页？
3. **武器 58 组双图标**（`Weapon_Sword` vs `Icon_Weapon_Sword` 是两张不同的图）——用哪张？
