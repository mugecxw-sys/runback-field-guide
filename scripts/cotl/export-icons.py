#!/usr/bin/env python
"""Cult of the Lamb —— P1 图标导出（按 icon-plan.json 生成 webp）

用法：
    python scripts/cotl/export-icons.py            # 默认导出 items + structures
    python scripts/cotl/export-icons.py items      # 只导某个板块
    python scripts/cotl/export-icons.py --src "D:/cotl"

规则：
  - 源图先裁掉透明边（Alpha bbox），再等比缩放进 size×size 画布，居中留 4% 安全边。
    直接按原尺寸缩放会让 508×508 里只有 406×332 内容的山寨图集缩略图显得过小。
  - 不做锐化/调色，保持原始像素。
  - 缺源图的不生成、不猜，记入 icon-export.json 的 skipped。
"""
import json
import os
import sys

from PIL import Image

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))

DEFAULT_SRC = r"C:\Users\46067\Desktop\cotl"
DEFAULT_KINDS = ["items", "structures"]


def parse_args(argv):
    src = DEFAULT_SRC
    kinds = []
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == "--src" and i + 1 < len(argv):
            src = argv[i + 1]
            i += 2
            continue
        kinds.append(a)
        i += 1
    return src, (kinds or DEFAULT_KINDS)


def fit_square(img, size):
    """裁透明边 → 等比放进 size×size → 居中，留 4% 边。"""
    img = img.convert("RGBA")
    bbox = img.getchannel("A").getbbox()
    if bbox:
        img = img.crop(bbox)
    inner = max(1, int(round(size * 0.92)))
    w, h = img.size
    scale = min(inner / w, inner / h)
    new_size = (max(1, int(round(w * scale))), max(1, int(round(h * scale))))
    resized = img.resize(new_size, Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.paste(resized, ((size - new_size[0]) // 2, (size - new_size[1]) // 2), resized)
    return canvas


def main():
    src, kinds = parse_args(sys.argv[1:])
    plan_path = os.path.join(REPO, "lib", "cult-of-the-lamb", "internal", "icon-plan.json")
    if not os.path.exists(plan_path):
        sys.exit(f"找不到 {plan_path}，先跑 node scripts/cotl/build-dataset.mjs")

    with open(plan_path, encoding="utf-8") as f:
        plan = json.load(f)

    written = 0
    skipped = []
    per_kind = {}

    for row in plan["rows"]:
        kind = row["kind"]
        if kind not in kinds:
            continue
        source = os.path.join(src, row["source"].replace("/", os.sep))
        out_path = os.path.join(REPO, row["target"].replace("/", os.sep))
        if not os.path.exists(source):
            skipped.append({"kind": kind, "slug": row["slug"], "icon_id": row["icon_id"], "reason": "source_missing"})
            continue

        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        with Image.open(source) as im:
            canvas = fit_square(im, int(row["size"]))
        canvas.save(out_path, "WEBP", quality=90, method=6)
        written += 1
        per_kind[kind] = per_kind.get(kind, 0) + 1

    report = {
        "kinds": kinds,
        "written": written,
        "perKind": per_kind,
        "skipped": skipped,
    }
    out = os.path.join(REPO, "lib", "cult-of-the-lamb", "internal", "icon-export.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)
        f.write("\n")

    total_bytes = 0
    for kind in kinds:
        d = os.path.join(REPO, "public", "images", "games", "cult-of-the-lamb", kind)
        if os.path.isdir(d):
            for name in os.listdir(d):
                total_bytes += os.path.getsize(os.path.join(d, name))

    print(f"导出 {written} 个图标（跳过 {len(skipped)}）")
    for kind in kinds:
        print(f"  {kind:12} {per_kind.get(kind, 0):4} 个")
    print(f"  体积合计 {total_bytes / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
