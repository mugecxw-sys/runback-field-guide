#!/usr/bin/env python3
"""Prepare the Dungeonbound 1.0.25 extraction for RUNBACK.

Reads only the extracted data/, mapping/, icons/, and icons_extra/ folders. It never reads
raw/, where the extraction workspace keeps sensitive recovery artifacts.
The generated JSON uses RUNBACK's versioned board envelope while retaining
the parsed source record and its provenance for later review.
"""

from __future__ import annotations

import argparse
import csv
import hashlib
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from pathlib import Path
from typing import Any

try:
    from PIL import Image
except ImportError as exc:  # pragma: no cover - environment message
    raise SystemExit("Pillow is required. Install it in the active Python environment.") from exc


TABLES = [
    "abilities", "acts", "champions", "characters", "classes",
    "drop_rarity_odds", "drop_rules", "dungeons", "encounters", "enemies",
    "enemy_templates", "formulas", "item_descriptions", "item_packs",
    "item_sources", "item_text_templates", "items", "localization",
    "name_tags", "patch_notes", "quests", "races", "relics",
    "roguelite_characters", "roguelite_quests", "set_bonuses",
    "skill_tree_nodes", "status_effects", "story_shots", "tomes", "traits",
]

LABELS = {
    "abilities": "Abilities",
    "acts": "Acts",
    "champions": "Champions",
    "characters": "Campaign Characters",
    "classes": "Classes",
    "drop_rarity_odds": "Drop Rarity Odds",
    "drop_rules": "Drop Rules",
    "dungeons": "Dungeons",
    "encounters": "Encounters",
    "enemies": "Enemies",
    "enemy_templates": "Enemy Templates",
    "formulas": "Combat Formulas",
    "item_descriptions": "Item Descriptions",
    "item_packs": "Item Packs",
    "item_sources": "Item Sources",
    "item_text_templates": "Item Text Templates",
    "items": "Items",
    "localization": "Localization",
    "name_tags": "Name Tags",
    "patch_notes": "Patch Notes",
    "quests": "Quests",
    "races": "Races",
    "relics": "Relics",
    "roguelite_characters": "Roguelite Heroes",
    "roguelite_quests": "Roguelite Quests",
    "set_bonuses": "Set Bonuses",
    "skill_tree_nodes": "Skill Tree Nodes",
    "status_effects": "Status Effects",
    "story_shots": "Story Shots",
    "tomes": "Tomes",
    "traits": "Traits",
}

SUPPORT_TABLES = {
    "drop_rarity_odds", "drop_rules", "enemy_templates", "formulas",
    "item_descriptions", "item_sources", "item_text_templates", "localization",
    "set_bonuses", "story_shots",
}


def load_json(path: Path) -> Any:
    with path.open("r", encoding="utf-8-sig") as stream:
        return json.load(stream)


def dump_json(value: Any) -> bytes:
    return (json.dumps(value, ensure_ascii=False, indent=2, allow_nan=False) + "\n").encode("utf-8")


def slugify(value: Any) -> str:
    text = str(value or "").strip().lower()
    text = re.sub(r"[^a-z0-9]+", "-", text).strip("-")
    return text or "entry"


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def fit_icon(width: int, height: int, max_edge: int) -> tuple[int, int]:
    scale = min(1, max_edge / max(width, height))
    return max(1, round(width * scale)), max(1, round(height * scale))


def compact_webp(image: Image.Image, quality: int, method: int) -> bytes:
    encodings = []
    for lossless in (False, True):
        output = BytesIO()
        image.save(
            output, format="WEBP", quality=80 if lossless else quality,
            method=min(method, 4) if lossless else method,
            lossless=lossless, alpha_quality=100,
        )
        encodings.append(output.getvalue())
    return min(encodings, key=len)


def read_icon_map(source: Path) -> dict[str, dict[str, Any]]:
    mapping_path = source / "mapping" / "icon_paths.csv"
    result: dict[str, dict[str, Any]] = {}
    with mapping_path.open("r", encoding="utf-8-sig", newline="") as stream:
        for row in csv.DictReader(stream):
            icon_id = row.get("icon_id", "")
            export_file = row.get("export_file", "")
            if not icon_id or not export_file:
                continue
            filename = Path(export_file.replace("\\", "/")).name
            result[icon_id] = {
                "iconId": icon_id,
                "sourceFile": f"icons/{filename}",
                "filename": Path(filename).with_suffix(".webp").name,
                "width": int(row["width"]) if row.get("width", "").isdigit() else None,
                "height": int(row["height"]) if row.get("height", "").isdigit() else None,
                "sourceMd5": row.get("md5") or None,
            }
    return result


def icon_candidates(row: dict[str, Any]) -> list[str]:
    values = []
    for key in ("icon_id", "icon_path", "portrait", "portrait_path", "texture"):
        value = row.get(key)
        if isinstance(value, str) and value.startswith("res://"):
            values.append(value)
    return values


def attach_extra_icons(
    source: Path, icons: dict[str, dict[str, Any]], tables: dict[str, list[dict[str, Any]]],
) -> dict[tuple[str, str], str]:
    """Match supplied artwork by source table and exact data ID."""
    matches: dict[tuple[str, str], str] = {}
    portraits: dict[str, list[str]] = {}
    for icon_id, entry in icons.items():
        if icon_id.startswith("res://sprites/characters/") and (source / entry["sourceFile"]).is_file():
            key = Path(icon_id).stem.replace(" ", "_")
            portraits.setdefault(key, []).append(icon_id)

    for table in ("characters", "classes", "races", "traits"):
        for row in tables[table]:
            data_id = row.get("data_id")
            if not isinstance(data_id, str) or not re.fullmatch(r"[A-Za-z0-9_ -]+", data_id):
                continue
            if table == "characters":
                source_file = f"icons_extra/recovered/{data_id}.png"
                icon_source = "recovered"
            else:
                source_file = f"icons_extra/badges/{table}__{data_id}.png"
                icon_source = "wiki-badge"
            if not (source / source_file).is_file():
                direct = portraits.get(data_id, []) if table == "characters" else []
                if len(direct) == 1:
                    matches[table, data_id] = direct[0]
                continue

            icon_id = source_file
            with Image.open(source / source_file) as image:
                width, height = image.size
            icons[icon_id] = {
                "iconId": icon_id,
                "sourceFile": source_file,
                "filename": f"{icon_source}__{table}__{data_id}.webp",
                "width": width,
                "height": height,
                "sourceMd5": None,
                "iconSource": icon_source,
                "sourceSha256": sha256(source / source_file),
            }
            matches[table, data_id] = icon_id
    return matches


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", required=True, type=Path, help="Dungeonbound extraction folder")
    parser.add_argument("--repo-root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--game-version", default="1.0.25")
    parser.add_argument("--verified-at", default="2026-12-04")
    parser.add_argument("--overwrite", action="store_true", help="Allow replacing generated JSON files")
    parser.add_argument("--overwrite-media", action="store_true", help="Allow replacing generated WebP icons")
    parser.add_argument(
        "--webp-quality",
        type=int,
        default=78,
        help="Lossy WebP quality from 1 to 100 (default: 78); alpha is encoded at full quality",
    )
    parser.add_argument(
        "--webp-method",
        type=int,
        choices=range(0, 7),
        default=6,
        help="WebP encoder effort from 0 to 6 (default: 6)",
    )
    parser.add_argument("--webp-max-edge", type=int, default=112, help="Maximum icon edge in pixels")
    args = parser.parse_args()
    if not 1 <= args.webp_quality <= 100:
        parser.error("--webp-quality must be between 1 and 100")
    if args.webp_max_edge < 1:
        parser.error("--webp-max-edge must be positive")

    source = args.source.resolve()
    repo_root = args.repo_root.resolve()
    data_dir = source / "data"
    mapping_dir = source / "mapping"
    icons_dir = source / "icons"
    if not data_dir.is_dir() or not mapping_dir.is_dir() or not icons_dir.is_dir():
        raise SystemExit("Source must contain data/, mapping/, and icons/ directories.")

    source_tables: dict[str, list[dict[str, Any]]] = {}
    for table in TABLES:
        path = data_dir / f"{table}.json"
        if not path.is_file():
            raise SystemExit(f"Missing source table: {path}")
        rows = load_json(path)
        if not isinstance(rows, list) or any(not isinstance(row, dict) for row in rows):
            raise SystemExit(f"Expected a JSON array of objects: {path}")
        source_tables[table] = rows

    icons = read_icon_map(source)
    extra_icons = attach_extra_icons(source, icons, source_tables)
    media_rel = Path("public/images/games/dungeonbound/icons")
    media_dir = repo_root / media_rel
    media_dir.mkdir(parents=True, exist_ok=True)

    # Keep enough pixels for 2x display at the Wiki's 52px card size.
    generated_icons: dict[str, dict[str, Any]] = {}
    icon_targets: list[tuple[Path, Path, dict[str, Any]]] = []
    for entry in icons.values():
        source_file = source / entry["sourceFile"]
        if not source_file.is_file():
            continue
        target = media_dir / entry["filename"]
        icon_targets.append((source_file, target, entry))

    def prepare_icon(job: tuple[Path, Path, dict[str, Any]]) -> dict[str, Any]:
        source_file, target, entry = job
        with Image.open(source_file) as image:
            size = fit_icon(*image.size, args.webp_max_edge)
            if target.exists() and not args.overwrite_media:
                with Image.open(target) as existing:
                    if existing.format != "WEBP" or existing.size != size:
                        raise SystemExit(f"Pass --overwrite-media to replace {target}")
            else:
                rgba = image.convert("RGBA")
                if rgba.size != size:
                    rgba = rgba.resize(size, Image.Resampling.LANCZOS)
                target.write_bytes(compact_webp(rgba, args.webp_quality, args.webp_method))
        return {
            **entry,
            "width": size[0],
            "height": size[1],
            "url": "/" + (media_rel / target.name).as_posix().removeprefix("public/"),
            "bytes": target.stat().st_size,
            "webpSha256": sha256(target),
            "sourceFile": entry["sourceFile"],
        }

    with ThreadPoolExecutor(max_workers=12) as pool:
        for entry in pool.map(prepare_icon, icon_targets):
            generated_icons[entry["iconId"]] = entry

    descriptions = {row.get("data_id"): row for row in source_tables["item_descriptions"]}
    sources_by_item: dict[str, list[dict[str, Any]]] = {}
    for source_row in source_tables["item_sources"]:
        sources_by_item.setdefault(source_row.get("data_id", ""), []).append(source_row)

    prepared: dict[str, tuple[dict[str, Any], bytes]] = {}
    table_index = []
    icon_id_refs: set[str] = set()
    auxiliary_asset_refs: set[str] = set()
    record_count = 0

    for table in TABLES:
        rows = source_tables[table]
        kind = table.replace("_", "-")
        seen_slugs: set[str] = set()
        entities = []
        for index, row in enumerate(rows):
            raw_key = row.get("data_id") or row.get("id") or row.get("key_hash") or row.get("order") or f"{table}-{index + 1}"
            slug = slugify(raw_key)
            if slug in seen_slugs:
                slug = f"{slug}-{index + 1}"
            seen_slugs.add(slug)

            display_name = (
                row.get("name_en") or row.get("display_name") or row.get("ability_name")
                or row.get("name") or row.get("title") or str(raw_key)
            )
            candidates = icon_candidates(row)
            icon_id = next((value for value in candidates if value in generated_icons), None)
            if icon_id is None:
                icon_id = extra_icons.get((table, str(raw_key))) or next(
                    (value for value in candidates if value in icons), None,
                )
            primary_icon_id = row.get("icon_id")
            if isinstance(primary_icon_id, str) and primary_icon_id.startswith("res://"):
                icon_id_refs.add(primary_icon_id)
            auxiliary_asset_refs.update(value for value in candidates if value != primary_icon_id)
            image = generated_icons.get(icon_id or "")

            entity: dict[str, Any] = {
                "id": f"dungeonbound:{kind}:{slug}",
                "game": "dungeonbound",
                "kind": kind,
                "slug": slug,
                "name": str(display_name),
                "gameVersion": args.game_version,
                "verifiedAt": args.verified_at,
                "provenance": {
                    "file": f"data/{table}.json",
                    "row": row.get("source_locator") or f"array index {index}",
                },
                "sourceData": {key: value for key, value in row.items() if key != "raw_fields"},
            }
            if row.get("name_zh"):
                entity["nameZh"] = row["name_zh"]
            if icon_id:
                entity["iconId"] = icon_id
            if image:
                entity["icon"] = image["url"]
                if image.get("iconSource"):
                    entity["iconSource"] = image["iconSource"]

            description = row.get("description_en") or row.get("description") or row.get("text")
            if table == "items":
                description_row = descriptions.get(row.get("data_id"), {})
                description = description_row.get("description_en") or description
                if description_row.get("description_zh"):
                    entity["descriptionZh"] = description_row["description_zh"]
                if description_row.get("unresolved_lines"):
                    entity["unresolvedLines"] = description_row["unresolved_lines"].split(" | ")
                entity["descriptionSource"] = {
                    "file": "data/item_descriptions.json",
                    "row": description_row.get("source_locator") or row.get("source_locator"),
                }
                entity["sources"] = [
                    {
                        "kind": source_row.get("acquisition_kind"),
                        "sourceId": source_row.get("source_id") or None,
                        "label": source_row.get("source_detail") or source_row.get("source_id") or "",
                        "probability": source_row.get("probability") or None,
                        "evidence": source_row.get("evidence") or None,
                        "provenance": {
                            "file": "data/item_sources.json",
                            "row": source_row.get("source_locator"),
                        },
                    }
                    for source_row in sources_by_item.get(row.get("data_id", ""), [])
                ]
            if description:
                entity["description"] = description
            if row.get("description_zh") and not entity.get("descriptionZh"):
                entity["descriptionZh"] = row["description_zh"]
            if isinstance(row.get("tags"), list):
                entity["tags"] = row["tags"]
            if row.get("rarity") is not None:
                entity["rarity"] = row["rarity"]
            if row.get("slot"):
                entity["category"] = row["slot"]
            elif row.get("category"):
                entity["category"] = row["category"]

            entities.append(entity)

        file_name = f"dungeonbound-{kind}-{args.game_version}.json"
        source_files = [f"data/{table}.json"]
        if table == "items":
            source_files.extend(["data/item_descriptions.json", "data/item_sources.json"])
        board = {
            "game": "dungeonbound",
            "kind": kind,
            "label": LABELS[table],
            "version": "1.0.0",
            "gameVersion": args.game_version,
            "verifiedAt": args.verified_at,
            "count": len(entities),
            "statLabels": {},
            "sourceFiles": source_files,
            "role": "support" if table in SUPPORT_TABLES else "content",
            "entities": entities,
        }
        out_path = repo_root / "public" / "data" / file_name
        prepared[file_name] = (board, dump_json(board))
        table_index.append({
            "table": table,
            "kind": kind,
            "label": LABELS[table],
            "file": file_name,
            "count": len(entities),
            "role": board["role"],
            "sourceFiles": source_files,
            "sourceHashes": {
                source_file: sha256(source / source_file)
                for source_file in source_files
            },
        })
        record_count += len(entities)

    icon_manifest_name = f"dungeonbound-icons-{args.game_version}.json"
    missing_icons = sorted(icon_id for icon_id in icon_id_refs if icon_id not in generated_icons)
    unmapped_assets = sorted(path for path in auxiliary_asset_refs if path not in generated_icons)
    icon_manifest = {
        "game": "dungeonbound",
        "version": "1.0.0",
        "gameVersion": args.game_version,
        "verifiedAt": args.verified_at,
        "count": len(generated_icons),
        "missingCount": len(missing_icons),
        "missingIconIds": missing_icons,
        "unmappedAssetPathCount": len(unmapped_assets),
        "unmappedAssetPaths": unmapped_assets,
        "icons": sorted(generated_icons.values(), key=lambda item: item["iconId"]),
    }
    prepared[icon_manifest_name] = (icon_manifest, dump_json(icon_manifest))

    index_name = f"dungeonbound-index-{args.game_version}.json"
    index = {
        "game": "dungeonbound",
        "version": "1.0.0",
        "gameVersion": args.game_version,
        "verifiedAt": args.verified_at,
        "tableCount": len(table_index),
        "recordCount": record_count,
        "iconCount": len(generated_icons),
        "iconManifest": icon_manifest_name,
        "sourcePackage": {
            "manifest": "manifest.md",
            "completenessReport": "report/completeness_report.md",
            "rawIncluded": False,
        },
        "tables": table_index,
        "notes": [
            "Every source table is a full export for the listed game version.",
            "sourceData retains parsed source fields; redundant raw_fields JSON strings are omitted.",
            "Items include linked descriptions and all item acquisition rows; the original tables are also exported separately.",
            "Icons use extracted asset mappings and supplemental Wiki images matched by data ID. Wiki badges are marked separately from game art.",
        ],
    }
    prepared[index_name] = (index, dump_json(index))

    data_dir_out = repo_root / "public" / "data"
    data_dir_out.mkdir(parents=True, exist_ok=True)
    conflicts = [data_dir_out / name for name in prepared if (data_dir_out / name).exists()]
    if conflicts and not args.overwrite:
        raise SystemExit(f"Refusing to overwrite {len(conflicts)} existing data file(s); pass --overwrite explicitly.")

    for file_name, (_, payload) in prepared.items():
        destination = data_dir_out / file_name
        if not destination.is_file() or destination.read_bytes() != payload:
            destination.write_bytes(payload)

    print(f"Prepared {len(TABLES)} source tables / {record_count:,} records")
    print(f"Wrote {len(prepared)} versioned JSON files to {data_dir_out}")
    print(
        f"Prepared {len(generated_icons):,} WebP icons up to {args.webp_max_edge}px in {media_dir}"
    )
    print(f"Unresolved icon IDs: {len(missing_icons)}; auxiliary asset paths without exported icons: {len(unmapped_assets)}")
    print(f"Data package index: {index_name}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
