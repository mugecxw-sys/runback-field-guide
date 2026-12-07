# Dungeonbound 数据包落地说明

## 数据基线

- 游戏数据版本：`1.0.27`（基于 `1.0.25` 提取包 + `Dungeonbound_1.0.27_delta` 增量补丁，Steam build 27200292）
- 本次纳入：31 张表、12,166 条记录、1,290 个图标（其中 7 张变化表与索引/图标清单生成 `-1.0.27.json`，其余 24 张未变化表沿用 `-1.0.25.json` 历史基线）
- 站内索引：`public/data/dungeonbound-index-1.0.27.json`
- 版本化表数据：`public/data/dungeonbound-<table>-1.0.27.json`（变化表）与 `public/data/dungeonbound-<table>-1.0.25.json`（未变化表）
- 图标索引：`public/data/dungeonbound-icons-1.0.27.json`
- 重建脚本：`scripts/prepare-dungeonbound-package.py`

每张表沿用 RUNBACK board 的外层结构（`game`、`kind`、`gameVersion`、`count`、`entities`）。条目保留源表解析字段于 `sourceData`，并有统一的 `id`、`slug`、`name`、`icon`、`provenance`。冗余的 `raw_fields` 字符串未复制；其解析后的字段都保留在 `sourceData`。索引记录每张源表的 SHA-256，方便确认是否对应同一份提取数据。

## 内容关系

| RUNBACK 可用板块 | 数据文件 | 关系与用途 |
|---|---|---|
| Items | `dungeonbound-items-1.0.25.json` | 766 件物品；与描述表按 `data_id` 关联，并附上所有获取途径。物品特有字段、网格形状、加成和触发条件留在 `sourceData`。 |
| Enemies | `dungeonbound-enemies-1.0.25.json` | 320 名敌人；`acts.enemies` / `acts.boss` 保留原引用值。 |
| Heroes | `dungeonbound-roguelite-characters-1.0.25.json` | 43 个 Roguelite 角色；起始装备与遗物引用保留原 ID，退役标记不剔除。 |
| Relics | `dungeonbound-relics-1.0.25.json` | 142 个遗物；`text` 作为游戏内原描述，结构化效果仍在 `sourceData`。 |
| Skill trees | `dungeonbound-skill-tree-nodes-1.0.25.json` | 504 个节点；按 `tree_id` 分组，保留成本、最大等级和前置节点 ID。 |
| Dungeons / Acts | `dungeonbound-dungeons-1.0.25.json`、`dungeonbound-acts-1.0.25.json` | 地牢与战役章节分表，`campaign_dungeon`、敌人、Boss 等链接不合并成推断关系。 |
| Guides / Systems | `quests`、`roguelite-quests`、`drop-rules`、`drop-rarity-odds`、`set-bonuses`、`formulas` 等表 | 源逻辑与原始证据字段保留，后续写机制页面时再按 schema 解释。 |

索引文件列出全部 31 张表的输出文件、记录数、源文件和来源哈希。`role: support` 的表供关联、审查或后续机制说明使用；不会因为出现在包里就自动成为独立页面。

## 图标

所有可从 `mapping/icon_paths.csv` 精确映射的图标被无损转换为 WebP，输出到 `public/images/games/dungeonbound/icons/`，数据条目的 `icon` 指向这些 WebP 路径。该媒体目录遵循 RUNBACK 规则，不进入 Git；目前是本地预览素材，尚未上传 R2。

图标 ID 只按原映射表匹配，不根据名称猜路径。`dungeonbound-icons-1.0.25.json` 区分缺失的 `icon_id` 与未导出的辅助图像路径：3 个物品图标 ID 未解析；另有 6 个代码派生或装饰路径没有导出图标映射。没有文件的条目不生成虚假图标 URL。

## 已知数据边界

- 物品描述表有 596/766 条至少一行可渲染；其余描述保留 `unresolvedLines`，不补写推测效果。
- Act 4–5 没有显式稀有度概率表；`drop-rarity-odds` 仅包含源代码可复算的记录。
- 214 条状态 ID 引用中有代码内定义的状态；原始 ID 保留，不强行映射到资源表。
- `localization`、`enemy-templates`、`story-shots` 等辅助表也随包保留，但它们不等同于经过人工校对的攻略正文。
- 未复制提取包的 `raw/` 目录。该目录包含密钥恢复产物和解包中间文件，不属于站点数据包。

## 重建

```powershell
python scripts/prepare-dungeonbound-package.py --source "C:\Users\46067\Desktop\dungeonbound_wiki"
```

脚本默认拒绝覆盖已有 JSON；只有确需重建时才加 `--overwrite`。已有 WebP 若格式与尺寸匹配会复用；替换已有媒体文件需显式传入 `--overwrite-media`。
