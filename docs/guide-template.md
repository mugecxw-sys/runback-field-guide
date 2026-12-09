# RUNBACK 深度攻略模板规范（Guide Template Standard）

> 本文件是 RUNBACK 全站深度攻略页的**统一设计与数据契约**（借鉴 Slotbound 攻略模板并抽离为全站通用件）。
> **后续所有新游戏或旧游戏重写的深度攻略，一律优先复用 `GameGuideTemplate` 与本规范**，不再各写一套散装页面。
> 站点面向国际玩家，正文一律使用**地道自然英文**，游戏专有名词（武器、护甲、技能、宝物、Boss、诅咒、NPC、成就等）**必须 100% 对齐游戏官方英文本地化原文**。

---

## 1. 核心组件与复用方式

| 文件 | 职责 | 是否通用 |
|---|---|---|
| `components/game-wiki/game-guide-template.tsx` | `GameGuideTemplate` 渲染器 + `GameGuidePageData` / `GameGuideChapter` / `GameGuideBlock` 类型 | ✅ 全站通用 |
| `components/game-wiki/game-guide-template.module.css` | 双主题（`night` 默认 + `data-theme="day"` 浅色）、0 圆角、1px 边框、等宽右对齐数字表格 | ✅ 全站通用 |
| `lib/{game}-guides-data.ts` | 该游戏的全部结构化攻略数据（纯 TypeScript 对象） | 按游戏编写 |
| `app/games/{game}/guides/[slug]/page.tsx` | 动态攻略路由（`generateStaticParams` + `generateMetadata` + `<GameGuideTemplate />`） | 按游戏接入 |

> **外壳约束（与 `docs/ui-brief.md` 保持一致）**：`GameGuideTemplate` 内部强制包裹 `GameWikiShell`（保留左侧栏 + 中间内容 + 右侧栏三栏骨架），自动注入 `Article` / `BreadcrumbList` 结构化数据与移动端章节目录。

---

## 2. 单篇攻略的标准结构（从上到下）

1. **Header 头部区**：
   - `eyebrow`：`{Game} Guide · {Topic}` + 返回攻略目录链接
   - `title`：清晰、含核心关键词的英文主标题
   - `versionLabel`：明确标注数据核验版本（如 `DefaultPackage 2026-11-05-1433 · Il2Cpp Verified`）
   - `tldr`：1 段 2–4 句的 **TL;DR / Executive Summary**，让老玩家 5 秒抓住核心结论
   - `meta`（3–4 格关键指标条）：如 Patch Baseline、Core Scope、Key Takeaway
2. **章节快速跳转栏（Chapter Nav）**：
   - 自动按 `chapters` 生成 `01`、`02`、`03`... 锚点胶囊，支持长文一键跳转
3. **编号章节（`chapters[]`）**：
   - 每个章节含 `id`、`badge`（`01`/`02`...）、`navLabel`、`title`、可选 `lead`，以及有序的 `blocks[]`
4. **延伸阅读（`relatedLinks[]`）**：
   - 底部 2–4 个站内直链（串接 Wiki 分类筛选页与相邻深度攻略，提升内链密度）

---

## 3. 8 种标准内容块（`GameGuideBlock`）选用指南

| Block 类型 | 适用场景 | 示例 |
|---|---|---|
| `prose` | 机制解读、背景说明、实战思路 | 伤害管线解读、路线节奏说明 |
| `metrics` | 2–4 个核心数字结论（等宽大字高亮） | 强化增幅 `+126.3%`、Boss 血量膨胀 `+44%` |
| `formula` | 代码/解包核验公式或乘区组装链 | `ATK × damage_rate → ×Crit → ...`（未闭合项必须声明） |
| `table` | 装备/护甲/Boss/符文/刻印/NPC 对照表 | 9 大武器流派表、22 项 Boss 面板与悬赏表 |
| `cards` | 带游戏图标的推荐装备/宝物/Boss 卡片（可直链 Wiki） | 核心枢纽宝物、毕业护甲推荐 |
| `rules` | 编号优先级 / 阶段路线 / 组合套餐 | T0→T2 副属性抓位、主线 12 阶段、速刷组合 |
| `callout` | `warn`（常见翻车/避坑/未闭合边界）或 `good`（核心结论/推荐） | 「护甲主属性加血不加防」「高危诅咒必净化」 |
| `checklist` | 局内/局前核对清单、成就/发育步骤 | 进 Boss 房前自检、噩梦开荒三步清单 |

---

## 4. 内容与数据铁律（每篇上线前必查）

1. **官方英文术语零臆造**：凡游戏内出现的武器、护甲、技能、宝物、Boss、诅咒、设施、NPC、成就，必须从解包 `name_en` / `UI_UniformType` 精确核对，**禁止凭感觉直译中文**（例如 `EntityData_THW_027` 是 `Crystal Scale Blade`，不是 `Iron Sword`）。
2. **实证边界透明**：已通过解包或反编译证实的数值直接写明；尚未闭合的公式或待实测手感（`pending`）必须用 `callout (warn)` 或文字如实标注，**严禁编造最终 DPS 结论**。
3. **不留内部调试代号**：正文面向玩家，除非是攻略明确需要对照的 ID（如任务阶段），否则不要把 `EntityData_*`、`InterMaxHp` 当作玩家日常用语堆砌，应写成 `Max HP (verified via client data)`。
4. **URL 兼容**：若旧站已有同主题短攻略，**严禁直接删除旧 URL 造成 404**；要么保留旧 URL 作为重定向/兼容，要么在 `next.config.ts` 的 `redirects()` 中补 301 映射。
5. **验收标准**：新增/修改攻略后必须通过 `npx oxlint`、`npm run build`、本地 `http://localhost:3100` 明暗双主题检查与无断图检查，并同步写入 `app/sitemap.ts` 与本地 `CHANGELOG.local.md`。
