# 9 Kings 数据整理与分类构建报告

> 生成时间：`2026-11-29` ｜ 公共数据集 schema 版本：`1.0.0` ｜ 游戏版本号：`0.7.22`

## 1. 整理原则（零 raw JSON 泄漏 & 仅游戏实际数值 & 策略 A）

1. **执行策略 A**：公共百科只开放 9 个核心板块（共 199 条实体），不单独开设 `/enemies` 与 `/summons` 列表页。召唤物（`Imp`、`Demon`、`Sporeling`、`Walls`、`Stronghold Tower`、`Frog`）实际战斗数值已内嵌至对应卡牌（`Cemetery`、`Demon's Altar`、`Mycelium`、`Wallmaker`、`Pagoda`、`Stronghold`）与法令（`Abracadabra`）；7 位可玩国王的最终 Boss 战斗数值已内嵌至对应 `Kings` 条目；其余敌方单位与未实装存根收归 `lib/9-kings/internal/` 内部归档。
2. **主图标规范**：可玩卡牌主图采用 `63×49`（`Blacksmith` 为 `63×48`）卡面原图无损导出；国王同时配备 `50×50` 头像与 `115×171` 解锁卡图，特权（`29×36`）、法令（`29×30`）、预言（`36×36`）、商人（`115×171`）共规划 **163** 张 WebP 精灵图标，网页端按像素风 `image-rendering: pixelated` 渲染。
3. **屏蔽未使用的模板数值与尾差**：基于 `il2cpp_dump.cs` 审计并剔除非战斗建筑克隆默认数值与 Unity `float32` 尾差，统一换算 `hitsPerSecond`、`%` 暴击与难度每波倍率。
4. **分类分层保留**：未实装国王（`Nomads`、`Time`）、旧版废弃资源（`OLD*`/`zOLD*`/`zNOUSE*`）、Demo 配置及孤立本地化词条保留在 `lib/9-kings/internal/deferred-items.internal.json`，不污染前台页面。

## 2. 公共数据集清单（`public/data/9-kings-*.json`）

| 分类板块 | 文件名 | 条目数 | 说明 |
| :--- | :--- | ---: | :--- |
| **Cards** (`cards`) | `9-kings-cards-1.0.0.json` | 67 | — |
| **Kings** (`kings`) | `9-kings-kings-1.0.0.json` | 7 | — |
| **Perks** (`perks`) | `9-kings-perks-1.0.0.json` | 27 | — |
| **Royal Decrees** (`decrees`) | `9-kings-decrees-1.0.0.json` | 46 | — |
| **Prophecies & Blessings** (`prophecies`) | `9-kings-prophecies-1.0.0.json` | 5 | — |
| **Merchant Shops** (`merchants`) | `9-kings-merchants-1.0.0.json` | 3 | — |
| **Difficulty Ranks** (`difficulties`) | `9-kings-difficulties-1.0.0.json` | 25 | — |
| **Achievements** (`achievements`) | `9-kings-achievements-1.0.0.json` | 13 | — |
| **Core Game Systems** (`systems`) | `9-kings-systems-1.0.0.json` | 6 | — |
| **合计** | `9-kings-index-1.0.0.json` | **199** | **9 个独立分类文件** |

### 可玩卡牌细分（`cards` 共 67 张）

- **Troop**：18 张
- **Building**：14 张
- **Spell**：10 张
- **Castle**：7 张
- **Tome**：10 张
- **Tower**：8 张

> 注：原始 `cards.csv` 共 96 行 = 67 张可玩卡牌 + 5 个召唤实体（策略 A 已内嵌至卡牌/法令，原数据归档于 `strategy-a-battle-refs.internal.json`） + 14 个敌方单位/Boss（Boss 数值已内嵌至 `kings`，完整敌方清单归档于 `strategy-a-battle-refs.internal.json`） + 2 个遭遇 NPC（`Merchant` / `Diplomat`） + 8 个废弃/重复/未启用 token。

## 3. 内部模板值屏蔽与修正审计

- 已执行并记录数值屏蔽 / 口径修正共 **30** 项（详单见 `lib/9-kings/internal/stat-overrides-audit.internal.json`）。
- `Quarry` 序列化残留参数 `m_CostPerLevel: 9`、`Policy.Bounty` 误命名字段 `m_GoldPerEnemyDeath` 等内部参数均已拦截，仅保留游戏真实生效文本与数值。

## 4. 暂缓 / 待后续决定的归档项（`lib/9-kings/internal/deferred-items.internal.json`）

| 归档类别 | 数量 | 内容摘要 |
| :--- | ---: | :--- |
| 未实装国王存根 | 2 | `Nomads` · `Time` |
| 旧版 / 重复卡牌 | 6 | `Boar Enemy` · `OLDMecha_Big` · `OLDMecha_Mini` · `OLDMecha_Normal` · `OLDSplicer` · `Shrine 1` |
| 未启用 / 无文本 Token | 2 | `Bear` · `Garrison` |
| 废弃特权 (`zOLD*`) | 4 | `zOLDOfferer` · `zOLDOutlaw` · `zOLDSettler` · `zOLDVisionary` |
| 废弃 / 无文本法令 | 8 | `DemolitionCrew` · `Farshot` · `zNOUSEDDiplomacy` · `zNOUSEDInfinitykeep` · `zNOUSEMarketplace` · `zNOUSEProvidence` · `zNOUSEQualification` · `zNOUSEReinforce` |
| 旧版灾祸存根 | 4 | `Blizzard` · `Desertion` · `Earthquake` · `Inflation` |
| 未启用商店存根 | 1 | `SpecialStore` |
| Demo 波次配置 | 1 | `WaveOptions_DEMO` |
| 孤立 I2 未实装词条 | 17 | `Renovation` · `Temple` · `Colonies` · `Conscription` · `Diversification` · `Efficiency` 等 |

## 5. 已确认决策记录

1. **游戏版本号**：已确认并写入 `0.7.22`。
2. **图标切图与资源规范**：立绘卡图按 `63×49`（`Blacksmith` `63×48`）无损 WebP 导出，网页按像素风格 `image-rendering: pixelated` 展示。
3. **敌方/未实装条目展示策略**：已按策略 A 收口为 9 个公共板块（199 条实体），召唤物与 Boss 数值内嵌至卡牌/国王详情页。
