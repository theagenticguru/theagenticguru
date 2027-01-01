import re
from pathlib import Path, PurePosixPath

import yaml
from mkdocs.utils import meta


ROOT_DIR = Path(__file__).resolve().parents[1]
DOCS_DIR = ROOT_DIR / "docs"
REGISTRY_FILE = ROOT_DIR / "data" / "article-registry.yml"

ARTICLE_ID_PATTERN = re.compile(r"ARTICLE-[1-9][0-9]*")

VALID_STATUSES = {
    "reserved",
    "published",
    "archived",
}


def load_article_registry() -> dict:
    """Load and validate the centralized article ID registry."""

    with REGISTRY_FILE.open(encoding="utf-8") as file:
        data = yaml.safe_load(file)

    if (
        not isinstance(data, dict)
        or not isinstance(data.get("articles"), list)
    ):
        raise ValueError("Invalid article registry structure")

    registry = {}
    registered_paths = set()

    for article in data["articles"]:

        if not isinstance(article, dict):
            raise ValueError("Invalid article registry entry")

        article_id = article.get("article_id")
        article_path = article.get("path")
        status = article.get("status")

        if (
            not isinstance(article_id, str)
            or not ARTICLE_ID_PATTERN.fullmatch(article_id)
        ):
            raise ValueError(
                f"Invalid article ID: {article_id}"
            )

        if article_id in registry:
            raise ValueError(
                f"Duplicate article ID: {article_id}"
            )

        if not isinstance(article_path, str):
            raise ValueError(
                f"{article_id}: Invalid article path"
            )

        path = PurePosixPath(article_path)

        if (
            path.is_absolute()
            or ".." in path.parts
            or not path.parts
            or path.parts[0] != "learn"
            or path.suffix != ".md"
            or path.as_posix() != article_path
        ):
            raise ValueError(
                f"{article_id}: Invalid article path"
            )

        if article_path in registered_paths:
            raise ValueError(
                f"Duplicate article path: {article_path}"
            )

        if (
            not isinstance(status, str)
            or status not in VALID_STATUSES
        ):
            raise ValueError(
                f"{article_id}: Invalid status: {status}"
            )

        registry[article_id] = article
        registered_paths.add(article_path)

    return registry


def validate_article_registry() -> dict:
    """Validate registry entries against Markdown articles."""

    registry = load_article_registry()

    # Validate registered articles.
    for article_id, article in registry.items():

        file_path = DOCS_DIR / article["path"]
        status = article["status"]

        if status == "reserved":
            if file_path.exists():
                raise ValueError(
                    f"{article_id}: Reserved article already exists"
                )
            continue

        if status == "archived" and not file_path.exists():
            continue

        if not file_path.is_file():
            raise ValueError(
                f"{article_id}: Article file not found"
            )

        content = file_path.read_text(encoding="utf-8")
        _, metadata = meta.get_data(content)

        if metadata.get("article_id") != article_id:
            raise ValueError(
                f"{article_id}: Article ID mismatch in "
                f"{article['path']}"
            )

    # Detect unregistered learning articles.
    for file_path in (DOCS_DIR / "learn").rglob("*.md"):

        content = file_path.read_text(encoding="utf-8")
        _, metadata = meta.get_data(content)

        if not metadata.get("authors") and not metadata.get(
            "article_id"
        ):
            continue

        article_id = metadata.get("article_id")
        article_path = file_path.relative_to(DOCS_DIR).as_posix()

        if not isinstance(article_id, str) or article_id not in registry:
            raise ValueError(
                f"Unregistered article: {article_path}"
            )

        if registry[article_id]["path"] != article_path:
            raise ValueError(
                f"{article_id}: Registered path mismatch"
            )

    return registry

def on_config(config):
    """Validate the article registry before building the website."""

    validate_article_registry()

    return config