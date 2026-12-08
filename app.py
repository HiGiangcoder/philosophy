from __future__ import annotations

import os
from pathlib import Path
from typing import Any

import yaml
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse, HTMLResponse
from fastapi.staticfiles import StaticFiles

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
STATIC_DIR = BASE_DIR / "static"


def _load_dotenv(path: Path) -> None:
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key, value = key.strip(), value.strip()
        if key and not os.environ.get(key):
            os.environ[key] = value


_load_dotenv(BASE_DIR / ".env")

PORT = int(os.environ.get("PORT", "8787"))

app = FastAPI(title="Philosophy Atlas", version="2.0.0")


# ---------------------------------------------------------------------------
# Topic catalogue
# ---------------------------------------------------------------------------
def parse_markdown(path: Path) -> tuple[dict[str, Any], str]:
    """Tách YAML frontmatter và phần nội dung markdown của một file."""
    text = path.read_text(encoding="utf-8").replace("\r\n", "\n")
    lines = text.split("\n")
    if not lines or lines[0].strip() != "---":
        return {}, text.strip()

    closing = None
    for index in range(1, len(lines)):
        if lines[index].strip() == "---":
            closing = index
            break
    if closing is None:
        return {}, text.strip()

    front = "\n".join(lines[1:closing])
    body = "\n".join(lines[closing + 1:])
    meta = yaml.safe_load(front)
    if not isinstance(meta, dict):
        meta = {}
    return meta, body.lstrip("\n")


def load_catalogue() -> list[dict[str, Any]]:
    """Đọc data/<nhánh>/index.md và data/<nhánh>/<chủ đề>/index.md."""
    categories: list[dict[str, Any]] = []

    for branch_dir in sorted(DATA_DIR.iterdir()):
        if not branch_dir.is_dir():
            continue
        category_file = branch_dir / "index.md"
        if not category_file.exists():
            continue

        meta, body = parse_markdown(category_file)
        category = dict(meta)
        category.setdefault("id", branch_dir.name.split("-", 1)[-1])
        # Phần body của index.md là giới thiệu nhánh.
        category["description"] = body.strip() or category.get("description", "")

        topics: list[dict[str, Any]] = []
        for topic_dir in sorted(branch_dir.iterdir()):
            if not topic_dir.is_dir():
                continue
            topic_file = topic_dir / "index.md"
            if not topic_file.exists():
                continue
            topic_meta, topic_body = parse_markdown(topic_file)
            topic = dict(topic_meta)
            topic.setdefault("id", topic_dir.name)
            topic["content"] = topic_body
            topics.append(topic)

        # Tương thích ngược: vẫn nhận file phẳng <id>.md nếu có.
        for topic_path in sorted(branch_dir.glob("*.md")):
            if topic_path.name == "index.md":
                continue
            topic_meta, topic_body = parse_markdown(topic_path)
            topic_id = topic_meta.get("id") or topic_path.stem
            if any(item["id"] == topic_id for item in topics):
                continue
            topic = dict(topic_meta)
            topic.setdefault("id", topic_id)
            topic["content"] = topic_body
            topics.append(topic)

        topics.sort(key=lambda t: (t.get("order", 999), t.get("id", "")))
        category["topics"] = topics
        categories.append(category)

    categories.sort(key=lambda c: (c.get("order", 999), c.get("id", "")))

    for category in categories:
        for index, topic in enumerate(category["topics"], start=1):
            topic["category_id"] = category["id"]
            topic["category_name"] = category["name"]
            topic["category_icon"] = category.get("icon", "◆")
            topic["category_en"] = category.get("en", "")
            topic["number"] = f"{category.get('order', 0):02d}.{index:02d}"

    return categories


CATEGORIES = load_catalogue()
TOPICS: dict[str, dict[str, Any]] = {
    topic["id"]: topic for category in CATEGORIES for topic in category["topics"]
}
TOTAL_TOPICS = len(TOPICS)

# Resolve related topic ids to display names (used by the UI).
for _topic in TOPICS.values():
    _topic["related_names"] = [
        TOPICS[related_id]["name"]
        for related_id in _topic.get("related", [])
        if related_id in TOPICS
    ]


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------
def _slim_topic(topic: dict[str, Any]) -> dict[str, Any]:
    """Catalogue payload without heavy markdown content."""
    return {k: v for k, v in topic.items() if k != "content"}


SLIM_CATEGORIES = [
    {**category, "topics": [_slim_topic(topic) for topic in category["topics"]]}
    for category in CATEGORIES
]


@app.get("/api/catalogue")
async def catalogue() -> dict[str, Any]:
    return {
        "categories": SLIM_CATEGORIES,
        "total_topics": TOTAL_TOPICS,
        "total_categories": len(CATEGORIES),
    }


@app.get("/api/topics/{topic_id}")
async def topic_detail(topic_id: str) -> dict[str, Any]:
    topic = TOPICS.get(topic_id)
    if not topic:
        raise HTTPException(status_code=404, detail="Không tìm thấy chủ đề")
    return topic


@app.get("/api/health")
async def health() -> dict[str, Any]:
    return {
        "status": "ok",
        "total_topics": TOTAL_TOPICS,
        "total_categories": len(CATEGORIES),
        "mode": "reading",
    }


def _asset_version() -> str:
    """Cache-busting token derived from static file mtimes."""
    latest = 0.0
    for name in ("app.js", "styles.css"):
        path = STATIC_DIR / name
        if path.exists():
            latest = max(latest, path.stat().st_mtime)
    return str(int(latest * 1000))


@app.api_route("/", methods=["GET", "HEAD"])
async def index() -> HTMLResponse:
    html = (STATIC_DIR / "index.html").read_text(encoding="utf-8")
    version = _asset_version()
    html = html.replace(
        "/static/styles.css", f"/static/styles.css?v={version}"
    ).replace(
        "/static/app.js", f"/static/app.js?v={version}"
    )
    return HTMLResponse(
        html,
        headers={"Cache-Control": "no-store"},
    )


@app.middleware("http")
async def revalidate_static(request, call_next):
    response = await call_next(request)
    if request.url.path.startswith("/static/"):
        response.headers["Cache-Control"] = "no-cache, must-revalidate"
    return response


app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")
