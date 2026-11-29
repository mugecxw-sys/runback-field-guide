#!/usr/bin/env python3
"""
Exports 9 Kings game sprites listed in lib/9-kings/internal/icon-plan.internal.json
from the read-only source package into lossless crisp pixel-art WebP assets under
public/images/games/9-kings/<kind>/<slug>.webp.

Usage:
  python scripts/9-kings/export-icons.py [--source "C:/Users/46067/Desktop/9kings 数据包"]
"""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_SOURCE = Path(r"C:\Users\46067\Desktop\9kings 数据包")
PLAN_PATH = REPO_ROOT / "lib" / "9-kings" / "internal" / "icon-plan.internal.json"
DIMS_OUT_PATH = REPO_ROOT / "lib" / "9-kings" / "internal" / "icon-dimensions.internal.json"


def find_source_sprite(icons_root: Path, file_name: str) -> Path | None:
    direct = icons_root / file_name
    if direct.is_file():
        return direct
    for sub in ("sprites", "png", "assets", "cards"):
        candidate = icons_root / sub / file_name
        if candidate.is_file():
            return candidate
    for p in icons_root.rglob(file_name):
        if p.is_file():
            return p
    return None


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE)
    args = parser.parse_args()

    if not PLAN_PATH.is_file():
        raise FileNotFoundError(f"Missing icon plan at {PLAN_PATH}. Run build-dataset.mjs first.")

    plan = json.loads(PLAN_PATH.read_text(encoding="utf-8"))
    icons_root = args.source / "icons"
    if not icons_root.is_dir():
        raise FileNotFoundError(f"Source icons directory not found: {icons_root}")

    exported: list[dict[str, object]] = []
    missing: list[str] = []

    for item in plan["items"]:
        src_path = find_source_sprite(icons_root, item["sourceFile"])
        if src_path is None:
            missing.append(item["sourceFile"])
            continue

        out_path = REPO_ROOT / item["targetRelPath"]
        out_path.parent.mkdir(parents=True, exist_ok=True)

        with Image.open(src_path) as im:
            rgba = im.convert("RGBA")
            w, h = rgba.size
            # Preserve crisp native pixel grid via lossless WebP
            rgba.save(out_path, "WEBP", lossless=True, quality=100, method=6)

        public_src = "/" + item["targetRelPath"].removeprefix("public/").replace("\\", "/")
        exported.append(
            {
                "kind": item["kind"],
                "slug": item["slug"],
                "label": item["label"],
                "src": public_src,
                "width": w,
                "height": h,
            }
        )

    if missing:
        raise RuntimeError(f"Missing {len(missing)} source sprites: {missing[:10]}")

    DIMS_OUT_PATH.write_text(
        json.dumps(
            {
                "game": "9-kings",
                "count": len(exported),
                "items": exported,
            },
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )
    print(f"Exported {len(exported)} crisp WebP icons for 9-kings (0 missing).")


if __name__ == "__main__":
    main()
