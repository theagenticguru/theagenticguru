from pathlib import Path

import yaml
from mkdocs.utils import meta


ROOT_DIR = Path(__file__).resolve().parents[1]


def build_section_groups(sections, articles):

    groups = {}
    matched_urls = set()
    total_concepts = 0
    published_concepts = 0

    for section_id, section in sections.items():

        rows = []

        for concept_id, title in section["concepts"].items():

            total_concepts += 1

            matches = [
                article for article in articles
                if article["concept_id"] == concept_id
                and article["url"] not in matched_urls
            ]

            if matches:

                published_concepts += 1

                for article in matches:
                    matched_urls.add(article["url"])

                    rows.append({
                        **article,
                        "available": True,
                    })

            else:

                rows.append({
                    "title": title,
                    "available": False,
                })

        groups[section_id] = {
            "name": section["name"],
            "rows": rows,
        }

    # Include additional articles beyond the planned concepts

    for article in articles:

        if article["url"] in matched_urls:
            continue

        section_id = article["section_id"]

        if section_id not in groups:
            section_id = "other"

        group = groups.setdefault(
            section_id,
            {
                "name": "Other Concepts",
                "rows": [],
            },
        )

        group["rows"].append({
            **article,
            "available": True,
        })

    return {
        "groups": list(groups.values()),
        "total_concepts": total_concepts,
        "published_concepts": published_concepts,
        "planned_concepts": total_concepts - published_concepts,
        "coverage": (
            round(published_concepts / total_concepts * 100)
            if total_concepts else 0
        ),
    }


def on_files(files, config):

    registry_path = ROOT_DIR / "data" / "knowledge.yml"

    with registry_path.open(encoding="utf-8") as file:
        registry = yaml.safe_load(file)

    knowledge_domains = {}

    for domain_id, definition in registry.items():

        articles = []
        path = definition["path"].rstrip("/")
        index_path = f"{path}/index.md"

        index_file = files.get_file_from_path(index_path)

        for file in files.documentation_pages():

            if not file.src_uri.startswith(f"{path}/"):
                continue

            if file.src_uri == index_path:
                continue

            content = Path(file.abs_src_path).read_text(
                encoding="utf-8"
            )

            _, metadata = meta.get_data(content)

            if not metadata.get("authors"):
                continue

            if not metadata.get("title"):
                continue

            source_path = Path(file.src_uri)

            default_concept_id = (
                source_path.parent.name
                if source_path.stem == "index"
                else source_path.stem
            )

            articles.append({
                "title": metadata["title"],
                "description": metadata.get("description", ""),
                "topic_id": metadata.get("topic_id", ""),
                "difficulty": metadata.get("difficulty", ""),
                "date": str(metadata.get("date", "")),
                "tags": metadata.get("tags", []),
                "authors": metadata.get("authors", []),
                "section_id": metadata.get("section_id", ""),
                "concept_id": metadata.get(
                    "concept_id", default_concept_id
                ),
                "url": file.url,
            })

        articles.sort(
            key=lambda article: article["date"],
            reverse=True,
        )

        section_data = build_section_groups(
            definition.get("sections", {}),
            articles,
        )

        knowledge_domains[domain_id] = {
            **definition,
            **section_data,
            "id": domain_id,
            "article_count": len(articles),
            "articles": articles,
            "available": bool(articles and index_file),
            "url": index_file.url if index_file else None,
            "latest_article": articles[0] if articles else None,
        }

    config.extra["knowledge_domains"] = knowledge_domains

    return files