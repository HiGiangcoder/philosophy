"""Chuyển dữ liệu JSON cũ sang cấu trúc markdown dạng thư mục.

Kết quả:
    data/<order>-<branch-id>/
        index.md                  # giới thiệu nhánh + metadata
        <topic-id>/
            index.md              # giới thiệu chủ đề + nội dung markdown

Các file JSON gốc được chuyển vào data/_legacy-json/ để giữ làm bản sao.
"""

from __future__ import annotations

import json
import shutil
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
LEGACY_DIR = DATA_DIR / "_legacy-json"


def dump_frontmatter(meta: dict) -> str:
    """Trả về khối YAML frontmatter (UTF-8, giữ thứ tự key)."""
    body = yaml.safe_dump(
        meta,
        allow_unicode=True,
        sort_keys=False,
        default_flow_style=False,
        width=1000,
    )
    return f"---\n{body}---\n"


def write_markdown(path: Path, meta: dict, body: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(
        dump_frontmatter(meta) + "\n" + (body or "").strip() + "\n",
        encoding="utf-8",
    )


def category_meta(category: dict) -> dict:
    meta = {
        "id": category["id"],
        "order": category.get("order", 999),
        "name": category["name"],
        "en": category.get("en", ""),
    }
    if category.get("short"):
        meta["short"] = category["short"]
    meta["icon"] = category.get("icon", "◆")
    return meta


def topic_meta(topic: dict, order: int) -> dict:
    meta = {
        "id": topic["id"],
        "order": order,
        "name": topic["name"],
        "en": topic.get("en", ""),
        "summary": topic.get("summary", ""),
    }
    for key in ("questions", "concepts", "thinkers", "texts", "related"):
        value = topic.get(key)
        if value:
            meta[key] = value
    return meta


def main() -> None:
    json_files = sorted(DATA_DIR.glob("*.json"))
    if not json_files:
        raise SystemExit("Không tìm thấy file JSON nào trong data/")

    LEGACY_DIR.mkdir(parents=True, exist_ok=True)
    total_topics = 0

    for path in json_files:
        category = json.loads(path.read_text(encoding="utf-8"))
        branch_dir = DATA_DIR / path.stem

        # index.md của nhánh: metadata + phần giới thiệu (description).
        write_markdown(
            branch_dir / "index.md",
            category_meta(category),
            category.get("description", ""),
        )

        topics = category.get("topics", [])
        for index, topic in enumerate(topics, start=1):
            topic_dir = branch_dir / topic["id"]
            write_markdown(
                topic_dir / "index.md",
                topic_meta(topic, index),
                (topic.get("content") or "").replace("\r\n", "\n"),
            )
            total_topics += 1

        shutil.move(str(path), str(LEGACY_DIR / path.name))
        print(f"  ✓ {path.name}: {len(topics)} chủ đề -> {branch_dir.name}/")

    print(f"\nĐã tách {len(json_files)} nhánh, {total_topics} chủ đề.")
    print(f"JSON gốc được giữ tại: {LEGACY_DIR.relative_to(ROOT)}/")


if __name__ == "__main__":
    main()
