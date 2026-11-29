#!/usr/bin/env python
"""生成缺口清单 docs/cult-of-the-lamb-gaps.md（可重复运行）

输入（只读）：
  public/data/cult-of-the-lamb-*.json          已上站的实体（判断哪些没有图标）
  lib/cult-of-the-lamb/internal/merged.json    合并记录
  lib/cult-of-the-lamb/internal/duplicate-names.json
  <src>/data/items.json, doctrines.json        未上站的无名条目
  <src>/data/clothing.json, structures.json    材料成本（帮助在游戏里辨认）

用法：
  python scripts/cotl/build-gap-report.py
  python scripts/cotl/build-gap-report.py --src "D:/cotl"
"""
import glob
import json
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
DEFAULT_SRC = r"C:\Users\46067\Desktop\cotl"

SIZES = {"clothing": 128, "structures": 256, "tarot": 256, "traits": 128, "doctrines": 256, "meals": 128}
WHERE = {
    "clothing": "裁缝台（Tailor）里可制作；解锁后出现在服装列表",
    "structures": "建造菜单（Build）；Shrine / Food Storage 的 II–IV 是升级后出现",
    "tarot": "地牢内抽到的塔罗牌",
    "traits": "教徒特质；Ex-Cult Leader 来自转化的前教主，Chionophile 是冬季特质",
    "doctrines": "布道（Sermon）里可选；Bonfire Ritual II 需先升级",
    "meals": "烹饪失败时产出（Burnt Meal）",
}

# D1 的「中文线索」：从枚举名直译，只用于在游戏里辨认，不是官方中文名
ENUM_HINT = {
    "WHEAT": "小麦",
    "VINES": "藤蔓",
    "STAINED_GLASS": "彩绘玻璃",
    "FLOWERS": "花",
    "BLUE_PRINT": "蓝图",
    "WEAPON_CARD": "武器卡",
    "CURSE_CARD": "咒术卡",
    "SOUL_FRAGMENT": "灵魂碎片",
    "MUSHROOM_BIG": "大蘑菇",
    "KEY": "钥匙",
    "MEAT_ROTTEN": "腐烂的肉",
    "MEAL_ROTTEN": "腐烂的料理",
    "SEEDS": "种子（通用图标）",
    "INGREDIENTS": "食材（通用图标）",
    "SEED_FLOWER_WHITE": "白花种子",
    "SEED_TREE": "树种（橡子图标）",
    "ROPE": "绳子",
    "BLOOD_STONE": "血石",
    "FOUND_ITEM_DECORATION_ALT": "装饰品（替换版本）",
    "BROKEN_WEAPON_BLUNDERBUSS": "损坏的火枪",
    "REPAIRED_WEAPON_BLUNDERBUSS": "修复的火枪",
}


def load(path):
    with open(path, encoding="utf-8-sig") as fh:
        return json.load(fh)


def esc(value):
    return (value or "").replace("|", "\\|").replace("\n", " ")


def main():
    src = DEFAULT_SRC
    argv = sys.argv[1:]
    if "--src" in argv:
        src = argv[argv.index("--src") + 1]

    boards = []
    for path in sorted(glob.glob(os.path.join(REPO, "public", "data", "cult-of-the-lamb-*-1.0.0.json"))):
        data = load(path)
        if isinstance(data, dict) and "entities" in data:
            boards.append(data)

    no_icon = []
    for board in boards:
        for entity in board["entities"]:
            if not entity.get("icon"):
                no_icon.append((board["kind"], board["label"], entity["name"], entity["slug"], entity["description"]))

    costs = {}
    for kind, table in (("clothing", "clothing"), ("structures", "structures")):
        for row in load(os.path.join(src, "data", table + ".json")):
            name = (row.get("name_en") or "").strip()
            items = row.get("cost") or row.get("build_cost") or []
            if name and isinstance(items, list) and items:
                costs[(kind, name)] = " + ".join(
                    f'{c.get("amount", c.get("quantity"))} {c.get("item")}' for c in items if isinstance(c, dict)
                )

    merged = load(os.path.join(REPO, "lib", "cult-of-the-lamb", "internal", "merged.json"))
    dup = load(os.path.join(REPO, "lib", "cult-of-the-lamb", "internal", "duplicate-names.json"))
    same_desc = [r for r in dup["rows"] if r["same_description"]]
    diff_desc = [r for r in dup["rows"] if not r["same_description"]]

    items = load(os.path.join(src, "data", "items.json"))
    doctrines = load(os.path.join(src, "data", "doctrines.json"))
    icons_dir = os.path.join(src, "icons")

    unnamed_items = [r for r in items if r.get("icon_id") and not r.get("name_en")]
    unnamed_fish = [
        r for r in items if str(r.get("enum_member", "")).startswith("FISH") and not r.get("name_en")
    ]
    unnamed_doctrines = [r for r in doctrines if r.get("enum_member") in ("Special_Halloween", "Special_BecomeDisciple")]

    out = []
    w = out.append
    w("# Cult of the Lamb · 缺口清单（供游戏内补拍 / 补名字）")
    w("")
    w("> 生成：`python scripts/cotl/build-gap-report.py` · 数据版本 build 25223484")
    w("> A 节＝缺图标（可在游戏内补拍）；D 节＝缺名字（需要游戏内确认名字，缺图标的顺带补图）。")
    w("")
    w("## A. 缺图标（可截图补齐）")
    w("")
    w("补图流程：按「在游戏里哪里找」进入界面截图 → 存成第 4 列路径 → 跑 `node scripts/cotl/build-image-manifest.mjs`。")
    w("")
    w(f"共 **{len(no_icon)}** 条。")
    w("")
    w("| # | 板块 | 名称 | 目标文件 | 尺寸 | 在游戏里哪里找 | 材料（帮助辨认） |")
    w("|---|---|---|---|---|---|---|")
    for index, (kind, label, name, slug, _desc) in enumerate(sorted(no_icon, key=lambda r: (r[0], r[2])), 1):
        cost = costs.get((kind, name), "")
        w(f"| {index} | {label} | {esc(name)} | `public/images/games/cult-of-the-lamb/{kind}/{slug}.webp` | {SIZES.get(kind, 128)}px | {WHERE.get(kind, '')} | {esc(cost)} |")
    w("")
    w("## D. 缺名字（需要游戏内确认名字）")
    w("")
    w("这些条目在枚举里存在、也有图标，但本地化表里没有词条，所以没上站。")
    w("补到名字后，跑 `node scripts/cotl/build-dataset.mjs` 就会进数据（图标文件要放进 `public/images/games/cult-of-the-lamb/<板块>/<slug>.webp`）。")
    w("")
    w(f"### D1. 物品：{len(unnamed_items)} 条有图标但无名字")
    w("")
    w("左边是内部枚举名，中间是在源包里已经解出来的图标（可以先看图标认，再去游戏里确认名字）。")
    w("")
    w("| # | 内部 ID | 已解出的图标 | 图标文件 | 中文线索（枚举直译，非官方译名） |")
    w("|---|---|---|---|---|")
    for index, row in enumerate(sorted(unnamed_items, key=lambda r: str(r.get("enum_member"))), 1):
        icon_id = str(row.get("icon_id") or "")
        exists = os.path.exists(os.path.join(icons_dir, icon_id + ".png"))
        member = str(row.get("enum_member") or "")
        hint = ENUM_HINT.get(member)
        if not hint and member.startswith("GRASS"):
            hint = "草（变体 " + member.replace("GRASS", "") + "）"
        w(f"| {index} | `{member}` | `{icon_id}` | {'✅' if exists else '❌'} | {esc(hint or '—')} |")
    w("")
    w(f"### D2. 鱼：{len(unnamed_fish)} 条既无名字也无图标")
    w("")
    w("| # | 内部 ID | 说明 |")
    w("|---|---|---|")
    for index, row in enumerate(unnamed_fish, 1):
        w(f"| {index} | `{row.get('enum_member')}` | 本地化无词条、图标也未解出；补名字 + 截图 |")
    w("")
    w(f"### D3. 教义：{len(unnamed_doctrines)} 条无名字")
    w("")
    w("| # | 内部 ID | data_id | 说明 |")
    w("|---|---|---|---|")
    for index, row in enumerate(unnamed_doctrines, 1):
        w(f"| {index} | `{row.get('enum_member')}` | {row.get('data_id')} | 疑似季节活动 / 特殊剧情内容，需确认是否在正式版可用 |")
    w("")
    w("## B. 已合并的重复页（301）")
    w("")
    w(f"共 **{len(merged['rows'])}** 条。规则：武器 > 法术 > 仪式 > 特质 > 塔罗 > 教义；同板块保留不带 `-2` 的。")
    w("")
    w("| # | 名称 | 被合并地址 | 301 到 |")
    w("|---|---|---|---|")
    for index, row in enumerate(sorted(merged["rows"], key=lambda r: r["name"]), 1):
        w(f"| {index} | {esc(row['name'])} | `/games/cult-of-the-lamb/{row['from']}` | `/games/cult-of-the-lamb/{row['to']}` |")
    w("")
    w(f"## C. 同名但描述不同（不合并，保留 {len(diff_desc)} 组）")
    w("")
    w("| 名称 | 页面 |")
    w("|---|---|")
    for row in sorted(diff_desc, key=lambda r: r["name"]):
        w(f"| {esc(row['name'])} | {', '.join(row['entries'])} |")
    w("")

    out_path = os.path.join(REPO, "docs", "cult-of-the-lamb-gaps.md")
    with open(out_path, "w", encoding="utf-8") as fh:
        fh.write("\n".join(out) + "\n")
    print(f"写出 {out_path}")
    print(f"  A 缺图标 {len(no_icon)} · D1 无名物品 {len(unnamed_items)} · D2 无名鱼 {len(unnamed_fish)} · D3 无名教义 {len(unnamed_doctrines)}")
    print(f"  B 已合并 {len(merged['rows'])} · C 同名不同描述 {len(diff_desc)}")


if __name__ == "__main__":
    main()
