# Cult of the Lamb · 数据包 vs 存档报告 逐项复核

> 复核日期：2026-11-28 ｜ 数据源：`cotl/data/*.json`（build 25223484）+ 本站 public 数据
> 被复核对象：`work\diff_report2.md` 的结论（存档 / 游戏实际 两列）

## 1. 总表（差异值 = 数据包实测 − 报告「游戏实际」）

| 类别 | 中文映射 | 报告-存档 | 报告-游戏实际 | 数据包实测 | 差异值 | 判定 |
|---|---|---:|---:|---:|---:|---|
| Clothing | 服装 | 48 | 48 | 48 | 0 | ✅ 一致 |
| Doctrines | 教义 | 74 | 74 | 74 | 0 | ✅ 一致（74 = 72 有名字 + None + 2 个 Special；6 个 Category_* 与 Count 是哨兵） |
| Fleece | 毛纺 | 34 | 34 | 34 | 0 | ✅ 一致 |
| Tarot | 塔罗牌 | 104 | 104 | 104 | 0 | ✅ 一致（105 行含 Count 哨兵） |
| Fish | 鱼 | 13 | 13 | 12 | −1 | ⚠️ 数据包少 1：12 种鱼 = 9 有名字 + 3 无名（COD/PIKE/CATFISH）；报告 13 若含鱼竿则一致 |
| Curse pool | 诅咒池 | 7 | 7 | 7 | 0 | ✅ 一致 |
| Structures | 建筑 | 511 | 465 | 517 | 报告视 511；数据包 517 行 | ⚠️ 数法不同：517 行里 43 条是死数据（报告 41 = 去掉 NONE、PLACEMENT_REGION 两个哨兵） |
| Upgrades | 升级 | 348 | 347 | 347 | 0 | ✅ 数据包已是 347，没有 Count；348 是存档侧口径 |
| Items | 物品 | 21 | 203 | 203 | 0（有图标数一致） | ✅ 203 = 有图标的行数；本站展示 145，差额见 §4 |
| Recipes | 配方 | 25 | 35 | 35 | 0 | ✅ 35 = 23 料理配方 + 12 饮品配方；数据包里没有 BURNED/MUSHROOMS/ROTTEN |
| Weapon pool | 武器池 | 7 | 8 | 8 | 0 | ✅ 8 类齐全，含 Chain（锁链 9 阶） |
| Quests | 任务 | 54 | 87 | 54 / 87 | 0 | ✅ 54 任务模板 / 87 目标模板，运行时动态生成 |

## 2. 建筑：517 行拆解（报告的三档口径复核）

| 分档 | 报告 | 数据包实测 | 差异 | 说明 |
|---|---:|---:|---:|---|
| 无中文名 + 无 prefab（死数据） | 41 | 43 | +2 | 数据包把 `NONE`、`PLACEMENT_REGION` 也算进来了；剔除后正好 41 |
| 有中文名、无 prefab（疑似解包遗漏） | 5 | 5 | 0 | 建议保留，见下表 |
| 有 prefab、无建造图标（走升级链解锁） | 188 | 188（其中 144 有 prefab） | 0 | 188 = 517 − 329（有图标行数），与报告一致 |

### 2.1 有中文名但解包没抓到 prefab 的 5 条（建议保留）

| data_id | 内部 ID | 中文名 | 英文名 |
|---:|---|---|---|
| 56 | `DANCING_FIREPIT` | 火堆 | Fire Pit |
| 102 | `DECORATION_LAMB_STATUE` | 圣羊雕像 | Lamb Statue |
| 142 | `DECORATION_SHRUB` | 简朴矮树 | Simple Shrub |
| 168 | `FEAST_TABLE` | 盛宴桌 | Feasting Table |
| 265 | `KITCHEN_II` | 厨房 II | Kitchen |

### 2.2 判定为死数据、无中文名的 43 条

这些既没有中文名也没有 prefab，属于枚举占位/界面占位。报告列了 41 个，数据包多出 `NONE` 和 `PLACEMENT_REGION` 两个哨兵。

```
NONE, MONSTER_HIVE, BUSH, GRASS, FIRE, ROCK, SEED_FLOWER, PLACEMENT_REGION
DEMOLISH_STRUCTURE, MOVE_STRUCTURE, ONE, TWO, THREE, SACRIFICIAL_TEMPLE_2, BLOODMOON_OFFERING, DECORATION_FLOWER_BOX_2
DECORATION_FLOWER_BOX_3, TEMPLE_BASE, TEMPLE_BASE_EXTENSION1, TEMPLE_BASE_EXTENSION2, SHRINE_BASE, RATAU_SHRINE, EDIT_BUILDINGS, FISHING_SPOT
SHRINE_WEATHER_BLIZZARD, SHRINE_WEATHER_HEATWAVE, SHRINE_WEATHER_TYPHOON, IGNORE_1, IGNORE_2, DRINK_BEER, DRINK_WINE, DRINK_COCKTAIL
DRINK_EGGNOG, DRINK_MUSHROOMJUICE, DRINK_POOPJUICE, DRINK_GIN, MAGMA_STONE_HITTABLE, LIGHTNING_SHARD_HITTABLE, DRINK_CHILLI, DRINK_LIGHTNING
DRINK_SIN, DRINK_GRASS, DRINK_MILKSHAKE
```

## 3. 升级：101 个无图标（官方图集缺项，非数据错误）

| 项 | 数量 | 说明 |
|---|---:|---|
| 升级总数 | 347 | 无 Count 哨兵 |
| 有图标 | 246 | |
| 无图标 | 101 | 其中只有 25 条有英文名，其余连名字也没有（`Combat_ExtraHeart1` 这类内部项） |

## 4. 物品：203 → 本站 145 的漏斗

| 步骤 | 数量 | 说明 |
|---|---:|---|
| items 表总行 | 237 | 枚举全量 |
| 有图标 | 203 | 与报告的「游戏实际 203」一致 |
| 有英文名 | 181 | 其中 178 条有图标、3 条无图标 |
| 有名 + 有描述 | 170 | 缺描述的 11 条不进 wiki |
| 本站 items 板块 | 145 | 再扣掉 25 条料理（已拆到 Meals 板块，避免重复） |

## 5. 配方：35 = 23 料理 + 12 饮品

- 料理配方：23 条
- 饮品配方：12 条（DRINK_BEER、DRINK_CHILLI、DRINK_COCKTAIL、DRINK_EGGNOG、DRINK_GIN、DRINK_GRASS、DRINK_LIGHTNING、DRINK_MILKSHAKE、DRINK_MUSHROOM_JUICE、DRINK_POOP_JUICE、DRINK_SIN、DRINK_WINE）
- 数据包里没有 `MEAL_BURNED` / `MEAL_MUSHROOMS` / `MEAL_ROTTEN` 作为配方 → 报告说的「多 3」是存档侧脏数据，不是我们表里的问题

## 6. 武器池：8 类（含报告缺失的 Chain）

| 内部 ID | 中文映射 | 阶级数 |
|---|---|---:|
| Sword | 剑 | 9 |
| Chain | 锁链 | 9 |
| Axe | 斧 | 8 |
| Hammer | 锤 | 8 |
| Dagger | 匕首 | 8 |
| Gauntlet | 拳套 | 8 |
| Blunderbuss | 火枪 | 8 |
| Shield | 盾 | 7 |

## 7. 鱼：12 种，3 种缺名字

| 内部 ID | 中文名 | 英文名 | 图标 |
|---|---|---|---|
| `FISH` | 鲑鱼 | Salmon | 有 |
| `FISH_SMALL` | 鲦鱼 | Minnow | 有 |
| `FISH_BIG` | 鲔鱼 | Tuna | 有 |
| `FISH_CRAB` | 螃蟹 | Crab | 有 |
| `FISH_LOBSTER` | 龙虾 | Lobster | 有 |
| `FISH_OCTOPUS` | 章鱼 | Octopus | 有 |
| `FISH_SQUID` | 鱿鱼 | Squid | 有 |
| `FISH_SWORDFISH` | 剑鱼 | Swordfish | 有 |
| `FISH_BLOWFISH` | 鲀 | Blowfish | 有 |
| `FISH_COD` | — | — | 无 |
| `FISH_PIKE` | — | — | 无 |
| `FISH_CATFISH` | — | — | 无 |

结论：`FISH_COD / FISH_PIKE / FISH_CATFISH` 在枚举里存在，但本地化表没有词条、也没有图标（`no_localization_term`）。

## 8. 复核后需要修的数据（本站侧）

| # | 问题 | 影响 | 建议 |
|---|---|---|---|
| 1 | 3 种鱼无名字无图标（COD/PIKE/CATFISH） | wiki 只有 9 种鱼 | 从游戏内补名字 + 截图，或标注「未本地化」 |
| 2 | 2 条教义无名字（Special_Halloween、Special_BecomeDisciple） | 教义 72 而非 74 | 确认这两个是否为活动内容 |
| 3 | 25 条物品有图标但无名字（181 有名字的里有 3 条反而没图标） | 不进 wiki | 已列入缺口清单 D1 节，需游戏内确认名字 |
| 4 | 101 个升级无图标、其中 76 个无名字 | upgrade_types 未上线 | 官方图集缺项，先不上线 |
